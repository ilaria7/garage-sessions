// Anno automatico nel footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

burgerBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Switch tab Next Events / Passati
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = {
  next: document.getElementById("panel-next"),
  past: document.getElementById("panel-past"),
};

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const target = btn.dataset.tab;
    Object.entries(panels).forEach(([key, panel]) => {
      panel.classList.toggle("active", key === target);
    });
  });
});

// Invio richiesta lista / info su WhatsApp
const listForm = document.getElementById("listForm");
const formStatus = document.getElementById("formStatus");
const PHONE_WA = "393342017589";

listForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const persone = document.getElementById("persone").value.trim();
  const evento = document.getElementById("evento").value;
  const note = document.getElementById("note").value.trim();

  if (!nome) {
    formStatus.textContent = "Inserisci almeno il nome o nickname.";
    return;
  }

  let messaggio = `Ciao Garage Sessions! Vorrei mettermi in lista / chiedere info:\n`;
  messaggio += `• Nome: ${nome}\n`;
  messaggio += `• Persone: ${persone}\n`;
  messaggio += `• Evento/Richiesta: ${evento}`;
  if (note) {
    messaggio += `\n• Note: ${note}`;
  }

  const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(messaggio)}`;
  formStatus.textContent = "Apertura di WhatsApp in corso...";
  window.open(url, "_blank", "noopener");
});
