(() => {
  "use strict";

  // Menú de navegación adaptable.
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

  // Actualizar automáticamente el año del pie de página.
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Validación y preparación del formulario de contacto.
  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    const feedback = document.querySelector("#form-feedback");

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Ejecuta las validaciones HTML: required, type, minlength, pattern, etc.
      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);

      const nombre = String(formData.get("nombre") || "").trim();
      const apellidos = String(formData.get("apellidos") || "").trim();
      const email = String(formData.get("correo") || "").trim();
      const telefono = String(formData.get("telefono") || "").trim();
      const descripcion = String(formData.get("descripcion") || "").trim();

      // Validaciones adicionales para evitar campos con solo espacios.
      if (nombre.length < 3 || apellidos.length < 3) {
        if (feedback) {
          feedback.textContent = "El nombre y los apellidos deben tener al menos 3 caracteres.";
        }
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        if (feedback) feedback.textContent = "Ingresa una dirección de correo válida.";
        return;
      }

      if (telefono && !/^[+0-9() -]{7,20}$/.test(telefono)) {
        if (feedback) feedback.textContent = "Ingresa un número de teléfono válido.";
        return;
      }

      if (descripcion.length < 10) {
        if (feedback) {
          feedback.textContent = "La descripción debe tener al menos 10 caracteres.";
        }
        return;
      }

      const name = `${nombre} ${apellidos}`;
      const subject = encodeURIComponent(`Contacto desde el portafolio de ${name}`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\nTeléfono: ${telefono || "No indicado"}\n\nProyecto:\n${descripcion}`
      );

      if (feedback) {
        feedback.textContent =
          "Se abrirá tu aplicación de correo. Revisa el mensaje y pulsa Enviar para completar el envío.";
      }

      // mailto abre el cliente de correo con el destinatario, no envía el mensaje automáticamente.
      window.location.href = `mailto:jesussuescun14@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();