/* Anexos de entrega: documentos limpios y versionados, generados de las mismas fuentes que la Documentación
   (historias.json, datos.json, tecnica.json). Uso: node scripts/anexos.mjs  →  marco/proyectos/inscripcion-numerica/anexos/ */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(raiz, "marco/proyectos/inscripcion-numerica");
const leer = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
const P = leer("proyecto.json"), H = leer("docs/historias.json"), D = leer("docs/datos.json"), T = leer("docs/tecnica.json");
const salida = join(dir, "anexos");
mkdirSync(salida, { recursive: true });

const version = (P.cambios && P.cambios.versiones && P.cambios.versiones[0] && P.cambios.versiones[0].version) || "0.1.0";
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const hoy = new Date(), fecha = hoy.getDate() + " de " + MESES[hoy.getMonth()] + " de " + hoy.getFullYear();
const esc = (t) => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Los documentos de entrega no llevan fechas de trabajo entre paréntesis: la decisión ya está en el texto.
const limpio = (t) => String(t || "").replace(/\s*\((?:\d{1,2}-[a-z]{3}-\d{4}|decisión del [^)]*)\)/gi, "");
const md = (t) => esc(limpio(t)).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>");
const ROL = Object.fromEntries((P.roles || []).map((r) => [r.id, r.etiqueta]));
const FASES = (P.docs.fases || []).map((f) => ({ id: f.id, nombre: f.nombre.replace(/^\d+\s*·\s*/, ""), grupos: ((f.pestanas || []).find((t) => t.seccion === "historias") || {}).grupos || [] }));
const NOMBRE_GRUPO = { "Inscripción numérica": "Inscripción numérica", "Lista larga": "Lista larga", "Inscripción nominal": "Inscripción nominal" };

function pagina(codigo, titulo, sub, cuerpo, indice) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(codigo)} · ${esc(titulo)}</title><style>
:root{--ink:#22233a;--mu:#5d5f7a;--line:#e3e4ee;--bg:#f6f7fb;--v:#c43e00}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:860px;margin:0 auto;padding:40px 24px 64px;background:#fff;min-height:100vh}
.cab{border-bottom:2px solid var(--ink);padding-bottom:16px;margin-bottom:24px}.cab small{display:block;color:var(--mu);font-size:13px;letter-spacing:.02em}
h1{margin:6px 0 4px;font-size:28px;line-height:1.2}.sub{margin:0;color:var(--mu)}
.meta{width:100%;border-collapse:collapse;margin:16px 0 0;font-size:13px}.meta th{text-align:left;width:140px;color:var(--mu);font-weight:600;padding:3px 0}.meta td{padding:3px 0}
nav{margin:0 0 28px;padding:14px 18px;background:var(--bg);border-radius:10px;font-size:14px}nav b{display:block;margin-bottom:6px}nav ol{margin:0;padding-left:20px}nav a{color:var(--ink)}
h2{margin:32px 0 12px;font-size:20px;border-bottom:1px solid var(--line);padding-bottom:6px}h3{margin:22px 0 6px;font-size:16px}
.hu{padding:14px 0;border-bottom:1px solid var(--line)}.hu h3{margin:0 0 4px}.hu .id{font:600 12px ui-monospace,monospace;color:var(--v);margin-right:8px}
.dl{display:grid;grid-template-columns:120px 1fr;gap:4px 12px;font-size:14px;margin:8px 0}.dl dt{color:var(--mu);font-weight:600}.dl dd{margin:0}
ul,ol{padding-left:20px}li{margin:3px 0}code{font:12.5px ui-monospace,monospace;background:var(--bg);padding:1px 4px;border-radius:4px}
table.t{width:100%;border-collapse:collapse;font-size:13.5px;margin:8px 0 4px}table.t th,table.t td{border-bottom:1px solid var(--line);padding:7px 8px;text-align:left;vertical-align:top}table.t thead th{color:var(--mu);font-size:12px}
.mu{color:var(--mu)}.pie{margin-top:40px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--mu)}
@media print{body{background:#fff}main{padding:0;max-width:none}nav{break-after:page}.hu,table.t tr{break-inside:avoid}a{color:inherit;text-decoration:none}}
</style></head><body><main>
<header class="cab"><small>Juegos Deportivos Nacionales 2027 · Módulo de inscripción</small><h1>${esc(codigo)} · ${esc(titulo)}</h1><p class="sub">${esc(sub)}</p>
<table class="meta"><tr><th>Documento</th><td>${esc(codigo)}</td></tr><tr><th>Versión</th><td>Demo v${esc(version)}</td></tr><tr><th>Fecha</th><td>${esc(fecha)}</td></tr><tr><th>Estado</th><td>Propuesta de diseño para validar con Producto</td></tr></table></header>
${indice && indice.length ? "<nav><b>Contenido</b><ol>" + indice.map((x) => `<li><a href="#${x[0]}">${esc(x[1])}</a></li>`).join("") + "</ol></nav>" : ""}
${cuerpo}
<p class="pie">Generado desde la Documentación de la demo (historias, datos y base técnica). Para corregirlo se edita la fuente y se vuelve a generar con <code>node scripts/anexos.mjs</code>.</p>
</main></body></html>
`;
}

const criterio = (c) => (Array.isArray(c) ? "<b>Dado</b> " + md(c[0]) + ", <b>cuando</b> " + md(c[1]) + ", <b>entonces</b> " + md(c[2]) : md(c));
function historias(fase, codigo) {
  const gs = H.grupos.filter((g) => fase.grupos.includes(g.id)), hs = H.historias.filter((h) => fase.grupos.includes(h.grupo));
  const usados = gs.filter((g) => hs.some((h) => h.grupo === g.id));
  const cuerpo = usados.map((g) => `<h2 id="${g.id}">${esc(g.titulo)}</h2>` + hs.filter((h) => h.grupo === g.id).map((h) =>
    `<section class="hu" id="${h.id}"><h3><span class="id">${esc(h.id)}</span>${esc(h.titulo)}</h3><dl class="dl"><dt>Rol</dt><dd>${esc(ROL[h.rol] || "Todos los roles")}</dd>` +
    `<dt>Historia</dt><dd>${md(h.texto)}</dd>` + ((h.adjuntos || []).length ? `<dt>Insumos</dt><dd>${h.adjuntos.map(esc).join(" · ")}</dd>` : "") + `</dl>` +
    `<b>Criterios de aceptación</b><ol>${(h.criterios || []).map((c) => "<li>" + criterio(c) + "</li>").join("")}</ol></section>`).join("")).join("");
  return pagina(codigo, "Historias de usuario · " + fase.nombre, hs.length + " historias de la fase, con sus criterios de aceptación.", cuerpo, usados.map((g) => [g.id, g.titulo]));
}
const porFase = (xs) => ["Inscripción numérica", "Lista larga", "Inscripción nominal", undefined].map((g) => [g, xs.filter((x) => x.grupo === g)]).filter(([, l]) => l.length);
function tabla(t) {
  return `<table class="t"><thead><tr>${t.cols.map((c) => "<th>" + esc(c) + "</th>").join("")}</tr></thead><tbody>${t.filas.map((f) => "<tr>" + f.map((c) => "<td>" + md(c) + "</td>").join("") + "</tr>").join("")}</tbody></table>`;
}
function reglas(codigo) {
  const ss = (T.secciones || []).filter((s) => s.grupo), ds = T.decisiones || [];
  const cuerpo = porFase(ds).map(([g, l]) => `<h2 id="d-${l[0].id || g}">Decisiones · ${esc(g || "Todas las fases")}</h2><ol>` + l.map((x) => `<li><b>${esc(x.titulo)}.</b> ${md(x.texto)}${x.fuente ? ` <span class="mu">(${esc(limpio(x.fuente))})</span>` : ""}</li>`).join("") + "</ol>").join("") +
    ss.map((s, i) => `<h2 id="s-${i}">${esc(s.titulo)} <span class="mu">· ${esc(s.grupo)}</span></h2>` + (s.texto ? "<p>" + md(s.texto) + "</p>" : "") + (s.tabla ? tabla(s.tabla) : "") + (s.lista ? "<ul>" + s.lista.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>" : "")).join("");
  const idx = porFase(ds).map(([g, l]) => ["d-" + (l[0].id || g), "Decisiones · " + (g || "Todas las fases")]).concat(ss.map((s, i) => ["s-" + i, s.titulo]));
  return pagina(codigo, "Reglas de negocio y decisiones", "Cómo calcula y valida cada fase, y qué decisiones de negocio la gobiernan.", cuerpo, idx);
}
function datos(codigo) {
  const es = D.entidades || [];
  const cuerpo = es.map((e) => `<h2 id="${e.id}">${esc(e.id)} · ${esc(e.titulo)} <span class="mu">· ${esc(e.grupo || "Todas las fases")}</span></h2><p>${md(e.desc)}</p>` +
    tabla({ cols: ["Campo", "Tipo", "Obligatoriedad", "Reglas"], filas: (e.campos || []).map((c) => [c.nombre, c.tipo || "—", { req: "Obligatorio", opc: "Opcional", auto: "Automático" }[c.obligatorio] || "—", c.reglas || "—"]) }) +
    ((e.relaciones || []).length ? `<p><b>Se relaciona con:</b> ${e.relaciones.map(md).join(" · ")}</p>` : "") + ((e.hu || []).length ? `<p class="mu">Historias: ${e.hu.map(esc).join(", ")}</p>` : "")).join("");
  return pagina(codigo, "Modelo de datos", es.length + " entidades del módulo, sus campos y cómo se cruzan entre fases.", cuerpo, es.map((e) => [e.id, e.id + " · " + e.titulo]));
}
function pendientes(codigo) {
  const ab = T.abiertos || [];
  const cuerpo = porFase(ab).map(([g, l]) => `<h2 id="p-${esc(g || "todas").replace(/\s/g, "-")}">${esc(g || "Todas las fases")}</h2><ol>` + l.map((x) => `<li><b>${esc(x.titulo)}.</b> ${md(x.texto)}</li>`).join("") + "</ol>").join("");
  return pagina(codigo, "Pendientes por confirmar", ab.length + " decisiones de producto que la demo deja abiertas, por fase.", cuerpo, porFase(ab).map(([g]) => ["p-" + (g || "todas").replace(/\s/g, "-"), g || "Todas las fases"]));
}

const docs = [];
FASES.forEach((f, i) => docs.push(["A-0" + (i + 1), "Historias-de-usuario_" + f.nombre.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-"), historias(f, "A-0" + (i + 1))]));
docs.push(["A-04", "Reglas-de-negocio-y-decisiones", reglas("A-04")], ["A-05", "Modelo-de-datos", datos("A-05")], ["A-06", "Pendientes-por-confirmar", pendientes("A-06")]);
docs.forEach(([c, n, html]) => { writeFileSync(join(salida, c + "_" + n + ".html"), html); console.log("anexos/" + c + "_" + n + ".html"); });
