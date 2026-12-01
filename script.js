[Reading 72 lines from start (total: 72 lines, 0 remaining)]

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

// Scroll reveal respeita a preferência do sistema por movimento reduzido.
const revealTargets = document.querySelectorAll(
  ".problem-card, .service-card, .industry-item, .method-steps article, .tech-principles > div, .about-mark, .about-copy"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Sem endereço comercial configurado, o formulário prepara um rascunho local
// para o visitante escolher o destinatário. Nenhum dado é enviado a um servidor.
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = "Conversa com a ATLAS.IA";
    const body = [
      "Olá, equipe ATLAS.IA!",
      "",
      "Gostaria de conversar sobre uma oportunidade.",
      "",
      "Nome: " + formData.get("name"),
      "Empresa: " + (formData.get("company") || "Não informado"),
      "E-mail: " + formData.get("email"),
      "",
      "Desafio:",
      formData.get("challenge")
    ].join("\n");

    window.location.href = "mailto:?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    formNote.textContent = "Rascunho preparado no seu aplicativo de e-mail. Escolha o destinatário oficial da ATLAS.IA antes de enviar.";
  });
}