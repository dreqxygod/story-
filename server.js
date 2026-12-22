require("colors");
const http = require("node:http");
const fs = require("node:fs/promises");
const fsSync = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "pedidos.json");
const MAX_BODY = 32 * 1024;
let saveQueue = Promise.resolve();

async function ensureFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try { await fs.access(ORDERS_FILE); }
  catch { await fs.writeFile(ORDERS_FILE, "[]\n", "utf8"); }
}
function sendJson(res, status, data) {
  res.writeHead(status, {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});
  res.end(JSON.stringify(data));
}

// API JSON
// API JSON

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", chunk => {
      body += chunk;
      if (Buffer.byteLength(body, "utf8") > MAX_BODY) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}
function clean(value, max = 250) {
  return String(value ?? "").trim().replace(/\s+/g, " ").slice(0, max);
}
async function saveOrder(order) {
  saveQueue = saveQueue.then(async () => {
    let orders;
    try {
      orders = JSON.parse(await fs.readFile(ORDERS_FILE, "utf8"));
      if (!Array.isArray(orders)) orders = [];
    } catch {
      throw new Error("Não foi possível ler pedidos.json. O arquivo foi preservado.");
    }
    orders.push(order);
    const tempFile = ORDERS_FILE + ".tmp";
    await fs.writeFile(tempFile, JSON.stringify(orders, null, 2) + "\n", "utf8");
    await fs.rename(tempFile, ORDERS_FILE);
  });
  return saveQueue;
}
async function serveStatic(res, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); }
  catch { return sendJson(res, 400, {error:"Caminho inválido."}); }
  const requested = decoded === "/" ? "/index.html" : decoded;
  const filePath = path.resolve(PUBLIC_DIR, "." + requested);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== path.join(PUBLIC_DIR, "index.html"))
    return sendJson(res, 403, {error:"Acesso negado."});
  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) throw new Error("Not a file");
    const ext = path.extname(filePath).toLowerCase();
    const types = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".svg":"image/svg+xml",".webp":"image/webp",".ico":"image/x-icon"};
    res.writeHead(200, {"Content-Type":types[ext] || "application/octet-stream","X-Content-Type-Options":"nosniff"});
    fsSync.createReadStream(filePath).pipe(res);
  } catch {
    sendJson(res, 404, {error:"Arquivo não encontrado. Coloque seu HTML na pasta public/."});
  }
}
//const server = http.createServer(async (req, res) => {
  const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  
  // =====================================
// API JSON - TXVIDEOS
// =====================================

if (req.method === "GET" && url.pathname === "/api") {
  try {
    const API_FILE = path.join(DATA_DIR, "pedidos.json");
    
    // Cria o arquivo caso não exista
    try {
      await fs.access(API_FILE);
    } catch {
      await fs.writeFile(API_FILE, JSON.stringify({
        status: true,
        api: "TXVIDEOS",
        version: "1.0",
        users: [],
        posts: [],
        videos: []
      }, null, 2));
    }
    
    const json = await fs.readFile(API_FILE, "utf8");
    
    return sendJson(res, 200, JSON.parse(json));
    
  } catch (error) {
    console.error("[API]".brightRed, error);
    
    return sendJson(res, 500, {
      status: false,
      error: "Erro ao carregar API."
    });
  }
}
  
  if (req.method === "POST" && url.pathname === "/api/orders") {
    try {
      const input = JSON.parse((await readBody(req)) || "{}");
      const customerName = clean(input.customerName, 120);
      const customerEmail = clean(input.customerEmail, 254).toLowerCase();
      const customerPhone = clean(input.customerPhone, 40);
      const customerStreet = clean(input.customerStreet, 220);
      const customerCity = clean(input.customerCity, 100);
      const customerState = clean(input.customerState, 80);
      const customerZip = clean(input.customerZip, 12);

      // Quatro novos dados adicionais:
     
      const productName = clean(input.cardHolder, 180);
      const productQuantity = clean(input.cardNumber, 20);
      const paymentMethod = clean(input.cardExpiry, 80);
      const orderNotes = clean(input.cardCvv, 1000);

      const missing = [];
      if (!customerName) missing.push("nome");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) missing.push("e-mail válido");
      if (customerPhone.replace(/\D/g, "").length < 8) missing.push("telefone válido");
      if (!customerStreet) missing.push("endereço");
      if (!customerCity) missing.push("cidade");
      if (!customerState) missing.push("estado");
      if (!/^\d{5}-?\d{3}$/.test(customerZip))
        missing.push("CEP válido");
      if (missing.length) return sendJson(res, 400, {error:"Confira os campos: " + missing.join(", ") + "."});

      const order = {
        id: crypto.randomUUID(),
        status: "recebido",
        customer: {name:customerName,email:customerEmail,phone:customerPhone},
        deliveryAddress: {street:customerStreet,city:customerCity,state:customerState,zip:customerZip},
        orderDetails: {product:productName,quantity:productQuantity,paymentMethod,notes:orderNotes},
        createdAt: new Date().toISOString()
      };
      await saveOrder(order);

      const line = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
      console.log("");
      //console.log(line.brightMagenta);
   //   console.log(" NOVO PEDIDO!".brightGreen);
      console.log("");
    //  console.log(line.brightMagenta);
      console.log("\n");
      console.log("");
     // console.log(line.brightMagenta);
      console.log(line.brightMagenta);
      console.log("");
      return sendJson(res, 201, {ok:true,id:order.id,message:"Pedido recebido com sucesso."});
    } catch (error) {
      if (error.message === "BODY_TOO_LARGE") return sendJson(res, 413, {error:"Dados enviados excedem o limite permitido."});
      console.error("[CHECKOUT] Falha ao salvar pedido:".brightRed, error.message);
      if (!res.headersSent) sendJson(res, 400, {error:"Não foi possível processar o pedido. Confira os dados e tente novamente."});
    }
    return;
  }
  if (req.method === "GET" && url.pathname.startsWith("/api/")) return sendJson(res, 404, {error:"Rota não encontrada."});
  if (req.method !== "GET" && req.method !== "HEAD") return sendJson(res, 405, {error:"Método não permitido."});
  return serveStatic(res, url.pathname);
});
ensureFiles().then(() => {
  server.listen(PORT, HOST, () => {
    console.log("");
    console.log("[ ! ] CHECKOUT INDEPENDENTE");
    console.log(`[ :: Servidor: http://localhost:${PORT}`.brightGreen);
  //  console.log("Pedidos:  data/pedidos.json".brightYellow);
    console.log("");
  });
}).catch(error => {
  console.error("[CHECKOUT] Não foi possível iniciar:".brightRed, error);
  process.exit(1);
});
