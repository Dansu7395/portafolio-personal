(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
        menuButton.textContent = "☰";
      });
    });
  }

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);
      const name = `${formData.get("nombre")} ${formData.get("apellidos")}`.trim();
      const email = String(formData.get("correo") || "").trim();
      const phone = String(formData.get("telefono") || "").trim();
      const description = String(formData.get("descripcion") || "").trim();

      const subject = encodeURIComponent(`Contacto desde el portafolio de ${name}`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\nTeléfono: ${phone || "No indicado"}\n\nProyecto:\n${description}`
      );

      const feedback = document.querySelector("#form-feedback");
      if (feedback) feedback.textContent = "Se abrirá tu aplicación de correo para completar el envío.";

      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    });
  }
})();
