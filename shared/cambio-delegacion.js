/* Cambio de delegación (art. 50 de la Carta Fundamental): cruce del documento con la base nominal 2023.
   Solo datos y reglas; lo pinta lista-larga.js. La base es ficticia: la real trae datos personales. */
window.InscNumCambios = (function () {
  'use strict';

  var KEY = 'naowee-inscnum-cambios';
  var EST = { docs: 'Faltan documentos', rev: 'En revisión', ok: 'Aprobado', rech: 'Rechazado', venc: 'Vencido' };
  var CON = window.INSCNUM_CONSOLIDADO || { delegaciones: [] };
  var MAX = 5 * 1024 * 1024, TIPOS = ['application/pdf', 'image/jpeg', 'image/png'];

  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; }
  function idxDe(re) { for (var i = 0; i < CON.delegaciones.length; i++) if (re.test(CON.delegaciones[i])) return i; return -1; }
  function leer() { try { var j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.casos) return j; } catch (_) { } return { casos: {}, sem: {} }; }
  function guardar(j) { try { localStorage.setItem(KEY, JSON.stringify(j)); } catch (_) { } }
  function k(idx, doc) { return idx + '|' + doc; }

  /* Documentos de ejemplo para probar el cruce desde el formulario o la plantilla. */
  var BASE = { '1045332118': /BOYAC/, '1044718290': /BOL[ÍI]VAR/, '1042906531': /MAGDALENA/, '1043557204': /CESAR/, '1047120963': /SUCRE/ };
  var INFO = { registros: 6240, recibida: '25/11/2026', origen: 'Ministerio del Deporte', evento: 'Juegos Deportivos Nacionales 2023' };

  /* Delegación de 2023 (índice) si es distinta de la actual; -1 si no cruza. */
  function de2023(idx, doc) {
    var re = BASE[String(doc)]; if (!re) return -1;
    var i = idxDe(re); return i >= 0 && i !== +idx ? i : -1;
  }
  /* Cruce para avisar e inscribir: la base, o un caso que se retiró al quitar al deportista (D9). */
  function cruce(idx, doc) {
    var d = de2023(idx, doc), v = leer().casos[k(+idx, String(doc))];
    return d < 0 && v && v.est === 'ret' ? v.de : d;
  }
  function otra(idx, doc) { var n = CON.delegaciones.length, i = hash('d23' + doc) % n; return i === +idx ? (i + 1) % n : i; }

  /* Personas sembradas que cruzan: las demás delegaciones se generan al vuelo, así que la regla es por documento. */
  function cruzaSemilla(doc) { return hash('c23' + doc) % 1700 === 0; }
  var ORD = ['docs', 'rev', 'ok', 'rech'];
  function porDefecto(idx, p) {
    var e = ORD[(hash('e23' + p.doc) >>> 13) % 4], c = { idx: +idx, doc: p.doc, de: otra(idx, p.doc), est: e, p: copia(p), sem: true };
    if (e !== 'docs') { c.retiro = { n: 'certificado-retiro.pdf' }; c.ingreso = { n: 'certificado-ingreso.pdf' }; c.fEnv = '10/05/2027'; }
    if (e === 'ok' || e === 'rech') c.fRes = '12/05/2027';
    if (e === 'rech') c.motivo = 'El certificado de retiro no está firmado por la liga anterior.';
    return c;
  }
  function copia(p) { return { id: p.id, tipo: p.tipo, doc: p.doc, nombres: p.nombres, apellidos: p.apellidos, sexo: p.sexo, nac: p.nac, dep: p.dep, mod: p.mod, g: p.g, fecha: p.fecha, rol: p.rol, pr: p.pr }; }

  /* La delegación que persiste su lista (Atlántico) recibe un caso por estado la primera vez,
     para que la demo siempre tenga qué mostrar aunque el delegado cambie la lista después. */
  function sembrar(idx, lista) {
    var j = leer(), en = {}; lista.forEach(function (p) { en[p.doc] = 1; });
    var sem = Object.keys(j.casos).filter(function (q) { return j.casos[q].idx === idx && j.casos[q].sem; });
    // Si la lista se volvió a sembrar, los casos de la semilla anterior ya no son de nadie: se rehacen.
    if (j.sem[idx] && sem.some(function (q) { return en[j.casos[q].doc]; })) return;
    sem.forEach(function (q) { delete j.casos[q]; });
    // Los más recientes: quedan en la primera página de la tabla.
    var l = lista.slice(0, 4);
    l.forEach(function (p, i) { var c = porDefecto(idx, p); c.est = ORD[i]; delete c.retiro; delete c.ingreso; delete c.fEnv; delete c.fRes; delete c.motivo;
      if (i > 0) { c.retiro = { n: 'certificado-retiro.pdf' }; c.ingreso = { n: 'certificado-ingreso.pdf' }; c.fEnv = '10/05/2027'; }
      if (i > 1) c.fRes = '12/05/2027';
      if (i === 3) c.motivo = 'El certificado de retiro no está firmado por la liga anterior.';
      j.casos[k(idx, p.doc)] = c; });
    j.sem[idx] = 1; guardar(j);
  }

  /* Vencido no se guarda: sale del momento de las fases (D3, D7 y D8). */
  function efectivo(c) {
    var CI = window.InscNumCiclo, o = {}; for (var x in c) o[x] = c[x];
    if (!CI) return o;
    var ll = CI.cfg('lista-larga').st, no = CI.cfg('nominal').st;
    if (c.est === 'docs' && ll === 'cerrada') o.est = 'venc';
    // Cada fase simula su propio «hoy»: la nominal cuenta como abierta si ya se trabajó, se simuló o la lista larga llegó a su apertura.
    var nom = false; try { nom = !!localStorage.getItem('naowee-inscnum-nominal') || (!!localStorage.getItem(CI.key('nominal')) && (no === 'abierta' || no === 'cerrada')); } catch (_) { }
    if (c.est === 'rev' && ll === 'cerrada' && no !== 'sin' && (nom || (CI.cfg('lista-larga').hoy || '') >= CI.cfg('nominal').abre)) o.est = 'venc';
    return o;
  }

  /* Casos de una delegación. `lista` son sus inscritos sin filtrar; `persiste` indica que esa lista vive en localStorage. */
  function casos(idx, lista, persiste) {
    idx = +idx; lista = lista || [];
    if (persiste) sembrar(idx, lista);
    var j = leer(), out = [], visto = {};
    Object.keys(j.casos).forEach(function (q) { var c = j.casos[q]; if (c.idx === idx) { visto[c.doc] = 1; if (c.est !== 'ret') out.push(efectivo(c)); } });
    if (!persiste) lista.forEach(function (p) { if (!visto[p.doc] && cruzaSemilla(p.doc)) out.push(efectivo(porDefecto(idx, p))); });
    return out;
  }
  function mapa(idx, lista, persiste) { var m = {}; casos(idx, lista, persiste).forEach(function (c) { m[c.doc] = c; }); return m; }

  /* Fuera de la lista: no ocupa cupo ni llega a la nominal. */
  function fuera(c) { return !!c && (c.est === 'rech' || c.est === 'venc'); }
  /* Solo el aprobado (o quien nunca tuvo caso) pasa a la nominal. */
  function pasa(c) { return !c || c.est === 'ok'; }
  function abierto(c) { return !!c && (c.est === 'docs' || c.est === 'rev'); }

  function escribir(c, cambios) {
    var j = leer(), q = k(c.idx, c.doc), r = j.casos[q] || { idx: c.idx, doc: c.doc, de: c.de, est: c.est, p: c.p, retiro: c.retiro, ingreso: c.ingreso, fEnv: c.fEnv };
    for (var x in cambios) r[x] = cambios[x];
    j.casos[q] = r; guardar(j); return efectivo(r);
  }
  /* Al inscribir: abre el caso si el documento cruza con 2023. */
  function abrir(idx, p) {
    var d = cruce(idx, p.doc); if (d < 0) return null;
    return escribir({ idx: +idx, doc: p.doc, de: d, est: 'docs', p: copia(p) }, { est: 'docs', p: copia(p), retiro: null, ingreso: null, fEnv: null, fRes: null, motivo: null, visto: false });
  }
  function adjuntar(c, cual, archivo) { if (c.est !== 'docs') return c; var o = {}; o[cual === 'ingreso' ? 'ingreso' : 'retiro'] = archivo ? { n: archivo.n, t: archivo.t || 0 } : null; return escribir(c, o); }
  function completo(c) { return !!(c && c.retiro && c.ingreso); }
  /* Una sola ida al comité, con los dos certificados. */
  function enviar(c, fecha) { return c.est === 'docs' && completo(c) ? escribir(c, { est: 'rev', fEnv: fecha }) : c; }
  function aprobar(c, fecha) { return c.est === 'rev' ? escribir(c, { est: 'ok', fRes: fecha, motivo: null, visto: false }) : c; }
  function rechazar(c, motivo, fecha) { return c.est === 'rev' && String(motivo || '').trim() ? escribir(c, { est: 'rech', fRes: fecha, motivo: String(motivo).trim(), visto: false }) : c; }
  /* Quitar al deportista retira el caso (D5); la marca evita que la semilla lo vuelva a abrir. */
  function retirar(c) { return escribir(c, { est: 'ret' }); }
  function visto(c) { return escribir(c, { visto: true }); }
  /* Rechazado: esa delegación no puede volver a inscribirlo (D6). */
  function vetado(idx, doc) { var c = leer().casos[k(+idx, String(doc))]; return !!c && c.est === 'rech'; }

  function validarArchivo(f) {
    if (!f) return 'Seleccione un archivo.';
    if (TIPOS.indexOf(f.type) < 0 && !/\.(pdf|jpe?g|png)$/i.test(f.name || '')) return 'El archivo debe ser PDF, JPG o PNG.';
    if (f.size > MAX) return 'El archivo supera los 5 MB.';
    return '';
  }

  return { KEY: KEY, EST: EST, INFO: INFO, FORMATOS: 'PDF, JPG o PNG de hasta 5 MB', MIME: TIPOS, de2023: de2023, cruce: cruce, casos: casos, mapa: mapa, fuera: fuera, pasa: pasa, abierto: abierto,
    abrir: abrir, adjuntar: adjuntar, completo: completo, enviar: enviar, aprobar: aprobar, rechazar: rechazar, retirar: retirar, visto: visto, vetado: vetado, validarArchivo: validarArchivo };
})();
