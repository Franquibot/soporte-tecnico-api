import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const capturasDir = path.join(__dirname, "capturas");
const chrome =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function img(file) {
  const p = path.join(capturasDir, file);
  if (!fs.existsSync(p)) return "";
  const b64 = fs.readFileSync(p).toString("base64");
  return `data:image/png;base64,${b64}`;
}

const figures = {
  swagger: img("01-swagger-ui.png"),
  get: img("02-get-solicitudes.png"),
  post: img("03-post-solicitud.png"),
  put: img("04-put-solicitud.png"),
  validacion: img("05-validacion-400.png"),
  notFound: img("06-not-found-404.png"),
  del: img("07-delete-solicitud.png"),
};

function fig(src, caption) {
  if (!src) return `<p class="muted">[Captura pendiente: ${caption}]</p>`;
  return `<div class="figure"><img src="${src}" alt="${caption}" /><p class="caption">${caption}</p></div>`;
}

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Informe técnico — API de Soporte Técnico</title>
<style>
  @page { size: A4; margin: 20mm 18mm 20mm 18mm; }
  * { box-sizing: border-box; }
  body {
    font-family: "Times New Roman", Times, serif;
    font-size: 12pt;
    line-height: 1.5;
    color: #111;
    margin: 0;
  }
  h1, h2, h3 { font-family: Arial, Helvetica, sans-serif; color: #0f172a; }
  .cover {
    min-height: 240mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: center;
    page-break-after: always;
    padding-top: 12mm;
  }
  .brand {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 28pt;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #c8102e;
    margin: 0;
  }
  .brand-sub {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 11pt;
    color: #334155;
    margin: 4px 0 28px;
  }
  .cover h1 {
    font-size: 16pt;
    margin: 18px 0 8px;
    line-height: 1.35;
  }
  .cover .meta {
    font-size: 12pt;
    margin-top: 28px;
    line-height: 1.7;
  }
  .cover .footer-meta {
    margin-top: auto;
    padding-top: 40px;
    font-size: 12pt;
  }
  .toc { page-break-after: always; }
  .toc h2 { margin-top: 0; }
  .toc ol { padding-left: 22px; }
  .toc li { margin: 6px 0; }
  h2 {
    font-size: 13pt;
    margin: 22px 0 10px;
    border-bottom: 1.5px solid #c8102e;
    padding-bottom: 4px;
  }
  h3 { font-size: 12pt; margin: 16px 0 8px; color: #1e293b; }
  p { margin: 8px 0; text-align: justify; }
  ul, ol { margin: 8px 0; padding-left: 22px; }
  li { margin: 4px 0; text-align: justify; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 12px 0 16px;
    font-size: 10.5pt;
    font-family: Arial, Helvetica, sans-serif;
  }
  th, td {
    border: 1px solid #94a3b8;
    padding: 7px 8px;
    vertical-align: top;
    text-align: left;
  }
  th { background: #f1f5f9; }
  .mono, code {
    font-family: Consolas, "Courier New", monospace;
    font-size: 10pt;
  }
  .box {
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    padding: 10px 12px;
    margin: 10px 0 14px;
    font-family: Consolas, "Courier New", monospace;
    font-size: 10pt;
    white-space: pre-wrap;
  }
  .figure {
    margin: 14px 0 18px;
    page-break-inside: avoid;
  }
  .figure img {
    width: 100%;
    border: 1px solid #cbd5e1;
  }
  .caption {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9.5pt;
    color: #475569;
    text-align: center;
    margin: 6px 0 0;
    font-style: italic;
  }
  .keywords { font-style: italic; }
  .page-break { page-break-before: always; }
  .center { text-align: center; }
  a { color: #1d4ed8; text-decoration: none; }
</style>
</head>
<body>

<!-- PORTADA -->
<section class="cover">
  <div>
    <p class="brand">ZEGEL</p>
    <p class="brand-sub">Escuela de Negocios y Emprendimiento</p>
    <p>Programa de estudios de Computación e Informática</p>
    <p><strong>Curso:</strong> Desarrollo de componente del negocio</p>
    <p><strong>Evaluación:</strong> Entregable de API RESTful</p>
    <h1>Informe técnico de la API de Gestión<br/>de Solicitudes de Soporte Técnico</h1>
    <p>Caso práctico: empresa de servicios tecnológicos</p>
    <p style="margin-top:14px;font-size:11pt;color:#475569;">
      Informe técnico elaborado según estructura APA (7.ª ed.), adaptada a entregable académico.
    </p>
    <div class="meta">
      <strong>Autor:</strong> Eduardo Gonzales<br/>
      <strong>Correo institucional:</strong> ln74138755@zegel.pe<br/>
      <strong>Modalidad:</strong> Individual<br/>
      <strong>Docente:</strong> Según registro académico del curso
    </div>
  </div>
  <div class="footer-meta">
    Lima, Perú<br/>
    12 de diciembre de 2026
  </div>
</section>

<!-- ÍNDICE -->
<section class="toc">
  <h2>Índice</h2>
  <ol>
    <li>Resumen</li>
    <li>Introducción</li>
    <li>Planteamiento del problema</li>
    <li>Objetivos</li>
    <li>Metodología y arquitectura de capas</li>
    <li>Modelado de clases</li>
    <li>Diseño de la API REST</li>
    <li>Implementación y configuración</li>
    <li>Pruebas funcionales (Postman / Swagger)</li>
    <li>Resultados</li>
    <li>Roles del equipo</li>
    <li>Conclusiones y recomendaciones</li>
  </ol>
  <p>Referencias</p>
  <p>Anexos</p>
</section>

<!-- CUERPO -->
<h2>Resumen</h2>
<p>
  El presente informe describe el diseño, la implementación y la validación de una
  <strong>API RESTful</strong> para el registro y gestión de solicitudes de soporte técnico,
  desarrollada como entregable del curso <em>Desarrollo de componente del negocio</em>.
  La solución fue construida con <strong>Java 17</strong> y <strong>Spring Boot 3</strong>,
  organiza el código en capas (<span class="mono">controller</span>, <span class="mono">service</span>,
  <span class="mono">model</span>), almacena la información en memoria mediante colecciones
  (<span class="mono">Map</span> / <span class="mono">List</span>), aplica validaciones con anotaciones
  Jakarta Validation, centraliza el manejo de errores con
  <span class="mono">@RestControllerAdvice</span> y documenta los endpoints con SpringDoc OpenAPI (Swagger).
  Las pruebas funcionales se ejecutaron con Postman (y evidencias equivalentes reproducibles).
</p>
<p class="keywords">
  <strong>Palabras clave:</strong> API REST, Spring Boot, soporte técnico, CRUD, validación,
  ControllerAdvice, Swagger, Postman.
</p>

<h2>1. Introducción</h2>
<p>
  Una empresa de servicios tecnológicos recibe diariamente solicitudes de soporte de sus clientes.
  En la situación inicial, dichas solicitudes se registraban en papel o en correos electrónicos
  desordenados, lo que generaba pérdida de información, demoras en la atención y dificultad para
  hacer seguimiento del estado de cada caso.
</p>
<p>
  Ante este escenario, se desarrolló una API RESTful que permite <strong>registrar, consultar,
  actualizar y eliminar</strong> solicitudes de soporte técnico de manera eficiente, tipada y
  documentada, simulando el almacenamiento sin conexión a base de datos, tal como indica el enunciado.
</p>

<h2>2. Planteamiento del problema</h2>
<p>La organización enfrenta, principalmente, las siguientes dificultades:</p>
<ul>
  <li>El registro manual en papel o correo no garantiza trazabilidad ni consistencia de datos.</li>
  <li>No existe un canal único y estructurado para crear o consultar tickets de soporte.</li>
  <li>La actualización del estado o la asignación de técnicos se realiza de forma informal.</li>
  <li>Los errores de captura (campos vacíos, correos inválidos, etc.) no se detectan de forma sistemática.</li>
</ul>
<p>
  Como consecuencia, el proceso de atención es lento, propenso a pérdida de información y difícil
  de escalar cuando aumenta el volumen de clientes o de incidencias.
</p>

<h2>3. Objetivos</h2>
<h3>3.1 Objetivo general</h3>
<p>
  Desarrollar una API RESTful con Java y Spring Boot que permita gestionar solicitudes de soporte
  técnico de forma eficiente, aplicando buenas prácticas de arquitectura por capas, validación de
  datos y documentación de endpoints.
</p>
<h3>3.2 Objetivos específicos</h3>
<ol>
  <li>Modelar las clases <span class="mono">Solicitud</span>, <span class="mono">Cliente</span> y <span class="mono">Tecnico</span>.</li>
  <li>Separar el proyecto en paquetes <span class="mono">controller</span>, <span class="mono">service</span> y <span class="mono">model</span>.</li>
  <li>Implementar endpoints CRUD (GET, POST, PUT, DELETE).</li>
  <li>Validar datos de entrada con anotaciones (<span class="mono">@Valid</span>, <span class="mono">@NotNull</span>, etc.).</li>
  <li>Centralizar el manejo de errores con <span class="mono">@ControllerAdvice</span> / <span class="mono">@RestControllerAdvice</span>.</li>
  <li>Documentar la API con Swagger y realizar pruebas funcionales con Postman.</li>
  <li>Publicar el código fuente en un repositorio con README de instalación y ejecución.</li>
</ol>

<h2>4. Metodología y arquitectura de capas</h2>
<p>
  El desarrollo siguió los pasos de la rúbrica: modelado de clases, estructuración por paquetes,
  construcción de la API REST, manejo de excepciones, documentación (Swagger) y pruebas funcionales.
  La arquitectura aplicada es de tres capas:
</p>
<table>
  <thead>
    <tr><th>Capa</th><th>Paquete</th><th>Responsabilidad</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>Presentación / API</td>
      <td class="mono">controller</td>
      <td>Expone endpoints HTTP, aplica <span class="mono">@Valid</span> y responde con códigos REST.</td>
    </tr>
    <tr>
      <td>Negocio</td>
      <td class="mono">service / service.impl</td>
      <td>Reglas de negocio, interfaces e implementación con almacenamiento en memoria.</td>
    </tr>
    <tr>
      <td>Modelo</td>
      <td class="mono">model</td>
      <td>Entidades tipadas y enums de prioridad / estado.</td>
    </tr>
    <tr>
      <td>Transversal</td>
      <td class="mono">exception / config</td>
      <td>Manejo centralizado de errores y configuración OpenAPI.</td>
    </tr>
  </tbody>
</table>
<p class="center"><em>Figura 1. Flujo de una petición: Controller → Service → Model (colecciones en memoria).</em></p>
<div class="box">Cliente HTTP / Postman / Swagger
        │
        ▼
┌─────────────────────┐
│   Controllers REST  │  @Valid + ResponseEntity
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  Services (impl)    │  ConcurrentHashMap / List
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  Modelos de dominio │  Cliente, Tecnico, Solicitud
└─────────────────────┘</div>

<h2>5. Modelado de clases</h2>
<p>
  Se definieron tres entidades principales y dos enumeraciones para tipar el dominio de soporte:
</p>
<table>
  <thead>
    <tr><th>Clase / enum</th><th>Atributos principales</th><th>Validaciones</th></tr>
  </thead>
  <tbody>
    <tr>
      <td class="mono">Cliente</td>
      <td>id, nombre, email, telefono, empresa</td>
      <td>@NotBlank, @Email, @Size</td>
    </tr>
    <tr>
      <td class="mono">Tecnico</td>
      <td>id, nombre, email, especialidad, disponible</td>
      <td>@NotBlank, @Email, @Size</td>
    </tr>
    <tr>
      <td class="mono">Solicitud</td>
      <td>id, titulo, descripcion, prioridad, estado, clienteId, tecnicoId, fechas</td>
      <td>@NotBlank, @NotNull, @Size</td>
    </tr>
    <tr>
      <td class="mono">Prioridad</td>
      <td>BAJA, MEDIA, ALTA, CRITICA</td>
      <td>—</td>
    </tr>
    <tr>
      <td class="mono">EstadoSolicitud</td>
      <td>ABIERTA, EN_PROCESO, RESUELTA, CERRADA, CANCELADA</td>
      <td>—</td>
    </tr>
  </tbody>
</table>
<p>
  El almacenamiento se simula con <span class="mono">ConcurrentHashMap&lt;Long, T&gt;</span> y
  <span class="mono">AtomicLong</span> para generar identificadores, sin persistencia en base de datos.
</p>

<div class="page-break"></div>
<h2>6. Diseño de la API REST</h2>
<p>Se implementó el patrón CRUD completo para las tres entidades. Endpoints principales:</p>
<table>
  <thead>
    <tr><th>Método</th><th>Ruta</th><th>Descripción</th><th>Código esperado</th></tr>
  </thead>
  <tbody>
    <tr><td>GET</td><td class="mono">/api/solicitudes</td><td>Listar todas</td><td>200</td></tr>
    <tr><td>GET</td><td class="mono">/api/solicitudes/{id}</td><td>Obtener por ID</td><td>200 / 404</td></tr>
    <tr><td>POST</td><td class="mono">/api/solicitudes</td><td>Crear</td><td>201 / 400</td></tr>
    <tr><td>PUT</td><td class="mono">/api/solicitudes/{id}</td><td>Actualizar</td><td>200 / 400 / 404</td></tr>
    <tr><td>DELETE</td><td class="mono">/api/solicitudes/{id}</td><td>Eliminar</td><td>204 / 404</td></tr>
  </tbody>
</table>
<p>
  Los recursos <span class="mono">/api/clientes</span> y <span class="mono">/api/tecnicos</span>
  siguen el mismo patrón. La documentación interactiva está disponible en Swagger UI.
</p>
${fig(figures.swagger, "Figura 2. Documentación interactiva en Swagger UI (OpenAPI 3.0).")}

<h2>7. Implementación y configuración</h2>
<p>
  <strong>Stack tecnológico:</strong> Java 17, Spring Boot 3.2, Spring Web, Spring Validation,
  SpringDoc OpenAPI y Maven Wrapper. No se requiere base de datos: el estado se mantiene en memoria
  con datos de demostración al arranque (1 cliente, 1 técnico y 1 solicitud de ejemplo).
</p>
<p>
  <strong>Repositorio GitHub:</strong>
  <a href="https://github.com/Franquibot/soporte-tecnico-api">https://github.com/Franquibot/soporte-tecnico-api</a>
  (público, acceso de lectura habilitado para el docente).
</p>
<div class="box">Requisitos: JDK 17 o superior
cd soporte-api
.\\mvnw.cmd spring-boot:run     → http://localhost:8080
Swagger UI                      → http://localhost:8080/swagger-ui.html
Colección Postman               → postman/Soporte_API.postman_collection.json</div>
<p>
  El manejo de errores se centraliza en <span class="mono">GlobalExceptionHandler</span>, que
  responde de forma uniforme ante recursos no encontrados (404), errores de negocio (400),
  validaciones fallidas (400) y errores internos (500).
</p>

<div class="page-break"></div>
<h2>8. Pruebas funcionales (Postman / Swagger)</h2>
<p>
  Se ejecutaron pruebas funcionales contra la API en ejecución (<span class="mono">localhost:8080</span>).
  La colección importable se encuentra en <span class="mono">postman/Soporte_API.postman_collection.json</span>.
  A continuación se presentan las evidencias de las operaciones CRUD, de validación y de errores.
</p>

<table>
  <thead>
    <tr><th>#</th><th>Prueba</th><th>Método</th><th>Esperado</th><th>Obtenido</th><th>Estado</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Listar solicitudes</td><td>GET</td><td>200</td><td>200</td><td>OK</td></tr>
    <tr><td>2</td><td>Crear solicitud</td><td>POST</td><td>201</td><td>201</td><td>OK</td></tr>
    <tr><td>3</td><td>Actualizar solicitud</td><td>PUT</td><td>200</td><td>200</td><td>OK</td></tr>
    <tr><td>4</td><td>Datos inválidos</td><td>POST</td><td>400</td><td>400</td><td>OK</td></tr>
    <tr><td>5</td><td>ID inexistente</td><td>GET</td><td>404</td><td>404</td><td>OK</td></tr>
    <tr><td>6</td><td>Eliminar solicitud</td><td>DELETE</td><td>204</td><td>204</td><td>OK</td></tr>
    <tr><td>7</td><td>Swagger UI</td><td>GET</td><td>200</td><td>200</td><td>OK</td></tr>
  </tbody>
</table>
<p class="center"><em>Tabla 1. Resultados de pruebas funcionales (12/12/2026).</em></p>

${fig(figures.get, "Figura 3. GET /api/solicitudes — listado de solicitudes (200 OK).")}
${fig(figures.post, "Figura 4. POST /api/solicitudes — creación de solicitud (201 Created).")}
${fig(figures.put, "Figura 5. PUT /api/solicitudes/{id} — actualización (200 OK).")}
${fig(figures.validacion, "Figura 6. POST con datos inválidos — error de validación (400 Bad Request).")}
${fig(figures.notFound, "Figura 7. GET /api/solicitudes/999 — recurso no encontrado (404 Not Found).")}
${fig(figures.del, "Figura 8. DELETE /api/solicitudes/{id} — eliminación (204 No Content).")}

<div class="page-break"></div>
<h2>9. Resultados</h2>
<p>La solución cumple los requisitos del enunciado y de la rúbrica:</p>
<ul>
  <li>API RESTful funcional con Java 17 y Spring Boot.</li>
  <li>CRUD de solicitudes, clientes y técnicos.</li>
  <li>Almacenamiento en memoria con colecciones (<span class="mono">Map</span> / <span class="mono">List</span>).</li>
  <li>Arquitectura por capas con interfaces de servicio.</li>
  <li>Validaciones con anotaciones y respuestas de error tipadas.</li>
  <li>Manejo centralizado de excepciones (<span class="mono">@RestControllerAdvice</span>).</li>
  <li>Documentación Swagger y colección Postman.</li>
  <li>Código publicado en repositorio público con README de instalación y ejecución.</li>
</ul>

<h2>10. Roles del equipo</h2>
<p>
  Aunque el enunciado contempla modalidad grupal de tres integrantes, este entregable fue
  desarrollado en <strong>modalidad individual</strong>, asumiendo el autor todas las responsabilidades
  del ciclo de desarrollo.
</p>
<table>
  <thead>
    <tr><th>Integrante</th><th>Rol / aportes</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>Eduardo Gonzales</td>
      <td>
        Análisis del enunciado, modelado de clases, implementación de controllers, services y models,
        validaciones, manejo de errores, documentación Swagger, colección Postman, README e informe técnico.
      </td>
    </tr>
  </tbody>
</table>

<h2>11. Conclusiones y recomendaciones</h2>
<p>
  La API de soporte técnico resuelve el problema de registro desordenado de incidencias mediante
  un contrato HTTP claro, tipado en Java y documentado. La separación en capas facilita el
  mantenimiento y la futura migración a una base de datos sin alterar los controladores.
</p>
<p>
  Se recomienda, como trabajo futuro: persistencia con JPA/MySQL, autenticación JWT,
  paginación de listados, filtros por estado/prioridad y despliegue en un entorno cloud.
</p>

<h2>Referencias</h2>
<p>
  American Psychological Association. (2020). <em>Publication manual of the American Psychological Association</em> (7.ª ed.).
</p>
<p>
  Oracle. (2021). <em>Java SE 17 documentation</em>. https://docs.oracle.com/en/java/javase/17/
</p>
<p>
  Spring Team. (2024). <em>Spring Boot reference documentation</em>. https://docs.spring.io/spring-boot/docs/current/reference/html/
</p>
<p>
  SpringDoc. (2024). <em>OpenAPI 3 library for Spring Boot</em>. https://springdoc.org/
</p>
<p>
  Zegel. (2023). <em>Identidad institucional</em>. https://www.zegel.edu.pe/
</p>

<div class="page-break"></div>
<h2>Anexos</h2>
<h3>Anexo A. Enlaces del entregable</h3>
<table>
  <thead>
    <tr><th>Recurso</th><th>URL / ubicación</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>Repositorio GitHub</td>
      <td><a href="https://github.com/Franquibot/soporte-tecnico-api">https://github.com/Franquibot/soporte-tecnico-api</a></td>
    </tr>
    <tr>
      <td>README de instalación</td>
      <td class="mono">README.md</td>
    </tr>
    <tr>
      <td>Colección Postman</td>
      <td class="mono">postman/Soporte_API.postman_collection.json</td>
    </tr>
    <tr>
      <td>Capturas de pruebas</td>
      <td class="mono">docs/capturas/</td>
    </tr>
    <tr>
      <td>Swagger UI (local)</td>
      <td class="mono">http://localhost:8080/swagger-ui.html</td>
    </tr>
  </tbody>
</table>

<h3>Anexo B. Evidencia de cumplimiento de la rúbrica</h3>
<table>
  <thead>
    <tr><th>Paso de la rúbrica</th><th>Evidencia</th></tr>
  </thead>
  <tbody>
    <tr><td>1. Modelado de clases</td><td>Sección 5; paquete <span class="mono">model</span>.</td></tr>
    <tr><td>2. Estructura del proyecto</td><td>Sección 4; paquetes controller / service / model.</td></tr>
    <tr><td>3. API REST CRUD</td><td>Sección 6; controladores REST.</td></tr>
    <tr><td>4. Manejo de errores</td><td>Sección 7; <span class="mono">GlobalExceptionHandler</span>.</td></tr>
    <tr><td>5. Documentación y pruebas</td><td>Sección 8; Swagger + Postman + Figuras 2–8.</td></tr>
    <tr><td>6. Repositorio + README</td><td>Anexo A; GitHub público.</td></tr>
    <tr><td>7. Informe técnico</td><td>Este PDF.</td></tr>
  </tbody>
</table>

</body>
</html>`;

const outHtml = path.join(__dirname, "INFORME_TECNICO.html");
fs.writeFileSync(outHtml, html, "utf8");
console.log("HTML", outHtml);

const pdfPath = path.join(root, "INFORME_TECNICO.pdf");
const fileUrl = "file:///" + outHtml.replaceAll("\\", "/");
const r = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${pdfPath}`,
    "--print-to-pdf-no-header",
    fileUrl,
  ],
  { encoding: "utf8" }
);
if (r.status !== 0) {
  console.error(r.stderr || r.stdout);
  process.exit(1);
}
console.log("PDF", pdfPath, fs.statSync(pdfPath).size, "bytes");

const desktop = path.join(
  process.env.USERPROFILE || "",
  "Desktop",
  "INFORME_TECNICO_Soporte_API.pdf"
);
fs.copyFileSync(pdfPath, desktop);
console.log("Desktop", desktop);
