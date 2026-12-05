(() => {
  "use strict";

  const form = document.querySelector("#opinion-form");
  const list = document.querySelector("#opinion-list");
  const feedback = document.querySelector("#opinion-feedback");

  const storageKey = "jdev-opiniones";

  if (!form || !list || !feedback) return;

  // Recuperar las opiniones guardadas en este navegador.
  function loadOpinions() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  // Crear una tarjeta mediante el DOM.
  function createOpinionCard(opinion) {
    const article = document.createElement("article");
    article.className = "testimonial";

    const message = document.createElement("p");
    message.textContent = `“${opinion.mensaje}”`;

    const author = document.createElement("strong");
    author.textContent = opinion.nombre;

    const relation = document.createElement("span");
    relation.textContent = opinion.relacion;

    article.append(message, author, relation);

    if (opinion.contexto) {
      const context = document.createElement("span");
      context.textContent = opinion.contexto;
      article.append(context);
    }

    return article;
  }

  // Mostrar únicamente las opiniones recuperadas de localStorage.
  function renderOpinions() {
    list.replaceChildren();

    loadOpinions().forEach((opinion) => {
      if (
        opinion &&
        typeof opinion.nombre === "string" &&
        typeof opinion.relacion === "string" &&
        typeof opinion.mensaje === "string"
      ) {
        list.append(createOpinionCard(opinion));
      }
    });
  }

  // Guardar una opinión nueva.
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

    // Validaciones adicionales de contenido.
    if (
      opinion.nombre.length < 3 ||
      opinion.relacion.length < 3 ||
      opinion.mensaje.length < 10
    ) {
      feedback.textContent =
        "El nombre y la relación requieren al menos 3 caracteres y la opinión 10 caracteres.";
      return;
    }

    try {
      const opinions = loadOpinions();

      // La opinión más reciente aparece primero.
      opinions.unshift(opinion);

      // Limitar el almacenamiento a 30 opiniones.
      localStorage.setItem(
        storageKey,
        JSON.stringify(opinions.slice(0, 30))
      );

      form.reset();
      feedback.textContent = "¡Gracias! Tu opinión se guardó correctamente.";

      renderOpinions();
    } catch {
      feedback.textContent =
        "No fue posible guardar la opinión en este navegador.";
    }
  });

  // Cargar las opiniones al entrar a la página.
  renderOpinions();
})();