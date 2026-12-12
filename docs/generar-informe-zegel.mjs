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
  return `data:image/png;base64,${fs.readFileSync(p).toString("base64")}`;
}

function fig(src, caption) {
  if (!src) return "";
  return `<div class="figure"><img src="${src}" alt="" /><p class="caption">${caption}</p></div>`;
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

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Informe técnico — API de Soporte Técnico</title>
<style>
  @page { size: A4; margin: 18mm 16mm; }
  body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.45; color: #111; margin: 0; }
  h1, h2 { font-family: Arial, Helvetica, sans-serif; }
  .cover { text-align: center; page-break-after: always; padding-top: 18mm; min-height: 230mm; display: flex; flex-direction: column; justify-content: space-between; }
  .brand { font-family: Arial, Helvetica, sans-serif; font-size: 26pt; font-weight: 800; letter-spacing: .06em; color: #c8102e; margin: 0; }
  .brand-sub { font-family: Arial, Helvetica, sans-serif; font-size: 11pt; color: #334155; margin: 4px 0 24px; }
  .cover h1 { font-size: 15pt; margin: 20px 0 10px; line-height: 1.35; }
  .meta { margin-top: 28px; line-height: 1.7; font-size: 12pt; }
  .footer-meta { padding-top: 40px; }
  h2 { font-size: 13pt; margin: 20px 0 8px; border-bottom: 1.5px solid #c8102e; padding-bottom: 3px; }
  p { margin: 7px 0; text-align: justify; }
  ul { margin: 6px 0; padding-left: 20px; }
  li { margin: 3px 0; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 10.5pt; font-family: Arial, Helvetica, sans-serif; }
  th, td { border: 1px solid #94a3b8; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #f1f5f9; }
  .mono { font-family: Consolas, "Courier New", monospace; font-size: 10pt; }
  .figure { margin: 12px 0 16px; page-break-inside: avoid; }
  .figure img { width: 100%; border: 1px solid #cbd5e1; }
  .caption { font-family: Arial, Helvetica, sans-serif; font-size: 9.5pt; color: #475569; text-align: center; margin: 5px 0 0; font-style: italic; }
  a { color: #1d4ed8; text-decoration: none; }
</style>
</head>
<body>

<section class="cover">
  <div>
    <p class="brand">ZEGEL</p>
    <p class="brand-sub">Escuela de Negocios y Emprendimiento</p>
    <p>Programa de estudios de Computación e Informática</p>
    <p><strong>Curso:</strong> Desarrollo de componente del negocio</p>
    <h1>Informe técnico<br/>API de Gestión de Solicitudes de Soporte Técnico</h1>
    <div class="meta">
      <strong>Autor:</strong> Eduardo Gonzales<br/>
      <strong>Correo institucional:</strong> ln74138755@zegel.pe<br/>
      <strong>Modalidad:</strong> Individual
    </div>
  </div>
  <div class="footer-meta">Lima, Perú<br/>12 de diciembre de 2026</div>
</section>

<h2>1. Descripción del proyecto</h2>
<p>
  Se desarrolló una API RESTful con Java 17 y Spring Boot para registrar, consultar,
  actualizar y eliminar solicitudes de soporte técnico de una empresa de servicios.
  El almacenamiento se realiza en memoria mediante colecciones
  (<span class="mono">ConcurrentHashMap</span> / <span class="mono">List</span>),
  sin conexión a base de datos. La solución incluye validaciones de entrada,
  manejo centralizado de errores y documentación de endpoints con Swagger.
</p>

<h2>2. Enlace del repositorio</h2>
<p>
  <strong>URL:</strong>
  <a href="https://github.com/Franquibot/soporte-tecnico-api">https://github.com/Franquibot/soporte-tecnico-api</a><br/>
  Repositorio público con acceso de lectura para el docente.
</p>

<h2>3. Estructura general del código</h2>
<table>
  <thead>
    <tr><th>Paquete</th><th>Responsabilidad</th></tr>
  </thead>
  <tbody>
    <tr><td class="mono">controller</td><td>Endpoints REST (GET, POST, PUT, DELETE)</td></tr>
    <tr><td class="mono">service / service.impl</td><td>Interfaces e implementación de la lógica de negocio; almacenamiento en memoria</td></tr>
    <tr><td class="mono">model</td><td>Clases Cliente, Tecnico, Solicitud y enums de prioridad y estado</td></tr>
    <tr><td class="mono">exception</td><td>Excepciones de negocio y manejador global (@RestControllerAdvice)</td></tr>
    <tr><td class="mono">config</td><td>Configuración de Swagger / OpenAPI</td></tr>
  </tbody>
</table>
<p>
  Flujo: el controlador recibe la petición y valida con <span class="mono">@Valid</span>;
  el servicio aplica las reglas de negocio; el modelo representa los datos tipados en Java.
</p>
<p>Endpoints principales:</p>
<ul>
  <li><span class="mono">/api/solicitudes</span> — CRUD de solicitudes</li>
  <li><span class="mono">/api/clientes</span> — CRUD de clientes</li>
  <li><span class="mono">/api/tecnicos</span> — CRUD de técnicos</li>
</ul>

<h2>4. Roles del equipo</h2>
<table>
  <thead>
    <tr><th>Integrante</th><th>Rol / aportes</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>Eduardo Gonzales</td>
      <td>Modelado, implementación de controllers, services y models, validaciones, manejo de errores, Swagger, colección Postman, README e informe técnico</td>
    </tr>
  </tbody>
</table>

<h2>5. Pruebas funcionales con Postman</h2>
<p>
  Se ejecutaron las pruebas CRUD, de validación y de error contra
  <span class="mono">http://localhost:8080</span>. Colección:
  <span class="mono">postman/Soporte_API.postman_collection.json</span>.
</p>
<table>
  <thead>
    <tr><th>Prueba</th><th>Método</th><th>Resultado</th></tr>
  </thead>
  <tbody>
    <tr><td>Listar solicitudes</td><td>GET</td><td>200</td></tr>
    <tr><td>Crear solicitud</td><td>POST</td><td>201</td></tr>
    <tr><td>Actualizar solicitud</td><td>PUT</td><td>200</td></tr>
    <tr><td>Datos inválidos</td><td>POST</td><td>400</td></tr>
    <tr><td>ID inexistente</td><td>GET</td><td>404</td></tr>
    <tr><td>Eliminar solicitud</td><td>DELETE</td><td>204</td></tr>
  </tbody>
</table>

${fig(figures.get, "Figura 1. GET /api/solicitudes.")}
${fig(figures.post, "Figura 2. POST /api/solicitudes.")}
${fig(figures.put, "Figura 3. PUT /api/solicitudes/{id}.")}
${fig(figures.validacion, "Figura 4. Validación de datos (400).")}
${fig(figures.notFound, "Figura 5. Recurso no encontrado (404).")}
${fig(figures.del, "Figura 6. DELETE /api/solicitudes/{id}.")}

</body>
</html>`;

const outHtml = path.join(__dirname, "INFORME_TECNICO.html");
fs.writeFileSync(outHtml, html, "utf8");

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

const desktop = path.join(
  process.env.USERPROFILE || "",
  "Desktop",
  "INFORME_TECNICO_Soporte_API.pdf"
);
fs.copyFileSync(pdfPath, desktop);
console.log("PDF", pdfPath, fs.statSync(pdfPath).size);
console.log("Desktop", desktop);
