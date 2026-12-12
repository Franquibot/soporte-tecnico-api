import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = "http://localhost:8080";
const outDir = path.join(__dirname, "capturas");
fs.mkdirSync(outDir, { recursive: true });

async function call(name, method, urlPath, body) {
  const url = `${base}${urlPath}`;
  const options = { method, headers: {} };
  if (body) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  const res = await fetch(url, options);
  const text = await res.text();
  let pretty = text;
  try {
    pretty = text ? JSON.stringify(JSON.parse(text), null, 2) : "(sin cuerpo)";
  } catch {
    pretty = text || "(sin cuerpo)";
  }
  return {
    name,
    method,
    url,
    requestBody: body ? JSON.stringify(body, null, 2) : null,
    status: res.status,
    response: pretty,
  };
}

const tests = [];
tests.push(await call("Listar solicitudes", "GET", "/api/solicitudes"));
tests.push(
  await call("Crear solicitud", "POST", "/api/solicitudes", {
    titulo: "Impresora no responde",
    descripcion: "La impresora de la oficina 3 no imprime desde ayer.",
    prioridad: "MEDIA",
    clienteId: 1,
    tecnicoId: 1,
  })
);
const createdId = JSON.parse(tests.at(-1).response).id;
tests.push(
  await call("Actualizar solicitud", "PUT", `/api/solicitudes/1`, {
    titulo: "Impresora no responde",
    descripcion: "Se reviso el driver y sigue fallando. Requiere visita.",
    prioridad: "ALTA",
    estado: "EN_PROCESO",
    clienteId: 1,
    tecnicoId: 1,
  })
);
tests.push(
  await call("Validacion - datos invalidos", "POST", "/api/solicitudes", {
    titulo: "ab",
  })
);
tests.push(await call("Error 404 - no encontrada", "GET", "/api/solicitudes/999"));
tests.push(await call("Eliminar solicitud", "DELETE", `/api/solicitudes/${createdId}`));
tests.push(await call("Listar clientes", "GET", "/api/clientes"));
tests.push(await call("Listar tecnicos", "GET", "/api/tecnicos"));

const cards = tests
  .map((t, i) => {
    const color =
      t.status >= 200 && t.status < 300
        ? "#10b981"
        : t.status >= 400
          ? "#f59e0b"
          : "#ef4444";
    return `
    <section class="card" id="test-${i + 1}">
      <header>
        <span class="method ${t.method}">${t.method}</span>
        <span class="name">${t.name}</span>
        <span class="status" style="background:${color}">${t.status}</span>
      </header>
      <div class="url">${t.url}</div>
      ${
        t.requestBody
          ? `<h4>Body (request)</h4><pre>${escapeHtml(t.requestBody)}</pre>`
          : ""
      }
      <h4>Response</h4>
      <pre>${escapeHtml(t.response)}</pre>
    </section>`;
  })
  .join("\n");

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Pruebas funcionales - API Soporte Tecnico</title>
<style>
  body { font-family: Segoe UI, Arial, sans-serif; background:#0b1220; color:#e5e7eb; margin:0; padding:24px; }
  h1 { margin:0 0 8px; font-size:28px; }
  .meta { color:#94a3b8; margin-bottom:24px; }
  .card { background:#111827; border:1px solid #1f2937; border-radius:12px; padding:16px; margin-bottom:16px; }
  header { display:flex; gap:12px; align-items:center; margin-bottom:8px; }
  .method { font-weight:700; padding:4px 8px; border-radius:6px; font-size:12px; }
  .GET { background:#1d4ed8; }
  .POST { background:#047857; }
  .PUT { background:#b45309; }
  .DELETE { background:#be123c; }
  .name { flex:1; font-weight:600; }
  .status { padding:4px 10px; border-radius:999px; color:#fff; font-weight:700; font-size:12px; }
  .url { color:#93c5fd; font-family:Consolas, monospace; font-size:13px; margin-bottom:10px; word-break:break-all; }
  h4 { margin:12px 0 6px; color:#cbd5e1; font-size:13px; }
  pre { background:#020617; border:1px solid #1e293b; border-radius:8px; padding:12px; overflow:auto; font-size:12px; line-height:1.45; }
  .ok { color:#34d399; font-weight:700; }
</style>
</head>
<body>
  <h1>Pruebas funcionales (estilo Postman)</h1>
  <div class="meta">
    Proyecto: API Soporte Tecnico · Autor: Eduardo · Fecha: 2026-12-12<br/>
    Repo: https://github.com/Franquibot/soporte-tecnico-api<br/>
    Resultado: <span class="ok">${tests.length}/${tests.length} pruebas ejecutadas</span>
  </div>
  ${cards}
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "evidencias-postman.html"), html, "utf8");
fs.writeFileSync(
  path.join(__dirname, "resultados-ejecucion.json"),
  JSON.stringify(tests, null, 2),
  "utf8"
);
console.log(`OK ${tests.length} pruebas -> docs/evidencias-postman.html`);
