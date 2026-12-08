(() => {
  "use strict";

  const projects = [
    {
      id: 1,
      title: "SISTEMA ACADÉMICO",
      category: "desktop",
      categoryLabel: "Aplicación de escritorio",
      summary: "Aplicación Java de escritorio estructurada con el patrón Modelo-Vista-Controlador y conexión a base de datos.",
      description: "Proyecto desarrollado con Java y JavaFX, utilizando Maven para la gestión del proyecto y una arquitectura MVC para organizar la interfaz, la lógica y el acceso a los datos.",
      technologies: ["Java", "JavaFX", "Maven", "MVC", "MySQL"],
      repository: "https://github.com/Dansu7395/maven-javafx-mvc-bd",
      image: "../assets/img/proyectos/javafx.png",
    },
    {
      id: 2,
      title: "CHECKER CC AMAZON",
      category: "web",
      categoryLabel: "Desarrollo web",
      summary: "Aplicación web desarrollada para verificar el estado de tarjetas, integrando tecnologías frontend y backend mediante una arquitectura contenerizada con Docker.",
      description: "Proyecto web desarrollado con HTML, CSS, JavaScript y PHP que funciona como verificador de tarjetas de crédito y débito mediante la simulación automatizada del flujo de suscripción a Prime Video. Cuenta con una interfaz para gestionar consultas, procesamiento de solicitudes en el backend de Amazon y persistencia de datos con MongoDB. Su despliegue se realiza en contenedores Docker",
      technologies: ["HTML", "JavaScript", "PHP", "Docker", "MongoDB"],
      repository: "https://github.com/Dansu7395/checker-cc-amazon",
      image: "../assets/img/proyectos/checker-cc-amazon.png",
    },
    {
      id: 3,
      title: "GESTIÓN DE USUARIOS",
      category: "backend",
      categoryLabel: "Backend / API REST",
      summary: "Servicio backend para gestionar usuarios mediante una API REST.",
      description: "API REST desarrollada con Java y Spring Boot. El proyecto utiliza Spring Data JPA y MySQL para la persistencia, además de Spring Security y JWT para los mecanismos de seguridad y autenticación.",
      technologies: ["Java 17", "Spring Boot", "Maven", "Spring Security", "JWT", "Spring Data JPA", "MySQL"],
      repository: "https://github.com/Dansu7395/gestion-de-usuarios-api-rest-springboot",
      image: "../assets/img/proyectos/springboot.png",
    },
    {
      id: 4,
      title: "BOT DE TELEGRAM",
      category: "systems",
      categoryLabel: "Infraestructura",
      summary: "Bot de Telegram desarrollado en Python, contenerizado con Docker y desplegado en un servidor Linux.",
      description: "Aplicación desarrollada en Python que interactúa con los usuarios mediante comandos de Telegram. Incluye funciones para consultar información del servidor, como su dirección IP pública y el User-Agent, además de mostrar información del entorno de ejecución. El proyecto se prepara y ejecuta mediante Docker y Docker Compose, y se despliega en un servidor Linux.",
      technologies: ["Python", "Telegram Bot API", "Docker", "Docker Compose", "Linux", "AWS"],
      repository: "https://github.com/Dansu7395/telegram-bot-docker",
      image: "../assets/img/proyectos/telegram-bot-docker.png",
    },
    {
      id: 5,
      title: "PORTAFOLIO PERSONAL",
      category: "web",
      categoryLabel: "Desarrollo web",
      summary: "Sitio web personal para presentar perfil, habilidades, proyectos y medios de contacto.",
      description: "Sitio web desarrollado con HTML semántico, CSS y JavaScript. Incluye navegación entre páginas, filtros de proyectos y formularios demostrativos.",
      technologies: ["HTML", "CSS", "JavaScript"],
      repository: "https://github.com/Dansu7395/portafolio-personal",
      image: "../assets/img/proyectos/portafolio.png",
    },
  ];

  let loadedProjects = [];

  const grid = document.querySelector("#project-grid");
  const categoryFilter = document.querySelector("#filter-category");
  const searchInput = document.querySelector("#search-project");
  const clearButton = document.querySelector("#clear-filters");
  const count = document.querySelector("#results-count");
  const pagination = document.querySelector("#pagination");
  const sidebar = document.querySelector("#project-sidebar");
  const backdrop = document.querySelector("#sidebar-backdrop");
  const closeButton = document.querySelector("#close-sidebar");
  const detail = document.querySelector("#project-detail");
  const sidebarTitle = document.querySelector("#sidebar-title");

  const pageSize = 3;
  let currentPage = 1;

  function filteredProjects() {
    const category = categoryFilter.value;
    const search = searchInput.value.trim().toLowerCase();

    return loadedProjects.filter((project) => {
      const matchesCategory = category === "all" || project.category === category;
      const searchableText = [
        project.title,
        project.summary,
        project.categoryLabel,
        ...project.technologies
      ].join(" ").toLowerCase();

      return matchesCategory && searchableText.includes(search);
    });
  }

  function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card";

    const visual = document.createElement("div");
    visual.className = "project-card-top";

    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = `Imagen representativa del proyecto ${project.title}`;
      visual.append(image);
    } else {
      visual.textContent = project.symbol;
      visual.setAttribute("aria-hidden", "true");
    }

    const body = document.createElement("div");
    body.className = "project-card-body";

    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.categoryLabel;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.textContent = project.summary;

    const meta = document.createElement("div");
    meta.className = "project-meta";
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      meta.append(tag);
    });

    const button = document.createElement("button");
    button.className = "text-button";
    button.type = "button";
    button.textContent = "Ver detalles ↗";
    button.addEventListener("click", () => openDetails(project));

    body.append(category, title, summary, meta, button);
    article.append(visual, body);
    return article;
  }

  function renderPagination(totalPages) {
    pagination.replaceChildren();
    if (totalPages <= 1) return;

    for (let page = 1; page <= totalPages; page += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `page-button${page === currentPage ? " active" : ""}`;
      button.textContent = String(page);
      button.setAttribute("aria-label", `Ir a la página ${page}`);
      button.setAttribute("aria-current", page === currentPage ? "page" : "false");
      button.addEventListener("click", () => {
        currentPage = page;
        render();
      });
      pagination.append(button);
    }
  }

  function render() {
    const results = filteredProjects();
    const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * pageSize;
    const visible = results.slice(start, start + pageSize);

    grid.replaceChildren();

    if (!visible.length) {
      const empty = document.createElement("p");
      empty.className = "empty-message";
      empty.textContent = "No se encontraron proyectos con esos filtros.";
      grid.append(empty);
    } else {
      visible.forEach((project) => grid.append(createProjectCard(project)));
    }

    count.textContent = `${results.length} proyecto${results.length === 1 ? "" : "s"} encontrado${results.length === 1 ? "" : "s"}`;
    renderPagination(totalPages);
  }


  function openDetails(project) {
    sidebarTitle.textContent = project.title;
    detail.replaceChildren();

    const visual = document.createElement("div");
    visual.className = "detail-visual";

    if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = `Imagen representativa del proyecto ${project.title}`;
        visual.append(image);
    } else {
        visual.textContent = project.symbol;
        visual.setAttribute("aria-hidden", "true");
    }

    const list = document.createElement("dl");
    list.className = "detail-list";

    // Descripción
    const descriptionItem = document.createElement("div");
    descriptionItem.className = "detail-item";
    descriptionItem.style.gridColumn = "1 / -1";

    const descriptionTerm = document.createElement("dt");
    descriptionTerm.textContent = "Descripción";

    const descriptionDefinition = document.createElement("dd");
    descriptionDefinition.textContent = project.description;

    descriptionItem.append(descriptionTerm, descriptionDefinition);
    list.append(descriptionItem);

    // Categoría
    const categoryItem = document.createElement("div");
    categoryItem.className = "detail-item";

    const categoryTerm = document.createElement("dt");
    categoryTerm.textContent = "Categoría";

    const categoryDefinition = document.createElement("dd");
    categoryDefinition.textContent = project.categoryLabel;

    categoryItem.append(categoryTerm, categoryDefinition);
    list.append(categoryItem);

    // Repositorio GitHub
    const repositoryItem = document.createElement("div");
    repositoryItem.className = "detail-item";

    const repositoryTerm = document.createElement("dt");
    repositoryTerm.textContent = "Repositorio GitHub";

    const repositoryDefinition = document.createElement("dd");

    if (project.repository) {
        const repositoryLink = document.createElement("a");
        repositoryLink.href = project.repository;
        repositoryLink.textContent = "Ver repositorio ↗";
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";
        repositoryLink.className = "repository-link";

        repositoryDefinition.append(repositoryLink);
    } else {
        repositoryDefinition.textContent = "Próximamente";
    }

    repositoryItem.append(repositoryTerm, repositoryDefinition);
    list.append(repositoryItem);

    // Tecnologías
    const technologiesItem = document.createElement("div");
    technologiesItem.className = "detail-item";

    const technologiesTerm = document.createElement("dt");
    technologiesTerm.textContent = "Tecnologías";

    const technologiesDefinition = document.createElement("dd");
    technologiesDefinition.textContent = project.technologies.join(", ");

    technologiesItem.append(technologiesTerm, technologiesDefinition);
    list.append(technologiesItem);

    // Agregar contenido al panel
    detail.append(visual, list);

    sidebar.classList.add("open");
    backdrop.classList.add("open");
    sidebar.setAttribute("aria-hidden", "false");

    closeButton.focus();
  }


  function closeDetails() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
    sidebar.setAttribute("aria-hidden", "true");
  }

  categoryFilter.addEventListener("change", () => {
    currentPage = 1;
    render();
  });

  searchInput.addEventListener("input", () => {
    currentPage = 1;
    render();
  });

  clearButton.addEventListener("click", () => {
    categoryFilter.value = "all";
    searchInput.value = "";
    currentPage = 1;
    render();
  });

  closeButton.addEventListener("click", closeDetails);
  backdrop.addEventListener("click", closeDetails);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDetails();
  });

  // Simula una carga asíncrona de los proyectos mediante una Promesa.
  function loadProjects() {
    return new Promise((resolve) => {
      resolve(projects);
    });
  }

  loadProjects()
    .then((data) => {
      loadedProjects = data;
      render();
    })
    .catch((error) => {
      console.error("Error al cargar los proyectos:", error);
      grid.replaceChildren();

      const message = document.createElement("p");
      message.className = "empty-message";
      message.textContent = "No fue posible cargar los proyectos. Intenta nuevamente.";
      grid.append(message);
      count.textContent = "Error al cargar los proyectos";
    });
})();