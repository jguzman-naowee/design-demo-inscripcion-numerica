/* Inscripción nominal: el comité promueve, contra el cupo oficial, a quienes inscribió cada delegación
   en la lista larga. Admin y delegado solo ven. Lo monta sidebar.js; HU en inscripcion-nominal-historias-de-usuario.md. */
window.InscNumNom = (function () {
  'use strict';

  var KEY = 'naowee-inscnum-nominal', N_DEL = 34;
  /* Fechas y «hoy» salen del ciclo de vida (shared/ciclo.js). La fase cierra a mano (comité) o sola al pasar la fecha. */
  var CI = window.InscNumCiclo;
  function ciclo() {
    var c = CI ? CI.cfg('nominal') : { st: 'abierta', abre: '2027-09-01T08:00', cierra: '2027-09-30T23:59', hoy: '2027-09-15T12:00' };
    if (OVER) { c.st = OVER.v === 'antes' ? 'antes' : 'abierta'; c.hoy = OVER.v === 'antes' ? '2027-08-31T12:00' : '2027-09-15T12:00'; }
    return c;
  }
  // ?v=ciclo:<estado> (mapa de flujos) simula el momento solo en memoria: no toca lo guardado.
  var OVER = null;
  function overEstado() {
    OVER.st = { cerrada: null, d: {}, sol: [] };
    if (OVER.v === 'lista' || OVER.v === 'cerrada') finalizarTodas(OVER.st);
    if (OVER.v === 'cerrada') OVER.st.cerrada = { fecha: ahora() };
  }
  /* Pestañas del Admin (shared/ventana.js): Delegaciones y Configuración de la fase, con la pestaña en la ruta. */
  function VT() { return window.InscNumVentana || null; }
  window.addEventListener('inscnum-fase-tab', function (e) {
    if (!S.el || !document.body.contains(S.el) || e.detail.fase !== 'nominal') return;
    S.tab = e.detail.tab; render();
    if (window.InscNum && InscNum.ruta) InscNum.ruta(S.tab === 'config' ? 'configuracion' : '');
  });
  window.addEventListener('inscnum-ventana', function (e) { if (S.el && document.body.contains(S.el) && e.detail.fase === 'nominal') render(); });
  function dmy(x) { return x.slice(8, 10) + '-' + x.slice(5, 7) + '-' + x.slice(0, 4); }
  /* Sin configurar: se ve la lista larga heredada y la selección propia arranca en cero, sin borrar lo guardado. */
  function sinCfg() { return !OVER && ciclo().st === 'sin'; }
  function antes() { return (ciclo().st === 'antes' || sinCfg()) && !leer().cerrada; }
  function lockTxt() { return sinCfg() ? 'Sin configurar' : 'Abre el ' + dmy(ciclo().abre); }
  var LL = function () { return window.InscNumLL; };
  var CON = window.INSCNUM_CONSOLIDADO || { delegaciones: [], filas: [] };
  var DATA = window.INSCNUM_DATA || { reglas: [], mapaNombres: [] };
  var LC = window.INSCNUM_LC || {};
  var GL = { H: 'Hombres', M: 'Mujeres' };

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) { } }
  function ahora() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; var h = ciclo().hoy; return h.slice(8, 10) + '/' + h.slice(5, 7) + '/' + h.slice(0, 4) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function ICO(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    search: ICO('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'), prev: ICO('<path d="m15 6-6 6 6 6"/>'), next: ICO('<path d="m9 6 6 6-6 6"/>'),
    lock: ICO('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), cal: ICO('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>'),
    mujer: ICO('<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>'), hombre: ICO('<circle cx="10" cy="14" r="5"/><path d="M13.5 10.5 20 4m-5 0h5v5"/>'),
    chev: ICO('<path d="m6 9 6 6 6-6"/>'),
    info: ICO('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'), x: ICO('<path d="M6 6l12 12M18 6 6 18"/>'), ok: ICO('<path d="m5 12 4 4 10-10"/>')
  };

  /* ─── Piezas del SDK (Stencil nwt-*): los data-* van en el host, que es lo que leen clics y casos ─── */
  function at(o) { return Object.keys(o || {}).map(function (k) { var v = o[k]; return v == null || v === false ? '' : ' ' + k + (v === true ? '' : '="' + esc(v) + '"'); }).join(''); }
  function btn(v, tx, a, sz) { return '<nwt-button nwt-variant="' + v + '" nwt-size="' + (sz || 'medium') + '"' + at(a) + '>' + tx + '</nwt-button>'; }
  /* LIGERO: en listas de cientos de filas se pinta el marcado del SDK con sus clases de foundations,
     sin un componente por celda: hidratar miles de nwt-* costaba ~3 s por tecla en el buscador. */
  var LIGERO = false;
  function bdg(th, v, tx, x) {
    if (LIGERO) return '<span class="nwt-badge' + (x ? ' nwt-badge--bordered' : '') + '" nwt-size="small" nwt-theme="' + th + '" nwt-variant="' + v + '"><span class="nwt-badge__content"><span class="nwt-badge__label">' + tx + '</span></span></span>';
    return '<nwt-badge nwt-size="small" nwt-theme="' + th + '" nwt-variant="' + v + '"' + (x || '') + '>' + tx + '</nwt-badge>';
  }
  function off(tx) {
    if (LIGERO) return '<span class="nwt-badge nwt-badge--off nwt-badge--bordered" nwt-size="small"><span class="nwt-badge__content"><span class="nwt-badge__label">' + tx + '</span></span></span>';
    return '<nwt-badge nwt-size="small" off bordered>' + tx + '</nwt-badge>';
  }
  /* Aviso fijo: nwt-alert sin cierre; título en <b> y detalle en <span>. */
  function nota(th, ic) { return '<nwt-alert class="nm-alert" visible closable="false" nwt-theme="' + th + '" icon="' + ic + '"><span class="nm-alert__tx">'; }
  var NOTA_FIN = '</span></nwt-alert>';
  /* Colores de barras y leyendas: solo tokens de foundations. */
  var C = { ok: 'var(--naotech-positive-color-700)', borr: 'var(--naotech-primary-color-700)', vacio: 'var(--naotech-app-color-300)', no: 'var(--naotech-app-color-500)', sup: 'var(--naotech-informative-color-700)' };
  function pill(th, tx) { return '<nwt-badge nwt-size="medium" nwt-theme="' + th + '" nwt-variant="quiet" vignette>' + tx + '</nwt-badge>'; }
  /* Tabla: nwt-datatable con su encabezado; cada celda lleva `label` para la vista en tarjetas del móvil.
     Las filas van en un solo envoltorio: Stencil reubica cada hijo del slot y con cientos tardaba segundos. */
  function dtab(cls, cols, filas, vacio) {
    return '<nwt-datatable class="nm-dt ' + cls + '" min-column-width="72px" mobile-cards><nwt-datatable-header slot="header">' +
      cols.map(function (c) { return '<nwt-datatable-title' + at({ size: c[1], class: c[2] }) + '>' + (c[3] ? '<span class="ll-sr">' + c[0] + '</span>' : c[0]) + '</nwt-datatable-title>'; }).join('') +
      '</nwt-datatable-header>' + (filas.length ? '<div class="nm-filas" role="presentation">' + filas.join('') + '</div>' : '<nwt-datatable-record><nwt-datatable-cell class="ll-empty">' + vacio + '</nwt-datatable-cell></nwt-datatable-record>') + '</nwt-datatable>';
  }
  function fila(cols, celdas) {
    if (LIGERO) return '<div class="nwt-datatable__record" role="row">' + celdas.map(function (h, i) { var c = cols[i]; return '<div role="cell"' + at({ class: 'nwt-datatable__cell' + (c[2] ? ' ' + c[2] : ''), 'data-label': c[3] ? null : c[0], style: ancho(c[1]) }) + '>' + h + '</div>'; }).join('') + '</div>';
    return '<nwt-datatable-record>' + celdas.map(function (h, i) { var c = cols[i]; return '<nwt-datatable-cell' + at({ size: c[1], class: c[2], label: c[3] ? null : c[0] }) + '>' + h + '</nwt-datatable-cell>'; }).join('') + '</nwt-datatable-record>';
  }
  /* Mismo cálculo que `size` en nwt-datatable-cell (column-style.ts) para que las filas ligeras alineen con el encabezado. */
  function ancho(z) {
    var mn = 'var(--nwt-datatable-min-column-width, 160px)', mm = /^minmax\(\s*([^,]+),\s*([\d.]+)fr\s*\)$/.exec(z || ''), fr = /^([\d.]+)fr$/.exec(z || '');
    if (mm) { var lo = 'max(' + mn + ', ' + mm[1] + ')'; return 'flex:' + mm[2] + ' 0 ' + lo + ';min-width:' + lo; }
    if (fr) return 'flex:' + fr[1] + ' 0 ' + mn + ';min-width:' + mn;
    return z ? 'flex:0 0 ' + z + ';min-width:max(' + mn + ', ' + z + ')' : null;
  }
  /* El host de nwt-button no recibe foco: se enfoca su <button> interno (nwt-checkbox sí lo recibe).
     Se reintenta porque Stencil oculta (visibility) a los ancestros nwt-* hasta que terminan de hidratar. */
  function foco(h, n) { if (!h || !h.isConnected) return; n = n || 0; var b = /^NWT-(ICON-)?BUTTON$/.test(h.tagName) || h.classList.contains('nwt-icon-button') ? h.querySelector('button, input') : h; if (b) { try { b.focus({ preventScroll: true }); } catch (_) { b.focus(); } }
    if ((!b || document.activeElement !== b) && n < 20) setTimeout(function () { foco(h, n + 1); }, 50); }

  /* ─── Cupo oficial: misma resolución que el consolidado del comité (fase.html, cupos()) ─── */
  var RB = {}; DATA.reglas.forEach(function (r) { RB[r.id] = r; });
  var MAPA = {}; (DATA.mapaNombres || []).forEach(function (m) { MAPA[m.deporte + '|' + m.modalidad] = m; });
  function num(c) { return c == null ? null : typeof c === 'number' ? c : parseInt(String(c).split('–').pop(), 10); }
  function maxOf(rs, f, k) { var v = null; rs.forEach(function (r) { var x = r[f] && r[f][k]; if (typeof x === 'number' && (v == null || x > v)) v = x; }); return v; }
  function reglasDe(dep, mod) { var m = MAPA[dep + '|' + mod], ids = m ? (m.reglaIds && m.reglaIds.length ? m.reglaIds : [m.reglaId]) : []; return { ids: ids, rs: ids.map(function (i) { return RB[i]; }).filter(Boolean) }; }
  // Modalidad con cupo aparte (BMX Freestyle en Ciclismo): su cupo ampliado se pide y aprueba por separado.
  function gx(dep, mod) { var m = MAPA[dep + '|' + mod]; return m && m.cupoAparte ? mod : dep; }
  function oficial(dep, mod, g) {
    var rs = reglasDe(dep, mod).rs, a, s;
    var f = g === 'H' ? 'masc' : 'fem'; a = maxOf(rs, f, 'atletas'); s = maxOf(rs, f, 'suplentes');
    return { a: a == null ? null : a, s: s == null ? (a == null ? null : 0) : s };
  }

  /* ─── Estado guardado: borrador y última versión finalizada van separados (HU-NO-P05) ─── */
  function leer() { if (OVER) { if (!OVER.st) overEstado(); return OVER.st; } if (sinCfg()) return { cerrada: null, d: {}, sol: [] }; try { var j = JSON.parse(lsGet(KEY) || 'null'); if (j && j.d) { j.sol = j.sol || []; return j; } } catch (_) { } return { cerrada: null, d: {}, sol: [] }; }
  function guardar(st) { if (OVER) { OVER.st = st; return; } if (sinCfg()) return; lsSet(KEY, JSON.stringify(st)); }

  /* Excepción puntual (HU-NO-P07/P08): sube atletas y suplentes con el % global de la fase. */
  function sobre(c) { return c == null ? null : window.InscNumSobre ? window.InscNumSobre.max(c) : c; }
  function solDe(st, idx) { return st.sol.filter(function (s) { return s.deleg === idx; }); }
  function aprobados(idx) { var o = {}; solDe(leer(), idx).forEach(function (s) { if (s.est === 'ok') o[s.dep] = s; }); return o; }

  /* ─── Modelo de una delegación ─── */
  function modelo(idx) {
    var ll = LL(), dt = ll && ll.datos ? ll.datos(idx) : { cupos: [], inscritos: [] };
    var filas = {}, orden = [], ap = aprobados(idx);
    dt.inscritos.forEach(function (p) {
      var k = p.dep + '|' + p.mod + '|' + p.g, f = filas[k];
      if (!f) {
        var of = oficial(p.dep, p.mod, p.g);
        var gk = gx(p.dep, p.mod); f = filas[k] = { k: k, dep: p.dep, mod: p.mod, g: p.g, gx: gk, of0: of, of: ap[gk] ? { a: sobre(of.a), s: sobre(of.s) } : of, exc: ap[gk] || null, A: [], S: [], todos: [] }; orden.push(f);
      }
      f[p.rol === 'S' ? 'S' : 'A'].push(p); f.todos.push(p);
    });
    orden.sort(function (a, b) { return a.dep.localeCompare(b.dep, 'es') || a.mod.localeCompare(b.mod, 'es') || a.g.localeCompare(b.g); });
    // Límites que cruzan filas: una regla repartida en varias modalidades (Esgrima) y el conjunto H+M (D19).
    var grupos = [];
    function grupo(id, etq, cap, rol, fs) { if (cap == null || fs.length < 2) return; grupos.push({ id: id, etq: etq, cap: cap, rol: rol, filas: fs }); }
    var porRegla = {};
    orden.forEach(function (f) { var r = reglasDe(f.dep, f.mod); if (r.ids.length === 1) (porRegla[r.ids[0] + '|' + f.g] = porRegla[r.ids[0] + '|' + f.g] || []).push(f); });
    Object.keys(porRegla).forEach(function (k) {
      var fs = porRegla[k]; if (fs.length < 2) return;
      var etq = fs[0].dep + ' · ' + fs.map(function (f) { return f.mod; }).join(' + ') + ' · ' + GL[fs[0].g];
      grupo('r:' + k + ':A', etq, fs[0].of.a, 'A', fs); grupo('r:' + k + ':S', etq, fs[0].of.s, 'S', fs);
    });
    var porMod = {};
    // Con cupo por prueba, el conjunto H+M sigue siendo de la modalidad: junta todas sus pruebas.
    function gmDe(f) { var r = reglasDe(f.dep, f.mod).rs[0]; return r && r.grupoMod; }
    orden.forEach(function (f) { if (f.g === 'X') return; var gm = gmDe(f), k = gm ? f.dep + '|' + gm.modalidad : f.dep + '|' + f.mod; (porMod[k] = porMod[k] || []).push(f); });
    Object.keys(porMod).forEach(function (k) {
      var fs = porMod[k], gm = gmDe(fs[0]), ids = (gm ? [gm.id] : reglasDe(fs[0].dep, fs[0].mod).ids).filter(function (i) { return LC[i]; });
      if (!ids.length) return;
      var a = Math.max.apply(null, ids.map(function (i) { return LC[i].a || 0; })), s = ids.map(function (i) { return LC[i].s; }).filter(function (x) { return x != null; });
      var etq = fs[0].dep + ' · ' + (gm ? gm.modalidad + ' (todas las pruebas)' : fs[0].mod) + ' · Hombres + Mujeres';
      grupo('lc:' + k + ':A', etq, a ? (ap[fs[0].gx] ? sobre(a) : a) : null, 'A', fs); if (s.length) grupo('lc:' + k + ':S', etq, ap[fs[0].gx] ? sobre(Math.max.apply(null, s)) : Math.max.apply(null, s), 'S', fs);
    });
    var m = { idx: idx, filas: orden, grupos: grupos, total: dt.inscritos.length, porId: {} };
    orden.forEach(function (f) { f.todos.forEach(function (p) { m.porId[p.id] = { p: p, f: f }; }); });
    return m;
  }
  /* Exceso: lo inscrito con un rol supera algún límite que lo cubre (por fila o de grupo). */
  function excede(m, f, rol) {
    var cap = rol === 'A' ? f.of.a : f.of.s;
    if (cap != null && f[rol].length > cap) return true;
    return m.grupos.some(function (g) { return g.rol === rol && g.filas.indexOf(f) >= 0 && g.filas.reduce(function (s, x) { return s + x[rol].length; }, 0) > g.cap; });
  }
  /* Decisión por defecto: si un rol cabe, queda promovido; si no, queda por decidir. */
  function porDefecto(m) {
    var d = {};
    m.filas.forEach(function (f) { ['A', 'S'].forEach(function (r) { var ex = excede(m, f, r); f[r].forEach(function (p) { d[p.id] = ex ? null : r; }); }); });
    return d;
  }
  /* Delegaciones sembradas: la mayoría ya finalizada para que el cierre se pueda ver (Atlántico arranca pendiente). */
  function semilla(m) {
    var ll = LL(), atl = ll ? ll.ATL : -1, h = hash('nom' + m.idx) % 10;
    if (!m.total) return { est: 'fin', dec: {}, fin: { dec: {}, fecha: '02/09/2027 10:15' }, auto: true };
    if (m.idx === atl || h < 2) return { est: 'pend', dec: null, fin: null };
    var d = porDefecto(m);
    // El comité escoge en el orden de la lista larga; el resto pasa a suplente si cabe.
    completar(m, d, Object.keys(d));
    if (h < 4) { var parcial = {}; Object.keys(d).forEach(function (id, i) { parcial[id] = i % 3 ? d[id] : null; }); return { est: 'borr', dec: parcial, fin: null }; }
    return { est: 'fin', dec: d, fin: { dec: d, fecha: ('0' + (1 + h)).slice(-2) + '/09/2027 1' + h + ':30' } };
  }
  // Antes de abrir nadie ha revisado: la semilla de finalizadas solo aplica con la etapa abierta.
  function reg(st, m) { if (!st.cerrada && (ciclo().st === 'antes' || sinCfg())) { var d0 = {}; Object.keys(m.porId).forEach(function (k) { d0[k] = null; }); return { est: 'pend', dec: d0, fin: null }; } return sana(m, st.d[m.idx]) || semilla(m); }
  /* Una finalizada guardada antes de que cambiara la lista larga puede no traer a todos: se completa al leer. */
  function sana(m, r) {
    if (!r || r.est !== 'fin' || !r.dec || !r.fin) return r;
    var ids = Object.keys(m.porId), d = r.dec; if (ids.every(function (id) { return d[id]; })) return r;
    d = completar(m, JSON.parse(JSON.stringify(d)), ids);
    return { est: r.est, dec: d, fin: { dec: d, fecha: r.fin.fecha, exc: r.fin.exc }, reab: r.reab, sim: r.sim };
  }
  function decActual(st, m) { var r = reg(st, m); return r.dec || porDefecto(m); }

  /* ¿Cabe una persona más con ese rol? Revisa la fila y todos los grupos que la cubren. */
  function cuenta(m, d, fs, rol, sin) { var n = 0; fs.forEach(function (f) { f.todos.forEach(function (p) { if (p.id !== sin && d[p.id] === rol) n++; }); }); return n; }
  function puede(m, d, id, rol) {
    var e = m.porId[id]; if (!e) return false;
    if (rol === 'N') return true;
    if (rol === 'A' && e.p.rol === 'S') return false;
    var cap = rol === 'A' ? e.f.of.a : e.f.of.s;
    if (cap != null && cuenta(m, d, [e.f], rol, id) >= cap) return false;
    return !m.grupos.some(function (g) { return g.rol === rol && g.filas.indexOf(e.f) >= 0 && cuenta(m, d, g.filas, rol, id) >= g.cap; });
  }
  /* Regla única para completar cupos (semilla, sana, finalizarTodas y HU-NO-P09): en el orden dado,
     atleta si cabe, si no suplente, si no no promovido. Nunca toca a quien ya tiene decisión. */
  function completar(m, d, ids) { ids.forEach(function (id) { if (!d[id]) d[id] = puede(m, d, id, 'A') ? 'A' : puede(m, d, id, 'S') ? 'S' : 'N'; }); return d; }
  /* Con el cupo lleno se puede intercambiar con quien ocupa ese rol en la misma fila: los totales no cambian. */
  function ocupan(m, d, id, rol) {
    var e = m.porId[id]; if (!e || (rol === 'A' && e.p.rol === 'S')) return [];
    return e.f.todos.filter(function (p) { return p.id !== id && d[p.id] === rol; });
  }
  /* Quien no tiene decisión y ya no cabe en ningún rol queda «No promovido» sin que el comité lo marque. */
  function efectiva(m, d, id) {
    var v = d[id]; if (v) return v;
    return puede(m, d, id, 'A') || puede(m, d, id, 'S') ? null : 'N';
  }
  function resumen(m, d) {
    var r = { A: 0, S: 0, N: 0, dec: 0, capA: 0 };
    m.filas.forEach(function (f) { if (f.of.a != null) r.capA += Math.min(f.of.a, f.todos.length); f.todos.forEach(function (p) { var v = efectiva(m, d, p.id); if (v) r[v]++; else r.dec++; }); });
    return r;
  }
  function filaDec(m, d, f) { return f.todos.filter(function (p) { return !efectiva(m, d, p.id); }).length; }

  /* ─── Vista ─── */
  // DC-118: visible desde el 3-dic-2026; en false vuelve a ocultar «Solicitar sobreestimación».
  var MOSTRAR_SOLICITUD = true;
  var S = { el: null, code: null, deleg: null, fila: null, q: '', est: '', sest: '', soloDec: false, mq: '', gen: '', ord: 'az', dlg: null, F: {}, toast: '', back: null, pick: [], pickF: null, backSel: null, perfil: null, ptab: 'datos' };
  function ro() { return S.code !== 'comite' || !!leer().cerrada || antes(); }

  /* ─── Ciclo de vida en «Simular»: «Lista para cerrar» es abierta con las 34 finalizadas ─── */
  function estado() {
    if (leer().cerrada) return leer().cerrada.auto ? 'fecha' : 'cerrada';
    if (sinCfg()) return 'sin';
    if (ciclo().st === 'antes') return 'antes';
    return todas().every(function (x) { return x.r.est === 'fin'; }) ? 'lista' : 'abierta';
  }
  function simGrupo() {
    return { attr: 'ciclo', label: 'Ciclo de vida de la fase', cur: estado(), opts: [
      ['sin', 'Sin configurar', 'Se ven las personas de la lista larga; nadie promovido y sin fechas.'],
      ['antes', 'Aún no abre', 'Nadie promueve todavía; se ve la fecha de apertura.'],
      ['abierta', 'Abierta', 'El comité promueve y finaliza delegación por delegación.'],
      ['lista', 'Lista para cerrar', 'Las 34 delegaciones finalizadas: el comité ya puede cerrar.'],
      ['cerrada', 'Cerrada por el comité', 'El comité cerró: la lista de quienes viajan quedó en firme.'],
      ['fecha', 'Cerrada por fecha', 'Llegó el cierre: la fase cerró sola y completó las delegaciones sin finalizar.']] };
  }
  // Las finalizadas por la simulación llevan `sim`: «Abierta» las quita y vuelve la mezcla sembrada.
  function finalizarTodas(st, fecha) {
    for (var i = 0; i < N_DEL; i++) {
      var m = modelo(i), r = reg(st, m); if (r.est === 'fin' && r.dec && !resumen(m, r.dec).dec) continue;
      // Se recorre todo el modelo, no las llaves guardadas: un borrador viejo puede no traer a todos.
      var d = JSON.parse(JSON.stringify(r.dec || porDefecto(m))), f = {}, ex = [];
      completar(m, d, Object.keys(m.porId));
      Object.keys(m.porId).forEach(function (k) { f[k] = d[k]; });
      m.filas.forEach(function (x) { if (x.exc && ex.indexOf(x.gx) < 0) ex.push(x.gx); });
      st.d[i] = { est: 'fin', dec: f, fin: { dec: f, fecha: fecha || ahora(), exc: ex }, sim: 1 };
    }
  }
  /* Al pasar la fecha de cierre la fase cierra sola; a las delegaciones sin finalizar se les completa con la regla de siempre. */
  function cierrePorFecha(st) {
    var z = ciclo().cierra, f = z.slice(8, 10) + '/' + z.slice(5, 7) + '/' + z.slice(0, 4) + ' ' + z.slice(11);
    finalizarTodas(st, f); st.cerrada = { fecha: f, auto: true };
    // La fecha tope de una solicitud es el cierre de la nominal: la pendiente vence y rige el cupo oficial.
    st.sol.forEach(function (s) { if (s.est === 'pend') { s.est = 'venc'; s.fechaRes = f; } });
    guardar(st);
  }
  function autoCierre() { if (OVER) return; var st = leer(); if (!st.cerrada && ciclo().st === 'cerrada') cierrePorFecha(st); }
  // Para ver «Vencida»: Atlántico llega al cierre por fecha con una solicitud sin responder.
  function solSinRespuesta(st) {
    var ll = LL(), m = ll && modelo(ll.ATL), dep = m ? elegibles(st, m)[0] : null, z = ciclo().abre; if (!dep) return;
    st.sol.push({ id: 's-venc', deleg: ll.ATL, dep: dep, just: 'Pedimos llevar a los atletas inscritos por encima del cupo.', fecha: z.slice(8, 10) + '/' + z.slice(5, 7) + '/' + z.slice(0, 4) + ' ' + z.slice(11), est: 'pend' });
  }
  function simular(v) {
    // Cada momento parte de cero (CI.simular borra lo guardado) y siembra solo lo suyo.
    OVER = null;
    if (CI) CI.simular('nominal', v === 'sin' ? 'sin' : v === 'antes' ? 'antes' : v === 'fecha' ? 'cerrada' : 'abierta');
    var st = { cerrada: null, d: {}, sol: [] };
    if (v === 'fecha') { solSinRespuesta(st); cierrePorFecha(st); }
    if (v === 'lista' || v === 'cerrada') finalizarTodas(st);
    if (v === 'cerrada') st.cerrada = { fecha: ahora() };
    if (v === 'lista' || v === 'cerrada') guardar(st);
    S.dlg = null; S.F = {}; S.pick = []; S.perfil = null;
    if (S.code !== 'delegado') S.deleg = null;
    render();
    try { window.dispatchEvent(new CustomEvent('inscnum-ciclo')); } catch (_) { }
  }
  function simLocal() {
    if (!CI) return;
    window.__inscnumLocalSim = { grupos: function () { return [simGrupo()]; }, set: function (a, v) { if (a === 'ciclo') simular(v); } };
    try { window.dispatchEvent(new CustomEvent('inscnum-local-sim')); } catch (_) { }
  }

  function mount(el, code, o) {
    S.el = el; S.code = code; S.tab = code === 'admin' && VT() && o && o.tab === 'configuracion' ? 'config' : 'del'; S.deleg = code === 'delegado' ? (LL() ? LL().ATL : 0) : null; S.fila = null; S.q = ''; S.est = ''; S.mq = ''; S.gen = ''; S.ord = 'az'; S.dlg = null; S.perfil = null;
    /* Variante pedida por ?v= (mapa de flujos): detalle de Atlántico, un diálogo o un filtro, sin clics. */
    var V = window.InscNumV ? window.InscNumV() : {};
    if (code !== 'delegado' && V.nom === 'detalle' && LL()) S.deleg = LL().ATL;
    if (code === 'comite' && /^(fin|sol|cerrar|resolver)$/.test(V.dlg || '')) { if (V.dlg !== 'cerrar' && LL()) S.deleg = LL().ATL; S.dlg = V.dlg; }
    if (/^(pend|borr|fin)$/.test(V.est || '')) S.est = V.est;
    OVER = /^(antes|abierta|lista|cerrada)$/.test(V.ciclo || '') ? { v: V.ciclo } : null;
    // perfil:datos|promociones abre el perfil de la primera persona de Atlántico (HU-NO-P10).
    if (/^(datos|promociones)$/.test(V.perfil || '') && LL()) {
      if (code !== 'delegado') S.deleg = LL().ATL;
      var f0 = modelo(S.deleg).filas[0]; S.perfil = f0 && f0.todos[0] ? f0.todos[0].id : null; S.ptab = V.perfil;
    }
    el.addEventListener('click', onClick); el.addEventListener('input', onInput); el.addEventListener('change', onCampo); el.addEventListener('nwtChange', onNwt);
    render(); simLocal();
  }
  /* Buscadores y selects del SDK avisan con nwtChange (valor en e.detail), no con input/change nativos. */
  function onNwt(e) {
    var h = e.target; if (!h || !h.hasAttribute) return;
    if (h.hasAttribute('data-pick')) { var id = h.getAttribute('data-pick'); S.pick = S.pick.filter(function (x) { return x !== id; }).concat(e.detail ? [id] : []); return pintarSel(); }
    if (h.hasAttribute('data-pick-all')) { S.pick = e.detail ? null : []; return pintarSel(true); }
    if (h.hasAttribute('data-q')) { S.q = e.detail || ''; return render(); }
    if (h.hasAttribute('data-mq')) { S.mq = e.detail || ''; S.pick = []; return render(); }
    if (h.hasAttribute('data-sel')) { var k = h.getAttribute('data-sel'), v = String(e.detail == null ? '' : e.detail); if (k === 'solo') S.soloDec = v === '1'; else S[k] = v; S.pick = []; return render(); }
    // Pestañas del perfil: solo se alterna el panel, sin repintar, para no perder el foco del nwt-tabs.
    if (h.hasAttribute('data-ptab')) { S.ptab = String(e.detail); Array.prototype.forEach.call(S.el.querySelectorAll('[data-pp]'), function (x) { x.hidden = x.getAttribute('data-pp') !== S.ptab; }); }
  }
  /* Arreglos de los nwt-* (items de pestañas y del perfil) son propiedades: llegan en data-props. */
  function props() {
    Array.prototype.forEach.call(S.el.querySelectorAll('[data-props]'), function (h) {
      var o = JSON.parse(h.getAttribute('data-props')), tag = h.tagName.toLowerCase(), set = function () { Object.keys(o).forEach(function (k) { h[k] = o[k]; }); };
      if (window.customElements && !customElements.get(tag)) customElements.whenDefined(tag).then(set); else set();
    });
  }
  /* Las opciones de nwt-select son una propiedad (arreglo): el HTML las trae en data-opts y aquí se cargan. */
  function selects() {
    Array.prototype.forEach.call(S.el.querySelectorAll('nwt-select[data-opts]'), function (s) {
      var o = JSON.parse(s.getAttribute('data-opts')), v = s.getAttribute('data-val');
      var set = function () { s.options = o; s.value = v; };
      if (window.customElements && !customElements.get('nwt-select')) customElements.whenDefined('nwt-select').then(set); else set();
    });
  }
  function render() {
    if (!S.el) return;
    if (!LL() || !LL().datos) { S.el.innerHTML = '<div class="ll nm">' + nota('neutral', 'info') + '<b>Falta la lista larga</b><span>La nominal parte de lo inscrito en la lista larga.</span>' + NOTA_FIN + '</div>'; return; }
    autoCierre();
    // Reemplazar el DOM resetea scroll y foco; se restauran para que tocar o filtrar no suba la página.
    var sc = [], n0 = S.el; while (n0) { if (n0.scrollTop) sc.push([n0, n0.scrollTop]); n0 = n0.parentElement; }
    var wy = window.scrollY, ae = document.activeElement, vivo = ae && ae.closest ? ae.closest('nwt-searchbox') : null;
    // El buscador con foco se reinserta vivo: rehidratar uno nuevo perdería teclas mientras carga.
    var clave = vivo && S.el.contains(vivo) ? (vivo.hasAttribute('data-mq') ? '[data-mq]' : '[data-q="' + vivo.getAttribute('data-q') + '"]') : null, pos = clave ? ae.selectionStart : null;
    var html = (S.perfil && S.deleg !== null && vistaPerfil()) || (S.code === 'delegado' ? vistaDelegado() : S.deleg === null ? vistaLista() : vistaDetalle());
    S.el.innerHTML = '<div class="ll nm">' + html + '</div>' + dlgHtml() + '<div class="ll-toast" role="status" aria-live="polite"></div>';
    if (clave) { var nv = S.el.querySelector(clave); if (nv) { nv.replaceWith(vivo); var qi = vivo.querySelector('input'); if (qi) { qi.focus({ preventScroll: true }); try { qi.setSelectionRange(pos, pos); } catch (_) { } } } }
    selects(); props(); if (VT()) VT().wire(S.el);
    var dl = S.el.querySelector('dialog'); if (dl && !dl.open) { try { dl.showModal(); } catch (_) { dl.setAttribute('open', ''); } }
    sc.forEach(function (x) { x[0].scrollTop = x[1]; }); window.scrollTo(0, wy);
    if (S.toast) { toast(S.toast); S.toast = ''; }
    var er = S.el.querySelector('dialog .has-err select, dialog .has-err textarea'); if (er) er.focus();
    // El foco vuelve al botón que abrió el modal; dentro del modal arranca en la opción marcada.
    var op = S.el.querySelector('dialog .nm-opt input:checked, dialog .nm-opt input:not(:disabled)'); if (op) op.focus();
    if (!S.dlg && S.back) { foco(S.el.querySelector('[data-decidir="' + String(S.back).replace(/"/g, '\\"') + '"]')); S.back = null; }
    // Acciones en lote: el foco vuelve a quien abrió el modal o, si ya no está, al título de la fila.
    if (!S.dlg && S.backSel) { foco(S.el.querySelector(S.backSel) || S.el.querySelector('#nm-tfila')); S.backSel = null; }
  }
  function nombre(i) { var ll = LL(), n = CON.delegaciones[i] || ''; return ll && ll.corto ? ll.corto(n) : n; }

  function cabecera(o) {
    return '<header class="ll-hd">' + (o.back || '') + '<div class="ll-hd__tt"><h1>' + o.title + '</h1>' + (o.pill || '') +
      (o.acts ? '<span class="ll-hd__acts">' + o.acts + '</span>' : '') + '</div>' + (o.p ? '<p>' + o.p + '</p>' : '') + (o.dl ? '<dl class="ll-k">' + o.dl + '</dl>' : '') + '</header>';
  }
  function ind(dt, v, u, extra, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + dt + '</dt><dd><span class="ll-v"><b>' + v + '</b>' + (u || '') + '</span>' + (extra || '') + '</dd></div>'; }
  function barra(seg, tot) { return '<span class="ll-sg" aria-hidden="true">' + seg.map(function (g) { return '<i style="background:' + g[1] + ';width:' + (tot ? (g[0] / tot * 100).toFixed(2) : 0) + '%"></i>'; }).join('') + '</span>'; }
  function leyenda(l) { return '<span class="ll-lg">' + l.map(function (g) { return '<span><i style="background:' + g[1] + '"></i>' + g[0] + '</span>'; }).join('') + '</span>'; }
  function indCierre() {
    var c = ciclo(), cer = leer().cerrada, dd = function (a, b) { return Math.round((new Date(b.slice(0, 10)) - new Date(a.slice(0, 10))) / 864e5); };
    if (cer) return ind('Cierre de la etapa', esc(cer.fecha.slice(0, 10)), '', '<span class="ll-d">' + I.lock + (cer.auto ? 'Cerrada por fecha' : 'Cerrada por el comité') + '</span>', 'cz');
    if (sinCfg()) return ind('Apertura de la etapa', 'Sin fechas', '', '<span class="ll-d">' + I.cal + 'Por definir</span>', 'cz');
    if (c.st === 'antes') { var a = dd(c.hoy, c.abre); return ind('Apertura de la etapa', Math.max(a, 0), a === 1 ? 'día restante' : 'días restantes', '<span class="ll-d">' + I.cal + dmy(c.abre) + ' · ' + c.abre.slice(11) + '</span>', 'cz'); }
    var d = dd(c.hoy, c.cierra);
    return ind('Cierre de la etapa', Math.max(d, 0), d === 1 ? 'día restante' : 'días restantes', '<span class="ll-d">' + I.cal + dmy(c.cierra) + ' · ' + c.cierra.slice(11) + '</span>', 'cz');
  }
  function search(name, ph, val) { return '<nwt-searchbox class="ll-search" nwt-size="medium"' + at({ 'data-q': name, placeholder: ph, value: val }) + '></nwt-searchbox>'; }
  function faseBadge() { return leer().cerrada ? pill('neutral', 'Cerrada') : sinCfg() ? pill('neutral', 'Sin configurar') : antes() ? pill('informative', 'Aún no abre') : pill('positive', 'Abierta'); }
  function abreTxt() { var c = ciclo(); if (sinCfg()) return 'La inscripción nominal aún no está configurada.'; return 'La inscripción nominal abre el ' + dmy(c.abre) + ' a las ' + c.abre.slice(11) + '.'; }
  var EST_TXT = { pend: 'Pendiente', borr: 'Promoción en curso', fin: 'Finalizada' };
  function estBadge(r) {
    if (r.auto) return off('Sin inscritos');
    if (r.est === 'fin') return bdg('positive', 'loud', 'Finalizada');
    if (r.est === 'borr') return bdg('caution', 'quiet', r.fin ? 'Reabierta' : 'Promoción en curso');
    return off('Pendiente');
  }
  var DEC_TXT = { A: 'Promovido', S: 'Promovido como suplente', N: 'No promovido' };
  function decBadge(v) {
    if (v === 'A') return bdg('positive', 'loud', 'Promovido');
    if (v === 'S') return bdg('informative', 'loud', 'Promovido como suplente');
    if (v === 'N') return off('No promovido');
    return bdg('caution', 'mute', 'Por decidir', ' bordered');
  }
  function rolTxt(p) { return p.rol === 'S' ? 'Suplente' : 'Atleta'; }
  function capTxt(c) { return c == null ? 'sin tope' : fmt(c); }

  /* ── Solicitudes de sobreestimación (HU-NO-P07/P08) ── */
  function pct() { return window.InscNumSobre ? window.InscNumSobre.pct() : 40; }
  function pendiente(st, idx) { return solDe(st, idx).filter(function (s) { return s.est === 'pend'; })[0] || null; }
  // Solo deportes con atletas por fuera del cupo y sin otra solicitud pendiente o aprobada.
  function elegibles(st, m) {
    var ya = {}, o = []; solDe(st, m.idx).forEach(function (s) { if (s.est !== 'rech') ya[s.dep] = 1; });
    m.filas.forEach(function (f) { if (!ya[f.gx] && o.indexOf(f.gx) < 0 && excede(m, f, 'A')) o.push(f.gx); });
    return o;
  }
  function solBadge(s) {
    return s.est === 'ok' ? bdg('positive', 'loud', 'Aprobada') : s.est === 'rech' ? bdg('negative', 'loud', 'Rechazada') : s.est === 'venc' ? off('Vencida') : bdg('caution', 'quiet', 'Pendiente');
  }
  function solTabla(l, acc, conDel) {
    var cols = (conDel ? [['Delegación', '1fr']] : []).concat([['Deporte', '1fr'], ['Justificación', 'minmax(220px, 2fr)', 'nm-just'], ['Solicitada el', '150px', 'muted'], ['Estado', '1fr']]).concat(acc ? [['Acción', '200px', 'nm-end', 1]] : []);
    return dtab('nm-sol', cols, l.map(function (s) {
      var det = s.est === 'rech' ? 'Motivo: ' + esc(s.motivo) : s.est === 'ok' ? 'El ' + esc(s.fechaRes) : s.est === 'venc' ? 'Sin respuesta al cierre del ' + esc(s.fechaRes) + '; rige el cupo oficial' : '';
      return fila(cols, (conDel ? ['<span class="ll-del">' + esc(nombre(s.deleg)) + '</span>'] : []).concat([esc(s.dep), esc(s.just), esc(s.fecha),
        '<span class="nm-est">' + solBadge(s) + (det ? '<span class="nm-mot">' + det + '</span>' : '') + '</span>'])
        .concat(acc ? [s.est === 'pend' ? '<span class="nm-acc">' + btn('mute', 'Rechazar', { 'data-rech': s.id }, 'small') + btn('loud', 'Aprobar', { 'data-apr': s.id }, 'small') + '</span>' : ''] : []));
    }), 'No hay solicitudes de sobreestimación.');
  }
  function bandeja(st) {
    var EST = [['', 'Todas'], ['pend', 'Pendientes'], ['ok', 'Aprobadas'], ['rech', 'Rechazadas'], ['venc', 'Vencidas']];
    var l = st.sol.map(function (s, i) { return { s: s, i: i }; }).filter(function (x) { return !S.sest || x.s.est === S.sest; })
      .sort(function (a, b) { return (a.s.est === 'pend' ? 0 : 1) - (b.s.est === 'pend' ? 0 : 1) || b.i - a.i; }).map(function (x) { return x.s; });
    return '<section class="ll-card" aria-labelledby="nm-tsol"><div class="ll-bar"><h2 id="nm-tsol">Solicitudes de sobreestimación <span class="ll-count">' + l.length + '</span></h2><div class="ll-acts">' +
      '<div class="ll-seg" role="group" aria-label="Estado de la solicitud">' + EST.map(function (o) { return '<button type="button" data-sest="' + o[0] + '" aria-pressed="' + (S.sest === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div></div>' +
      solTabla(l, !st.cerrada && !antes(), true) + '</section>';
  }

  /* ── Admin y Comité: las 34 delegaciones ── */
  function todas() {
    var st = leer();
    return CON.delegaciones.slice(0, N_DEL).map(function (n, i) { var m = modelo(i), r = reg(st, m), d = r.dec || porDefecto(m), rs = resumen(m, d); return { i: i, m: m, r: r, rs: rs, nom: nombre(i), full: n }; });
  }
  function vistaLista() {
    var st = leer(), l = todas(), fin = l.filter(function (x) { return x.r.est === 'fin'; }).length, borr = l.filter(function (x) { return x.r.est === 'borr'; }).length;
    var prom = l.reduce(function (s, x) { return s + x.rs.A + x.rs.S; }, 0), tot = l.reduce(function (s, x) { return s + x.m.total; }, 0);
    var faltan = l.filter(function (x) { return x.r.est !== 'fin'; });
    var acts = antes() ? '<span class="ll-lock">' + I.lock + lockTxt() + '</span>'
      : S.code === 'comite' && !st.cerrada
      ? btn('loud', 'Cerrar inscripción nominal', { 'data-act': 'cerrar-fase', icon: 'padlock-close', 'aria-disabled': faltan.length ? 'true' : null })
      : S.code === 'admin' ? '<span class="ll-lock">' + I.lock + 'Solo lectura: decide el comité organizador</span>' : '';
    var q = norm(S.q), vis = l.filter(function (x) {
      if (S.est && (S.est === 'fin' ? x.r.est !== 'fin' : x.r.est !== S.est)) return false;
      return !q || norm(x.nom + ' ' + x.full).indexOf(q) >= 0;
    });
    var aviso = st.cerrada ? nota('positive', 'positive') + '<b>Inscripción nominal cerrada</b><span>' + (st.cerrada.auto ? 'Cerró sola el ' + esc(st.cerrada.fecha) + ' al llegar la fecha de cierre; las delegaciones sin finalizar se completaron con la regla de siempre. ' : 'Se cerró el ' + esc(st.cerrada.fecha) + '. ') + 'La lista de quienes van a los Juegos quedó en firme y nadie puede cambiarla.</span>' + NOTA_FIN
      : antes() ? nota('neutral', 'calendar') + '<b>' + abreTxt() + '</b><span>' + (sinCfg() ? 'Cuando se definan sus fechas y abra, el' : 'Desde ese día el') + ' comité organizador promueve, dentro del cupo oficial, a quienes cada delegación inscribió en la lista larga.</span>' + NOTA_FIN
      : !faltan.length ? nota('positive', 'positive') + '<b>Las ' + l.length + ' delegaciones están finalizadas</b><span>' + (S.code === 'comite' ? 'Ya puede cerrar la inscripción nominal. Al cerrarla, la lista de quienes van a los Juegos queda en firme.' : 'Falta que el comité organizador cierre la inscripción nominal.') + '</span>' + NOTA_FIN
      : S.code === 'comite' && faltan.length ? nota('neutral', 'info') + '<b>Para cerrar la inscripción nominal faltan ' + faltan.length + ' delegaciones por finalizar</b><span>' + esc(faltan.slice(0, 6).map(function (x) { return x.nom; }).join(', ') + (faltan.length > 6 ? ' y ' + (faltan.length - 6) + ' más' : '')) + '. Si llega el ' + dmy(ciclo().cierra) + ' sin finalizarlas, la fase cierra sola y se les completan los pendientes: atleta si cabe, si no suplente, si no no promovido.</span>' + NOTA_FIN : '';
    var EST = [['', 'Todas'], ['pend', 'Pendientes'], ['borr', 'Promoción en curso'], ['fin', 'Finalizadas']];
    var tabs = S.code === 'admin' && VT();
    return cabecera({ title: 'Inscripción nominal por delegación', pill: faseBadge(), acts: tabs && S.tab === 'config' ? '' : acts,
      p: 'El comité organizador define, dentro del cupo oficial, quiénes de la lista larga viajan a los Juegos.',
      dl: ind('Delegaciones finalizadas', fin, 'de ' + l.length, barra([[fin, C.ok], [borr, C.borr]], l.length) + leyenda([[borr + ' con promoción en curso', C.borr], [(l.length - fin - borr) + ' pendientes', C.vacio]])) +
        ind('Deportistas promovidos', fmt(prom), 'de ' + fmt(tot) + ' inscritos', barra([[prom, C.ok]], tot)) + indCierre() }) +
      (tabs ? VT().tabs('nominal', S.tab) : '') + (tabs && S.tab === 'config' ? VT().html('nominal') : aviso + (S.code === 'admin' ? bandeja(st) : '') +
      '<section class="ll-card" aria-labelledby="nm-tdel"><div class="ll-bar"><h2 id="nm-tdel">Delegaciones <span class="ll-count">' + vis.length + '</span></h2><div class="ll-acts">' +
      '<div class="ll-seg" role="group" aria-label="Estado de la delegación">' + EST.map(function (o) { return '<button type="button" data-est="' + o[0] + '" aria-pressed="' + (S.est === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      search('q', 'Buscar delegación', S.q) + '</div></div>' +
      dtab('ll-table--del', DCOL, vis.map(function (x) {
        return fila(DCOL, ['<span class="ll-del">' + esc(x.nom) + '</span>', '<span class="nm-est">' + estBadge(x.r) + (pendiente(st, x.i) ? bdg('caution', 'mute', 'Sobreestimación pendiente', ' bordered') : '') + '</span>', fmt(x.m.total), fmt(x.rs.A + x.rs.S),
          !antes() && x.rs.dec ? '<span class="nm-dec">' + x.rs.dec + '</span>' : '<span class="muted">—</span>', '<span class="muted">' + (x.r.est === 'fin' && x.r.fin ? esc(x.r.fin.fecha) : '—') + '</span>',
          x.m.total ? btn('mute', S.code === 'comite' && !ro() && x.r.est !== 'fin' ? 'Revisar' : 'Ver detalle', { 'data-deleg': x.i, 'icon-end': 'chevron-right' }, 'small') : '']);
      }), 'Ninguna delegación coincide con la búsqueda.') + '</section>');
  }
  /* Mínimos que suman < 890px para que a 1280 siga como tabla y no pase a tarjetas (DC-179). */
  var DCOL = [['Delegación', 'minmax(150px, 2fr)'], ['Estado', 'minmax(150px, 1.4fr)'], ['Inscritos', '84px', 'nm-num'], ['Promovidos', '96px', 'nm-num'], ['Por decidir', '96px', 'nm-num'], ['Finalizada el', '132px'], ['Acción', '128px', 'nm-end', 1]];

  /* ── Detalle de una delegación (comité edita; admin solo ve) ── */
  function vistaDetalle() {
    var st = leer(), m = modelo(S.deleg), r = reg(st, m), d = r.dec || porDefecto(m), rs = resumen(m, d), edit = !ro() && r.est !== 'fin';
    if (!S.fila || !m.filas.some(function (f) { return f.k === S.fila; })) { var p = m.filas.filter(function (f) { return filaDec(m, d, f); })[0] || m.filas[0]; S.fila = p ? p.k : null; }
    var ps = pendiente(st, S.deleg), sols = solDe(st, S.deleg), listo = !rs.dec && !excesoGrupo(m, d).length && !ps;
    var pedir = MOSTRAR_SOLICITUD && S.code === 'comite' && !st.cerrada && elegibles(st, m).length ? btn('mute', 'Solicitar sobreestimación', { 'data-act': 'solicitar' }) : '';
    var acts = S.code === 'admin' ? '<span class="ll-lock">' + I.lock + 'Solo lectura: decide el comité organizador</span>'
      : st.cerrada ? '<span class="ll-lock">' + I.lock + 'Inscripción nominal cerrada</span>'
      : antes() ? '<span class="ll-lock">' + I.lock + lockTxt() + '</span>'
      : pedir + (r.est === 'fin' ? btn('mute', 'Reabrir', { 'data-act': 'reabrir' })
      : (edit && rs.dec ? btn('mute', 'Resolver pendientes', { 'data-act': 'resolver' }) : '') +
        btn('loud', 'Finalizar delegación', { 'data-act': 'finalizar', icon: 'positive', 'aria-disabled': listo ? null : 'true' }));
    var avSol = ps ? nota('neutral', 'info') + '<b>Solicitud de sobreestimación pendiente para ' + esc(ps.dep) + '</b><span>' +
      (S.code === 'admin' ? 'El comité no puede finalizar esta delegación hasta que usted responda la solicitud.' : 'Puede seguir decidiendo, pero no podrá finalizar la delegación hasta que el administrador responda.') + '</span>' + NOTA_FIN : '';
    var tSol = sols.length ? '<section class="ll-card" aria-labelledby="nm-tsold"><div class="ll-bar"><h2 id="nm-tsold">Solicitudes de sobreestimación <span class="ll-count">' + sols.length + '</span></h2></div>' + solTabla(sols.slice().reverse(), S.code === 'admin' && !st.cerrada, false) + '</section>' : '';
    var sub = r.est === 'fin' ? 'Finalizada el ' + esc(r.fin.fecha) + '. La delegación ya ve el resultado.'
      : r.est === 'borr' ? (r.fin ? (r.reab ? 'Reabierta el ' + esc(r.reab.fecha) + ' por ' + r.reab.por + '. ' : '') + 'La delegación sigue viendo la versión finalizada el ' + esc(r.fin.fecha) + '.' : 'Los cambios se guardan sin publicar; la delegación todavía no los ve.')
      : 'Revise cada modalidad: lo que cabe en el cupo oficial ya está promovido.';
    var dl = ind('Atletas promovidos', fmt(rs.A), 'de ' + fmt(rs.capA) + (m.filas.some(function (f) { return f.exc; }) ? ' cupos, con excepción' : ' cupos oficiales'), barra([[rs.A, C.ok]], rs.capA)) +
      ind('Decisiones', fmt(m.total - rs.dec), 'de ' + fmt(m.total) + ' deportistas', barra([[rs.A + rs.S, C.ok], [rs.N, C.no]], m.total) +
        leyenda([[rs.S + ' suplentes', C.sup], [rs.N + ' no promovidos', C.no], [rs.dec + ' por decidir', C.borr]]));
    return cabecera({ back: btn('mute', 'Delegaciones', { 'data-act': 'volver', icon: 'chevron-left', class: 'nm-back' }, 'small'), title: esc(nombre(S.deleg)), pill: estBadge(r), acts: acts, p: sub, dl: dl }) +
      avSol + gruposAviso(m, d) + tSol + (function (a) { return a.ctl + '<div class="ll-split">' + a.side; })(aside(m, d)) + filaCard(m, d, edit) + '</div>';
  }
  function excesoGrupo(m, d) { return m.grupos.filter(function (g) { return cuenta(m, d, g.filas, g.rol) > g.cap; }); }
  function g2txt(g) { return g.etq.split(' · ').slice(1).join(' · '); }
  function gTxt(m, d, g) { return esc(g.etq) + ': ' + cuenta(m, d, g.filas, g.rol) + ' de ' + g.cap + ' ' + (g.rol === 'A' ? 'atletas' : 'suplentes') + ' en total'; }
  // Arriba solo lo que bloquea finalizar; cada fila muestra los límites que la cubren.
  function gruposAviso(m, d) {
    var ex = excesoGrupo(m, d); if (!ex.length) return '';
    return nota('neutral', 'info') + '<b>Límites que cruzan modalidades superados</b>' + ex.map(function (g) { return '<span class="nm-dec">' + gTxt(m, d, g) + '.</span>'; }).join('') + NOTA_FIN;
  }
  /* Motivo a la vista cuando un rol ya no admite a nadie más en la fila. */
  function lleno(m, d, f, rol) {
    var cap = rol === 'A' ? f.of.a : f.of.s, n = cuenta(m, d, [f], rol), q = rol === 'A' ? 'atletas' : 'suplentes';
    if (cap != null && n >= cap) return 'Cupo ' + (rol === 'A' && f.exc ? 'ampliado' : 'oficial') + ' de ' + q + ' completo (' + n + ' de ' + cap + ').';
    var g = m.grupos.filter(function (g) { return g.rol === rol && g.filas.indexOf(f) >= 0 && cuenta(m, d, g.filas, rol) >= g.cap; })[0];
    return g ? 'Límite conjunto completo: ' + gTxt(m, d, g) + '.' : '';
  }
  function norm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function aside(m, d) {
    var q = norm(S.mq.trim()), seg = function (name, v, op) { return op.map(function (o) { return '<button type="button" data-' + name + '="' + o[0] + '" aria-pressed="' + (v === o[0]) + '">' + o[1] + '</button>'; }).join(''); };
    var l = m.filas.filter(function (f) { return (!S.soloDec || filaDec(m, d, f)) && (!S.gen || f.g === S.gen) && (!q || norm(f.dep + ' ' + f.mod).indexOf(q) >= 0); });
    var deps = [], por = {};
    l.forEach(function (f) { if (!por[f.dep]) { por[f.dep] = []; deps.push(f.dep); } por[f.dep].push(f); });
    var dc = function (x) { return por[x].reduce(function (t, f) { return t + filaDec(m, d, f); }, 0); };
    deps.sort(function (x, y) { return (S.ord === 'dec' && dc(y) - dc(x)) || x.localeCompare(y, 'es'); });
    var cards = function (f) {
      var n = filaDec(m, d, f), a = cuenta(m, d, [f], 'A'), sel = S.fila === f.k;
      return '<button type="button" class="ll-mod nm-mod' + (sel ? ' is-sel' : '') + '" data-fila="' + esc(f.k) + '" aria-pressed="' + sel + '">' +
        '<span class="nm-mod__tt">' + esc(f.mod) + '</span>' +
        (n ? bdg('caution', 'mute', n + ' por decidir', ' bordered') : bdg('positive', 'quiet', 'Decidida')) + '</button>';
    };
    /* Progreso mínimo pegado al borde inferior del deporte, en prueba en lugar del badge (DC-140). */
    var nmProg = function (tot, n) {
      var pct = tot ? Math.round((tot - n) / tot * 100) : 100, txt = n ? (tot - n) + ' de ' + tot + ' decididos' : 'Todo decidido';
      return '<span class="nm-prog' + (n ? '' : ' is-ok') + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + txt + '" title="' + txt + '"><i style="width:' + pct + '%"></i></span>';
    };
    var grupo = function (dep, i) {
      var fs = por[dep].slice().sort(function (x, y) { return 'HMX'.indexOf(x.g) - 'HMX'.indexOf(y.g) || x.mod.localeCompare(y.mod, 'es'); });
      var pro = fs.reduce(function (t, f) { return t + cuenta(m, d, [f], 'A'); }, 0), n = dc(dep), id = 'nm-dep' + i;
      var gs = ['H', 'M'].filter(function (g) { return fs.some(function (f) { return f.g === g; }); });
      return '<section class="nm-dep" aria-labelledby="' + id + '"><div class="nm-dep__h">' +
        '<span class="nm-dep__tt"><b id="' + id + '">' + esc(dep) + '</b><span>' + fs.length + ' mod. · ' + pro + ' atletas</span></span>' +
        nmProg(fs.reduce(function (t, f) { return t + f.todos.length; }, 0), n) + '</div>' +
        '<div class="nm-dep__b">' + gs.map(function (g) {
          return '<div class="nm-gen" role="group" aria-label="' + GL[g] + '"><h3 class="nm-gen__t">' + ({ H: I.hombre, M: I.mujer }[g] || '') + GL[g] + '</h3>' + fs.filter(function (f) { return f.g === g; }).map(cards).join('') + '</div>';
        }).join('') + '</div></section>';
    };
    // nwt-select del SDK; mismos valores que los segmentados anteriores (las opciones se cargan en selects()).
    var sel = function (k, lb, v, op) { return '<nwt-select class="nm-sel" nwt-size="medium"' + at({ 'data-sel': k, label: lb, 'data-val': v, 'data-opts': JSON.stringify(op.map(function (o) { return { label: o[1], value: o[0] }; })) }) + '></nwt-select>'; };
    var ctl = '<div class="nm-ctl"><nwt-searchbox class="ll-search nm-mq" nwt-size="medium" data-mq' + at({ placeholder: 'Buscar deporte o modalidad', value: S.mq }) + '></nwt-searchbox>' +
      sel('gen', 'Género', S.gen, [['', 'Todos'], ['H', 'Hombres'], ['M', 'Mujeres']]) +
      sel('solo', 'Mostrar', S.soloDec ? '1' : '0', [['0', 'Todas las modalidades'], ['1', 'Por decidir']]) +
      sel('ord', 'Orden', S.ord, [['az', 'A–Z'], ['dec', 'Más por decidir']]) + '</div>';
    return { ctl: ctl, side: '<aside class="ll-card ll-side" aria-labelledby="nm-tmod"><h2 id="nm-tmod">Deportes y modalidades</h2>' +
      '<div class="ll-mods">' + (l.length ? deps.map(grupo).join('') : '<p class="ll-empty">' + (S.soloDec && !q && !S.gen ? 'No queda nada por decidir.' : 'Ninguna modalidad coincide con la búsqueda.') + '</p>') + '</div></aside>' };
  }
  function filaCard(m, d, edit) {
    var f = m.filas.filter(function (x) { return x.k === S.fila; })[0];
    if (!f) return '<section class="ll-card ll-card--tabla"><p class="ll-empty">Esta delegación no inscribió deportistas.</p></section>';
    var a = cuenta(m, d, [f], 'A'), s = cuenta(m, d, [f], 'S'), exA = f.A.length > (f.of.a == null ? Infinity : f.of.a);
    // En edición, el límite ya completo sale en el motivo; aquí no se repite.
    var gs = m.grupos.filter(function (g) { return g.filas.indexOf(f) >= 0 && (!edit || cuenta(m, d, g.filas, g.rol) < g.cap); }), mot = [lleno(m, d, f, 'A'), lleno(m, d, f, 'S')].filter(Boolean);
    var gA = !exA && excede(m, f, 'A') && m.grupos.filter(function (g) { return g.rol === 'A' && g.filas.indexOf(f) >= 0; })[0];
    var nota = (f.exc && f.of0.a != null ? '<p class="ll-hint nm-hint">Cupo oficial de ' + f.of0.a + ' atletas ampliado a ' + f.of.a + ' por la solicitud aprobada el ' + esc(f.exc.fechaRes) + '.</p>' : '') +
      (exA && edit ? '<p class="ll-hint nm-hint">Inscribió ' + f.A.length + ' atletas para ' + f.of.a + (f.exc ? ' cupos ampliados' : ' cupos oficiales') + ': escoja a quiénes promueve. Quien no quepa como atleta puede pasar a suplente si queda cupo.</p>' : '') +
      (gA && edit ? '<p class="ll-hint nm-hint">Inscribió ' + f.A.length + ' atletas, pero el límite conjunto «' + esc(g2txt(gA)) + '» es de ' + gA.cap + ' atletas en total: escoja a quiénes promueve.</p>' : '') +
      (edit && mot.length ? '<p class="ll-hint nm-hint">' + mot.join(' ') + '</p>' : '') +
      (gs.length ? '<p class="ll-hint nm-hint">' + gs.map(function (g) { return gTxt(m, d, g) + '.'; }).join('<br>') + '</p>' : '');
    var ids = pickIds(f, edit), cols = PCOL(edit);
    var comp = edit && filaDec(m, d, f) ? btn('mute', 'Completar cupo', { 'data-act': 'completar', class: 'nm-comp' }, 'small') : '';
    return '<section class="ll-card ll-card--tabla" aria-labelledby="nm-tfila"><div class="ll-bar"><h2 id="nm-tfila" tabindex="-1">' + esc(filaTxt(f)) + '</h2>' +
      '<span class="nm-cupo">' + (f.exc ? bdg('informative', 'quiet', 'Cupo ampliado por excepción') : '') + '<span>Inscritos <b>' + f.todos.length + '</b></span><span>Atletas <b>' + a + '</b> de ' + capTxt(f.of.a) + '</span><span>Suplentes <b>' + s + '</b> de ' + capTxt(f.of.s) + '</span>' + comp + '</span></div>' + nota +
      (edit ? '<p class="ll-sr" role="status" aria-live="polite" data-vivo></p>' + barraSel(m, d, f, ids) : '') +
      dtab('nm-table' + (edit ? ' nm-table--edit' : ''), cols, f.todos.map(function (p) {
        var v = efectiva(m, d, p.id), nom = p.nombres + ' ' + p.apellidos;
        return fila(cols, [edit ? chk({ 'data-pick': p.id, 'aria-label': 'Seleccionar a ' + nom }, ids.indexOf(p.id) >= 0, false, nom) : esc(nom),
          '<span class="tab">' + esc(p.doc) + '</span>', rolTxt(p)].concat(edit ? (function (c) { return [c[0], '<span class="nm-acc">' + verPerfil(p) + c[1] + '</span>']; })(control(m, d, p, v)) : [decBadge(v), '<span class="nm-acc">' + verPerfil(p) + '</span>']));
      }), '') + '</section>';
  }
  function filaTxt(f) { return f.dep + ' · ' + f.mod + ' · ' + GL[f.g]; }
  function PCOL(edit) {
    // Los anchos son los mínimos de la plantilla de nominal.css: así el SDK pasa a tarjetas justo cuando no caben (hueco 7).
    return [['Nombre completo', '140px'], ['Documento', '100px'], ['Inscrito como', '84px'], [edit ? 'Estado de la decisión' : 'Estado', edit ? '110px' : '150px'], ['Acción', edit ? '188px' : '96px', 'nm-ac', 1]];
  }

  /* ── HU-NO-P09: decisión en lote, completar cupo y resolver pendientes ── */
  // checked siempre explícito: nwt-checkbox pinta «indeterminado» cuando checked queda sin valor.
  function chk(a, on, mixed, tx) { return '<nwt-checkbox class="nm-chk" nwt-size="medium"' + at(a) + ' checked="' + !!on + '"' + (mixed ? ' indeterminate' : '') + '>' + esc(tx) + '</nwt-checkbox>'; }
  /* La selección vive en S y solo dentro de la fila editable; se devuelve en orden de inscripción. */
  function pickIds(f, edit) {
    if (!edit || S.pickF !== f.k) { S.pick = []; S.pickF = f.k; }
    var todos = S.pick === null;
    S.pick = f.todos.filter(function (p) { return todos || S.pick.indexOf(p.id) >= 0; }).map(function (p) { return p.id; });
    return S.pick;
  }
  function cuantos(n, rol) { return n + (rol === 'N' ? (n === 1 ? ' no promovido' : ' no promovidos') : (n === 1 ? ' promovido' : ' promovidos') + (rol === 'A' ? ' como atleta' : ' como suplente')); }
  function resTxt(c) { var l = ['A', 'S', 'N'].filter(function (k) { return c[k]; }).map(function (k) { return cuantos(c[k], k); }); return l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0] || 'nadie cambia'; }
  /* Se simula con puede() sobre una copia, en orden de inscripción: el lote aplica solo si caben todos.
     sup y ok solo alimentan las salidas de la barra (DC-165); la regla no cambia. */
  function lote(m, d, ids, rol) {
    var q = rol === 'A' ? 'atletas' : 'suplentes';
    if (ids.every(function (id) { return efectiva(m, d, id) === rol; })) return { why: (ids.length === 1 ? 'Ya está' : 'Ya están') + ' como ' + DEC_OP[rol].toLowerCase() + '.' };
    if (rol === 'N') return {};
    var sup = ids.filter(function (id) { return m.porId[id].p.rol === 'S'; });
    if (rol === 'A' && sup.length) return { ver: 1, sup: sup, why: sup.length === 1 ? '1 inscrito como suplente no puede quedar como atleta.' : sup.length + ' inscritos como suplente no pueden quedar como atletas.' };
    var d2 = Object.assign({}, d), ok = []; ids.forEach(function (id) { d2[id] = null; });
    var mot = lleno(m, d2, m.porId[ids[0]].f, rol);
    ids.forEach(function (id) { if (puede(m, d2, id, rol)) { d2[id] = rol; ok.push(id); } });
    if (ok.length === ids.length) return {};
    return { ver: 1, ok: ok, why: ok.length ? 'Solo ' + (ok.length === 1 ? 'cabe 1' : 'caben ' + ok.length) + ' de los ' + ids.length + ' como ' + (ok.length === 1 ? q.slice(0, -1) : q) + '.' : mot || 'No queda cupo de ' + q + '.' };
  }
  /* Salida de un clic que solo achica la selección; se ofrece si con ella el lote ya aplica tal cual. */
  function salida(m, d, ids, rol, x) {
    var keep = x.sup ? ids.filter(function (id) { return x.sup.indexOf(id) < 0; }) : x.ok || [];
    if (!keep.length || lote(m, d, keep, rol).why && !x.sup) return null;
    return { keep: keep, tx: x.sup ? (x.sup.length === 1 ? 'Quitarlo de la selección' : 'Quitarlos de la selección') : keep.length === 1 ? 'Dejar solo el que cabe' : 'Dejar solo los ' + keep.length + ' que caben' };
  }
  var ACC = [['A', 'Promover como atleta', 'loud'], ['S', 'Promover como suplente', 'mute'], ['N', 'No promover', 'mute']];
  var QSEL = [['todos', 'Todos'], ['A', 'Inscritos como atleta'], ['S', 'Inscritos como suplente'], ['P', 'Por decidir']];
  function grupoSel(m, d, f, k) { return f.todos.filter(function (p) { return k === 'todos' || (k === 'P' ? !efectiva(m, d, p.id) : p.rol === k); }).map(function (p) { return p.id; }); }
  /* La casilla va en la celda del nombre, que le sirve de etiqueta, y «Seleccionar todos» sobre la tabla:
     en modo tarjetas (móvil y esta tabla a 1280 px, hueco 7) el encabezado no se ve. */
  function barraSel(m, d, f, ids) {
    var n = ids.length, t = f.todos.length;
    // Menú de selección por grupo junto a la casilla maestra (DC-165); fuera de [data-masiva] para que no se cierre al marcar.
    var menu = '<details class="nm-pickm" data-pickm><summary class="nm-pickm__t" aria-label="Seleccionar por grupo" title="Seleccionar por grupo">' + I.chev + '</summary>' +
      '<div class="nwt-dropdown__list nm-pickm__l" role="menu" aria-label="Seleccionar por grupo"><div class="nwt-dropdown__options">' + QSEL.map(function (o) {
        var c = grupoSel(m, d, f, o[0]).length;
        return '<button type="button" role="menuitem" class="nwt-dropdown__option' + (c ? '' : ' nwt-dropdown__option--disabled') + '" data-pick-q="' + o[0] + '"' + (c ? '' : ' disabled') + '><span>' + o[1] + '</span><span class="nm-pickm__c">' + c + '</span></button>';
      }).join('') + '</div></div></details>';
    return '<div class="nm-masiva' + (n ? ' is-on' : '') + '" role="group" aria-label="Decidir en lote"><span class="nm-masiva__all">' + chk({ 'data-pick-all': '' }, n > 0 && n === t, n > 0 && n < t, 'Seleccionar todos') + menu + '</span>' +
      '<div class="nm-masiva__sel" data-masiva>' + accionesSel(m, d, ids, t) + '</div></div>';
  }
  /* Contador, acciones con su motivo en el propio botón y, debajo, solo los bloqueos que tienen salida o que dejan sin opción. */
  function accionesSel(m, d, ids, t) {
    var n = ids.length; if (!n) return '<span class="nm-masiva__vacio">Marque personas en la tabla para decidir varias a la vez.</span>';
    var xs = {}, lin = [];
    var bs = ACC.map(function (o) {
      var x = xs[o[0]] = lote(m, d, ids, o[0]), qn = { A: 'atletas', S: 'suplentes', N: 'no promovidos' }[o[0]];
      var res = n === 1 ? 'Queda como ' + DEC_OP[o[0]].toLowerCase() + '.' : 'Los ' + n + ' quedan como ' + qn + '.';
      return btn(o[2], o[1], { 'data-act': 'mas-' + o[0], 'nwt-theme': o[0] === 'N' ? 'negative' : null, 'aria-disabled': x.why ? 'true' : null, 'data-why': x.why || null, title: x.why || res });
    }).join('');
    // La línea de atleta manda; la de suplente sale solo si atleta tampoco aplica.
    ['A', 'S'].forEach(function (r) {
      var x = xs[r]; if (!x.ver || (r === 'S' && !xs.A.why)) return;
      var s = salida(m, d, ids, r, x);
      lin.push('<p class="nm-masiva__fix"><span><b>Como ' + (r === 'A' ? 'atleta' : 'suplente') + ':</b> ' + esc(x.why) + '</span>' +
        (s ? btn('mute', s.tx, { 'data-act': 'mas-fix', 'data-rol': r, 'data-keep': s.keep.join(',') }, 'small') : '') + '</p>');
    });
    return '<span class="nm-masiva__n"><span><b>' + n + '</b> de ' + t + (n === 1 ? ' seleccionado' : ' seleccionados') + '</span>' + btn('mute', 'Quitar selección', { 'data-act': 'mas-limpiar' }, 'small') + '</span>' +
      '<span class="nm-masiva__acts">' + bs + '</span>' + (lin.length ? '<div class="nm-masiva__fixes">' + lin.join('') + '</div>' : '');
  }
  /* Marcar casillas no repinta la vista: solo la barra, la casilla «todos» y el conteo, sin perder foco ni scroll. */
  function pintarSel(sync) {
    var m = modelo(S.deleg), d = decActual(leer(), m), f = m.filas.filter(function (x) { return x.k === S.fila; })[0];
    var box = S.el.querySelector('.nm-masiva'), bar = S.el.querySelector('[data-masiva]'), all = S.el.querySelector('[data-pick-all]'), vivo = S.el.querySelector('[data-vivo]');
    if (!f || !box || !bar || !all) return render();
    var ids = pickIds(f, true), n = ids.length, t = f.todos.length;
    if (sync) Array.prototype.forEach.call(S.el.querySelectorAll('[data-pick]'), function (c) { c.checked = ids.indexOf(c.getAttribute('data-pick')) >= 0; });
    all.checked = n > 0 && n === t; all.indeterminate = n > 0 && n < t;
    box.classList.toggle('is-on', n > 0); bar.innerHTML = accionesSel(m, d, ids, t);
    if (vivo) vivo.textContent = n ? n + (n === 1 ? ' seleccionado' : ' seleccionados') + ' de ' + t + '.' : 'Selección vacía.';
  }
  /* Selección por grupo y salidas: cambian S.pick y nada más; la decisión sigue siendo un clic aparte. */
  function fijarSel(ids, foc) {
    var mn = S.el.querySelector('[data-pickm]'); if (mn) mn.open = false;
    S.pick = ids.slice(); pintarSel(true); foco(foc && S.el.querySelector(foc));
  }
  function pickGrupo(k) {
    var m = modelo(S.deleg), d = decActual(leer(), m), f = m.filas.filter(function (x) { return x.k === S.fila; })[0];
    if (f) fijarSel(grupoSel(m, d, f, k), '[data-pick-all]');
  }
  document.addEventListener('click', function (e) { var mn = S.el && S.el.querySelector('[data-pickm][open]'); if (mn && !mn.contains(e.target)) mn.open = false; }, true);
  document.addEventListener('keydown', function (e) { var mn = e.key === 'Escape' && S.el && S.el.querySelector('[data-pickm][open]'); if (mn) { mn.open = false; mn.querySelector('summary').focus(); } });
  /* «Completar cupo» y «Resolver pendientes»: la regla de siempre, simulada para el resumen del modal. */
  function filasLote(m, todas) { return todas ? m.filas : m.filas.filter(function (x) { return x.k === S.fila; }); }
  function plan(m, d, fs) {
    var ids = [], pend = []; fs.forEach(function (f) { f.todos.forEach(function (p) { ids.push(p.id); if (!efectiva(m, d, p.id)) pend.push(p.id); }); });
    var d2 = completar(m, Object.assign({}, d), ids), c = { A: 0, S: 0, N: 0, n: pend.length, ids: ids, filas: fs.filter(function (f) { return filaDec(m, d, f); }).length };
    pend.forEach(function (id) { c[d2[id]]++; });
    return c;
  }
  function editable() { return S.deleg !== null && !ro() && reg(leer(), modelo(S.deleg)).est !== 'fin'; }
  function lotear(rol, ids) {
    var m = modelo(S.deleg), d = decActual(leer(), m), f = m.filas.filter(function (x) { return x.k === S.fila; })[0];
    if (!f || !editable()) return;
    ids = ids || pickIds(f, true); if (!ids.length) return;
    var x = lote(m, d, ids, rol); if (x.why) { S.toast = x.why.replace(/^./, function (c) { return c.toUpperCase(); }); return; }
    mutar(function (r) { ids.forEach(function (id) { r.dec[id] = rol; }); r.est = 'borr'; });
    S.toast = cuantos(ids.length, rol) + '. Guardado en borrador.'; S.pick = []; S.backSel = '[data-pick-all]';
  }
  var DEC_OP = { A: 'Atleta', S: 'Suplente', N: 'No promovido' };
  /* La decisión se toma en un modal; la fila solo muestra su estado y abre el modal. */
  function control(m, d, p, v) {
    var nom = esc(p.nombres + ' ' + p.apellidos), bad = !v ? bdg('caution', 'mute', 'Pendiente', ' bordered')
      : v === 'N' ? off('Aplicado: ' + DEC_OP[v]) : bdg(v === 'A' ? 'positive' : 'informative', 'loud', 'Aplicado: ' + DEC_OP[v]);
    return [bad, btn(v ? 'mute' : 'loud', v ? 'Cambiar' : 'Promover', { 'data-decidir': p.id, title: (v ? 'Cambiar la decisión de ' : 'Promover a ') + nom }, 'small')];
  }
  /* Cuerpo del modal de decisión: cupo restante y una opción por rol, con el motivo si ya no cabe. */
  function dlgDec() {
    var st = leer(), m = modelo(S.deleg), r = reg(st, m), d = r.dec || porDefecto(m), e = m.porId[S.F.id];
    if (!e) return null;
    var p = e.p, f = e.f, cur = efectiva(m, d, p.id), ops = p.rol === 'S' ? ['S'] : ['A', 'S'];
    var DESC = { A: 'Promueve a la persona como atleta del cupo.', S: 'Promueve a la persona como suplente.', N: 'La persona no viaja a los Juegos.' };
    function resta(rol) { var cap = rol === 'A' ? f.of.a : f.of.s; return cap == null ? 'sin tope' : Math.max(cap - cuenta(m, d, [f], rol, p.id), 0) + ' de ' + cap; }
    S.F.cur = cur || null;
    // DC-120: «No promovido» sale de las opciones y va como botón del pie, con confirmación.
    if (S.F.conf) return { t: '¿Confirmas no promover?', sub: esc(p.nombres + ' ' + p.apellidos), conf: true,
      body: '<div class="nm-dlg"><p class="ll-dlg__txt">' + esc(p.nombres + ' ' + p.apellidos) + ' no viajará a los Juegos. Mientras la inscripción nominal siga abierta, podrá cambiar esta decisión.</p></div>' };
    return { t: 'Decisión para ' + esc(p.nombres + ' ' + p.apellidos), sub: esc(f.dep + ' · ' + f.mod + ' · ' + GL[f.g]) + ' · Inscrito como ' + rolTxt(p).toLowerCase(),
      body: '<div class="nm-dlg"><dl class="nm-cupos"><div><dt>Cupo de atletas restante</dt><dd>' + resta('A') + '</dd></div><div><dt>Cupo de suplentes restante</dt><dd>' + resta('S') + '</dd></div></dl>' +
        '<fieldset class="nm-opts"><legend>Escoja la decisión</legend>' + ops.map(function (o) {
          var on = S.F.sel === o, libre = o === cur || puede(m, d, p.id, o), oc = libre ? [] : ocupan(m, d, p.id, o), ok = libre || oc.length > 0;
          var mot = libre ? '' : oc.length ? (lleno(m, d, f, o) || 'Cupo completo.') + ' Al escogerla, alguien sale.' : (lleno(m, d, f, o) || 'Cupo completo.');
          return '<label class="nm-opt' + (ok ? '' : ' is-off') + '"><input type="radio" name="nm-dec" data-f="sel" value="' + o + '"' + (on ? ' checked' : '') + (ok ? '' : ' disabled') + '><span><b>' + DEC_OP[o] + '</b><small>' + (mot ? esc(mot) : DESC[o]) + '</small></span></label>' + (on && oc.length ? sale(o, oc) : '');
        }).join('') + '</fieldset></div>', puedeN: cur !== 'N' };
    function sale(o, oc) {
      var q = o === 'A' ? 'atletas' : 'suplentes', nm = function (x) { return esc(x.nombres + ' ' + x.apellidos); };
      var va = function (x) { var d2 = Object.assign({}, d); d2[x.id] = null; d2[p.id] = o; return efectiva(m, d2, x.id) === 'N' ? 'no promovido' : 'por decidir'; };
      if (!oc.some(function (x) { return x.id === S.F.sale; })) S.F.sale = oc[0].id;
      var x0 = oc.filter(function (x) { return x.id === S.F.sale; })[0] || oc[0], dz = o === 'S' && p.rol !== 'S' && x0.rol === 'S' ? '<p class="ll-hint nm-hint">Si después se aprueba el cupo ampliado de ' + esc(f.gx) + ', el cambio se deshace: vuelve quien sale y esta persona pasa a atleta.</p>' : '';
      if (oc.length === 1) return '<p class="ll-hint nm-hint nm-sale">' + nm(oc[0]) + ' sale de ' + q + ' y queda ' + va(oc[0]) + '.</p>' + dz;
      return '<label class="ll-f nm-sale"><span>¿Quién sale de ' + q + '?</span><select data-f="sale">' + oc.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === S.F.sale ? ' selected' : '') + '>' + nm(x) + ' (queda ' + va(x) + ')</option>'; }).join('') + '</select></label>' + dz;
    }
  }

  /* ── Delegado: solo ve la última versión finalizada (HU-NO-P05) ── */
  function vistaDelegado() {
    var st = leer(), m = modelo(S.deleg), r = reg(st, m), fin = r.fin, d = fin ? fin.dec : null;
    var pl = st.cerrada ? pill('neutral', 'Cerrada') : fin ? pill('positive', 'Finalizada') : pill('caution', 'En revisión del comité');
    if (antes()) {
      return cabecera({ title: 'Inscripción nominal', pill: faseBadge(), p: 'El comité organizador definirá, dentro del cupo oficial, quiénes de su lista larga viajan a los Juegos.', dl: ind('Deportistas en su lista larga', fmt(m.total), 'por revisar') + indCierre() }) +
        nota('neutral', 'calendar') + '<b>' + abreTxt() + '</b><span>' + (sinCfg() ? 'Cuando se definan sus fechas y abra, el' : 'Desde ese día el') + ' comité organizador revisa su lista larga. Usted no tiene que hacer nada: aquí verá el resultado.</span>' + NOTA_FIN +
        tablaDelegado(m, null);
    }
    if (!fin) {
      return cabecera({ title: 'Inscripción nominal', pill: pl, p: 'El comité organizador define, dentro del cupo oficial, quiénes de su lista larga viajan a los Juegos.', dl: ind('Deportistas en revisión', fmt(m.total), 'de su lista larga') + indCierre() }) +
        nota('neutral', 'info') + '<b>El comité organizador está revisando su lista larga</b><span>Cuando termine verá aquí quiénes fueron promovidos y quiénes no. Mientras tanto no tiene que hacer nada.</span>' + NOTA_FIN +
        tablaDelegado(m, null);
    }
    var rs = resumen(m, d);
    var lista = !st.cerrada && estado() === 'lista';
    var aviso = st.cerrada ? nota('positive', 'positive') + '<b>Inscripción nominal cerrada</b><span>' + (st.cerrada.auto ? 'Cerró sola el ' : 'Se cerró el ') + esc(st.cerrada.fecha) + '. Este es el resultado definitivo: quienes aparecen como promovidos viajan a los Juegos.</span>' + NOTA_FIN
      : lista ? nota('neutral', 'info') + '<b>Todas las delegaciones están finalizadas</b><span>Falta que el comité organizador cierre la inscripción nominal. Hasta entonces todavía puede reabrir su delegación y hacer cambios.</span>' + NOTA_FIN
      : r.est === 'borr' ? nota('neutral', 'info') + '<b>El comité está revisando cambios</b><span>Esta es la versión finalizada el ' + esc(fin.fecha) + '. Si el comité cambia algo, lo verá aquí cuando vuelva a finalizar.</span>' + NOTA_FIN : '';
    return cabecera({ title: 'Inscripción nominal', pill: pl, p: 'Resultado de la revisión del comité organizador (finalizada el ' + esc(fin.fecha) + ').',
      dl: ind('Promovidos', fmt(rs.A + rs.S), 'de ' + fmt(m.total) + ' inscritos', barra([[rs.A, C.ok], [rs.S, C.sup]], m.total) + leyenda([[rs.A + ' atletas', C.ok], [rs.S + ' suplentes', C.sup], [rs.N + ' no promovidos', C.vacio]])) + indCierre() }) +
      aviso + tablaDelegado(m, d, fin.exc || []);
  }
  function tablaDelegado(m, d, exc) {
    var q = norm(S.q), l = [], pRev = antes() ? 'Por revisar' : 'En revisión';
    m.filas.forEach(function (f) { f.todos.forEach(function (p) { l.push({ p: p, f: f, v: d ? efectiva(m, d, p.id) : null }); }); });
    var EST = [['', 'Todos'], ['si', 'Promovidos'], ['no', 'No promovidos']];
    var vis = l.filter(function (x) {
      if (d && S.est === 'si' && !(x.v === 'A' || x.v === 'S')) return false;
      if (d && S.est === 'no' && x.v !== 'N') return false;
      return !q || norm(x.p.nombres + ' ' + x.p.apellidos + ' ' + x.p.doc + ' ' + x.f.dep + ' ' + x.f.mod).indexOf(q) >= 0;
    });
    return '<section class="ll-card ll-card--tabla" aria-labelledby="nm-tdep"><div class="ll-bar"><h2 id="nm-tdep">Deportistas <span class="ll-count">' + fmt(vis.length) + '</span></h2><div class="ll-acts">' +
      (d ? '<div class="ll-seg" role="group" aria-label="Filtrar por resultado">' + EST.map(function (o) { return '<button type="button" data-est="' + o[0] + '" aria-pressed="' + (S.est === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>' : '') +
      search('q', 'Buscar por nombre o documento', S.q) + '</div></div>' +
      (LIGERO = true, '') + dtab('nm-pers', GCOL, (vis.sort(function (x, y) { return x.f.dep.localeCompare(y.f.dep, 'es') || x.f.mod.localeCompare(y.f.mod, 'es') || 'HMX'.indexOf(x.f.g) - 'HMX'.indexOf(y.f.g); }), vis).map(function (x, i) {
        // Fila de grupo por deporte; no es una persona, por eso no entra en el conteo del encabezado.
        var nd = vis.filter(function (y) { return y.f.dep === x.f.dep; }).length;
        var gr = i && vis[i - 1].f.dep === x.f.dep ? '' : '<div class="nwt-datatable__subheader nm-gr" role="row"><b>' + esc(x.f.dep) + '</b><span>' + nd + (nd === 1 ? ' persona' : ' personas') + '</span></div>';
        return gr + fila(GCOL, [esc(x.p.nombres + ' ' + x.p.apellidos), '<span class="tab">' + esc(x.p.doc) + '</span>', '<span class="nm-est">' + esc(x.f.mod + ' · ' + GL[x.f.g]) + (exc && exc.indexOf(x.f.gx) >= 0 ? bdg('informative', 'quiet', 'Cupo ampliado por excepción') : '') + '</span>', rolTxt(x.p),
          d ? decBadge(x.v) : off(pRev), verPerfil(x.p)]);
      }), l.length ? 'Nadie coincide con la búsqueda.' : 'Su delegación no inscribió deportistas en la lista larga.') + (LIGERO = false, '') + '</section>';
  }
  // Mínimos de la plantilla .nm-pers (nominal.css), para que el SDK pase a tarjetas cuando no caben.
  var GCOL = [['Nombre completo', '150px'], ['Documento', '112px'], ['Información deportiva', '170px'], ['Inscrito como', '100px'], ['Estado', '150px'], ['Acción', '56px', 'nm-ac', 1]];

  /* ── Perfil del deportista: réplica de athlete-detail de SUID (Eventos → Deportistas → «Ver perfil»).
     Etiquetas literales de su es.json; lo que la demo no trae va con «-», como hace SUID. ── */
  // Siempre en su columna, después del estado y al inicio: mismo lugar en edición, lectura y delegado.
  function verPerfil(p) {
    var a = { 'data-ficha': p.id, title: 'Ver perfil', 'nwt-variant': 'mute', 'nwt-size': 'small', 'nwt-theme': 'neutral' }, lb = esc('Ver perfil de ' + p.nombres + ' ' + p.apellidos);
    // En la tabla ligera del delegado va el marcado del SDK sin hidratar, como el resto de esa tabla.
    if (LIGERO) return '<span class="nwt-icon-button"' + at(a) + '><button type="button" class="nwt-icon-button__content" aria-label="' + lb + '"><span class="nwt-icon"><i class="naotech-icon-visibility-on"></i></span></button></span>';
    // Botón con texto y no ícono suelto: «Ver perfil» se lee antes de decidir (DC-180).
    return btn('mute', 'Ver perfil', { 'data-ficha': p.id, 'aria-label': lb }, 'small');
  }
  var TDOC = { TI: 'Tarjeta de identidad', CC: 'Cédula de ciudadanía' }, SXN = { H: 'Hombre', M: 'Mujer' };
  function partir(s) { var x = String(s || '').trim().match(/^((?:de (?:la |los |las )?|del )?\S+)\s*(.*)$/i); return x ? [x[1], x[2]] : ['', '']; }
  function edad(nac) {
    var a = String(nac || '').split('/'), h = ciclo().hoy; if (a.length < 3) return '-';
    var n = +h.slice(0, 4) - +a[2], mm = +h.slice(5, 7) - +a[1];
    if (mm < 0 || (mm === 0 && +h.slice(8, 10) < +a[0])) n--;
    return n >= 0 ? String(n) : '-';
  }
  function campos(l) { return '<dl class="nm-pf__grid">' + l.map(function (c) { return '<div><dt>' + c[0] + '</dt><dd>' + esc(c[1] == null || c[1] === '' ? '-' : c[1]) + '</dd></div>'; }).join('') + '</dl>'; }
  function seccion(t, l) { return '<section class="nm-pf__sec"><h3>' + t + '</h3>' + campos(l) + '</section>'; }
  function vistaPerfil() {
    var st = leer(), m = modelo(S.deleg), e = m.porId[S.perfil];
    if (!e) { S.perfil = null; return ''; }
    var r = reg(st, m), p = e.p, f = e.f, gestor = S.code !== 'delegado';
    // El delegado solo ve la última versión finalizada (HU-NO-P05), igual que en su tabla.
    var d = gestor ? r.dec || porDefecto(m) : r.fin ? r.fin.dec : null, v = d ? efectiva(m, d, p.id) : null;
    var edit = gestor && !ro() && r.est !== 'fin', ctl = edit ? control(m, d, p, v) : null;
    var est = ctl ? ctl[0] : d ? decBadge(v) : off(antes() ? 'Por revisar' : 'En revisión');
    var n = partir(p.nombres), a = partir(p.apellidos), nom = p.nombres + ' ' + p.apellidos;
    var tabs = [{ id: 'datos', label: 'Datos', value: 'datos' }, { id: 'deportes', label: 'Deportes', value: 'deportes', count: 1 }, { id: 'support', label: 'Personal de apoyo', value: 'support', count: 0 }];
    // Promociones solo para quien gestiona la promoción, como canManagePromotions en SUID.
    if (gestor) tabs.push({ id: 'promociones', label: 'Promociones', value: 'promociones' });
    if (!tabs.some(function (t) { return t.value === S.ptab; })) S.ptab = 'datos';
    var info = [{ label: 'Delegación', value: nombre(S.deleg) }, { label: 'Deporte', value: f.dep }, { label: 'Modalidad', value: f.mod + ' · ' + GL[f.g] }, { label: 'Inscrito como', value: rolTxt(p) }];
    var pp = function (id, h) { return '<div class="nm-pf__panel" role="tabpanel" data-pp="' + id + '"' + (S.ptab === id ? '' : ' hidden') + '>' + h + '</div>'; };
    var datos = seccion('Datos personales', [['Nombre', n[0]], ['Segundo nombre', n[1]], ['Apellido', a[0]], ['Segundo apellido', a[1]], ['Correo electrónico'], ['Teléfono'],
        ['Tipo de documento', TDOC[p.tipo] || p.tipo], ['Número de documento', p.doc], ['Sexo', SXN[p.sexo]], ['Fecha de nacimiento', p.nac], ['Edad', edad(p.nac)], ['Identidad de género'],
        ['Tipo de sangre'], ['EPS'], ['Nacionalidad'], ['Talla uniforme'], ['Peso (kg)'], ['Grado escolar'], ['Estatura (cm)']]) +
      seccion('Datos adicionales', [['Pertenencia a un cabildo o resguardo indígena'], ['Discapacidad'], ['Grupo étnico'], ['Orientación sexual'], ['Víctima de conflicto armado'], ['Niños en protección']]) +
      seccion('Lugar de nacimiento', [['País de nacimiento'], ['Departamento de nacimiento'], ['Municipio de nacimiento']]) +
      seccion('Datos de ubicación', [['Dirección'], ['Departamento'], ['Municipio'], ['Zona']]) +
      seccion('Contacto de emergencia', [['Nombre'], ['Parentesco'], ['Teléfono']]);
    var deportes = '<section class="nm-pf__sec"><h3>Deportes inscritos</h3><article class="nm-pf__sport"><div class="nm-pf__badges">' + est + '</div><h4>' + esc(nom) + '</h4>' +
      '<p class="nm-pf__meta">' + esc([GL[f.g], f.dep, f.mod].join(' · ')) + '</p>' +
      campos([['Inscrito como', rolTxt(p)], ['Pruebas', (p.pr || []).join(' · ')], ['Inscrito el', p.fecha]]) + '</article></section>';
    var apoyo = '<section class="nm-pf__sec"><h3>Personal de apoyo</h3><p class="ll-empty">No se encontró personal de apoyo asignado.</p></section>';
    var promo = !gestor ? '' : !v ? '<div class="nm-pf__empty"><h3>Gestionar promociones</h3><p>Aún no hay registros de una promoción.</p>' + (ctl ? ctl[1] : '') + '</div>'
      : '<ol class="nm-pf__tl"><li><span class="nm-pf__ini" aria-hidden="true">N</span><div><p class="nm-pf__tt"><b>Promoción</b>' + decBadge(v) + '</p>' +
        '<p>' + (v === 'N' ? 'No fue promovido a la fase' : 'Fue promovido a la fase') + ' <b>Inscripción nominal</b>' + (v === 'S' ? ' como suplente' : v === 'A' ? ' como atleta' : '') + '</p>' +
        '<p class="nm-pf__by">Por el comité organizador · ' + (r.est === 'fin' ? 'finalizada el ' + esc(r.fin.fecha) : 'sin finalizar') + '</p></div></li></ol>';
    var met = '<nwt-card class="nm-pf__met" bordered><h3>Métricas</h3>' + campos([['Altura'], ['Peso'], ['Sangre']]) + '</nwt-card>';
    return '<div class="nm-pf"><div class="nm-pf__top">' + btn('mute', 'Volver', { 'data-act': 'perfil-x', icon: 'chevron-left' }, 'small') + (ctl ? ctl[1] : '') + '</div>' +
      '<div class="nm-pf__row"><nwt-profile-card class="nm-pf__card"' + at({ initials: (n[0][0] || '') + (a[0][0] || ''), heading: nom, subtitle: (TDOC[p.tipo] || p.tipo) + ' ' + p.doc, 'data-props': JSON.stringify({ itemsInformation: info }) }) + '>' +
      '<span class="nm-pf__badges">' + est + bdg('informative', 'quiet', 'Inscrito el ' + esc(p.fecha)) + '</span></nwt-profile-card>' + met + '</div>' +
      '<section class="ll-card nm-pf__tabs"><nwt-tabs data-ptab' + at({ 'data-props': JSON.stringify({ items: tabs, value: S.ptab }) }) + '></nwt-tabs>' +
      pp('datos', datos) + pp('deportes', deportes) + pp('support', apoyo) + (gestor ? pp('promociones', promo) : '') + '</section></div>';
  }

  /* ─── Diálogos ─── */
  function campo(lab, input, err) { return '<label class="ll-f' + (err ? ' has-err' : '') + '"><span>' + lab + '</span>' + input + (err ? '<small>' + esc(err) + '</small>' : '') + '</label>'; }
  function area(name, ph) { var e = (S.F.err || {})[name]; return '<textarea data-f="' + name + '" rows="4" placeholder="' + ph + '"' + (e ? ' aria-invalid="true"' : '') + '>' + esc(S.F[name] || '') + '</textarea>'; }
  function solPorId(id) { return leer().sol.filter(function (s) { return s.id === id; })[0]; }
  function dlgHtml() {
    if (!S.dlg) return '';
    var t, body, e = S.F.err || {}, sol;
    if (S.dlg === 'cerrar') t = ['Cerrar la inscripción nominal', '', 'Las 34 delegaciones están finalizadas. Al cerrar, la lista de quienes van a los Juegos queda en firme: nadie podrá reabrir delegaciones ni cambiar decisiones. Esta acción no se puede deshacer.', 'Cerrar inscripción nominal'];
    else if (S.dlg === 'fin') t = ['Finalizar ' + esc(nombre(S.deleg)), '', 'La delegación verá quiénes fueron promovidos y quiénes no. Mientras la inscripción nominal siga abierta podrá reabrirla.', 'Finalizar delegación'];
    else if (S.dlg === 'sol') {
      var st = leer(), m = modelo(S.deleg), r = reg(st, m), el = elegibles(st, m);
      t = ['Solicitar sobreestimación', esc(nombre(S.deleg)), null, 'Enviar solicitud'];
      body = '<div class="ll-form"><p class="ll-hint">Aplica a todas las modalidades y géneros del deporte en esta delegación. Si el administrador la aprueba, el cupo de atletas sube un ' + pct() + ' % sobre el oficial; los suplentes no cambian.' +
        (r.est === 'fin' ? ' La delegación está finalizada: al enviar la solicitud se reabre.' : '') + '</p>' +
        campo('Deporte', '<select data-f="dep"' + (e.dep ? ' aria-invalid="true"' : '') + '><option value="">Seleccione un deporte</option>' + el.map(function (x) { return '<option' + (S.F.dep === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>', e.dep) +
        campo('Justificación', area('just', 'Explique por qué esta delegación necesita más cupos de atletas en este deporte'), e.just) + '</div>';
    } else if (S.dlg === 'apr') {
      sol = solPorId(S.F.id) || {};
      t = ['Aprobar solicitud', esc(nombre(sol.deleg) + ' · ' + sol.dep), 'En ' + esc(sol.dep) + ', el cupo de atletas de cada modalidad de esta delegación sube con la sobreestimación de la fase (' + pct() + ' %), y el de suplentes también. Si el comité había cambiado a un suplente por un atleta de ese deporte, el cambio se deshace: vuelve el suplente y el atleta queda como atleta. Las demás decisiones del comité no cambian.', 'Aprobar solicitud'];
    } else if (S.dlg === 'dec') {
      var dd = dlgDec(); if (!dd) return '';
      t = [dd.t, dd.sub, null, 'Aplicar promoción']; body = dd.body;
    } else if (S.dlg === 'masN') {
      // Mismo tono que la confirmación individual (DC-120), una sola vez para todo el lote.
      var nn = (S.F.ids || []).length, fx = filasLote(modelo(S.deleg))[0];
      t = ['¿Confirmas no promover a ' + nn + (nn === 1 ? ' persona?' : ' personas?'), fx ? esc(filaTxt(fx)) : '',
        (nn === 1 ? 'Esta persona no viajará' : 'Estas ' + nn + ' personas no viajarán') + ' a los Juegos. Mientras la inscripción nominal siga abierta, podrá cambiar esta decisión.', 'Confirmar'];
    } else if (S.dlg === 'completar' || S.dlg === 'resolver') {
      var res = S.dlg === 'resolver', m4 = modelo(S.deleg), c4 = plan(m4, decActual(leer(), m4), filasLote(m4, res)), f4 = filasLote(m4)[0];
      var cel = function (k, tx) { return '<div><dt>' + tx + '</dt><dd>' + c4[k] + '</dd></div>'; };
      t = [res ? 'Resolver pendientes' : 'Completar cupo', res ? esc(nombre(S.deleg)) : f4 ? esc(filaTxt(f4)) : '', null, res ? 'Resolver pendientes' : 'Completar cupo'];
      body = '<div class="nm-dlg"><p class="nm-dlg__txt">' + (c4.n === 1 ? 'La persona por decidir' : 'Las ' + c4.n + ' personas por decidir') + (res ? ' de ' + c4.filas + (c4.filas === 1 ? ' modalidad' : ' modalidades') : '') +
        (c4.n === 1 ? ' se resuelve' : ' se resuelven') + ' en el orden de inscripción: atleta si cabe, si no suplente, si no no promovido.</p>' +
        '<dl class="nm-cupos nm-cupos--3">' + cel('A', 'Promovidos como atleta') + cel('S', 'Promovidos como suplente') + cel('N', 'No promovidos') + '</dl>' +
        '<p class="ll-hint nm-hint">Lo que el comité ya decidió no cambia.' + (res ? ' La delegación no se finaliza: «Finalizar delegación» sigue siendo un paso aparte.' : '') + '</p></div>';
    } else {
      sol = solPorId(S.F.id) || {};
      t = ['Rechazar solicitud', esc(nombre(sol.deleg) + ' · ' + sol.dep), null, 'Rechazar solicitud'];
      body = '<div class="ll-form">' + campo('Motivo del rechazo', area('motivo', 'El comité organizador verá este motivo'), e.motivo) + '</div>';
    }
    // «No promover» y «Confirmar» van con el tema negativo del SDK en vez de un rojo propio.
    var bt = function (c, act, tx, x) { return btn(c, tx, { 'data-act': act, 'nwt-theme': /neg/.test(x || '') ? 'negative' : null, class: x ? x.replace('nm-btn--neg', '').trim() || null : null, disabled: act === 'dlg-ok' && S.dlg === 'dec' && (!S.F.sel || S.F.sel === S.F.cur) }); };
    var foot = S.dlg === 'dec' && S.F.conf ? bt('mute', 'dec-n-no', 'Volver') + bt('loud', 'dec-n-ok', 'Confirmar', 'nm-btn--neg')
      : S.dlg === 'masN' ? bt('mute', 'dlg-x', 'Volver') + bt('loud', 'dlg-ok', 'Confirmar', 'nm-btn--neg')
      : (S.dlg === 'dec' && dd.puedeN ? bt('mute', 'dec-n', 'No promover', 'nm-btn--neg nm-foot__l') : '') + bt('mute', 'dlg-x', 'Cancelar') + bt('loud', 'dlg-ok', t[3]);
    return '<dialog class="ll-dlg nm-dlgw" aria-labelledby="nm-dlg"><div class="ll-dlg__head"><div><h2 id="nm-dlg">' + t[0] + '</h2>' + (t[1] ? '<p>' + t[1] + '</p>' : '') + '</div><button type="button" class="ll-icon" data-act="dlg-x" aria-label="Cerrar">' + I.x + '</button></div>' +
      (body || '<p class="ll-dlg__txt">' + t[2] + '</p>') + '<div class="ll-dlg__foot">' + foot + '</div></dialog>';
  }

  /* ─── Acciones ─── */
  function mutar(fn) { var st = leer(), m = modelo(S.deleg), r = reg(st, m); r = { est: r.est, dec: r.dec ? JSON.parse(JSON.stringify(r.dec)) : porDefecto(m), fin: r.fin, reab: r.reab }; fn(r, m); st.d[S.deleg] = r; guardar(st); }
  /* La delegación se guarda tal como está al pedir: si no, la semilla se recalcularía con el cupo ampliado. */
  function solicitar() {
    var st = leer(), m = modelo(S.deleg), r = reg(st, m), fin = r.est === 'fin';
    if (st.cerrada) return 'Con la inscripción nominal cerrada no se puede solicitar.';
    r = { est: fin ? 'borr' : r.est, dec: r.dec ? JSON.parse(JSON.stringify(r.dec)) : null, fin: r.fin, reab: fin ? { fecha: ahora(), por: 'el comité organizador' } : r.reab };
    st.d[S.deleg] = r;
    st.sol.push({ id: 's' + Date.now(), deleg: S.deleg, dep: S.F.dep, just: S.F.just.trim(), fecha: ahora(), est: 'pend' });
    guardar(st);
    return 'Solicitud enviada al administrador.' + (fin ? ' La delegación se reabrió.' : '');
  }
  /* Al aprobar: se deshacen los cambios de suplente de ese deporte y luego quien seguía por decidir y ahora cabe queda promovido. */
  function aprobar(id) {
    var st = leer(), s = st.sol.filter(function (x) { return x.id === id; })[0], hechos = []; if (!s || s.est !== 'pend') return hechos;
    s.est = 'ok'; s.fechaRes = ahora(); guardar(st);
    var m = modelo(s.deleg); st = leer(); var r = st.d[s.deleg], cs = st.cambios || [];
    if (r && r.dec) {
      cs.forEach(function (c) {
        if (c.deleg !== s.deleg || c.dep !== s.dep || r.dec[c.entra] !== 'S' || r.dec[c.sale] === 'S') return;
        r.dec[c.entra] = null;
        if (!puede(m, r.dec, c.entra, 'A')) { r.dec[c.entra] = 'S'; return; }
        r.dec[c.entra] = 'A'; r.dec[c.sale] = 'S';
        hechos.push(m.porId[c.sale].p.nombres + ' ' + m.porId[c.sale].p.apellidos + ' vuelve como suplente y ' + m.porId[c.entra].p.nombres + ' ' + m.porId[c.entra].p.apellidos + ' queda como atleta.');
      });
      m.filas.forEach(function (f) { if (f.gx === s.dep && !excede(m, f, 'A')) f.A.forEach(function (p) { if (r.dec[p.id] == null) r.dec[p.id] = 'A'; }); });
    }
    st.cambios = cs.filter(function (c) { return !(c.deleg === s.deleg && c.dep === s.dep); }); guardar(st);
    return hechos;
  }
  function rechazar(id, mot) { var st = leer(), s = st.sol.filter(function (x) { return x.id === id; })[0]; if (!s || s.est !== 'pend') return; s.est = 'rech'; s.motivo = mot; s.fechaRes = ahora(); guardar(st); }
  function onClick(e) {
    // Los data-* van en el host de nwt-button; el clic llega al <button> interno o al host (casos del marco).
    // El ojo de la tabla ligera no es nwt-*: su data-ficha está en el envoltorio, no en el <button>.
    var fi = e.target.closest('[data-ficha]');
    if (fi && S.el.contains(fi)) { S.perfil = fi.getAttribute('data-ficha'); S.ptab = 'datos'; S.backSel = '[data-act="perfil-x"]'; arriba(); return render(); }
    var t = e.target.closest('nwt-button') || e.target.closest('button'); if (!t || !S.el.contains(t)) return;
    if (t.getAttribute('aria-disabled') === 'true') {
      if (t.hasAttribute('data-why')) return toast(t.getAttribute('data-why'));
      var ps = S.deleg !== null && pendiente(leer(), S.deleg);
      S.toast = t.getAttribute('data-act') !== 'finalizar' ? 'Faltan delegaciones por finalizar.' : ps ? 'No puede finalizar mientras la solicitud de sobreestimación para ' + ps.dep + ' esté pendiente.' : 'Para finalizar no puede quedar nadie por decidir ni un límite superado.'; return render();
    }
    if (t.hasAttribute('data-deleg')) { S.deleg = +t.getAttribute('data-deleg'); S.fila = null; S.soloDec = false; S.pick = []; return arriba(), render(); }
    if (t.hasAttribute('data-fila')) { S.fila = t.getAttribute('data-fila'); S.pick = []; return render(); }
    if (t.hasAttribute('data-gen')) { S.gen = t.getAttribute('data-gen'); return render(); }
    if (t.hasAttribute('data-ord')) { S.ord = t.getAttribute('data-ord'); return render(); }
    if (t.hasAttribute('data-solo')) { S.soloDec = t.getAttribute('data-solo') === '1'; return render(); }
    if (t.hasAttribute('data-est')) { S.est = t.getAttribute('data-est'); return render(); }
    if (t.hasAttribute('data-sest')) { S.sest = t.getAttribute('data-sest'); return render(); }
    if (t.hasAttribute('data-apr')) { S.dlg = 'apr'; S.F = { id: t.getAttribute('data-apr') }; return render(); }
    if (t.hasAttribute('data-rech')) { S.dlg = 'rech'; S.F = { id: t.getAttribute('data-rech') }; return render(); }
    if (t.hasAttribute('data-pick-q')) return pickGrupo(t.getAttribute('data-pick-q'));
    if (t.hasAttribute('data-decidir')) { S.dlg = 'dec'; S.F = { id: t.getAttribute('data-decidir') }; S.back = S.F.id; return render(); }
    switch (t.getAttribute('data-act')) {
      case 'perfil-x':
        var pid = S.perfil; S.perfil = null; render();
        var ojo = S.el.querySelector('[data-ficha="' + String(pid).replace(/"/g, '\\"') + '"]'); if (ojo) { ojo.scrollIntoView({ block: 'center' }); foco(ojo); }
        return;
      case 'volver': S.deleg = null; S.q = ''; S.est = ''; S.pick = []; S.perfil = null; arriba(); return render();
      case 'mas-limpiar': S.pick = []; S.backSel = '[data-pick-all]'; return render();
      case 'mas-A': case 'mas-S': lotear(t.getAttribute('data-act').slice(4)); return render();
      case 'mas-fix': return fijarSel(t.getAttribute('data-keep').split(','), '[data-masiva] [data-act="mas-' + t.getAttribute('data-rol') + '"]');
      case 'mas-N': S.dlg = 'masN'; S.F = { ids: S.pick.slice() }; S.backSel = '[data-act="mas-N"]'; return render();
      case 'completar': case 'resolver': S.dlg = t.getAttribute('data-act'); S.F = {}; S.backSel = '[data-act="' + S.dlg + '"]'; return render();
      case 'finalizar': S.dlg = 'fin'; return render();
      case 'solicitar': S.dlg = 'sol'; S.F = {}; return render();
      case 'cerrar-fase': S.dlg = 'cerrar'; return render();
      case 'reabrir': mutar(function (r) { r.est = 'borr'; r.reab = { fecha: ahora(), por: 'el comité organizador' }; }); S.toast = 'Delegación reabierta: sigue viendo la versión finalizada hasta que vuelva a finalizar.'; return render();
      case 'dlg-x': S.dlg = null; S.F = {}; return render();
      case 'dec-n': S.F.conf = true; return render();
      case 'dec-n-no': S.F.conf = false; return render();
      case 'dec-n-ok': S.F.sel = 'N'; S.F.conf = false; return confirmar();
      case 'dlg-ok': return confirmar();
    }
  }
  function confirmar() {
    var F = S.F, err = {};
    if (S.dlg === 'fin') {
      // La marca de excepción viaja con la versión finalizada: es la que ve el delegado.
      mutar(function (r, m) { var d = {}, ex = []; Object.keys(m.porId).forEach(function (k) { d[k] = efectiva(m, r.dec, k); }); m.filas.forEach(function (f) { if (f.exc && ex.indexOf(f.gx) < 0) ex.push(f.gx); }); r.dec = d; r.est = 'fin'; r.fin = { dec: d, fecha: ahora(), exc: ex }; });
      S.toast = nombre(S.deleg) + ' finalizada.'; S.deleg = null; arriba();
    } else if (S.dlg === 'cerrar') {
      if (!ro()) { var st = leer(); st.cerrada = { fecha: ahora() }; guardar(st); S.toast = 'Inscripción nominal cerrada.'; arriba(); try { window.dispatchEvent(new CustomEvent('inscnum-ciclo')); window.dispatchEvent(new CustomEvent('inscnum-local-sim')); } catch (_) { } }
    } else if (S.dlg === 'sol') {
      if (!F.dep) err.dep = 'Seleccione el deporte.';
      if (!String(F.just || '').trim()) err.just = 'Escriba la justificación.';
      if (err.dep || err.just) { F.err = err; return render(); }
      S.toast = solicitar();
    } else if (S.dlg === 'apr') {
      var hz = aprobar(F.id); S.toast = 'Solicitud aprobada: el cupo de atletas quedó ampliado.' + (hz.length ? ' Se deshizo el cambio de suplente: ' + hz.join(' ') : '');
    } else if (S.dlg === 'dec') {
      var mm = modelo(S.deleg), rr = reg(leer(), mm), dd0 = rr.dec || porDefecto(mm), pe = mm.porId[F.id];
      if (!pe || !F.sel) return;
      var px = puede(mm, dd0, F.id, F.sel) ? null : ocupan(mm, dd0, F.id, F.sel).filter(function (x) { return x.id === F.sale; })[0];
      if (!px && !puede(mm, dd0, F.id, F.sel)) { S.toast = 'Ya no hay cupo para esa opción.'; }
      else {
        mutar(function (r) { if (px) r.dec[px.id] = null; r.dec[F.id] = F.sel; r.est = 'borr'; });
        // Un suplente inscrito que sale por un atleta: se anota para deshacerlo si se aprueba el cupo ampliado.
        if (px && F.sel === 'S' && pe.p.rol !== 'S' && px.rol === 'S') { var sc = leer(); sc.cambios = (sc.cambios || []).concat([{ deleg: S.deleg, dep: pe.f.gx, entra: F.id, sale: px.id }]); guardar(sc); }
        var dx = px ? efectiva(mm, decActual(leer(), mm), px.id) : null;
        S.toast = 'Decisión aplicada: ' + pe.p.nombres + ' ' + pe.p.apellidos + ' queda como ' + DEC_OP[F.sel].toLowerCase() + '.' + (px ? ' ' + px.nombres + ' ' + px.apellidos + ' sale de ' + (F.sel === 'A' ? 'atletas' : 'suplentes') + ' y queda ' + (dx === 'N' ? 'no promovido' : 'por decidir') + '.' : '') + ' Guardada en borrador.';
      }
    } else if (S.dlg === 'masN') {
      lotear('N', F.ids);
    } else if (S.dlg === 'completar' || S.dlg === 'resolver') {
      var res = S.dlg === 'resolver', m5 = modelo(S.deleg), c5 = plan(m5, decActual(leer(), m5), filasLote(m5, res));
      if (editable() && c5.n) {
        mutar(function (r, m) { completar(m, r.dec, c5.ids); r.est = 'borr'; });
        S.toast = (res ? 'Pendientes resueltos: ' : 'Cupo completado: ') + resTxt(c5) + '. Guardado en borrador.' + (res ? ' La delegación lo verá cuando la finalice.' : '');
      }
      S.pick = []; S.backSel = '#nm-tfila';
    } else if (S.dlg === 'rech') {
      if (!String(F.motivo || '').trim()) { F.err = { motivo: 'Escriba el motivo del rechazo.' }; return render(); }
      rechazar(F.id, F.motivo.trim()); S.toast = 'Solicitud rechazada. El comité verá el motivo.';
    }
    S.dlg = null; S.F = {}; return render();
  }
  function onCampo(e) {
    if (e.target.closest && e.target.closest('nwt-select, nwt-searchbox')) return;
    var f = e.target.closest && e.target.closest('[data-f]'), k = f && f.getAttribute('data-f'); if (!f) return;
    S.F[k] = f.value;
    if (k === 'sale') return;
    if (k === 'sel') { render(); var rd = S.el.querySelector('dialog input[name="nm-dec"]:checked'); if (rd) rd.focus(); return; }
    if (S.F.err && S.F.err[k] && String(f.value).trim()) { delete S.F.err[k]; var l = f.closest('.ll-f'), sm = l && l.querySelector('small'); if (l) l.classList.remove('has-err'); if (sm) sm.remove(); f.removeAttribute('aria-invalid'); }
  }
  // Los buscadores son nwt-searchbox y avisan por nwtChange (onNwt); aquí solo quedan los campos del modal.
  function onInput(e) { if (e.target.closest('[data-f]')) return onCampo(e); }
  function arriba() { window.scrollTo(0, 0); var pg = document.getElementById('page'); if (pg) pg.scrollTop = 0; }
  function toast(msg) {
    var t = S.el.querySelector('.ll-toast'); if (!t) return;
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove('is-on'); }, 4500);
  }
  document.addEventListener('cancel', function (e) { if (S.el && S.el.contains(e.target) && S.dlg) { e.preventDefault(); S.dlg = null; render(); } }, true);
  /* Comité y delegado en pestañas distintas: lo que finaliza uno lo ve el otro al momento. */
  window.addEventListener('storage', function (e) { if (S.el && document.body.contains(S.el) && !S.dlg && e.key === KEY) render(); });

  return { mount: mount, KEY: KEY, _modelo: modelo, _oficial: oficial };
})();
