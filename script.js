// Menu no celular
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Copiar o código PIX
const pix = document.querySelector("[data-pix]");
pix.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pix.dataset.pix);
    pix.textContent = "Código copiado!";
  } catch {
    prompt("Copie o código PIX:", pix.dataset.pix);
  }
  setTimeout(() => { pix.textContent = "Copiar código PIX"; }, 3000);
});
