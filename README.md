# JDev. — Portafolio personal

Portafolio web personal desarrollado con **HTML5 semántico, CSS3 y JavaScript**. Presenta el perfil, la formación e intereses, proyectos, propuesta de valor, tecnologías conocidas y medios de contacto.

> **Estado del proyecto:** versión académica final de portafolio personal. Los formularios funcionan en el navegador; no utilizan un servidor backend ni una base de datos.

## 1. Descripción de las vistas

### 1.1 Inicio — `index.html`

Es la página principal y punto de entrada del portafolio. Contiene:

- **Navegación principal:** marca JDev. y enlaces a Presentación, Proyectos, Propuesta de valor y Contacto.
- **Presentación (hero):** saludo, perfil, descripción breve, enlaces de navegación e imagen de perfil.
- **Biografía:** tres tarjetas que presentan la formación, los intereses tecnológicos y el enfoque práctico.
- **Contacto:** texto introductorio, enlaces a GitHub, LinkedIn, Instagram y Facebook, y formulario con nombre, apellidos, correo, teléfono y descripción del proyecto.
- **Opiniones:** formulario para registrar comentarios y sección donde se muestran las opiniones guardadas en el navegador.
- **Pie de página:** marca, descripción del portafolio y año actualizado mediante JavaScript.

### 1.2 Proyectos — `vistas/proyectos.html`

Presenta el catálogo de proyectos mediante tarjetas generadas dinámicamente con JavaScript. Contiene:

- **Introducción:** título y texto contextual del catálogo.
- **Filtros:** selector de categoría, campo de búsqueda y botón para limpiar los filtros.
- **Resultados:** contador de proyectos encontrados.
- **Tarjetas:** imagen representativa, categoría, título, resumen, tecnologías y acción «Ver detalles».
- **Panel lateral de detalle:** imagen, descripción, categoría, enlace al repositorio de GitHub cuando está disponible y tecnologías utilizadas.
- **Paginación:** controles que se muestran cuando los resultados ocupan más de una página.
- **Pie de página.**

Los cinco proyectos incluidos actualmente son: Sistema Académico, Checker CC Amazon, Gestión de Usuarios, Bot de Telegram y Portafolio Personal.

Las categorías disponibles son Desarrollo web, Aplicación de escritorio, Backend / API REST e Infraestructura.

### 1.3 Propuesta de valor — `vistas/propuesta.html`

Explica el enfoque de trabajo y las áreas en las que se aplican los conocimientos. Contiene:

- **Presentación de la propuesta:** mensaje principal y acceso a la sección de contacto.
- **Qué puedo aportar:** elementos relacionados con desarrollo web, automatización, organización técnica y aprendizaje continuo.
- **Proceso de trabajo:** etapas para comprender, planificar, construir y mejorar una solución.
- **Herramientas y conocimientos:** tabla semántica que organiza tecnologías por áreas: desarrollo frontend, desarrollo backend, bases de datos e infraestructura.
- **Pie de página.**

## 2. Requerimientos por vista

### 2.1 Inicio

| Código | Requerimiento |
|---|---|
| RF-I01 | Mostrar la navegación principal y permitir acceder a las demás vistas y secciones. |
| RF-I02 | Presentar el perfil, la descripción y la imagen del titular del portafolio. |
| RF-I03 | Mostrar la información biográfica organizada en tarjetas. |
| RF-I04 | Permitir diligenciar el formulario de contacto con los campos definidos en la interfaz. |
| RF-I05 | Validar los campos obligatorios y el formato del correo mediante las validaciones del navegador y comprobaciones adicionales en JavaScript. |
| RF-I06 | Preparar un mensaje de correo con los datos ingresados y abrir el cliente de correo mediante `mailto:`. |
| RF-I07 | Permitir registrar opiniones con nombre, relación, contexto opcional y mensaje. |
| RF-I08 | Guardar las opiniones en `localStorage` del navegador y mostrarlas en tarjetas. |

### 2.2 Proyectos

| Código | Requerimiento |
|---|---|
| RF-P01 | Mostrar el catálogo de proyectos definido en el arreglo de datos de JavaScript. |
| RF-P02 | Mostrar para cada proyecto su categoría, título, resumen y tecnologías. |
| RF-P03 | Permitir filtrar proyectos por categoría. |
| RF-P04 | Permitir buscar proyectos por texto en título, resumen, categoría y tecnologías. |
| RF-P05 | Permitir restablecer los filtros y el campo de búsqueda. |
| RF-P06 | Mostrar el número de proyectos que coinciden con los criterios. |
| RF-P07 | Permitir abrir un panel lateral con el detalle del proyecto seleccionado. |
| RF-P08 | Mostrar el enlace al repositorio cuando el proyecto tenga una URL registrada. |
| RF-P09 | Permitir cerrar el panel mediante el botón de cierre, el fondo superpuesto o la tecla Escape. |
| RF-P10 | Mostrar controles de paginación cuando existan varias páginas de resultados. |
| RF-P11 | Cargar los datos mediante una función que retorna una Promesa y gestionar posibles errores con `catch()`. |

### 2.3 Propuesta de valor

| Código | Requerimiento |
|---|---|
| RF-V01 | Presentar el propósito y enfoque de la propuesta de valor. |
| RF-V02 | Mostrar las áreas de aporte mediante una lista de servicios. |
| RF-V03 | Describir el proceso de trabajo. |
| RF-V04 | Mostrar una tabla semántica de áreas y tecnologías relacionadas. |
| RF-V05 | Permitir navegar desde la propuesta hacia el formulario de contacto. |

### Requerimientos generales

- **RG-01:** utilizar HTML semántico para estructurar encabezado, navegación, contenido principal, secciones, formularios, artículos, tabla y pie de página.
- **RG-02:** mantener hojas CSS separadas por vista y una hoja común para estilos compartidos.
- **RG-03:** utilizar JavaScript para gestionar interacciones, eventos y actualización del DOM.
- **RG-04:** identificar los campos de formulario mediante etiquetas asociadas a sus controles.
- **RG-05:** proporcionar textos alternativos para imágenes informativas y etiquetas accesibles para controles interactivos.

## 3. Características de las partes del sistema

| Parte | Archivos | Características |
|---|---|---|
| Estructura de páginas | `index.html`, `vistas/proyectos.html`, `vistas/propuesta.html` | Estructura semántica, navegación entre vistas y contenido organizado por secciones. |
| Estilos compartidos | `css/base.css` | Variables de color, estilos base, navegación, botones, formularios, contenedores y pie de página. |
| Estilos de Presentación | `css/index.css` | Presentación, biografía, formulario de contacto y opiniones. |
| Estilos de Proyectos | `css/proyectos.css` | Filtros, tarjetas, resultados, paginación y panel lateral. |
| Estilos de Propuesta | `css/propuesta.css` | Secciones de servicios, proceso y tabla de conocimientos. |
| Interacciones generales | `js/index.js` | Menú de navegación, actualización del año, validación y preparación del correo de contacto. |
| Opiniones | `js/opiniones.js` | Validación del formulario, creación de tarjetas y almacenamiento local mediante `localStorage`. |
| Catálogo | `js/proyectos.js` | Arreglo de proyectos, creación de tarjetas, filtros, búsqueda, paginación, panel de detalles y carga mediante Promesa. |
| Recursos gráficos | `assets/img/` | Imagen de perfil e imágenes representativas de los proyectos. |
| Documentación | `docs/Maquetacion_del_sistema.pdf` | Documento de maquetación del sistema. |

## 4. Procedimiento para poner en funcionamiento el proyecto

### Requisitos

- Navegador web actualizado (Chrome, Edge, Firefox u otro compatible).
- Editor de código, por ejemplo Visual Studio Code.
- Extensión Live Server (recomendada para ejecutar el sitio localmente).

No se requiere instalar Node.js, PHP, un servidor backend, una base de datos ni dependencias de terceros para esta versión.

### Ejecución con Visual Studio Code

1. Descargar o clonar el repositorio público.
2. Extraer el proyecto si se descargó como ZIP.
3. Abrir la carpeta raíz `JDev_Portafolio` en Visual Studio Code.
4. Instalar la extensión **Live Server**, si todavía no está instalada.
5. Abrir `index.html`.
6. Hacer clic derecho y seleccionar **Open with Live Server**.
7. Navegar por las vistas Presentación, Proyectos y Propuesta de valor desde el menú principal.

También es posible abrir `index.html` directamente en un navegador. Live Server es la opción recomendada durante el desarrollo.

### Estructura de carpetas

```text
JDev_Portafolio/
├── index.html
├── vistas/
│   ├── proyectos.html
│   └── propuesta.html
├── css/
│   ├── base.css
│   ├── index.css
│   ├── proyectos.css
│   └── propuesta.css
├── js/
│   ├── index.js
│   ├── opiniones.js
│   └── proyectos.js
├── assets/
│   └── img/
│       ├── perfil.png
│       └── proyectos/
│           ├── checker-cc-amazon.png
│           ├── javafx.png
│           ├── portafolio.png
│           ├── springboot.png
│           └── telegram-bot-docker.png
└── docs/
    └── Maquetacion_del_sistema.pdf
```

## 5. Consideraciones y alcance actual

- **Formulario de contacto:** no envía datos a un servidor. Después de validar la información, construye un enlace `mailto:` dirigido al correo configurado para abrir la aplicación de correo del dispositivo. El usuario debe revisar y enviar el mensaje desde esa aplicación.
- **Opiniones:** se guardan en `localStorage`; por tanto, solo están disponibles en el navegador y dispositivo donde se registran. No existe una base de datos compartida ni moderación centralizada. Se conservan como máximo 30 opiniones en el almacenamiento local.
- **Carga de proyectos:** la función `loadProjects()` devuelve una Promesa que resuelve con el arreglo local de proyectos. Es una demostración del uso de Promesas, no una consulta a una API o base de datos.
- **Repositorios:** el panel de detalles muestra un enlace a GitHub cuando el proyecto tiene una URL registrada.
- **Paginación:** está implementada para mostrar controles cuando los resultados superan el tamaño de página configurado.

## 6. Tecnologías utilizadas

- **HTML5:** estructura semántica y formularios.
- **CSS3:** estilos, distribución de componentes y presentación visual.
- **JavaScript:** manipulación del DOM, eventos, arreglos, objetos, funciones, validaciones, Promesas y `localStorage`.
- **Google Fonts — DM Sans:** tipografía externa que requiere conexión a Internet para cargarse.

---

**Proyecto académico — JDev.**