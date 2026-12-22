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
      customerZip: get("customerZip")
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
      alert(`Pedido recebido com sucesso! Número: ${result.id}`);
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
