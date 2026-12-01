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

// Envio em segundo plano pelo AJAX oficial do FormSubmit: o visitante permanece no site.
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.innerHTML : "";
    const formData = new FormData(contactForm);
    const payload = {
      name: formData.get("name"),
      company: formData.get("company") || "Não informado",
      email: formData.get("email"),
      challenge: formData.get("challenge"),
      _subject: "Novo contato pelo site da ATLAS.IA",
      _template: "table",
      _honey: formData.get("_honey") || ""
    };

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
    }
    formNote.textContent = "Enviando sua mensagem com segurança...";

    try {
      const response = await fetch("https://formsubmit.co/ajax/igor.seferino@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok || result.success !== "true" && result.success !== true) {
        throw new Error(result.message || "O serviço não confirmou o recebimento.");
      }

      formNote.textContent = "Mensagem enviada! Obrigado pelo contato. A equipe ATLAS.IA recebeu sua solicitação.";
      contactForm.reset();
    } catch (error) {
      console.error("Falha ao enviar formulário ATLAS.IA:", error);
      formNote.textContent = "Não foi possível confirmar o envio agora. Tente novamente em instantes ou entre em contato diretamente pelo e-mail da ATLAS.IA.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });
}
