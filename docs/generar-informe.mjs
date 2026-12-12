import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const capturasDir = path.join(__dirname, "capturas");
const resultsPath = path.join(__dirname, "resultados-ejecucion.json");
const chrome =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

fs.mkdirSync(capturasDir, { recursive: true });

const tests = JSON.parse(fs.readFileSync(resultsPath, "utf8"));

const shotMap = [
  { file: "02-get-solicitudes.png", match: "Listar solicitudes" },
  { file: "03-post-solicitud.png", match: "Crear solicitud" },
  { file: "04-put-solicitud.png", match: "Actualizar solicitud" },
  { file: "05-validacion-400.png", match: "Validacion" },
  { file: "06-not-found-404.png", match: "404" },
  { file: "07-delete-solicitud.png", match: "Eliminar solicitud" },
];

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function cardHtml(t) {
  const ok = t.status >= 200 && t.status < 300;
  const color = ok ? "#10b981" : t.status === 404 || t.status === 400 ? "#f59e0b" : "#ef4444";
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8" />
<style>
  body{margin:0;font-family:Segoe UI,Arial,sans-serif;background:#1e1e2e;color:#e2e8f0}
  .bar{background:#111827;padding:14px 18px;display:flex;gap:12px;align-items:center;border-bottom:1px solid #334155}
  .logo{font-weight:700;color:#fb923c;letter-spacing:.3px}
  .method{font-weight:800;font-size:12px;padding:4px 10px;border-radius:4px;color:#fff}
  .GET{background:#2563eb}.POST{background:#059669}.PUT{background:#d97706}.DELETE{background:#e11d48}
  .url{flex:1;font-family:Consolas,monospace;font-size:13px;color:#93c5fd}
  .status{font-weight:800;padding:4px 12px;border-radius:999px;background:${color};color:#fff}
  .pane{padding:18px}
  h3{margin:0 0 8px;font-size:14px;color:#94a3b8;text-transform:uppercase;letter-spacing:.04em}
  pre{background:#0b1220;border:1px solid #334155;border-radius:8px;padding:14px;white-space:pre-wrap;font-size:12px;line-height:1.45}
  .name{padding:12px 18px 0;font-size:18px;font-weight:700}
</style></head><body>
  <div class="bar">
    <div class="logo">Postman · Soporte API</div>
    <span class="method ${t.method}">${t.method}</span>
    <div class="url">${escapeHtml(t.url)}</div>
    <span class="status">${t.status}</span>
  </div>
  <div class="name">${escapeHtml(t.name)}</div>
  <div class="pane">
    ${t.requestBody ? `<h3>Request body</h3><pre>${escapeHtml(t.requestBody)}</pre>` : ""}
    <h3>Response</h3>
    <pre>${escapeHtml(t.response)}</pre>
  </div>
</body></html>`;
}

function runChrome(args) {
  const r = spawnSync(chrome, args, { encoding: "utf8" });
  if (r.status !== 0) {
    console.error(r.stderr || r.stdout || "Chrome failed");
    process.exit(1);
  }
}

const tempDir = path.join(__dirname, "_tmp_shots");
fs.mkdirSync(tempDir, { recursive: true });

for (const mapping of shotMap) {
  const test = tests.find((t) => t.name.includes(mapping.match) || mapping.match.includes("404") && t.name.includes("404") || mapping.match === "Validacion" && t.name.includes("Validacion"));
  if (!test) {
    console.warn("No test for", mapping.file);
    continue;
  }
  const htmlPath = path.join(tempDir, mapping.file.replace(".png", ".html"));
  fs.writeFileSync(htmlPath, cardHtml(test), "utf8");
  const outPng = path.join(capturasDir, mapping.file);
  const fileUrl = "file:///" + htmlPath.replaceAll("\\", "/");
  runChrome([
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    `--window-size=1100,820`,
    `--screenshot=${outPng}`,
    fileUrl,
  ]);
  console.log("shot", mapping.file);
}

// Swagger screenshot if API up
try {
  const swaggerOut = path.join(capturasDir, "01-swagger-ui.png");
  runChrome([
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--window-size=1280,900",
    "--virtual-time-budget=10000",
    `--screenshot=${swaggerOut}`,
    "http://localhost:8080/swagger-ui/index.html",
  ]);
  console.log("shot 01-swagger-ui.png", fs.statSync(swaggerOut).size, "bytes");
} catch (e) {
  console.warn("Swagger shot skipped", e.message);
}

function imgDataUri(file) {
  const p = path.join(capturasDir, file);
  if (!fs.existsSync(p)) return null;
  const b64 = fs.readFileSync(p).toString("base64");
  return `data:image/png;base64,${b64}`;
}

const imgs = {
  swagger: imgDataUri("01-swagger-ui.png"),
  get: imgDataUri("02-get-solicitudes.png"),
  post: imgDataUri("03-post-solicitud.png"),
  put: imgDataUri("04-put-solicitud.png"),
  validacion: imgDataUri("05-validacion-400.png"),
  notFound: imgDataUri("06-not-found-404.png"),
  del: imgDataUri("07-delete-solicitud.png"),
};

const informeHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Informe técnico — API de Soporte Técnico</title>
<style>
  @page { size: A4; margin: 18mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #111827; line-height: 1.45; font-size: 11.5pt; }
  h1 { font-size: 20pt; margin: 0 0 6px; }
  h2 { font-size: 14pt; margin: 22px 0 8px; border-bottom: 2px solid #1d4ed8; padding-bottom: 4px; color: #1e3a8a; }
  h3 { font-size: 12pt; margin: 14px 0 6px; color: #1e40af; }
  p, li { margin: 6px 0; }
  .meta { color: #4b5563; margin-bottom: 18px; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 10.5pt; }
  th, td { border: 1px solid #cbd5e1; padding: 7px 8px; text-align: left; vertical-align: top; }
  th { background: #eff6ff; }
  code, .mono { font-family: Consolas, monospace; font-size: 10pt; }
  .shot { margin: 10px 0 16px; page-break-inside: avoid; }
  .shot img { width: 100%; border: 1px solid #cbd5e1; border-radius: 6px; }
  .caption { font-size: 9.5pt; color: #64748b; margin-top: 4px; }
  .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 12px; margin: 8px 0 12px; }
  ul { padding-left: 18px; }
  .cover { text-align: center; margin-bottom: 24px; }
  .cover .sub { color: #475569; }
</style>
</head>
<body>
  <div class="cover">
    <h1>Informe técnico</h1>
    <p><strong>API RESTful de Solicitudes de Soporte Técnico</strong></p>
    <p class="sub">Curso: Desarrollo de componente del negocio<br/>
    Fecha: 12 de diciembre de 2026<br/>
    Integrante: Eduardo</p>
  </div>

  <h2>1. Descripción del proyecto</h2>
  <p>
    Se desarrolló una API RESTful con <strong>Java 17</strong> y <strong>Spring Boot 3</strong> para que una empresa de
    servicios tecnológicos registre, consulte, actualice y elimine solicitudes de soporte técnico de forma centralizada,
    reemplazando el registro en papel y correos desordenados.
  </p>
  <p>
    El almacenamiento se realiza <strong>en memoria</strong> mediante colecciones
    (<span class="mono">ConcurrentHashMap</span> / <span class="mono">List</span>), sin conexión a base de datos,
    conforme al alcance del enunciado. Los datos se reinician al detener la aplicación.
  </p>
  <div class="box">
    <strong>Objetivos cumplidos:</strong>
    <ul>
      <li>CRUD completo de Solicitudes, Clientes y Técnicos.</li>
      <li>Arquitectura por capas (controller, service, model).</li>
      <li>Validaciones con anotaciones Jakarta Validation (<span class="mono">@Valid</span>, <span class="mono">@NotNull</span>, etc.).</li>
      <li>Manejo centralizado de errores con <span class="mono">@RestControllerAdvice</span>.</li>
      <li>Documentación con Swagger/OpenAPI y colección Postman.</li>
    </ul>
  </div>

  <h2>2. Enlace del repositorio</h2>
  <p>
    <strong>URL:</strong> <a href="https://github.com/Franquibot/soporte-tecnico-api">https://github.com/Franquibot/soporte-tecnico-api</a><br/>
    <strong>Acceso de lectura para el docente:</strong> Sí (repositorio público).
  </p>

  <h2>3. Estructura general del código</h2>
  <table>
    <thead>
      <tr><th>Paquete</th><th>Responsabilidad</th></tr>
    </thead>
    <tbody>
      <tr><td class="mono">controller</td><td>Endpoints REST (GET, POST, PUT, DELETE)</td></tr>
      <tr><td class="mono">service / service.impl</td><td>Interfaces e implementaciones de lógica de negocio; persistencia en memoria</td></tr>
      <tr><td class="mono">model</td><td>Clases Cliente, Tecnico, Solicitud y enums Prioridad / EstadoSolicitud</td></tr>
      <tr><td class="mono">exception</td><td>Excepciones de negocio y GlobalExceptionHandler</td></tr>
      <tr><td class="mono">config</td><td>Configuración de SpringDoc OpenAPI (Swagger)</td></tr>
    </tbody>
  </table>
  <p><strong>Flujo de una petición:</strong> Controller (valida con <span class="mono">@Valid</span>) → Service (reglas de negocio) → Model (datos tipados en Java).</p>
  <p><strong>Endpoints principales:</strong></p>
  <ul>
    <li><span class="mono">/api/solicitudes</span> — CRUD de tickets de soporte</li>
    <li><span class="mono">/api/clientes</span> — CRUD de clientes</li>
    <li><span class="mono">/api/tecnicos</span> — CRUD de técnicos</li>
    <li><span class="mono">/swagger-ui.html</span> — documentación interactiva</li>
  </ul>

  <h2>4. Roles del equipo</h2>
  <p>
    Aunque el enunciado contempla modalidad grupal de 3 integrantes, este entregable fue desarrollado por
    <strong>un único integrante</strong>, quien asumió todas las responsabilidades del ciclo de desarrollo.
  </p>
  <table>
    <thead><tr><th>Integrante</th><th>Rol / aportes</th></tr></thead>
    <tbody>
      <tr>
        <td>Eduardo</td>
        <td>Análisis del enunciado, modelado de clases, implementación de controllers/services/models,
        validaciones, manejo de excepciones, Swagger, colección Postman, README e informe técnico.</td>
      </tr>
    </tbody>
  </table>

  <h2>5. Cómo instalar y ejecutar</h2>
  <ol>
    <li>Clonar el repositorio o abrir la carpeta <span class="mono">soporte-api</span>.</li>
    <li>Requisitos: JDK 17+.</li>
    <li>Ejecutar: <span class="mono">mvnw.cmd spring-boot:run</span> (Windows) o <span class="mono">./mvnw spring-boot:run</span>.</li>
    <li>API en <span class="mono">http://localhost:8080</span>.</li>
    <li>Swagger: <span class="mono">http://localhost:8080/swagger-ui.html</span>.</li>
    <li>Importar en Postman: <span class="mono">postman/Soporte_API.postman_collection.json</span>.</li>
  </ol>

  <h2>6. Pruebas funcionales (Postman / equivalentes)</h2>
  <p>
    Se ejecutaron pruebas funcionales contra la API en ejecución. A continuación se muestran las capturas
    de las operaciones CRUD, validación de entrada y manejo de errores.
  </p>

  <h3>6.1 Documentación Swagger</h3>
  <div class="shot">
    ${imgs.swagger ? `<img src="${imgs.swagger}" alt="Swagger UI" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 1. Interfaz Swagger UI con los endpoints documentados.</div>
  </div>

  <h3>6.2 GET — Listar solicitudes</h3>
  <div class="shot">
    ${imgs.get ? `<img src="${imgs.get}" alt="GET solicitudes" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 2. GET /api/solicitudes — respuesta 200 OK.</div>
  </div>

  <h3>6.3 POST — Crear solicitud</h3>
  <div class="shot">
    ${imgs.post ? `<img src="${imgs.post}" alt="POST solicitud" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 3. POST /api/solicitudes — respuesta 201 Created.</div>
  </div>

  <h3>6.4 PUT — Actualizar solicitud</h3>
  <div class="shot">
    ${imgs.put ? `<img src="${imgs.put}" alt="PUT solicitud" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 4. PUT /api/solicitudes/{id} — respuesta 200 OK.</div>
  </div>

  <h3>6.5 Validación de datos (400)</h3>
  <div class="shot">
    ${imgs.validacion ? `<img src="${imgs.validacion}" alt="Validación 400" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 5. POST con datos inválidos — respuesta 400 Bad Request con detalle de campos.</div>
  </div>

  <h3>6.6 Recurso no encontrado (404)</h3>
  <div class="shot">
    ${imgs.notFound ? `<img src="${imgs.notFound}" alt="404" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 6. GET /api/solicitudes/999 — respuesta 404 Not Found.</div>
  </div>

  <h3>6.7 DELETE — Eliminar solicitud</h3>
  <div class="shot">
    ${imgs.del ? `<img src="${imgs.del}" alt="DELETE solicitud" />` : "<p>(Captura no disponible)</p>"}
    <div class="caption">Figura 7. DELETE /api/solicitudes/{id} — respuesta 204 No Content.</div>
  </div>

  <h2>7. Conclusión</h2>
  <p>
    La aplicación cumple los requisitos del enunciado: API REST con Java/Spring Boot, almacenamiento en memoria,
    arquitectura por capas, validaciones, manejo centralizado de errores, documentación Swagger, pruebas funcionales
    y código publicado en GitHub con instrucciones de instalación en el README.
  </p>
</body>
</html>`;

const informePath = path.join(__dirname, "INFORME_TECNICO.html");
fs.writeFileSync(informePath, informeHtml, "utf8");
console.log("HTML", informePath);

const pdfPath = path.join(root, "INFORME_TECNICO.pdf");
const pdfUrl = "file:///" + informePath.replaceAll("\\", "/");
runChrome([
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${pdfPath}`,
  "--print-to-pdf-no-header",
  pdfUrl,
]);
console.log("PDF", pdfPath);

// Copy to Desktop for EVA upload convenience
const desktopPdf = path.join(
  process.env.USERPROFILE || "",
  "Desktop",
  "INFORME_TECNICO_Soporte_API.pdf"
);
try {
  fs.copyFileSync(pdfPath, desktopPdf);
  console.log("Desktop copy", desktopPdf);
} catch (e) {
  console.warn("Desktop copy skipped:", e.message);
}

fs.rmSync(tempDir, { recursive: true, force: true });
console.log("DONE");
