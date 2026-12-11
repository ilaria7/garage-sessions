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

// Parallasse fluida officina (desktop + smartphone)
const parallaxItems = document.querySelectorAll("[data-speed]");
let ticking = false;

function updateParallax() {
  const scrollY = window.scrollY;
  parallaxItems.forEach((el) => {
    const speed = parseFloat(el.dataset.speed) || 0;
    const offset = scrollY * speed;
    const rotate = scrollY * speed * 0.18;
    el.style.transform = `translate3d(0, ${offset}px, 0) rotate(${rotate}deg)`;
  });
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  },
  { passive: true }
);

// Interazione Parete Attrezzi (Pegboard)
const toolHooks = document.querySelectorAll(".tool-hook");
const toolDetails = {
  club: document.getElementById("tool-club"),
  ride: document.getElementById("tool-ride"),
  crew: document.getElementById("tool-crew"),
};
const toolFileCode = document.getElementById("toolFileCode");
const fileLabels = {
  club: "SPEC_SHEET_01_NIGHTLIFE.LOG",
  ride: "SPEC_SHEET_02_ROAD_PUB.LOG",
  crew: "SPEC_SHEET_03_COMMUNITY.LOG",
};

toolHooks.forEach((hook) => {
  hook.addEventListener("click", () => {
    toolHooks.forEach((h) => {
      h.classList.remove("active");
      h.setAttribute("aria-selected", "false");
    });
    hook.classList.add("active");
    hook.setAttribute("aria-selected", "true");

    const selected = hook.dataset.tool;
    Object.entries(toolDetails).forEach(([key, panel]) => {
      panel.classList.toggle("active", key === selected);
    });
    if (toolFileCode && fileLabels[selected]) {
      toolFileCode.textContent = fileLabels[selected];
    }
  });
});

// Switch tab Banco Eventi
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

// Invio Ordine di Lavoro su WhatsApp
const listForm = document.getElementById("listForm");
const formStatus = document.getElementById("formStatus");
const PHONE_WA = "393342017589";

listForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const evento = document.getElementById("evento").value;
  const richiesta = document.getElementById("richiesta").value;
  const persone = document.getElementById("persone").value.trim();
  const note = document.getElementById("note").value.trim();

  if (!nome) {
    formStatus.textContent = "[ERRORE] Inserisci almeno il nome o nickname.";
    return;
  }

  let messaggio = `Ciao Garage Sessions! Nuova richiesta dal sito:\n`;
  messaggio += `• Nome: ${nome}\n`;
  messaggio += `• Richiesta: ${richiesta}\n`;
  messaggio += `• Evento: ${evento}\n`;
  messaggio += `• Persone: ${persone}`;
  if (note) {
    messaggio += `\n• Note: ${note}`;
  }

  const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(messaggio)}`;
  formStatus.textContent = "[OK] Apertura WhatsApp in corso...";
  window.open(url, "_blank", "noopener");
});
