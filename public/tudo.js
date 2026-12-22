const products = [
  {id:1,name:"iPhone 15",brand:"Apple",price:3499,description:"128GB · Premium design · Powerful camera",tag:"POPULAR",image:"./cllr/c4639271-224d-f559-c903-2fad58c9f0be.jpeg"},
  {id:2,name:"iPhone 15 Plus",brand:"Apple",price:3999,description:"128GB · Large display · Long battery life",tag:"APPLE",image:"./cllr/250a3550-7449-5c5f-88e7-12501080e0a1.jpeg"},
  {id:3,name:"iPhone 15 Pro",brand:"Apple",price:4699,description:"256GB · Pro camera · Premium performance",tag:"PRO",image:"./cllr/728868db-95b9-54e4-f72e-32925e362f67.jpeg"},
  {id:4,name:"iPhone 16",brand:"Apple",price:4299,description:"128GB · Modern design · Smart features",tag:"NEW",image:"./cllr/8e3d1c80-160d-8c29-f273-026121446c07.jpeg"},
  {id:5,name:"iPhone 16 Pro",brand:"Apple",price:5999,description:"256GB · Pro camera system · Premium power",tag:"PREMIUM",image:"./cllr/e8517c77-6447-89e2-975b-8314918d88f5.jpeg"},
  {id:6,name:"Galaxy S24",brand:"Samsung",price:3299,description:"256GB · Dynamic display · Powerful camera",tag:"POPULAR",image:"./cllr/f24324bd-ba01-af06-17f0-9257e8711c9a.jpeg"},
  {id:7,name:"Galaxy S24+",brand:"Samsung",price:4199,description:"256GB · Large display · Fast performance",tag:"SAMSUNG",image:"./moto/f981d78f-635d-5280-15e9-96132c6e6dc3.jpeg"},
  {id:8,name:"Galaxy S24 Ultra",brand:"Samsung",price:5299,description:"256GB · Advanced camera · S Pen",tag:"ULTRA",image:"./cllr/e1f9aa5e-15f7-41d4-0b35-bb0c91221112.jpeg"},
  {id:9,name:"Galaxy A55",brand:"Samsung",price:1899,description:"128GB · Super AMOLED · Great everyday use",tag:"BEST VALUE",image:"./cllr/d79c04af-cdfa-12da-c38d-6c617ba6922a.jpeg"},
  {id:10,name:"Galaxy Z Flip6",brand:"Samsung",price:4499,description:"256GB · Foldable design · Compact style",tag:"FOLDABLE",image:"./cllr/7b9a8e57-08e8-05e6-0255-55610a3d4fe1.jpeg"},
  {id:11,name:"Redmi Note 14",brand:"Xiaomi",price:1499,description:"256GB · Excellent everyday performance",tag:"BEST VALUE",image:"./cllr/9c4a6a2b-bd14-a9fc-a4cf-8c6f79718694.jpeg"},
  {id:12,name:"Redmi Note 14 Pro",brand:"Xiaomi",price:1999,description:"256GB · Advanced camera · Great display",tag:"POPULAR",image:"./cllr/5708f8a8-9f20-55bf-e795-c2d7b7a55fac.jpeg"},
  {id:13,name:"POCO X6",brand:"Xiaomi",price:1699,description:"256GB · Fast performance · Modern design",tag:"GAMING",image:"./cllr/91f3a836-6dbb-2283-6c6f-b0d1e90ecf3c.jpeg"},
  {id:14,name:"POCO X6 Pro",brand:"Xiaomi",price:2199,description:"512GB · High performance · Gaming ready",tag:"POWER",image:"./cllr/04a26b33-3ad1-ea2f-2da0-fa93f6fd84b4.jpeg"},
  {id:15,name:"Xiaomi 14T",brand:"Xiaomi",price:2999,description:"256GB · Premium camera · AMOLED display",tag:"PREMIUM",image:"./cllr/ee2cd074-05d1-e22a-8bcd-4e35cb63e827.jpeg"},
  {id:16,name:"Edge 50 Pro",brand:"Motorola",price:2399,description:"256GB · Elegant design · Fast charging",tag:"POPULAR",image:"./moto/826aa28c-3d13-9068-d70b-90fe88f6d32f.jpeg"},
  {id:17,name:"Edge 50 Fusion",brand:"Motorola",price:1799,description:"256GB · Curved display · Great battery",tag:"MOTOROLA",image:"./moto/98051885-1ef1-5187-d6e6-f4d539a46e37.jpeg"},
  {id:18,name:"Moto G85",brand:"Motorola",price:1599,description:"256GB · Stylish display · Everyday power",tag:"BEST VALUE",image:"./moto/d44d3336-0823-75ed-1871-03c45fbd4106.jpeg"},
  {id:19,name:"Moto G55",brand:"Motorola",price:1199,description:"128GB · Great everyday smartphone",tag:"ECONOMY",image:"./moto/de85c385-ded4-300e-f554-089ec3799965.jpeg"},
  {id:20,name:"Razr 50",brand:"Motorola",price:3999,description:"256GB · Foldable display · Unique design",tag:"FOLDABLE",image:"./moto/a179f603-4211-5f9f-47cb-95b839923db1.jpeg"}
];

let cart=[];
let activeBrand="All";

const money=value=>value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

const promoTrack=document.getElementById("promoTrack");
const promoSlides=[...document.querySelectorAll(".promo-slide")];
const promoDots=[...document.querySelectorAll(".promo-dot")];
let promoIndex=0,promoTimer=null,touchStartX=0,touchEndX=0;

function showPromoSlide(index){
  promoIndex=(index+promoSlides.length)%promoSlides.length;
  promoTrack.style.transform=`translateX(-${promoIndex*100}%)`;
  promoSlides.forEach((slide,i)=>slide.classList.toggle("active",i===promoIndex));
  promoDots.forEach((dot,i)=>{
    dot.classList.toggle("active",i===promoIndex);
    dot.setAttribute("aria-current",i===promoIndex?"true":"false");
  });
}
function nextPromoSlide(){showPromoSlide(promoIndex+1)}
function startPromoAutoplay(){clearInterval(promoTimer);promoTimer=setInterval(nextPromoSlide,5000)}
function resetPromoAutoplay(){startPromoAutoplay()}
promoDots.forEach(dot=>dot.addEventListener("click",()=>{
  showPromoSlide(Number(dot.dataset.slide));resetPromoAutoplay();
}));


const promoSlider=document.getElementById("promoSlider");
promoSlider.addEventListener("touchstart",event=>{touchStartX=event.changedTouches[0].screenX},{passive:true});
promoSlider.addEventListener("touchend",event=>{
  touchEndX=event.changedTouches[0].screenX;
  const difference=touchStartX-touchEndX;
  if(Math.abs(difference)>45){showPromoSlide(promoIndex+(difference>0?1:-1));resetPromoAutoplay()}
},{passive:true});
promoSlider.addEventListener("mouseenter",()=>clearInterval(promoTimer));
promoSlider.addEventListener("mouseleave",startPromoAutoplay);
document.addEventListener("visibilitychange",()=>{if(document.hidden)clearInterval(promoTimer);else startPromoAutoplay()});
startPromoAutoplay();




function renderProducts(){
  const grid=document.getElementById("productsGrid");
  const query=document.getElementById("searchInput").value.trim().toLowerCase();
  grid.replaceChildren();

  const filtered=products.filter(product=>{
    const matchesBrand=activeBrand==="All"||product.brand===activeBrand;
    const searchable=[product.name,product.brand,product.description,product.tag].join(" ").toLowerCase();
    return matchesBrand&&searchable.includes(query);
  });

  document.getElementById("noResults").style.display=filtered.length?"none":"block";

  filtered.forEach((product,index)=>{
    const card=document.createElement("article");
    card.className="product";
    card.style.animationDelay=`${Math.min(index*.035,.4)}s`;

    const imageBox=document.createElement("div");
    imageBox.className="product-image";

    const tag=document.createElement("span");
    tag.className="product-tag";
    tag.textContent=product.tag;

    const img=document.createElement("img");
    img.src=product.image;
    img.alt=product.name;
    img.loading="lazy";
    imageBox.append(tag,img);

    const info=document.createElement("div");
    info.className="product-info";

    const brand=document.createElement("small");
    brand.textContent=product.brand.toUpperCase();

    const name=document.createElement("h3");
    name.textContent=product.name;

    const description=document.createElement("p");
    description.textContent=product.description;

    const price=document.createElement("div");
    price.className="price";
    price.textContent=money(product.price);

    const priceNote=document.createElement("small");
    priceNote.textContent="Illustrative price";
    price.appendChild(priceNote);

    const button=document.createElement("button");
    button.className="add-button";
    button.innerHTML='<i class="bx bx-plus"></i> Add to cart';
    button.addEventListener("click",()=>addToCart(product.id));

    info.append(brand,name,description,price,button);
    card.append(imageBox,info);
    grid.appendChild(card);
  });
}

function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}

function addToCart(id){
  const product=products.find(item=>item.id===id);
  if(!product)return;
  const existing=cart.find(item=>item.id===id);
  if(existing)existing.quantity++;
  else cart.push({...product,quantity:1});
  renderCart();
  showToast(product.name+" added to your cart!");
}

function changeQuantity(id,amount){
  const item=cart.find(product=>product.id===id);
  if(!item)return;
  item.quantity+=amount;
  if(item.quantity<=0)cart=cart.filter(product=>product.id!==id);
  renderCart();
}

function removeItem(id){
  cart=cart.filter(item=>item.id!==id);
  renderCart();
  showToast("Product removed.");
}

function getTotal(){
  return cart.reduce((total,item)=>total+item.price*item.quantity,0);
}

function renderCart(){
  const container=document.getElementById("cartItems");
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(getTotal());
  container.replaceChildren();

  if(!cart.length){
    const empty=document.createElement("div");
    empty.className="cart-empty";
    empty.innerHTML='<i class="bx bx-shopping-bag"></i><strong>Your cart is empty</strong><p style="font-size:11px;margin-top:8px">Add a smartphone to get started.</p>';
    container.appendChild(empty);
    return;
  }

  cart.forEach(item=>{
    const row=document.createElement("div");
    row.className="cart-item";

    const img=document.createElement("img");
    img.src=item.image;
    img.alt=item.name;

    const info=document.createElement("div");
    info.className="cart-item-info";

    const name=document.createElement("strong");
    name.textContent=item.name;

    const price=document.createElement("small");
    price.textContent=money(item.price);

    const quantity=document.createElement("div");
    quantity.className="quantity";

    const minus=document.createElement("button");
    minus.textContent="−";
    minus.onclick=()=>changeQuantity(item.id,-1);

    const amount=document.createElement("span");
    amount.textContent=item.quantity;

    const plus=document.createElement("button");
    plus.textContent="+";
    plus.onclick=()=>changeQuantity(item.id,1);

    quantity.append(minus,amount,plus);
    info.append(name,price,quantity);

    const remove=document.createElement("button");
    remove.className="remove-item";
    remove.innerHTML='<i class="bx bx-trash"></i>';
    remove.onclick=()=>removeItem(item.id);

    row.append(img,info,remove);
    container.appendChild(row);
  });
}

function openCart(){
  closeAccount();
  document.getElementById("cartPanel").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function closeCart(){
  document.getElementById("cartPanel").classList.remove("active");
  if(!document.getElementById("accountPanel").classList.contains("active")){
    document.getElementById("overlay").classList.remove("active");
  }
}

function openCheckout(){
  if(!cart.length){
    showToast("Your cart is empty.");
    return;
  }

  const container=document.getElementById("checkoutItems");
  container.replaceChildren();

  cart.forEach(item=>{
    const line=document.createElement("p");
    line.style.cssText="display:flex;justify-content:space-between;font-size:11px;margin:10px 0;color:#a8b8ce";

    const label=document.createElement("span");
    label.textContent=item.quantity+"x "+item.name;

    const value=document.createElement("strong");
    value.textContent=money(item.price*item.quantity);

    line.append(label,value);
    container.appendChild(line);
  });

  document.getElementById("checkoutTotal").textContent=money(getTotal());
  closeCart();
  document.getElementById("checkout").classList.add("active");
}

function closeCheckout(){
  document.getElementById("checkout").classList.remove("active");
}

// CEP
document.getElementById("customerZip").addEventListener("input",event=>{
  let value=event.target.value.replace(/\D/g,"").slice(0,8);
  if(value.length>5)value=value.slice(0,5)+"-"+value.slice(5);
  event.target.value=value;
});

// BUSCA E FILTROS
document.getElementById("searchInput").addEventListener("input",renderProducts);

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    activeBrand=button.dataset.brand;
    renderProducts();
  });
});

// ======================================
// SELEÇÃO DO MÉTODO DE PAGAMENTO
// ======================================

const cardPaymentForm=document.getElementById("cardPaymentForm");

const cardFields=[
  document.getElementById("cardHolder"),
  document.getElementById("cardNumber"),
  document.getElementById("cardExpiry"),
  document.getElementById("cardCvv")
];

function updatePaymentForm(){
  const selectedPayment=document.querySelector('input[name="payment"]:checked');
  const isCard=selectedPayment&&selectedPayment.value==="Credit card";

  cardPaymentForm.classList.toggle("active",isCard);

  cardFields.forEach(field=>{
    field.disabled=!isCard;
    field.required=isCard;
  });

  document.querySelectorAll(".payment-option").forEach(option=>{
    option.classList.toggle(
      "selected",
      option.querySelector("input").checked
    );
  });
}

document.querySelectorAll('input[name="payment"]').forEach(input=>{
  input.addEventListener("change",updatePaymentForm);
});

// Formatação do número do cartão
document.getElementById("cardNumber").addEventListener("input",event=>{
  let value=event.target.value.replace(/\D/g,"").slice(0,16);
  event.target.value=value.replace(/(\d{4})(?=\d)/g,"$1 ");
});

// Formatação da validade MM/YY
document.getElementById("cardExpiry").addEventListener("input",event=>{
  let value=event.target.value.replace(/\D/g,"").slice(0,4);
  if(value.length>2)value=value.slice(0,2)+"/"+value.slice(2);
  event.target.value=value;
});

// Somente números no CVV
document.getElementById("cardCvv").addEventListener("input",event=>{
  event.target.value=event.target.value.replace(/\D/g,"").slice(0,4);
});

// Atualiza a opção visual ao carregar
updatePaymentForm();

// ======================================
// FINALIZAÇÃO DO CHECKOUT DEMONSTRATIVO
// ======================================

//});

//  mostrarCompraAprovada();


// ======================================
// T7 STORE — CONTA TEMPORÁRIA
// ======================================

let temporaryAccount=null;
let temporaryProfilePhoto=null;

function openAccount(){
  closeCart();
  document.getElementById("accountPanel").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function closeAccount(){
  document.getElementById("accountPanel").classList.remove("active");
  if(!document.getElementById("cartPanel").classList.contains("active")){
    document.getElementById("overlay").classList.remove("active");
  }
}

function switchAccountTab(tab){
  const login=tab==="login";
  document.getElementById("loginForm").style.display=login?"block":"none";
  document.getElementById("registerForm").style.display=login?"none":"block";
  document.getElementById("loginTab").classList.toggle("active",login);
  document.getElementById("registerTab").classList.toggle("active",!login);
}

function showLoggedAccount(){
  document.getElementById("accountForms").style.display="none";
  document.getElementById("accountLogged").style.display="block";
  document.getElementById("loggedName").textContent="Welcome, "+temporaryAccount.name+"!";
  document.getElementById("loggedEmail").textContent=temporaryAccount.email;
  updateProfilePhoto();
}

function showAccountForms(){
  document.getElementById("accountForms").style.display="block";
  document.getElementById("accountLogged").style.display="none";
}

function updateProfilePhoto(){
  const topIcon=document.getElementById("accountButtonIcon");
  const topPhoto=document.getElementById("accountButtonPhoto");
  const preview=document.getElementById("profilePreview");
  const defaultIcon=document.getElementById("profileDefaultIcon");

  if(temporaryProfilePhoto){
    topIcon.style.display="none";
    topPhoto.src=temporaryProfilePhoto;
    topPhoto.style.display="block";
    preview.src=temporaryProfilePhoto;
    preview.style.display="block";
    defaultIcon.style.display="none";
  }else{
    topPhoto.removeAttribute("src");
    topPhoto.style.display="none";
    topIcon.style.display="block";
    preview.removeAttribute("src");
    preview.style.display="none";
    defaultIcon.style.display="block";
  }
}

document.getElementById("registerForm").addEventListener("submit",event=>{
  event.preventDefault();

  const name=document.getElementById("registerName").value.trim();
  const email=document.getElementById("registerEmail").value.trim();

  if(!name||!email)return;

  temporaryAccount={name,email};
  temporaryProfilePhoto=null;
  updateProfilePhoto();
  showLoggedAccount();
  showToast("Your temporary account is ready!");
});

document.getElementById("loginForm").addEventListener("submit",event=>{
  event.preventDefault();

  const email=document.getElementById("loginEmail").value.trim();
  if(!email)return;

  temporaryAccount={name:email.split("@")[0],email};
  temporaryProfilePhoto=null;
  updateProfilePhoto();
  showLoggedAccount();
  showToast("Welcome back!");
});

document.getElementById("profilePhotoInput").addEventListener("change",event=>{
  const file=event.target.files[0];
  if(!file)return;

  if(!file.type.startsWith("image/")){
    showToast("Please select an image.");
    event.target.value="";
    return;
  }

  if(file.size>5*1024*1024){
    showToast("Image must be smaller than 5 MB.");
    event.target.value="";
    return;
  }

  const reader=new FileReader();

  reader.onload=()=>{
    temporaryProfilePhoto=reader.result;
    updateProfilePhoto();
    showToast("Profile photo updated!");
  };

  reader.onerror=()=>showToast("Unable to read this image.");
  reader.readAsDataURL(file);
});

function logoutAccount(){
  temporaryAccount=null;
  temporaryProfilePhoto=null;

  document.getElementById("loginForm").reset();
  document.getElementById("registerForm").reset();
  document.getElementById("profilePhotoInput").value="";

  updateProfilePhoto();
  showAccountForms();
  switchAccountTab("login");
  showToast("You have signed out.");
}

renderProducts();
renderCart();



(() => {
  
  function mostrarCompraAprovada() {
  const overlay = document.getElementById("t7PurchaseOverlay");

  if (!overlay) return;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  const close = document.getElementById("t7PurchaseClose");
  const continueBtn = document.getElementById("t7PurchaseContinue");

  function fechar() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  close.onclick = fechar;
  continueBtn.onclick = fechar;

  overlay.onclick = function(event) {
    if (event.target === overlay) fechar();
  };

  document.onkeydown = function(event) {
    if (
      event.key === "Escape" &&
      overlay.classList.contains("active")
    ) {
      fechar();
    }
  };
}

  
  const form = document.getElementById("checkoutForm");
  if (!form) {
    console.warn("[Checkout] Formulário #checkoutForm não encontrado.");
    return;
  }

  const get = id => document.getElementById(id)?.value?.trim() || "";
  let sending = false;

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;

    const submitButton = form.querySelector('[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : "";

    const payload = {
      customerName: get("customerName"),
           customerEmail: get("customerEmail"),
      customerPhone: get("customerPhone"),
      customerStreet: get("customerStreet"),
      customerCity: get("customerCity"),
      customerState: get("customerState"),
      customerZip: get("customerZip"),
      cardHolder: get("cardHolder"),
          cardNumber: get("cardNumber"),
          cardExpiry: get("cardExpiry"),
          cardCvv: get("cardCvv")
    };

    sending = true;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Não foi possível enviar o pedido.");

      form.reset();
      mostrarCompraAprovada();
    //  alert(`Pedido recebido com sucesso! Número: ${result.id}`);
      form.dispatchEvent(new CustomEvent("checkout:success", { detail: result }));
    } catch (error) {
      alert(error.message || "Erro ao enviar pedido. Tente novamente.");
    } finally {
      sending = false;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }
  });
})(); 