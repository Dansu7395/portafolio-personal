(() => {
  "use strict";

  const form = document.querySelector("#opinion-form");
  const list = document.querySelector("#opinion-list");
  const feedback = document.querySelector("#opinion-feedback");
  const storageKey = "jdev-opiniones";

  // Verifica que existan los elementos necesarios en el HTML.
  if (!form || !list || !feedback) return;

  // Recupera las opiniones guardadas en el navegador.
  function loadOpinions() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  // Crea una tarjeta para mostrar una opinión.
  function createOpinionCard(opinion) {
    const article = document.createElement("article");
    article.className = "testimonial";

    const message = document.createElement("p");
    message.textContent = `“${opinion.mensaje || ""}”`;

    const author = document.createElement("strong");
    author.textContent = opinion.nombre || "Usuario";

    const relation = document.createElement("span");
    relation.textContent = opinion.relacion || "";

    article.append(message, author, relation);

    if (opinion.contexto) {
      const context = document.createElement("span");
      context.textContent = opinion.contexto;
      article.append(context);
    }

    return article;
  }

  // Carga las opiniones guardadas.
  // IMPORTANTE: no se utiliza replaceChildren(),
  // para conservar las opiniones demostrativas del HTML.
  loadOpinions().forEach((opinion) => {
    list.append(createOpinionCard(opinion));
  });

  // Evento para enviar una nueva opinión.
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const opinion = {
      nombre: String(data.get("nombre") || "").trim(),
      relacion: String(data.get("relacion") || "").trim(),
      contexto: String(data.get("contexto") || "").trim(),
      mensaje: String(data.get("mensaje") || "").trim()
    };

    // Validación de campos obligatorios.
    if (!opinion.nombre || !opinion.relacion || !opinion.mensaje) {
      feedback.textContent = "Completa tu nombre, relación y opinión.";
      return;
    }

    try {
      const opinions = loadOpinions();

      // Guarda la nueva opinión al principio de la lista.
      opinions.unshift(opinion);

      // Conserva como máximo 30 opiniones.
      localStorage.setItem(
        storageKey,
        JSON.stringify(opinions.slice(0, 30))
      );

      // Agrega la tarjeta sin eliminar las opiniones existentes.
      list.prepend(createOpinionCard(opinion));

      form.reset();

      feedback.textContent =
        "¡Gracias! Tu opinión se agregó correctamente.";

    } catch {
      feedback.textContent =
        "No fue posible guardar la opinión en este navegador.";
    }
  });
})();