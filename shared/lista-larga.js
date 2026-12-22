/* Lista larga: el delegado inscribe deportistas hasta lo que declaró en la numérica; el Comité decide los cambios
   de delegación y el Admin solo consulta.
   Lo monta sidebar.js en #lista-larga. Inscritos del delegado en localStorage (prefijo del demo). */
window.InscNumLL = (function () {
  'use strict';

  var KEY = 'naowee-inscnum-lista-larga', RES = 'naowee-inscnum-decl-resumen';
  var PG = 10;
  /* Ciclo de vida propio (shared/ciclo.js): solo con la etapa abierta el delegado inscribe, importa o quita. */
  var CI = window.InscNumCiclo;
  function fase() { return CI ? CI.cfg('lista-larga') : { st: 'abierta', label: 'Abierta', abre: '2027-05-01T08:00', cierra: '2027-05-30T23:59', hoy: '2027-05-15T12:00' }; }
  function dmyF(s) { return s.slice(8, 10) + '-' + s.slice(5, 7) + '-' + s.slice(0, 4); }
  function hoyTxt() { var h = fase().hoy || ''; return h.slice(8, 10) + '/' + h.slice(5, 7) + '/' + h.slice(0, 4); }
  function edita() { return !S.ro && fase().st === 'abierta'; }
  function motivo() { var f = fase(); return f.st === 'sin' ? 'La lista larga aún no está configurada.' : f.st === 'antes' ? 'La lista larga abre el ' + dmyF(f.abre) + ' a las ' + f.abre.slice(11) + '.' : 'La lista larga cerró el ' + dmyF(f.cierra) + ': quedó en firme.'; }
  function simGrupo() { return CI.grupo('lista-larga', { sin: 'Se ven los cupos declarados; aún no hay fechas ni inscritos.', antes: 'Se ven los cupos; inscribir e importar abren con la etapa.', abierta: 'El delegado inscribe, importa y quita.', cerrada: 'Solo lectura: la lista pasa a la nominal.' }); }
  function simLocal() {
    if (!CI) return;
    window.__inscnumLocalSim = { grupos: function () { return [simGrupo()]; }, set: function (a, v) { if (a === 'ciclo') { CI.simular('lista-larga', v); S.dlg = null; S.imp = null; F = null; S.sub = null; S.q = ''; S.cest = ''; S.filtro = null; S.page = 1; render(); try { window.dispatchEvent(new CustomEvent('inscnum-ciclo')); } catch (_) { } } } };
    try { window.dispatchEvent(new CustomEvent('inscnum-local-sim')); } catch (_) { }
  }
  /* Pestañas por rol (shared/ventana.js), con la pestaña en la ruta; la configuración es solo del Admin. */
  function VT() { return window.InscNumVentana || null; }
  var RUTA = { cambios: 'cambios', config: 'configuracion' };
  function tabsDe() { return !VT() ? [] : S.code === 'admin' ? ['del', 'cambios', 'config'] : S.code === 'comite' ? ['del', 'cambios'] : []; }
  function tabDeRuta(r) { var t = r === 'configuracion' ? 'config' : r; return tabsDe().indexOf(t) >= 0 ? t : 'del'; }
  window.addEventListener('inscnum-fase-tab', function (e) {
    if (!S.el || !document.body.contains(S.el) || e.detail.fase !== 'lista-larga') return;
    S.tab = e.detail.tab; S.page = 1; render();
    if (window.InscNum && InscNum.ruta) InscNum.ruta(RUTA[S.tab] || '');
  });
  window.addEventListener('inscnum-ventana', function (e) { if (S.el && document.body.contains(S.el) && e.detail.fase === 'lista-larga') render(); });
  var CON = window.INSCNUM_CONSOLIDADO || { delegaciones: [], filas: [] };
  var GL = { H: 'Hombres', M: 'Mujeres' }, SXG = { Hombres: 'H', Mujeres: 'M' };
  var SXN = { H: 'Hombre', M: 'Mujer' }, RLN = { A: 'Atleta', S: 'Suplente' };
  var PR = window.INSCNUM_PRUEBAS || {};
  /* Pruebas de la matriz para el sexo; las mixtas van para los dos (Ecuestre solo tiene mixtas). */
  function pruebasDe(dep, mod, sx) {
    return (PR[dep + '|' + mod] || []).filter(function (p) { return !sx || p[1].indexOf(sx) >= 0 || p[1].indexOf('X') >= 0; }).map(function (p) { return p[0]; });
  }
  /* Con cupo por prueba, la prueba de la fila es donde ocupa cupo: va siempre marcada; las demás no descuentan. */
  function pruebaCupo(dep, mod) { return (window.INSCNUM_PRUEBA_CUPO || {})[dep + '|' + mod] || null; }
  function conCupo(dep, mod, l) { var c = pruebaCupo(dep, mod); return c && l.indexOf(c) < 0 ? [c].concat(l) : l; }
  // Deportes por categoría de peso: en el ejemplo cada persona compite en una sola.
  var UNA = /^(Boxeo|Hapkido|Levantamiento de Pesas|Lucha)\||^Judo\|Shiai|^Taekwondo\|Kyorugi|^Karate\|Kumite/;
  function pruebasEjemplo(seed, dep, mod, sx) {
    var l = pruebasDe(dep, mod, sx), h = hash(seed + 'pr'), out = []; if (!l.length) return out;
    var n = UNA.test(dep + '|' + mod) ? 1 : 1 + h % Math.min(2, l.length);
    for (var i = 0; i < n; i++) { var x = l[(h >>> (3 + i * 7)) % l.length]; if (out.indexOf(x) < 0) out.push(x); }
    var cp = pruebaCupo(dep, mod); if (cp) out = UNA.test(dep + '|' + mod) ? [cp] : conCupo(dep, mod, out);
    return out.sort(function (a, b) { return l.indexOf(a) - l.indexOf(b); });
  }

  /* Nombre corto de cada delegación: el departamento con el que termina el nombre oficial. */
  var DEPTOS = [['VALLE DEL CAUCA', 'Valle del Cauca'], ['NORTE DE SANTANDER', 'Norte de Santander'], ['LA GUAJIRA', 'La Guajira'], ['SAN ANDRES', 'San Andrés'],
    ['AMAZONAS', 'Amazonas'], ['ANTIOQUIA', 'Antioquia'], ['ARAUCA', 'Arauca'], ['ATLÁNTICO', 'Atlántico'], ['BOGOTÁ', 'Bogotá'], ['BOLÍVAR', 'Bolívar'],
    ['BOYACÁ', 'Boyacá'], ['CALDAS', 'Caldas'], ['CAQUETÁ', 'Caquetá'], ['CASANARE', 'Casanare'], ['CESAR', 'Cesar'], ['CHOCO', 'Chocó'], ['CÓRDOBA', 'Córdoba'],
    ['CUNDINAMARCA', 'Cundinamarca'], ['GUAINÍA', 'Guainía'], ['GUAVIARE', 'Guaviare'], ['HUILA', 'Huila'], ['MAGDALENA', 'Magdalena'], ['META', 'Meta'],
    ['NARIÑO', 'Nariño'], ['PUTUMAYO', 'Putumayo'], ['QUINDIO', 'Quindío'], ['RISARALDA', 'Risaralda'], ['SANTANDER', 'Santander'], ['SUCRE', 'Sucre'],
    ['TOLIMA', 'Tolima'], ['VAUPÉS', 'Vaupés'], ['VICHADA', 'Vichada'], ['CAUCA', 'Cauca'], ['MILITAR', 'Federación Deportiva Militar']];
  var CD = window.InscNumCambios;
  var VETADO = 'Este deportista ya fue rechazado por el comité. No puede volver a inscribirlo en su delegación.';
  function corto(n) { for (var i = 0; i < DEPTOS.length; i++) if (n.slice(-DEPTOS[i][0].length) === DEPTOS[i][0]) return DEPTOS[i][1]; return n; }
  var ATL = -1;
  CON.delegaciones.forEach(function (n, i) { if (/ATL[ÁA]NTICO/.test(n)) ATL = i; });

  /* ─── utilidades ─── */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) { } }
  function modLbl(c) { return c.dep + ' · ' + c.mod + ' · ' + GL[c.g]; }
  function ICO(d, sw) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    mujer: ICO('<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>'),
    hombre: ICO('<circle cx="10" cy="14" r="5"/><path d="M13.5 10.5 20 4m-5 0h5v5"/>'),
    search: ICO('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    down: ICO('<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>'),
    up: ICO('<path d="M12 15V4m0 0-4 4m4-4 4 4M5 20h14"/>'),
    plus: ICO('<path d="M12 5v14M5 12h14"/>'),
    prev: ICO('<path d="m15 6-6 6 6 6"/>'), next: ICO('<path d="m9 6 6 6-6 6"/>'),
    x: ICO('<path d="M6 6l12 12M18 6 6 18"/>'),
    trash: ICO('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 1.8),
    cal: ICO('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>'),
    lock: ICO('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    info: ICO('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    file: ICO('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
    ok: ICO('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>')
  };

  /* Piezas del SDK (Stencil nwt-*) como texto: la vista se repinta con innerHTML. */
  function btn(lbl, o) {
    o = o || {};
    return '<nwt-button nwt-variant="' + (o.v || 'quiet') + '" nwt-size="' + (o.s || 'medium') + '"' + (o.icon ? ' icon="' + o.icon + '"' : '') +
      (o.end ? ' icon-end="' + o.end + '"' : '') + (o.dis ? ' disabled' : '') + (o.a || '') + '>' + lbl + '</nwt-button>';
  }
  function badge(lbl, th, v, a) { return '<nwt-badge nwt-size="small" nwt-variant="' + (v || 'quiet') + '" nwt-theme="' + th + '"' + (a || '') + '>' + lbl + '</nwt-badge>'; }
  function iconBtn(icon, label, a) { return '<nwt-icon-button icon="' + icon + '" label="' + esc(label) + '" nwt-variant="mute" nwt-size="small" nwt-theme="neutral"' + (a || '') + '></nwt-icon-button>'; }
  function meter(pct, full) { return '<nwt-progress-bar class="ll-meter" nwt-size="small" nwt-theme="' + (full ? 'positive' : 'primary') + '" value="' + pct + '" aria-hidden="true"></nwt-progress-bar>'; }
  function alerta(th, html, a) { return '<nwt-alert visible closable="false" nwt-variant="quiet" nwt-theme="' + th + '"' + (a || '') + '>' + html + '</nwt-alert>'; }
  function vacio(t, d) { return '<nwt-empty-state class="ll-vacio" heading="' + esc(t) + '" description="' + esc(d) + '" show-action="false"></nwt-empty-state>'; }
  /* nwt-datatable: cada columna repite su «size» en título y celdas para alinear; «label» da la vista móvil. */
  function colAttr(c) { return (c.size ? ' size="' + c.size + '"' : '') + (c.cls ? ' class="' + c.cls + '"' : ''); }
  function tabla(cols, filas, a) {
    /* mobile-cards pasa a tarjetas también si la tabla es angosta (<~800px): en el detalle de Admin/Comité se queda tabla. */
    var cards = !(S.ro && S.deleg !== null);
    return '<nwt-datatable min-column-width="72px"' + (cards ? ' mobile-cards' : '') + (a || '') + '><nwt-datatable-header slot="header">' +
      cols.map(function (c) { return '<nwt-datatable-title' + colAttr(c) + '>' + c.t + '</nwt-datatable-title>'; }).join('') + '</nwt-datatable-header>' + filas.join('') + '</nwt-datatable>';
  }
  function fila(cols, celdas) {
    return '<nwt-datatable-record>' + celdas.map(function (v, i) { var c = cols[i]; return '<nwt-datatable-cell label="' + esc(c.l || c.t) + '"' + colAttr(c) + '>' + v + '</nwt-datatable-cell>'; }).join('') + '</nwt-datatable-record>';
  }
  function grupo(html) { return '<nwt-datatable-subheader>' + html + '</nwt-datatable-subheader>'; }

  /* ─── datos ─── */
  /* Resumen que guarda la numérica del delegado: { "Deporte|Modalidad|H": { a: atletas, s: suplentes } }.
     El formato viejo (un número) se lee como todo atletas; la numérica lo reescribe al abrirse. */
  function resumen() { try { var j = JSON.parse(lsGet(RES) || 'null'); return j && typeof j === 'object' && Object.keys(j).length ? j : null; } catch (_) { return null; } }
  function cupoRes(v) { return typeof v === 'number' || typeof v === 'string' ? { a: +v || 0, s: 0 } : { a: +(v && v.a) || 0, s: +(v && v.s) || 0 }; }
  function combos(idx) {
    var seen = {}, out = [];
    CON.filas.forEach(function (f) {
      if (f[0] !== idx) return;
      var c = { dep: f[1], mod: f[2], g: SXG[f[3]] || 'X' }; c.k = c.dep + '|' + c.mod + '|' + c.g;
      if (!seen[c.k]) { seen[c.k] = 1; out.push(c); }
    });
    return out;
  }
  /* Cupo oficial por combinación: misma resolución que cupos() del consolidado del comité (datos-inscnum.js, carga después). */
  function maxOf(rs, f, k) { var v = null; rs.forEach(function (r) { var x = r[f] && r[f][k]; if (typeof x === 'number' && (v == null || x > v)) v = x; }); return v; }
  var OFI = {};
  function oficial(c) {
    var D = window.INSCNUM_DATA; if (!D || !D.mapaNombres) return { a: null, s: null };
    if (OFI[c.k]) return OFI[c.k];
    var m = D.mapaNombres.filter(function (x) { return x.deporte === c.dep && x.modalidad === c.mod; })[0];
    var ids = m ? (m.reglaIds && m.reglaIds.length ? m.reglaIds : [m.reglaId]) : [];
    var rs = D.reglas.filter(function (r) { return ids.indexOf(r.id) >= 0; }), a, s;
    var f = c.g === 'H' ? 'masc' : 'fem'; a = maxOf(rs, f, 'atletas'); s = maxOf(rs, f, 'suplentes');
    return (OFI[c.k] = { a: a == null ? null : a, s: s == null ? (a == null ? null : 0) : s });
  }
  /* Declarado de ejemplo: atletas entre ~60 % y el máximo con sobreestimación (algunas filas sobre el oficial); suplentes también hasta su máximo con sobreestimación. */
  function cupoEjemplo(c, idx) {
    var o = oficial(c), pct = (window.INSCNUM_CONFIG || {}).sobreestimacion;
    if (o.a == null) { c.n = 2 + hash(c.k + '#' + idx) % 9; c.s = c.n >= 4 ? 1 + hash(c.k + 's' + idx) % 2 : c.n >= 3 ? 1 : 0; c.a = c.n - c.s; return c; }
    var P = pct == null ? 40 : pct, tope = Math.floor((o.a * (100 + P) + 50) / 100), piso = Math.max(1, Math.ceil(o.a * 0.6)), h = hash(c.k + 'a' + idx);
    c.a = h % 100 < 18 && tope > o.a ? o.a + 1 + (h >>> 8) % (tope - o.a) : piso + (h >>> 8) % (o.a - piso + 1);
    c.s = o.s ? hash(c.k + 's' + idx) % (Math.floor((o.s * (100 + P) + 50) / 100) + 1) : 0; c.n = c.a + c.s; c.of = o.a;
    return c;
  }
  function cuposDe(idx) {
    var r = idx === ATL ? resumen() : null, out;
    if (r) out = Object.keys(r).map(function (k) { var p = k.split('|'), v = cupoRes(r[k]); return { k: k, dep: p[0], mod: p[1], g: p[2], a: v.a, s: v.s, n: v.a + v.s }; }).filter(function (c) { return c.n > 0; });
    // Sin declaración real se siembra contra el cupo oficial; sin tope en la regla queda el reparto fijo de antes.
    else out = combos(idx).map(function (c) { return cupoEjemplo(c, idx); });
    return out.sort(function (a, b) { return a.dep.localeCompare(b.dep, 'es') || a.mod.localeCompare(b.mod, 'es') || a.g.localeCompare(b.g); });
  }
  function esDeclarada() { return ATL >= 0 && !!resumen(); }

  /* Personas de ejemplo, deterministas por semilla. */
  var NOM = { M: ['Valentina', 'Luciana', 'María Paulina', 'Sofía', 'Isabella', 'Mariana', 'Daniela', 'Camila', 'Salomé', 'Gabriela', 'Laura', 'Juliana', 'Antonella', 'Sara'],
    H: ['Santiago', 'Mateo', 'Samuel', 'Sebastián', 'Tomás', 'Julián', 'Emiliano', 'Andrés', 'Nicolás', 'Jerónimo', 'Martín', 'David', 'Juan José', 'Miguel Ángel'] };
  var APE = ['Herrera', 'López', 'Paniagua', 'Meléndez', 'Osorio', 'Gómez', 'Correa', 'Ríos', 'Mejía', 'Ortiz', 'Vélez', 'Gil', 'Arenas', 'Pérez', 'Torres', 'Charris', 'De la Hoz', 'Barrios', 'Polo', 'Escorcia', 'Mendoza', 'Rada'];
  function persona(seed, g, c) {
    var h = hash(seed), sx = g === 'X' ? (h % 2 ? 'H' : 'M') : g, n = NOM[sx];
    return { id: 'p' + h.toString(36) + seed.length, tipo: 'TI', doc: '10' + String(10000000 + h % 89999999),
      nombres: n[h % n.length], apellidos: APE[(h >>> 5) % APE.length] + ' ' + APE[(h >>> 11) % APE.length],
      sexo: sx, nac: (1 + (h >>> 3) % 28) + '/' + (1 + (h >>> 8) % 12) + '/' + (2005 + (h >>> 13) % 5),
      dep: c.dep, mod: c.mod, g: c.g, fecha: (1 + (h >>> 17) % 24) + '/04/2027', pr: pruebasEjemplo(seed, c.dep, c.mod, sx) };
  }
  function pad(f) { return f.split('/').map(function (x, i) { return i < 2 && x.length < 2 ? '0' + x : x; }).join('/'); }
  function sembrar(idx, cupos, prog) {
    var out = [];
    cupos.forEach(function (c) {
      var ka = Math.min(c.a, Math.round(c.a * prog + (hash(c.k + 'v' + idx) % 3) - 1)), ks = Math.min(c.s, Math.round(c.s * prog));
      // Declarado sobre el oficial: con avance, ya se inscribió uno de más para que la nominal tenga qué decidir.
      if (prog > 0 && c.of != null && c.a > c.of) ka = Math.max(ka, c.of + 1);
      for (var i = 0; i < ka + Math.max(0, ks); i++) { var p = persona(c.k + '#' + idx + '#' + i, c.g, c); p.nac = pad(p.nac); p.fecha = pad(p.fecha); p.rol = i < ka ? 'A' : 'S'; out.push(p); }
    });
    return out.sort(function (a, b) { return fechaN(b.fecha) - fechaN(a.fecha) || a.nombres.localeCompare(b.nombres, 'es'); });
  }
  function fechaN(s) { var p = s.split('/'); return +p[2] * 10000 + +p[1] * 100 + +p[0]; }
  function progreso(idx) { return idx % 9 === 4 ? 0 : 0.25 + (hash('p' + idx) % 60) / 100; }

  /* Inscritos del delegado (Atlántico): se siembran la primera vez y luego viven en localStorage. */
  /* Si se sembró con cupos de ejemplo y luego llega la declaración real, se vuelve a sembrar con esos cupos. */
  function leerMios() {
    var src = esDeclarada() ? 'decl' : 'ejemplo2';
    try { var j = JSON.parse(lsGet(KEY) || 'null'); if (Array.isArray(j) && (lsGet(KEY + '-src') || 'ejemplo') === src) return conPruebas(conRol(j)); } catch (_) { }
    var l = sembrar(ATL, cuposDe(ATL), 0.55); lsSet(KEY, JSON.stringify(l)); lsSet(KEY + '-src', src); return l;
  }
  /* Inscritos guardados antes de separar roles: del más antiguo al más nuevo, atleta hasta llenar su máximo y luego suplente.
     Con el resumen aún en formato viejo no se fija nada: sin rol se lee como atleta hasta que llegue el desglose. */
  function conRol(l) {
    if (l.every(function (p) { return p.rol === 'A' || p.rol === 'S'; })) return l;
    var r = resumen(); if (r && Object.keys(r).some(function (k) { return typeof r[k] !== 'object'; })) return l;
    var cu = {}, n = {};
    cuposDe(ATL).forEach(function (c) { cu[c.k] = c; });
    l.forEach(function (p) { if (p.rol === 'A') { var k = p.dep + '|' + p.mod + '|' + p.g; n[k] = (n[k] || 0) + 1; } });
    for (var i = l.length - 1; i >= 0; i--) {
      var p = l[i], k = p.dep + '|' + p.mod + '|' + p.g; if (p.rol === 'A' || p.rol === 'S') continue;
      n[k] = (n[k] || 0) + 1; p.rol = cu[k] && n[k] > cu[k].a ? 'S' : 'A';
    }
    guardarMios(l); return l;
  }
  function guardarMios(l) { lsSet(KEY, JSON.stringify(l)); }
  /* Inscritos guardados antes de registrar pruebas: se les asignan de ejemplo, sin volver a sembrar la lista. */
  function conPruebas(l) {
    var cambio = false;
    l.forEach(function (p) { if (!Array.isArray(p.pr)) { p.pr = pruebasEjemplo(p.id, p.dep, p.mod, p.sexo); cambio = true; } });
    if (cambio) guardarMios(l); return l;
  }
  function prCelda(l) {
    l = l || []; if (!l.length) return '<span class="muted">—</span>';
    return '<span title="' + esc(l.join(', ')) + '">' + l.slice(0, 2).map(esc).join(', ') + (l.length > 2 ? ' <span class="muted">+' + (l.length - 2) + '</span>' : '') + '</span>';
  }
  /* La lista completa, también con rechazados y vencidos: es la que se guarda y de la que salen los casos. */
  var TD = {};
  function todosDe(idx) { return idx === ATL ? leerMios() : (TD[idx] || (TD[idx] = sembrar(idx, cuposDe(idx), progreso(idx)))); }
  /* Casos de cambio de delegación por documento. */
  function casosDe(idx, l) { return CD.mapa(idx, l || todosDe(idx), idx === ATL); }
  function inscritosDe(idx) { var l = todosDe(idx), m = casosDe(idx, l); return l.filter(function (p) { return !CD.fuera(m[p.doc]); }); }
  /* Sin configurar: la vista arranca en cero sin borrar lo guardado; la nominal (datos) sigue leyendo los inscritos. */
  function insVista(idx) { var s = fase().st; return s === 'sin' || s === 'antes' ? [] : inscritosDe(idx); }
  function uso(cupos, ins) {
    var u = {}; ins.forEach(function (p) { var k = p.dep + '|' + p.mod + '|' + p.g + '|' + (p.rol === 'S' ? 'S' : 'A'); u[k] = (u[k] || 0) + 1; });
    return cupos.map(function (c) {
      var ua = u[c.k + '|A'] || 0, us = u[c.k + '|S'] || 0, qa = Math.max(0, c.a - ua), qs = Math.max(0, c.s - us);
      return { c: c, u: ua + us, q: qa + qs, ua: ua, us: us, qa: qa, qs: qs };
    });
  }
  /* Desglose por rol donde antes iba el total: «2 de 4 atletas · 1 de 1 suplente». */
  function rolTxt(u, bold) {
    function t(n, d, s, p) { return (bold ? '<b>' + n + '</b>' : n) + ' de ' + d + ' ' + (d === 1 ? s : p); }
    return t(u.ua, u.c.a, 'atleta', 'atletas') + (u.c.s || u.us ? ' · ' + t(u.us, u.c.s, 'suplente', 'suplentes') : '');
  }
  function quedanTxt(u, rol) { var n = rol === 'S' ? u.qs : u.qa; return n + ' ' + (rol === 'S' ? (n === 1 ? 'suplente' : 'suplentes') : (n === 1 ? 'atleta' : 'atletas')); }
  function totales(idx) {
    var cu = cuposDe(idx), ins = insVista(idx), us = uso(cu, ins);
    return { dec: cu.reduce(function (s, c) { return s + c.n; }, 0), ins: ins.length, decA: cu.reduce(function (s, c) { return s + c.a; }, 0), insA: ins.filter(function (p) { return p.rol !== 'S'; }).length, comp: us.filter(function (x) { return x.u >= x.c.n; }).length, mods: cu.length,
      ult: ins.length ? ins.reduce(function (m, p) { return fechaN(p.fecha) > fechaN(m) ? p.fecha : m; }, ins[0].fecha) : null };
  }

  /* ─── estado de la vista ─── */
  var S = { el: null, code: null, ro: false, deleg: null, sub: null, est: '', cest: '', q: '', qd: '', qc: '', filtro: null, page: 1, dlg: null, imp: null, toast: '' };

  function mount(el, code, o) {
    S.el = el; S.code = code; S.ro = code !== 'delegado'; S.tab = tabDeRuta(o && o.tab); S.cest = ''; S.deleg = S.ro ? null : ATL; S.sub = null; S.q = ''; S.filtro = null; S.page = 1; S.dlg = null; S.imp = null; F = null;
    el.addEventListener('click', onClick);
    el.addEventListener('input', onInput);
    el.addEventListener('change', onChange);
    el.addEventListener('submit', onSubmit);
    el.addEventListener('keydown', comboTecla);
    el.addEventListener('nwtChange', onCambio);
    el.addEventListener('nwtClose', function (e) { if (e.target.localName === 'nwt-toast') e.target.visible = false; });
    /* DC-202: el grupo gana fondo y sombra solo mientras queda fijo; el scroll es de la página, no de `el`. */
    document.addEventListener('scroll', fijosPedir, true);
    window.addEventListener('resize', fijosPedir);
    // El popover es fixed: si el modal se desplaza, se cierra para no quedar despegado.
    el.addEventListener('scroll', function (e) { if (!e.target.closest || !e.target.closest('.ll-pop')) comboAbrir(false); }, true);
    /* Variante pedida por ?v= (mapa de flujos): abre la acción sin que nadie haga clic. */
    var V = window.InscNumV ? window.InscNumV() : {};
    if (S.ro && V.ll === 'detalle') S.deleg = ATL;
    if (edita() && V.ll === 'inscribir') { F = { tipo: 'TI', k: '' }; S.dlg = 'form'; }
    else if (edita() && V.ll === 'importar') { S.imp = { step: 1 }; S.dlg = 'imp'; }
    else if (V.ll === 'ver-cupos') S.sub = 'cupos';
    else if (edita() && V.ll === 'quitar' && insVista(ATL)[0]) S.dlg = { quitar: insVista(ATL)[0].id };
    else if (S.ro && V.ll === 'cambios') { S.tab = tabDeRuta('cambios'); if (window.InscNum && InscNum.ruta) InscNum.ruta(RUTA[S.tab] || ''); }
    else if (!S.ro && V.ll === 'cambio') { var falta = enEstado(ctx(), 'docs')[0]; if (falta) S.dlg = { cambio: falta.doc }; }
    render(); simLocal();
    if (edita() && V.ll === 'revision') { S.imp = { step: 1 }; S.dlg = 'imp'; ejemplo(); }
  }

  var fijosRaf = 0;
  function fijosPedir() { if (!fijosRaf) fijosRaf = requestAnimationFrame(fijos); }
  function fijos() {
    fijosRaf = 0;
    if (!S.el) return;
    S.el.querySelectorAll('.ll-dt:not(.ll-dt--box) .nwt-datatable__subheader').forEach(function (g) {
      var sc = g.parentElement, tope = 0, t = g.closest('.nwt-datatable__table');
      while (sc && sc !== document.body && !/auto|scroll|hidden/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
      if (sc && sc !== document.body && sc !== document.documentElement) tope = sc.getBoundingClientRect().top + sc.clientTop;
      g.classList.toggle('ll-fijo', g.getBoundingClientRect().top <= tope + 1 && !!t && t.getBoundingClientRect().bottom > tope + g.offsetHeight);
    });
  }

  function render() {
    if (!S.el) return;
    CT = null; TD = {};
    var d0 = S.el.querySelector('dialog'), sc = d0 ? d0.scrollTop : 0;
    S.el.innerHTML = '<div class="ll">' + (S.deleg === null ? vistaDelegaciones() : S.sub === 'cupos' ? vistaCupos() : vistaDelegacion()) + '</div>' + modalHtml() + '<nwt-toast class="ll-toast-n" nwt-theme="positive" role="status" aria-live="polite"></nwt-toast>';
    var d = S.el.querySelector('dialog');
    if (d && !d.open) { try { d.showModal(); } catch (_) { d.setAttribute('open', ''); } }
    if (d && d0) d.scrollTop = sc;
    if (S.dlg === 'form') revelar(d);
    segInit(); certInit(); motivoInit(); fijosPedir(); if (VT()) VT().wire(S.el);
    if (S.toast) toast(S.toast), S.toast = '';
    avisoDemo();
  }
  /* El aviso va sobre la tarjeta de etapas, fuera de .ll-root (DC-009). */
  function avisoDemo() {
    var w = S.el.closest('.ph-wrap'); if (!w) return;
    var a = w.querySelector(':scope > .ll-demo-top'), ver = !S.ro && !esDeclarada();
    if (!ver) { if (a) a.remove(); return; }
    if (a) return;
    w.insertAdjacentHTML('afterbegin', '<div class="ph-m ph-m--top ll-demo-top">' + alerta('caution', '<b>Datos de ejemplo de la demo.</b> Como aún no hay una declaración guardada en la numérica, los cupos e inscritos son de muestra. Al guardarla, los cupos salen de lo declarado.', ' class="ll-demo" role="note" icon="info"') + '</div>');
  }

  /* Solo para mostrar: el oficial viene en MAYÚSCULAS; el dato no cambia. */
  function tituloNombre(s) {
    var peq = ' de del la las el los y e para en a ';
    return String(s).toLowerCase().replace(/\S+/g, function (w, i) {
      return i > 0 && peq.indexOf(' ' + w + ' ') >= 0 ? w : w.charAt(0).toUpperCase() + w.slice(1);
    });
  }
  /* ─── Admin y Comité: lista de delegaciones ─── */
  function vistaDelegaciones() {
    var rows = CON.delegaciones.map(function (n, i) { var t = totales(i); t.i = i; t.nom = corto(n); t.full = n; return t; });
    var tIns = rows.reduce(function (s, r) { return s + r.ins; }, 0), tDec = rows.reduce(function (s, r) { return s + r.dec; }, 0);
    var con = rows.filter(function (r) { return r.ins > 0; }).length;
    var q = norm(S.qd), vis = rows.filter(function (r) { return !q || norm(r.nom + ' ' + r.full).indexOf(q) >= 0; });
    var tabs = tabsDe(), porRev = casosTodos().filter(function (c) { return c.est === 'rev'; }), revDe = {};
    porRev.forEach(function (c) { revDe[c.idx] = (revDe[c.idx] || 0) + 1; });
    var nRev = Object.keys(revDe).length;
    return cabecera({ title: 'Lista larga por delegación', pill: estadoBadge(),
      p: 'Lo inscrito por cada delegación frente a lo que declaró.',
      dl: ind('Deportistas inscritos', fmt(tIns), 'de ' + fmt(tDec) + ' cupos', barra([[tIns, 'var(--naotech-positive-color-700)']], tDec)) +
        ind('Delegaciones con inscritos', con, 'de ' + rows.length, barra([[con, 'var(--naotech-informative-color-700)']], rows.length)) +
        ind('Cambios por revisar', porRev.length, nRev ? 'en ' + nRev + (nRev === 1 ? ' delegación' : ' delegaciones') : 'sin casos pendientes') + indCierre() }) +
      (tabs.length ? VT().tabs('lista-larga', S.tab, tabs) : '') + (S.tab === 'config' ? VT().html('lista-larga') : S.tab === 'cambios' ? avisoCierre(porRev.length) + '<section class="ll-card ll-card--ban" aria-labelledby="ll-tban">' + bandejaHtml() + '</section>' :
      '<section class="ll-card" aria-labelledby="ll-tdel"><div class="ll-bar"><h2 id="ll-tdel">Delegaciones</h2><div class="ll-acts">' +
      search('qd', 'Buscar delegación', S.qd) +
      btn('Descargar consolidado', { icon: 'download', a: ' data-act="csv-del"' }) + '</div></div>' +
      (vis.length ? tabla(COLS_DEL, vis.map(function (r) {
        var pct = r.dec ? Math.round(r.ins / r.dec * 100) : 0;
        return fila(COLS_DEL, ['<span><span class="ll-del">' + esc(r.nom) + '</span><span class="ll-del__full" title="' + esc(r.full) + '">' + esc(tituloNombre(r.full)) + '</span>' +
            (revDe[r.i] ? '<span class="ll-del__camb">' + badge(revDe[r.i] + (revDe[r.i] === 1 ? ' cambio' : ' cambios') + ' por revisar', 'informative') + '</span>' : '') + '</span>',
          fmt(r.ins), '<span class="muted">' + fmt(r.dec) + '</span>', '<div class="ll-av">' + meter(pct, pct >= 100) + '<span class="ll-av__n">' + pct + '%</span></div>',
          r.comp + ' de ' + r.mods, '<span class="muted">' + (r.ult || 'Sin inscripciones') + '</span>',
          btn('Ver detalle', { s: 'small', end: 'chevron-right', a: ' data-deleg="' + r.i + '"' })]);
      }), ' class="ll-dt ll-dt--del"') : vacio('Sin coincidencias', 'Ninguna delegación coincide con «' + S.qd + '».')) + '</section>');
  }

  /* ─── Cambios de delegación: bandeja de Comité (decide) y Admin (consulta) ─── */
  /* Una sola lista por pintada: indicador, badges y bandeja cuentan lo mismo. */
  var CT = null;
  function casosTodos() {
    if (CT) return CT;
    if (!conCasos()) return (CT = []);
    var out = [];
    CON.delegaciones.forEach(function (n, i) {
      var l = todosDe(i), en = {}, m = casosDe(i, l); l.forEach(function (p) { en[p.doc] = 1; });
      Object.keys(m).forEach(function (d) { if (en[d] || m[d].est === 'rech') out.push(m[d]); });
    });
    // «Faltan documentos» no tiene envío: ordena por la fecha de inscripción. A igual fecha, primero
    // Atlántico: es la única delegación con pantalla propia en la demo.
    function f(c) { return fechaN(c.fEnv || c.p.fecha); }
    return (CT = out.sort(function (a, b) { return ORD_EST.indexOf(a.est) - ORD_EST.indexOf(b.est) || f(b) - f(a) || (b.idx === ATL) - (a.idx === ATL) || a.idx - b.idx; }));
  }
  var ORD_EST = ['rev', 'docs', 'ok', 'rech', 'venc'];
  /* Solo el Comité, y solo «En revisión»; con la fase cerrada sigue valiendo hasta que el caso vence (D3 y D7). */
  function decide(c) { return S.code === 'comite' && conCasos() && !!c && c.est === 'rev'; }
  function delA(c) { return corto(CON.delegaciones[c.idx] || ''); }
  function casoDlg() { var i = S.dlg.idx; return casosDe(i == null ? ATL : i)[S.dlg.cambio || S.dlg.doc]; }
  function aperturaNom() { var n = CI ? CI.cfg('nominal') : { st: 'sin' }; return n.st === 'sin' ? '' : ', el ' + dmyF(n.abre) + ' · ' + n.abre.slice(11); }
  function avisoCierre(n) {
    if (!n || fase().st !== 'cerrada') return '';
    return alerta('informative', '<b>' + (n === 1 ? 'Queda 1 caso' : 'Quedan ' + n + ' casos') + ' por decidir</b><br>La lista larga cerró. ' + (S.code === 'comite' ? 'Puede' : 'El comité organizador puede') +
      ' resolver los casos en revisión hasta la apertura de la nominal' + aperturaNom() + '.', ' role="note" icon="info"');
  }
  var CEST = [['', 'Todos'], ['rev', 'En revisión'], ['docs', 'Faltan documentos'], ['ok', 'Aprobados'], ['rech', 'Rechazados'], ['venc', 'Vencidos']];
  var COLS_BAN = [{ t: 'Deportista', size: '2fr' }, { t: 'Documento', size: '112px' }, { t: 'Deporte', size: '1fr' }, { t: 'Delegación 2023 → actual', size: '2fr' }, { t: 'Enviado el', size: '96px' },
    { t: 'Estado', size: '2fr' }, { t: 'Acciones', size: '232px', cls: 'll-go' }];
  function detalleCaso(c) {
    return c.est === 'docs' ? 'Espera a la delegación' : c.est === 'rev' ? (fase().st === 'cerrada' ? 'Hasta la apertura de la nominal' : '')
      : c.est === 'ok' ? 'El ' + esc(c.fRes) : c.est === 'rech' ? 'Motivo: ' + esc(c.motivo) : porqueVencio(c);
  }
  function btnDecidir(c, s) {
    var a = ' data-doc="' + esc(c.doc) + '" data-idx="' + c.idx + '"', de = sr('el cambio de ' + nomP(c.p));
    return btn('Rechazar' + de, { s: s, a: ' data-act="caso-rechazar"' + a }) + btn('Aprobar' + de, { s: s, v: 'loud', a: ' data-act="caso-aprobar"' + a });
  }
  function bandejaHtml() {
    var l = casosTodos().filter(function (c) { return !S.cest || c.est === S.cest; }), pages = Math.max(1, Math.ceil(l.length / PG));
    if (S.page > pages) S.page = pages;
    return '<div class="ll-bar"><h2 id="ll-tban">Cambios de delegación <span class="ll-count">' + l.length + '</span></h2>' +
      (S.code === 'comite' ? '' : badge('Solo lectura: decide el comité organizador', 'neutral', 'quiet', ' icon="padlock-close"')) + '</div>' +
      '<div class="ll-ban__seg"><nwt-segmented-control class="ll-segc" data-seg="cest" nwt-size="medium" aria-label="Estado del caso"></nwt-segmented-control></div>' +
      (l.length ? tabla(COLS_BAN, l.slice((S.page - 1) * PG, S.page * PG).map(function (c) {
        var p = c.p, det = detalleCaso(c);
        return fila(COLS_BAN, [nomP(p), '<span class="tab">' + esc(p.tipo + ' ' + p.doc) + '</span>', esc(p.dep), deA(c), c.fEnv ? '<span class="tab">' + esc(c.fEnv) + '</span>' : '<span class="muted">Sin enviar</span>',
          '<div class="ll-est">' + badgeCaso(c.est) + (det ? '<small>' + det + '</small>' : '') + '</div>',
          c.fEnv ? '<div class="ll-ban__acts">' + btnCaso('Ver documentos', c) + (decide(c) ? '<span>' + btnDecidir(c, 'small') + '</span>' : '') + '</div>' : '<span class="muted">Sin acción</span>']);
      }), ' class="ll-dt ll-dt--ban"') : vacio('No hay cambios de delegación' + (S.cest && conCasos() ? ' en este estado' : ''), !conCasos() ? 'Los casos aparecen cuando abra la lista larga.' : S.cest ? 'Elija otro estado para ver los demás casos.' : 'Aparecen cuando una delegación inscribe a quien compitió por otra en 2023.')) +
      (pages > 1 ? '<div class="ll-pg">' + pager(pages) + '</div>' : '');
  }
  function repintarBandeja(seg) {
    var c = S.el.querySelector('.ll-card--ban'); if (!c) return render();
    c.innerHTML = bandejaHtml(); segInit(seg);
  }
  function decidirHtml(c) {
    if (!decide(c)) return '';
    var ap = S.dlg.decidir === 'aprobar', del = esc(delA(c)), sub = nomP(c.p) + ' · ' + deA(c), cancelar = btn('Cancelar', { a: ' data-act="cerrar"' });
    if (ap) return dlg('ll-tdec', 'Aprobar cambio de delegación', sub, '<p class="ll-dlg__txt">Queda en la lista larga de ' + del + ' y llegará a la nominal con el resto de la lista. Conserva el cupo que ya ocupa. La delegación verá la decisión.</p>',
      cancelar + btn('Aprobar cambio', { v: 'loud', a: ' data-act="caso-aprobar-ok"' }));
    return dlg('ll-tdec', 'Rechazar cambio de delegación', sub, '<div class="ll-caso">' + alerta('negative', 'Sale de la lista larga de ' + del + ' y libera su cupo. ' + del + ' no podrá volver a inscribir este documento.' +
      (fase().st === 'cerrada' ? ' Como la lista larga cerró, la delegación ya no puede inscribir a otra persona en ese cupo.' : ''), ' icon="info"') +
      '<nwt-text-area data-motivo label="Motivo del rechazo" placeholder="La delegación verá este motivo" rows="4" required></nwt-text-area></div>',
      cancelar + btn('Rechazar cambio', { v: 'loud', a: ' data-act="caso-rechazar-ok"' }));
  }
  /* El texto y el error del campo entran por propiedad: se reasignan tras cada pintada. */
  function motivoInit() {
    var t = S.dlg && S.dlg.decidir && S.el.querySelector('[data-motivo]'); if (!t) return;
    t.value = S.dlg.mot || '';
    if (!S.dlg.err) return;
    t.error = true; t.message = { description: S.dlg.err, icon: { value: 'negative', theme: 'negative' } };
    if (t.componentOnReady) t.componentOnReady().then(function () { var i = t.querySelector('textarea'); if (i) i.focus(); });
  }
  /* El caso se relee al confirmar: la delegación pudo quitarlo desde otra pestaña con el diálogo abierto. */
  function resolver(ap) {
    if (!S.dlg || !S.dlg.decidir) return;
    var c = casoDlg(), mot = (S.dlg.mot || '').trim();
    if (!decide(c)) { S.dlg = null; S.toast = 'El caso ya no está en revisión: no se puede decidir.'; return render(); }
    if (!ap && !mot) { S.dlg.err = 'Escriba el motivo del rechazo.'; return render(); }
    if (ap) CD.aprobar(c, hoyTxt()); else CD.rechazar(c, mot, hoyTxt());
    var n = c.p.nombres + ' ' + c.p.apellidos; S.dlg = null;
    S.toast = ap ? 'Cambio aprobado: ' + n + ' llegará a la nominal con ' + delA(c) + '.' : 'Cambio rechazado: ' + n + ' salió de la lista de ' + delA(c) + '.';
    render();
  }
  /* DC-018: la tabla de delegaciones cabe en la card sin scroll lateral. */
  var COLS_DEL = [{ t: 'Delegación', size: '2fr' }, { t: 'Inscritos', size: '1fr', cls: 'll-num' }, { t: 'Cupos declarados', size: '1fr', cls: 'll-num' },
    { t: 'Avance', size: '140px' }, { t: 'Modalidades completas', size: '96px' }, { t: 'Última inscripción', size: '1fr' }, { t: '<span class="ll-sr">Acción</span>', l: 'Acción', size: '112px', cls: 'll-go' }];
  function kpi(l, v, s) { return '<div class="ll-kpi"><span class="ll-kpi__l">' + l + '</span><span class="ll-kpi__v">' + v + (s ? ' <small>' + s + '</small>' : '') + '</span></div>'; }
  function estadoBadge() { var f = fase(); return '<nwt-badge nwt-size="medium" nwt-variant="quiet" nwt-theme="' + ({ abierta: 'positive', antes: 'informative', cerrada: 'neutral' }[f.st] || 'neutral') + '">' + f.label + '</nwt-badge>'; }
  /* Cabecera con el mismo formato que la de la fase numérica (DC-011): card, título, estado e indicadores. */
  function cabecera(o) {
    return '<header class="ll-hd">' + (o.back || '') + '<div class="ll-hd__tt"><h1>' + o.title + '</h1>' + (o.pill || '') +
      (o.acts ? '<span class="ll-hd__acts">' + o.acts + '</span>' : '') + '</div>' + (o.p ? '<p>' + o.p + '</p>' : '') + (o.dl ? '<dl class="ll-k">' + o.dl + '</dl>' : '') + '</header>';
  }
  function ind(dt, v, u, extra, cls) {
    return '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + dt + '</dt><dd><span class="ll-v"><b>' + v + '</b>' + (u || '') + '</span>' + (extra || '') + '</dd></div>';
  }
  function barra(seg, tot) {
    return '<span class="ll-sg" aria-hidden="true">' + seg.map(function (g) { return '<i style="background:' + g[1] + ';width:' + (tot ? (g[0] / tot * 100).toFixed(2) : 0) + '%"></i>'; }).join('') + '</span>';
  }
  function leyenda(l) { return '<span class="ll-lg">' + l.map(function (g) { return '<span><i style="background:' + g[1] + '"></i>' + g[0] + '</span>'; }).join('') + '</span>'; }
  function indCierre() {
    var f = fase(), h = f.hoy || f.abre;
    if (f.st === 'cerrada') return ind('Etapa cerrada', 'Cerrada', '', '<span class="ll-d">' + I.cal + 'Cerró el ' + dmyF(f.cierra) + ' · ' + f.cierra.slice(11) + '</span>', 'cz');
    if (f.st === 'sin') return ind('Apertura de la etapa', 'Sin fechas', '', '<span class="ll-d">' + I.cal + 'Por definir</span>', 'cz');
    var a = CI ? CI.dias(h, f.abre) : 0, d = CI ? CI.dias(h, f.cierra) : 0;
    if (f.st === 'antes') return ind('Apertura de la etapa', Math.max(a, 0), a === 1 ? 'día para abrir' : 'días para abrir', '<span class="ll-d">' + I.cal + 'Abre el ' + dmyF(f.abre) + ' · ' + f.abre.slice(11) + '</span>', 'cz');
    return ind('Cierre de la etapa', Math.max(d, 0), d === 1 ? 'día restante' : 'días restantes', '<span class="ll-d">' + I.cal + dmyF(f.cierra) + ' · ' + f.cierra.slice(11) + '</span>', 'cz');
  }
  function search(name, ph, val) {
    return '<nwt-searchbox class="ll-search" data-q="' + name + '" nwt-size="medium" min-length="0" placeholder="' + ph + '" value="' + esc(val) + '"></nwt-searchbox>';
  }

  /* ─── Una delegación: la del delegado (edita) o el detalle de Admin/Comité (solo lectura) ─── */
  function ctx() {
    var cu = cuposDe(S.deleg), ins = insVista(S.deleg);
    return { cu: cu, ins: ins, us: uso(cu, ins), cs: casosDe(S.deleg) };
  }
  function vistaDelegacion() {
    var x = ctx(), dec = x.cu.reduce(function (s, c) { return s + c.n; }, 0), nom = corto(CON.delegaciones[S.deleg] || '');
    var comp = x.us.filter(function (u) { return u.q <= 0; }).length, par = x.us.filter(function (u) { return u.u > 0 && u.q > 0; }).length, sin = x.us.length - comp - par;
    var h = x.ins.filter(function (p) { return p.sexo === 'H'; }).length, m = x.ins.length - h;
    var dl = ind('Deportistas inscritos', fmt(x.ins.length), 'en total', barra([[h, 'var(--naotech-informative-color-700)'], [m, 'var(--naotech-color-pink-700)']], x.ins.length) + leyenda([[h + ' hombres', 'var(--naotech-informative-color-700)'], [m + ' mujeres', 'var(--naotech-color-pink-700)']])) +
      ind('Avance de inscritos por modalidad', comp, 'de ' + x.us.length + ' completas', barra([[comp, 'var(--naotech-positive-color-700)'], [par, 'var(--naotech-warning-color-900)']], x.us.length) +
        leyenda([[comp + ' completas', 'var(--naotech-positive-color-700)'], [par + (par === 1 ? ' parcial' : ' parciales'), 'var(--naotech-warning-color-900)'], [sin + ' sin inscritos', 'var(--naotech-app-color-300)']]));
    var esp = enEstado(x, 'rev');
    var head = S.ro
      ? cabecera({ back: '<span class="ll-back">' + btn('Delegaciones', { v: 'mute', s: 'small', icon: 'chevron-left', a: ' data-act="volver"' }) + '</span>', title: esc(nom),
          acts: badge('Solo lectura: inscribe el delegado', 'neutral', 'quiet', ' icon="padlock-close" nwt-size="medium"'),
          p: fmt(x.ins.length) + ' de ' + fmt(dec) + ' cupos usados' + (x.ins.length ? ' · última inscripción el ' + totales(S.deleg).ult : ''), dl: dl + indCierre() })
      : cabecera({ title: 'Lista larga', pill: estadoBadge(), p: fase().st === 'cerrada' ? (esp.length ? 'La etapa cerró: su lista quedó en firme, salvo ' + esp.length + (esp.length === 1 ? ' deportista que espera' : ' deportistas que esperan') + ' la decisión del comité.' : 'La etapa cerró: su lista quedó en firme y pasa a la nominal.') : fase().st === 'sin' ? 'La lista larga aún no está configurada: ya ve los cupos que declaró, pero todavía no puede inscribir.' : fase().st === 'antes' ? 'Revise sus cupos: podrá inscribir desde el ' + dmyF(fase().abre) + '.' : 'Inscriba a sus deportistas dentro de los cupos que declaró.', dl: dl + indCierre() + indCambios(x) });
    var cupos = S.ro ? '' : resumenCupos(x);
    var tabla = '<section class="ll-card ll-card--tabla" aria-labelledby="ll-tins">' + tablaHtml(x) + '</section>';
    if (!S.ro) return head + avisosCambio(x) + cupos + tabla + fueraHtml(x);
    return head + '<div class="ll-split"><aside class="ll-card ll-side" aria-labelledby="ll-tmod"><h2 id="ll-tmod">Inscritos por modalidad</h2>' + listaCupos(x) + '</aside>' + tabla + '</div>';
  }

  /* ─── Cambio de delegación (delegado) ─── */
  function nomP(p) { return esc(p.nombres + ' ' + p.apellidos); }
  function deA(c) { return esc(corto(CON.delegaciones[c.de] || '') + ' → ' + corto(CON.delegaciones[c.idx] || '')); }
  function modP(p) { return esc(p.dep + ' · ' + p.mod + ' · ' + GL[p.g]); }
  function rolP(p) { return RLN[p.rol === 'S' ? 'S' : 'A']; }
  function sr(t) { return '<span class="ll-sr"> ' + t + '</span>'; }
  /* Solo casos de quien sigue en la lista: al volver a sembrarla pueden quedar casos sin persona. */
  function enEstado(x, est) { return x.ins.map(function (p) { return x.cs[p.doc]; }).filter(function (c) { return c && c.est === est; }); }
  function conCasos() { var s = fase().st; return s === 'abierta' || s === 'cerrada'; }
  /* Estado del inscrito para la tabla y el reporte: el aprobado vuelve a ser un inscrito más. */
  function estadoIns(p, c) {
    if (!c || c.est === 'ok') return { cambio: false, t: 'Inscrito' };
    return { cambio: true, t: CD.EST[c.est], nota: c.est === 'rev' && fase().st === 'cerrada' ? 'Espera la decisión del comité' : '' };
  }
  function estadoTxt(p, c) { var e = estadoIns(p, c); return (e.cambio ? 'Cambio de delegación · ' : '') + e.t; }
  function badgeCaso(est) {
    return est === 'venc' ? '<nwt-badge nwt-size="small" off bordered>' + CD.EST.venc + '</nwt-badge>'
      : badge(CD.EST[est], { docs: 'caution', rev: 'informative', ok: 'positive', rech: 'negative' }[est], est === 'ok' || est === 'rech' ? 'loud' : 'quiet');
  }
  function etiqueta() { return badge('Cambio de delegación', 'neutral', 'quiet', ' bordered'); }
  function estadoCelda(p, c) {
    var e = estadoIns(p, c);
    return e.cambio ? '<div class="ll-est">' + etiqueta() + badgeCaso(c.est) + (e.nota ? '<small>' + e.nota + '</small>' : '') + '</div>' : badge(e.t, 'positive', 'loud');
  }
  function btnCaso(lbl, c, v) { return btn(lbl + sr('de ' + nomP(c.p)), { s: 'small', v: v, a: ' data-act="caso" data-doc="' + esc(c.doc) + '" data-idx="' + c.idx + '"' }); }
  function accionesIns(p, c) {
    return (c && (edita() || c.est !== 'docs') ? btnCaso(c.est === 'docs' ? 'Completar' : 'Ver caso', c) : '') +
      (edita() ? iconBtn('delete', 'Quitar a ' + p.nombres + ' ' + p.apellidos + ' de la lista', ' data-quitar="' + esc(p.id) + '" title="Quitar de la lista"') : '');
  }
  function indCambios(x) {
    var d = enEstado(x, 'docs').length, r = enEstado(x, 'rev').length;
    if (!edita() || !(d + r)) return '';
    return ind('Cambios de delegación por completar', d, d === 1 ? 'caso sin documentos' : 'casos sin documentos', '<span class="ll-lg">' + r + ' en revisión</span>');
  }
  /* Decisiones del comité: cada aviso queda hasta que el delegado lo descarta. */
  function avisosCambio(x) {
    if (!conCasos()) return '';
    var esp = fase().st === 'cerrada' ? enEstado(x, 'rev') : [], n = esp.length, out = '';
    if (n) out += alerta('informative', '<b>' + n + (n === 1 ? ' cambio de delegación espera' : ' cambios de delegación esperan') + ' al comité organizador</b><br>' +
      esp.map(function (c) { return nomP(c.p); }).join(', ') + (n === 1 ? ' pasa' : ' pasan') + ' a la nominal solo si el comité aprueba el cambio. No tiene que hacer nada más.', ' role="note" icon="info"');
    var rech = Object.keys(x.cs).map(function (d) { return x.cs[d]; }).filter(function (c) { return c.est === 'rech'; });
    enEstado(x, 'ok').concat(rech).filter(function (c) { return !c.visto; }).forEach(function (c) {
      var ok = c.est === 'ok', p = c.p, doc = ' data-doc="' + esc(c.doc) + '"';
      out += alerta(ok ? 'positive' : 'negative', '<b>Cambio de delegación ' + (ok ? 'aprobado' : 'rechazado') + '</b><br>' + nomP(p) + ' (' + deA(c) + ') ' +
        (ok ? 'ya figura como Inscrito en ' + modP(p) : 'salió de la lista. Se liberó un cupo de ' + rolP(p).toLowerCase() + ' en ' + modP(p)) + '. Decisión del ' + esc(c.fRes) + '.' +
        (ok ? '' : '<br>Motivo: ' + esc(c.motivo)) + '<div class="ll-aviso__acts">' + btnCaso('Ver decisión', c) +
        btn('Descartar' + sr('el aviso de ' + nomP(p)), { s: 'small', v: 'mute', a: ' data-act="caso-visto"' + doc }) + '</div>', ' role="note" icon="' + (ok ? 'positive' : 'negative') + '"');
    });
    return out ? '<section class="ll-avisos" aria-label="Avisos de cambio de delegación">' + out + '</section>' : '';
  }
  /* Vencido tiene dos causas: nunca se envió, o el comité no decidió antes de la nominal. */
  function porqueVencio(c) { return c.fEnv ? 'Sin decisión del comité antes de la nominal' : 'Sin documentos al cierre del ' + dmyF(fase().cierra); }
  var COLS_FUERA = [{ t: 'Nombre completo', size: '2fr' }, { t: 'Documento', size: '92px' }, { t: 'Información deportiva', size: '2fr' }, { t: 'Delegación 2023', size: '1fr' }, { t: 'Estado', size: '2fr' },
    { t: '<span class="ll-sr">Acciones</span>', l: 'Acciones', size: '1fr', cls: 'll-go' }];
  function fueraHtml(x) {
    var l = conCasos() ? Object.keys(x.cs).map(function (d) { return x.cs[d]; }).filter(CD.fuera) : [], una = l.length === 1; if (!l.length) return '';
    return '<section class="ll-card" aria-labelledby="ll-tfuera"><div><div class="ll-bar"><h2 id="ll-tfuera">Fuera de la lista' + (fase().st === 'cerrada' ? ' en firme' : '') + ' <span class="ll-count">' + l.length + '</span></h2></div>' +
      '<p class="ll-hint">' + (una ? 'Esta persona no pasa a la nominal y no cuenta' : 'Estas personas no pasan a la nominal y no cuentan') + ' entre los inscritos.</p></div>' +
      tabla(COLS_FUERA, l.map(function (c) {
        var p = c.p;
        return fila(COLS_FUERA, ['<div class="ll-est">' + nomP(p) + etiqueta() + '</div>', '<span class="tab">' + esc(p.doc) + '</span>', '<div>' + esc(p.dep) + ' / ' + esc(p.mod) + ' · ' + GL[p.g] + ' · ' + rolP(p) + '</div>', esc(corto(CON.delegaciones[c.de] || '')),
          '<div class="ll-est">' + badgeCaso(c.est) + '<small>' + (c.est === 'rech' ? 'Motivo: ' + esc(c.motivo) : porqueVencio(c)) + '</small></div>', btnCaso('Ver decisión', c)]);
      }), ' class="ll-dt ll-dt--fuera"') + '</section>';
  }

  var CERT = [['retiro', 'Certificado de retiro (liga anterior)'], ['ingreso', 'Certificado de ingreso (liga nueva)']];
  function casoHtml(c) {
    if (!c) return '';
    var p = c.p, carga = c.est === 'docs' && edita(), listo = CD.completo(c), body = '', al = '';
    if (c.est === 'ok') al = alerta('positive', '<b>Aprobado por el comité el ' + esc(c.fRes) + '</b><br>El deportista ya figura como Inscrito.', ' icon="positive"');
    else if (c.est === 'rech') al = alerta('negative', '<b>Rechazado por el comité el ' + esc(c.fRes) + '</b><br>Motivo: ' + esc(c.motivo) + '<br>El deportista salió de la lista y se liberó su cupo.', ' icon="negative"');
    else if (c.est === 'venc') al = alerta('neutral', '<b>' + porqueVencio(c) + '</b><br>El deportista quedó fuera de la lista y no pasa a la nominal.', ' icon="info"');
    if (carga) body = CERT.map(function (k) {
      return '<div class="ll-cert"><nwt-file-field data-cert="' + k[0] + '" label="' + k[1] + '" placeholder="Seleccionar archivo" nwt-size="medium" required></nwt-file-field>' +
        (c[k[0]] ? btn('Quitar archivo' + sr('del ' + k[1].toLowerCase()), { s: 'small', a: ' data-act="caso-sin-archivo" data-cual="' + k[0] + '"' }) : '') + '</div>';
    }).join('') + '<p class="ll-hint">' + CD.FORMATOS + '. ' + (listo ? 'Se envía una sola vez. Después no podrá cambiar los archivos.' : 'Cargue los dos certificados para enviar el caso.') + '</p>';
    else if (c.fEnv) body = (S.ro ? '<p class="ll-hint">Certificados</p>' : c.est === 'rev' ? '' : '<p class="ll-hint">Documentos enviados el ' + esc(c.fEnv) + '</p>') + CERT.map(function (k) {
      return c[k[0]] ? '<div class="ll-file">' + I.file + '<div class="ll-est"><small>' + k[1] + '</small><b>' + esc(c[k[0]].n) + '</b></div><i class="ll-spacer"></i>' + btn((S.ro ? 'Abrir' : 'Ver') + sr(k[1].toLowerCase()), { s: 'small', a: ' data-act="caso-ver" data-cual="' + k[0] + '"' }) + '</div>' : '';
    }).join('') + (S.dlg.ver ? alerta('informative', 'La demo guarda solo el nombre del archivo (' + esc((c[S.dlg.ver] || {}).n) + '); en la plataforma aquí se abre el documento.', ' role="status" icon="info"') : '') +
      (c.est === 'rev' && !S.ro ? '<p class="ll-hint">Enviado al comité el ' + esc(c.fEnv) + '. El comité está revisando los documentos.</p>' : '');
    return dlg('ll-tcaso', 'Cambio de delegación ' + badgeCaso(c.est), S.ro ? nomP(p) + ' · ' + esc(p.tipo + ' ' + p.doc) : '', '<div class="ll-caso">' + (S.ro ? fichaCaso(c) : '<div class="ll-note"><div><b>' + nomP(p) + '</b><span>' + esc(p.tipo + ' ' + p.doc) + '</span><span>' +
      esc(corto(CON.delegaciones[c.de] || '')) + ' (2023) → ' + esc(corto(CON.delegaciones[c.idx] || '')) + ' (actual)</span><span>' + modP(p) + '</span></div></div>') + al + body + '</div>',
      btn('Cerrar', { a: ' data-act="cerrar"' }) + (decide(c) ? btnDecidir(c) : '') + (carga ? btn('Enviar al comité', { v: 'loud', dis: !listo, a: ' data-act="caso-enviar"' }) : ''));
  }
  function fichaCaso(c) {
    var p = c.p;
    return '<dl class="ll-ficha">' + [['Delegación en 2023', corto(CON.delegaciones[c.de] || '')], ['Delegación actual', delA(c)],
      ['Inscripción', p.dep + ' / ' + p.mod + ((p.pr || []).length ? ' · ' + p.pr.join(', ') : '') + ' · ' + rolP(p)], ['Enviado el', c.fEnv ? c.fEnv + ', por la delegación de ' + delA(c) : 'Sin enviar']]
      .map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  /* El archivo, los formatos y el error del campo solo entran por propiedad: se reasignan tras cada pintada. */
  function certInit() {
    if (S.ro || !S.dlg || !S.dlg.cambio) return;
    var c = casoDlg(), er = S.dlg.err || {}; if (!c) return;
    S.el.querySelectorAll('[data-cert]').forEach(function (f) {
      var k = f.getAttribute('data-cert');
      f.mimeTypes = CD.MIME.concat(['.pdf', '.jpg', '.jpeg', '.png']);
      if (c[k]) f.value = { name: c[k].n };
      if (er[k]) { f.error = true; f.message = { description: er[k], icon: { value: 'negative', theme: 'negative' } }; }
    });
  }
  function adjuntarCert(k, f) {
    if (!edita() || !S.dlg || !S.dlg.cambio) return;
    var c = casosDe(ATL)[S.dlg.cambio], e = f ? CD.validarArchivo(f) : ''; if (!c) return;
    S.dlg.err = S.dlg.err || {}; S.dlg.err[k] = e;
    if (!e) CD.adjuntar(c, k, f ? { n: f.name, t: f.size } : null);
    render();
  }
  function cruceHtml(doc) {
    var d = CD.cruce(ATL, doc); if (d < 0 || CD.vetado(ATL, doc)) return '';
    return alerta('informative', '<b>Cambio de delegación</b><br>En 2023 este deportista estaba inscrito por ' + esc(corto(CON.delegaciones[d])) + '. Puede inscribirlo ahora: quedará incompleto hasta que cargue los certificados de retiro y de ingreso, y el comité lo apruebe.', ' icon="info"');
  }

  function cupoItem(u, sel) {
    var full = u.u >= u.c.n, pct = u.c.n ? Math.min(100, Math.round(u.u / u.c.n * 100)) : 0;
    return { full: full, pct: pct, bar: meter(pct, full) };
  }
  /* Resumen corto: 4 modalidades con cupo y el resto en su propia vista (DC-007). */
  var MUESTRA = 4;
  function resumenCupos(x) {
    var libres = x.us.reduce(function (s, u) { return s + u.q; }, 0), cerrada = fase().st === 'cerrada';
    /* Sin cupos que mostrar (fase cerrada o todo completo) no hay cards ni «libres»: queda el título y el acceso. */
    var l = cerrada ? [] : x.us.filter(function (u) { return u.q > 0 || S.filtro === u.c.k; }).slice(0, MUESTRA);
    return '<section class="ll-cupos" aria-labelledby="ll-tcup"><div class="ll-cupos__bar"><h2 id="ll-tcup">Inscritos por modalidad' + (l.length ? ' <span>· ' + fmt(libres) + ' cupo' + (libres === 1 ? '' : 's') + ' libre' + (libres === 1 ? '' : 's') + '</span>' : '') + '</h2>' +
      btn('Ver todos los cupos (' + x.cu.length + ')', { s: 'small', end: 'chevron-right', a: ' data-act="ver-cupos"' }) + '</div>' +
      (l.length ? '<div class="ll-cupos__grid">' + l.map(cupoCard).join('') + '</div>' : '') + '</section>';
  }
  function cupoCard(u) {
    var it = cupoItem(u), sel = S.filtro === u.c.k;
    return '<button type="button" class="ll-cupo' + (sel ? ' is-sel' : '') + '" data-filtro="' + esc(u.c.k) + '" aria-pressed="' + sel + '">' +
      '<span class="ll-cupo__top"><span class="ll-cupo__t"><b>' + esc(u.c.dep) + '</b><span>' + esc(u.c.mod) + ' · ' + GL[u.c.g] + '</span></span>' +
      (it.full ? badge('Completo', 'positive') : '') + '</span>' + it.bar +
      '<span class="ll-cupo__n">' + rolTxt(u, true) + '</span></button>';
  }

  /* Vista propia de cupos del delegado: todas las modalidades, con búsqueda y estado. */
  var EST = [['', 'Todas'], ['libre', 'Con cupo'], ['comp', 'Completas']];
  function vistaCupos() {
    var x = ctx(), comp = x.us.filter(function (u) { return u.q <= 0; }).length, libres = x.us.reduce(function (s, u) { return s + u.q; }, 0);
    var dec = x.cu.reduce(function (s, c) { return s + c.n; }, 0);
    return cabecera({ back: '<span class="ll-back">' + btn('Lista larga', { v: 'mute', s: 'small', icon: 'chevron-left', a: ' data-act="cupos-volver"' }) + '</span>', title: 'Inscritos por modalidad',
      p: 'Cupos declarados y cuántos le quedan en cada modalidad.',
      dl: ind('Modalidades con cupo libre', x.cu.length - comp, 'de ' + x.cu.length, barra([[x.cu.length - comp, 'var(--naotech-warning-color-900)']], x.cu.length) + leyenda([[comp + ' completas', 'var(--naotech-positive-color-700)']])) +
        ind('Cupos libres', fmt(libres), 'de ' + fmt(dec) + ' declarados', barra([[dec - libres, 'var(--naotech-positive-color-700)']], dec) + leyenda([[fmt(dec - libres) + ' usados', 'var(--naotech-positive-color-700)']])) }) +
      '<section class="ll-card ll-card--cupos" aria-labelledby="ll-tcupos">' + cuposTabla(x) + '</section>';
  }
  function cuposTabla(x) {
    var q = norm(S.qc), l = x.us.filter(function (u) {
      if (S.est === 'libre' && u.q <= 0 || S.est === 'comp' && u.q > 0) return false;
      return !q || norm(modLbl(u.c)).indexOf(q) >= 0;
    }), prev = '', filas = [];
    l.forEach(function (u) {
      var it = cupoItem(u);
      if (u.c.dep !== prev) filas.push(grupo(esc(prev = u.c.dep)));
      filas.push(fila(COLS_CUP, [esc(u.c.mod), GL[u.c.g], u.ua + ' de ' + u.c.a, (u.c.s || u.us ? u.us + ' de ' + u.c.s : '<span class="muted">No declaró</span>'),
        (it.full ? badge('Completa', 'positive', 'loud') : u.q), '<div class="ll-av">' + it.bar + '<span class="ll-av__n">' + it.pct + '%</span></div>',
        (u.q > 0 && edita() ? btn('Inscribir', { s: 'small', icon: 'add', a: ' data-inscribir-k="' + esc(u.c.k) + '"' }) : '') +
        (u.u ? btn('Ver inscritos', { s: 'small', a: ' data-ver-k="' + esc(u.c.k) + '"' }) : '')]));
    });
    return '<div class="ll-bar"><h2 id="ll-tcupos">Modalidades <span class="ll-count">' + l.length + '</span></h2><div class="ll-acts">' +
      '<nwt-segmented-control class="ll-segc" data-seg="est" nwt-size="medium" aria-label="Estado del cupo"></nwt-segmented-control>' +
      search('qc', 'Buscar deporte o modalidad', S.qc) + '</div></div>' +
      (l.length ? tabla(COLS_CUP, filas, ' class="ll-dt"') : vacio('Sin coincidencias', 'Ninguna modalidad coincide con la búsqueda.'));
  }
  /* El deporte va como subencabezado del grupo; las demás columnas quedan iguales. */
  var COLS_CUP = [{ t: 'Modalidad', size: '2fr' }, { t: 'Género', size: '1fr' }, { t: 'Atletas', size: '1fr', cls: 'll-num' }, { t: 'Suplentes', size: '1fr', cls: 'll-num' },
    { t: 'Quedan', size: '1fr', cls: 'll-num' }, { t: 'Avance', size: '160px' }, { t: '<span class="ll-sr">Acciones</span>', l: 'Acciones', size: '240px', cls: 'll-go' }];
  /* items es un arreglo: se asigna por propiedad después de cada pintada. */
  function segInit(foco) {
    var c = S.el.querySelector('[data-seg]'); if (!c) return;
    var casos = c.getAttribute('data-seg') === 'cest';
    c.items = (casos ? CEST : EST).map(function (o) { return { id: o[0] || 'todas', label: o[1] }; }); c.value = (casos ? S.cest : S.est) || 'todas';
    if (foco && c.componentOnReady) c.componentOnReady().then(function () { var b = c.querySelector('[aria-checked="true"]'); if (b) b.focus(); });
  }
  function listaCupos(x) {
    var tot = x.cu.reduce(function (s, c) { return s + c.n; }, 0), deps = [], por = {}, ic = { H: I.hombre, M: I.mujer };
    var all = '<button type="button" class="ll-mx-row ll-mx-all' + (!S.filtro ? ' is-sel' : '') + '" data-filtro="" aria-pressed="' + !S.filtro + '"><span class="ll-mx-row__t">Todas las modalidades</span><span class="ll-mx-row__n">' + x.ins.length + ' / ' + tot + '</span></button>';
    x.us.forEach(function (u) { if (!por[u.c.dep]) { por[u.c.dep] = []; deps.push(u.c.dep); } por[u.c.dep].push(u); });
    deps.sort(function (p, q) { return p.localeCompare(q, 'es'); });
    return '<div class="ll-mods ll-mx">' + all + deps.map(function (dep) {
      var us = por[dep].slice().sort(function (p, q) { return 'HMX'.indexOf(p.c.g) - 'HMX'.indexOf(q.c.g) || p.c.mod.localeCompare(q.c.mod, 'es'); });
      var ins = us.reduce(function (t, u) { return t + u.u; }, 0), cap = us.reduce(function (t, u) { return t + u.c.n; }, 0), pct = cap ? Math.min(100, Math.round(ins / cap * 100)) : 0;
      return '<section class="ll-mx-dep" aria-label="' + esc(dep) + '"><div class="ll-mx-dep__h"><span class="ll-mx-dep__t"><b>' + esc(dep) + '</b><span>' + us.length + (us.length === 1 ? ' modalidad' : ' modalidades') + '</span></span><span class="ll-mx-row__n">' + ins + ' / ' + cap + '</span>' +
        '<span class="ll-mx-prog' + (ins >= cap ? ' is-full' : '') + '" aria-hidden="true"><i style="width:' + pct + '%"></i></span></div>' +
        ['H', 'M'].filter(function (g) { return us.some(function (u) { return u.c.g === g; }); }).map(function (g) {
          return '<div class="ll-mx-gen" role="group" aria-label="' + GL[g] + '"><h3 class="ll-mx-gen__t">' + (ic[g] || '') + GL[g] + '</h3>' + us.filter(function (u) { return u.c.g === g; }).map(function (u) {
            var sel = S.filtro === u.c.k;
            return '<button type="button" class="ll-mx-row' + (sel ? ' is-sel' : '') + '" data-filtro="' + esc(u.c.k) + '" aria-pressed="' + sel + '"><span class="ll-mx-row__t">' + esc(u.c.mod) + '</span><span class="ll-mx-row__n">' + u.u + ' / ' + u.c.n + '</span><span class="ll-mx-row__rol">' + rolTxt(u) + '</span></button>';
          }).join('') + '</div>';
        }).join('') + '</section>';
    }).join('') + '</div>';
  }

  function filtrados(x) {
    var q = norm(S.q);
    return x.ins.filter(function (p) {
      if (S.filtro && p.dep + '|' + p.mod + '|' + p.g !== S.filtro) return false;
      return !q || norm(p.nombres + ' ' + p.apellidos + ' ' + p.doc + ' ' + p.dep + ' ' + p.mod + ' ' + (p.pr || []).join(' ') + ' ' + RLN[p.rol === 'S' ? 'S' : 'A'] + ' ' + estadoTxt(p, x.cs[p.doc])).indexOf(q) >= 0;
    });
  }
  function tablaHtml(x) {
    var l = filtrados(x), pages = Math.max(1, Math.ceil(l.length / PG));
    if (S.page > pages) S.page = pages;
    var vis = l.slice((S.page - 1) * PG, S.page * PG), f = S.filtro && x.cu.filter(function (c) { return c.k === S.filtro; })[0];
    var csv = btn('Descargar reporte', { icon: 'download', a: ' data-act="csv"' });
    var acts = !edita()
      ? (S.ro ? '' : badge(esc(fase().st === 'cerrada' && enEstado(x, 'rev').length ? 'La lista larga cerró el ' + dmyF(fase().cierra) + '.' : motivo()), 'neutral', 'quiet', ' icon="padlock-close" nwt-size="medium"')) + csv
      : csv + btn('Importar inscripciones', { icon: 'upload', a: ' data-act="importar"' }) + btn('Inscribir deportista', { v: 'loud', icon: 'add', a: ' data-act="inscribir"' });
    /* Con la fase cerrada la columna queda solo si hay algún caso que ver. */
    var acc = edita() || !S.ro && x.ins.some(function (p) { return x.cs[p.doc]; }), cols = acc ? COLS_INS : COLS_INS.slice(0, -1);
    return '<div class="ll-bar">' + search('q', 'Buscar por nombre o documento', S.q) +
      (f ? '<span class="ll-chip"><nwt-tag nwt-size="medium" active>' + esc(modLbl(f)) + '</nwt-tag>' + iconBtn('close', 'Quitar filtro', ' data-filtro=""') + '</span>' : '') +
      '<span class="ll-spacer"></span></div>' +
      '<div class="ll-bar"><h2 id="ll-tins">Deportistas inscritos <span class="ll-count">' + fmt(l.length) + '</span></h2><div class="ll-acts">' + acts + '</div></div>' +
      (vis.length ? tabla(cols, vis.map(function (p) {
        return fila(cols, [esc(p.nombres + ' ' + p.apellidos), '<span class="tab">' + esc(p.doc) + '</span>', SXN[p.sexo] || '', '<span class="tab">' + esc(p.fecha) + '</span>',
          '<span>' + esc(p.dep) + ' / ' + esc(p.mod) + ' · ' + GL[p.g] + ' · <span class="muted">' + RLN[p.rol === 'S' ? 'S' : 'A'] + '</span></span>', prCelda(p.pr), estadoCelda(p, x.cs[p.doc]), acc ? accionesIns(p, x.cs[p.doc]) : ''].slice(0, cols.length));
      }), ' class="ll-dt ' + (acc ? 'll-dt--ins' : 'll-dt--ins7') + '"') :
        vacio(x.ins.length ? 'Nadie coincide con la búsqueda' : fase().st === 'sin' ? 'La lista larga aún no está configurada' : 'Todavía no hay deportistas inscritos',
          x.ins.length ? 'Prueba con otro nombre o documento, o quita el filtro.' : (fase().st === 'sin' ? 'Cuando se definan sus fechas y abra, aquí aparecerán los deportistas inscritos.' : S.ro ? 'La delegación aún no ha inscrito a nadie en la lista larga.' : edita() ? 'Inscribe uno a uno o importa varios con la plantilla.' : motivo()))) + (vis.length ? '<div class="ll-pg">' + pager(pages) + '</div>' : '');
  }
  /* DC-075: documento angosto. El ancho real lo pone .ll-dt--ins; «size» solo decide cuándo pasa a tarjetas. */
  var COLS_INS = [{ t: 'Nombre completo', size: '2fr' }, { t: 'Documento', size: '92px' }, { t: 'Sexo', size: '56px' }, { t: '<span class="ll-th">Fecha de inscripción</span>', l: 'Fecha de inscripción', size: '1fr' },
    { t: 'Información deportiva', size: '3fr' }, { t: 'Pruebas', size: '2fr', cls: 'll-pr' }, { t: 'Estado', size: '1fr' }, { t: '<span class="ll-sr">Acciones</span>', l: 'Acciones', size: '1fr', cls: 'll-go' }];
  function pager(pages) {
    return '<nwt-pagination class="ll-pager" nwt-size="small" current-page="' + S.page + '" total-pages="' + pages + '" label-page="Página" label-of="de"></nwt-pagination>';
  }
  function repintarTabla() {
    var t = S.el.querySelector('.ll-card--tabla'); if (!t) return render();
    var a = document.activeElement, h = a && a.closest && a.closest('[data-q]'), foco = h && h.getAttribute('data-q'), pos = foco && a.selectionStart;
    t.innerHTML = tablaHtml(ctx());
    if (foco) enfocarQ(t, foco, pos);
  }

  /* nwt-searchbox pinta su input al hidratarse: el foco vuelve cuando está listo. */
  function enfocarQ(raiz, q, pos) {
    var h = raiz.querySelector('[data-q="' + q + '"]'); if (!h) return;
    (h.componentOnReady ? h.componentOnReady() : Promise.resolve()).then(function () {
      var i = h.querySelector('input'); if (!i) return; i.focus(); if (pos != null) try { i.setSelectionRange(pos, pos); } catch (_) { }
    });
  }

  /* ─── Modales ─── */
  function modalHtml() {
    if (S.dlg === 'form') return formHtml();
    if (S.dlg === 'imp') return impHtml();
    if (S.dlg && S.dlg.cambio) return casoHtml(casoDlg());
    if (S.dlg && S.dlg.decidir) return decidirHtml(casoDlg());
    if (S.dlg && S.dlg.quitar) return quitarHtml(S.dlg.quitar);
    return '';
  }
  function dlg(id, title, sub, body, foot, wide) {
    return '<dialog class="ll-dlg' + (wide ? ' ll-dlg--wide' : '') + '" aria-labelledby="' + id + '"><div class="ll-dlg__head"><div><h2 id="' + id + '">' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' +
      iconBtn('close', 'Cerrar', ' data-act="cerrar"') + '</div>' + body + (foot ? '<div class="ll-dlg__foot">' + foot + '</div>' : '') + '</dialog>';
  }

  var F = null; // borrador del formulario
  function formHtml() {
    var x = ctx(), e = F.err || {};
    var sel = x.us.filter(function (u) { return u.c.k === F.k; })[0];
    var info = sel ? '<div class="ll-note">' + I.info + '<div><b>Quedan ' + quedanTxt(sel, 'A') + ' y ' + quedanTxt(sel, 'S') + ' en ' + esc(modLbl(sel.c)) + '</b><span>Inscritos: ' + rolTxt(sel) + ' declarados en la inscripción numérica.</span></div></div>'
      : '<p class="ll-hint">Solo aparecen los deportes y modalidades que declaraste. Las completas no se pueden elegir.</p>';
    function fld(name, label, input) {
      return '<label class="ll-f' + (e[name] ? ' has-err' : '') + '"><span>' + label + '</span>' + input + (e[name] ? '<small id="err-' + name + '">' + esc(e[name]) + '</small>' : '') + '</label>';
    }
    function inp(name, type, extra) { return '<input name="' + name + '" type="' + type + '" value="' + esc(F[name] || '') + '"' + (e[name] ? ' aria-invalid="true" aria-describedby="err-' + name + '"' : '') + (extra || '') + '>'; }
    var body = '<form class="ll-form" id="ll-form" novalidate><fieldset><legend>Datos del deportista</legend><div class="ll-grid">' +
      fld('tipo', 'Tipo de documento', '<select name="tipo"><option value="TI"' + (F.tipo !== 'CC' ? ' selected' : '') + '>Tarjeta de identidad</option><option value="CC"' + (F.tipo === 'CC' ? ' selected' : '') + '>Cédula de ciudadanía</option></select>') +
      fld('doc', 'Número de documento', inp('doc', 'text', ' inputmode="numeric" autocomplete="off"')) +
      '<div class="ll-cruce" role="status">' + cruceHtml(F.doc) + '</div>' +
      fld('nombres', 'Nombres', inp('nombres', 'text')) + fld('apellidos', 'Apellidos', inp('apellidos', 'text')) +
      fld('nac', 'Fecha de nacimiento', inp('nac', 'date', ' max="2015-12-31" min="1980-01-01"')) +
      '<fieldset class="ll-f ll-radios ll-radios--seg' + (e.sexo ? ' has-err' : '') + '"><legend>Sexo</legend><div>' +
      ['M', 'H'].map(function (s) { return '<label class="ll-radio' + (F.sexo === s ? ' is-on' : '') + '"><input type="radio" name="sexo" value="' + s + '"' + (F.sexo === s ? ' checked' : '') + '>' + (s === 'M' ? I.mujer : I.hombre) + SXN[s] + '</label>'; }).join('') +
      '</div>' + (e.sexo ? '<small>' + esc(e.sexo) + '</small>' : '') + '</fieldset></div></fieldset>' +
      (!F.sexo ? '<p class="ll-hint ll-sig">Elige el sexo para continuar con la información deportiva.</p>' :
      '<fieldset data-rev="dep"><legend>Información deportiva</legend><fieldset class="ll-f ll-radios ll-radios--seg' + (e.rol ? ' has-err' : '') + '"><legend>Se inscribe como</legend><div>' +
      ['A', 'S'].map(function (r) { return '<label class="ll-radio' + (F.rol === r ? ' is-on' : '') + '"><input type="radio" name="rol" value="' + r + '"' + (F.rol === r ? ' checked' : '') + '>' + RLN[r] + '</label>'; }).join('') +
      '</div>' + (e.rol ? '<small>' + esc(e.rol) + '</small>' : '') + '</fieldset>' + comboHtml(sel, e.k) +
      (sel ? '<div class="ll-rev-blq" data-rev="mod:' + esc(sel.c.k) + '">' + info + pruebasHtml(sel, e.pr) + '</div>' : info) + '</fieldset>') + '</form>';
    /* nwt-button no reenvía «form»: el pie envía el formulario con data-act="enviar". */
    var foot = btn('Cancelar', { a: ' data-act="cerrar"' }) + btn('Inscribir', { v: 'loud', a: ' data-act="enviar"' });
    return dlg('ll-tform', 'Inscribir deportista', 'Queda inscrito al guardar y usa un cupo de atleta o de suplente de la modalidad.', body, foot);
  }
  /* Formulario progresivo (DC-070): cada bloque nuevo muestra un cargando breve, aparece con movimiento
     y el modal se desplaza hasta él. Al abrir el formulario lo ya visible no se anima. */
  var REV = { f: null, vistos: {} };
  function revelar(d) {
    var nuevos = [].slice.call(d.querySelectorAll('[data-rev]')).filter(function (el) { return !REV.vistos[el.getAttribute('data-rev')]; });
    if (REV.f !== F) { REV.f = F; REV.vistos = {}; nuevos.forEach(function (el) { REV.vistos[el.getAttribute('data-rev')] = 1; }); return; }
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    nuevos.forEach(function (el) {
      REV.vistos[el.getAttribute('data-rev')] = 1;
      if (quieto) return;
      var ld = document.createElement('div');
      ld.className = 'll-cargando'; ld.setAttribute('role', 'status'); ld.innerHTML = '<span class="ll-spin" aria-hidden="true"></span>Cargando opciones…';
      el.classList.add('ll-rev-oculto'); el.parentNode.insertBefore(ld, el);
      ld.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(function () {
        if (ld.parentNode) ld.parentNode.removeChild(ld);
        el.classList.remove('ll-rev-oculto'); el.classList.add('ll-rev-in');
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 450);
    });
  }
  function pruebasHtml(sel, err) {
    if (!sel || !(PR[sel.c.dep + '|' + sel.c.mod] || []).length) return '';
    if (!F.sexo) return '<p class="ll-hint">Elige el sexo para ver las pruebas de la modalidad.</p>';
    var l = pruebasDe(sel.c.dep, sel.c.mod, F.sexo), on = F.pr || [], cp = pruebaCupo(sel.c.dep, sel.c.mod); if (!l.length) return '';
    var hint = cp ? 'Ocupa el cupo en ' + esc(cp) + '. Marca también las otras pruebas en las que compite: no descuentan cupo.' : 'Elige al menos una.';
    return '<fieldset class="ll-f ll-pruebas' + (err ? ' has-err' : '') + '"' + (err ? ' aria-describedby="err-pr"' : '') + '><legend>Pruebas en las que participa</legend><p class="ll-hint">' + hint + '</p><div class="ll-pruebas__l">' +
      l.map(function (n) { var fija = n === cp, c = fija || on.indexOf(n) >= 0; return '<label class="ll-check"><input type="checkbox" name="pr" value="' + esc(n) + '"' + (c ? ' checked' : '') + (fija ? ' disabled' : '') + '><span>' + esc(n) + (fija ? ' (ocupa el cupo)' : '') + '</span></label>'; }).join('') +
      '</div>' + (err ? '<small id="err-pr">' + esc(err) + '</small>' : '') + '</fieldset>';
  }
  /* Selector de modalidad en popover con buscador (DC-008): 160 opciones no caben en un select. */
  function comboHtml(sel, err) {
    return '<div class="ll-f ll-combo' + (err ? ' has-err' : '') + '"><span id="ll-lk">Deporte y modalidad</span><input type="hidden" name="k" value="' + esc(F.k || '') + '">' +
      '<button type="button" class="ll-combo__btn" data-act="combo" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="ll-lk ll-combo-v"' + (err ? ' aria-invalid="true" aria-describedby="err-k"' : '') + '>' +
      '<span id="ll-combo-v"' + (sel ? '><b>' + esc(sel.c.dep) + '</b> · ' + esc(sel.c.mod + ' · ' + GL[sel.c.g]) : ' class="is-ph">Elige el deporte y la modalidad') + '</span>' + I.next + '</button>' +
      '<div class="ll-pop" hidden><div class="ll-pop__q">' + search('qk', 'Buscar deporte o modalidad', '') + '</div>' +
      '<p class="ll-pop__hint"></p><div class="ll-pop__list" role="listbox" aria-labelledby="ll-lk"></div></div>' +
      (err ? '<small id="err-k">' + esc(err) + '</small>' : '') + '</div>';
  }
  function comboLista(q) {
    var x = ctx(), sx = F.sexo, rol = F.rol, n = 0, prev = '';
    q = norm(q);
    var l = x.us.filter(function (u) { return (!sx || u.c.g === 'X' || u.c.g === sx) && (!q || norm(modLbl(u.c)).indexOf(q) >= 0); });
    var html = l.map(function (u) {
      var full = (rol === 'A' ? u.qa : rol === 'S' ? u.qs : u.q) <= 0, g = u.c.dep !== prev ? '<div class="ll-pop__g" role="presentation">' + esc(prev = u.c.dep) + '</div>' : '';
      n++;
      return g + '<button type="button" role="option" class="ll-opt" data-k="' + esc(u.c.k) + '" aria-selected="' + (F.k === u.c.k) + '"' + (full ? ' aria-disabled="true"' : '') + ' tabindex="-1">' +
        '<span>' + esc(u.c.mod) + ' · ' + GL[u.c.g] + '</span>' + (full ? badge('Completa', 'positive') : '<span class="ll-opt__q">quedan ' + (rol ? quedanTxt(u, rol) : quedanTxt(u, 'A') + ' · ' + quedanTxt(u, 'S')) + '</span>') + '</button>';
    }).join('');
    return { html: html || '<p class="ll-pop__empty">Ninguna modalidad coincide.</p>', n: n,
      hint: (sx ? 'Solo modalidades para ' + SXN[sx].toLowerCase() + ' y mixtas.' : 'Elige el sexo para ver solo las modalidades que le corresponden.') +
        (rol ? ' Completas: sin cupo de ' + RLN[rol].toLowerCase() + '.' : '') };
  }
  function comboPintar(qv) {
    var p = S.el.querySelector('.ll-pop'); if (!p) return;
    var r = comboLista(qv != null ? qv : p.querySelector('[data-q="qk"]').value || '');
    p.querySelector('.ll-pop__list').innerHTML = r.html; p.querySelector('.ll-pop__hint').textContent = r.hint;
  }
  function comboAbrir(on) {
    var b = S.el.querySelector('.ll-combo__btn'), p = S.el.querySelector('.ll-pop'); if (!b || !p) return;
    if (on && p.hidden) {
      leerForm(); comboPintar(); p.hidden = false; b.setAttribute('aria-expanded', 'true');
      var r = b.getBoundingClientRect(), abajo = innerHeight - r.bottom - 16, h = Math.min(360, Math.max(abajo, r.top - 16));
      p.style.left = r.left + 'px'; p.style.width = r.width + 'px'; p.style.maxHeight = h + 'px';
      if (abajo >= Math.min(360, r.top - 16)) { p.style.top = r.bottom + 4 + 'px'; p.style.bottom = ''; } else { p.style.bottom = innerHeight - r.top + 4 + 'px'; p.style.top = ''; }
      enfocarQ(p, 'qk');
    } else if (!on && !p.hidden) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); }
  }
  function comboElegir(k) {
    leerForm(); if (F.k !== k) F.pr = []; F.k = k; if (F.err) delete F.err.k; render();
    var b = S.el.querySelector('.ll-combo__btn'); if (b) b.focus();
  }
  function comboTecla(e) {
    var p = S.el.querySelector('.ll-pop'); if (!p || p.hidden || !p.contains(e.target)) return;
    var ops = [].slice.call(p.querySelectorAll('.ll-opt:not([aria-disabled])')), i = ops.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!ops.length) return;
      i = e.key === 'ArrowDown' ? Math.min(ops.length - 1, i + 1) : i - 1;
      if (i < 0) enfocarQ(p, 'qk'); else ops[i].focus();
    } else if (e.key === 'Enter' && e.target.closest('[data-q="qk"]')) { e.preventDefault(); if (ops[0]) comboElegir(ops[0].getAttribute('data-k')); }
  }
  function leerForm() {
    var f = S.el.querySelector('#ll-form'); if (!f) return;
    ['tipo', 'doc', 'nombres', 'apellidos', 'nac', 'k'].forEach(function (n) { if (f.elements[n]) F[n] = f.elements[n].value.trim(); });
    var s = f.querySelector('input[name="sexo"]:checked'); F.sexo = s ? s.value : '';
    var r = f.querySelector('input[name="rol"]:checked'); F.rol = r ? r.value : '';
    var pr = [].map.call(f.querySelectorAll('input[name="pr"]:checked'), function (i) { return i.value; }), kp = (F.k || '').split('|');
    // Al cambiar el sexo se sueltan las pruebas que ya no le aplican.
    if (f.querySelector('input[name="pr"]')) F.pr = pr;
    var ok = pruebasDe(kp[0], kp[1], F.sexo); F.pr = (F.pr || []).filter(function (n) { return ok.indexOf(n) >= 0; });
    if (F.sexo && ok.length) F.pr = conCupo(kp[0], kp[1], F.pr).filter(function (n) { return ok.indexOf(n) >= 0; });
  }
  function validarForm() {
    var x = ctx(), e = {}, u = x.us.filter(function (u) { return u.c.k === F.k; })[0];
    if (!/^\d{6,11}$/.test(F.doc || '')) e.doc = F.doc ? 'Escribe solo números, entre 6 y 11 dígitos.' : 'Escribe el número de documento.';
    else if (CD.vetado(ATL, F.doc)) e.doc = VETADO;
    else { var d = x.ins.filter(function (p) { return p.doc === F.doc; })[0]; if (d) e.doc = 'Este documento ya está inscrito en ' + d.dep + ' · ' + d.mod + '.'; }
    if (!F.nombres) e.nombres = 'Escribe los nombres.';
    if (!F.apellidos) e.apellidos = 'Escribe los apellidos.';
    if (!F.nac) e.nac = 'Elige la fecha de nacimiento.';
    if (!F.sexo) e.sexo = 'Elige el sexo.';
    if (!F.rol) e.rol = 'Elige si se inscribe como atleta o como suplente.';
    if (!u) e.k = 'Elige el deporte y la modalidad.';
    else if (u.q <= 0) e.k = 'Esta modalidad ya está completa.';
    else if (F.rol === 'A' && u.qa <= 0) e.k = 'Los cupos de atleta de esta modalidad están completos (' + u.ua + ' de ' + u.c.a + ').';
    else if (F.rol === 'S' && u.qs <= 0) e.k = u.c.s ? 'Los cupos de suplente de esta modalidad están completos (' + u.us + ' de ' + u.c.s + ').' : 'No declaraste suplentes en esta modalidad.';
    else if (F.sexo && u.c.g !== 'X' && u.c.g !== F.sexo) e.k = 'La modalidad es de ' + GL[u.c.g].toLowerCase() + '; no coincide con el sexo del deportista.';
    if (u && F.sexo && !e.k && pruebasDe(u.c.dep, u.c.mod, F.sexo).length && !(F.pr || []).length) e.pr = 'Elige al menos una prueba.';
    return e;
  }
  function inscribirForm() {
    leerForm();
    var e = validarForm();
    if (Object.keys(e).length) { F.err = e; render(); var first = S.el.querySelector('[aria-invalid="true"], .ll-radios.has-err input, .ll-pruebas.has-err input'); if (first) first.focus(); return; }
    var c = cuposDe(ATL).filter(function (c) { return c.k === F.k; })[0], l = leerMios(), nac = F.nac.split('-').reverse().join('/');
    var p = { id: 'n' + Date.now().toString(36), tipo: F.tipo, doc: F.doc, nombres: F.nombres, apellidos: F.apellidos, sexo: F.sexo, nac: nac, dep: c.dep, mod: c.mod, g: c.g, fecha: hoyTxt(), rol: F.rol, pr: F.pr || [] };
    l.unshift(p); guardarMios(l);
    S.dlg = null; S.page = 1; S.toast = CD.abrir(ATL, p) ? p.nombres + ' ' + p.apellidos + ' quedó en la lista con cambio de delegación. Faltan sus documentos.' : F.nombres + ' ' + F.apellidos + ' ya está en la lista como ' + RLN[F.rol].toLowerCase() + ': ' + modLbl(c) + '.'; F = null;
    render();
  }

  function quitarHtml(id) {
    var p = leerMios().filter(function (p) { return p.id === id; })[0]; if (!p) return '';
    var est = (casosDe(ATL)[p.doc] || {}).est;
    return dlg('ll-tq', '¿Quitar a ' + esc(p.nombres + ' ' + p.apellidos) + '?', '', '<p class="ll-dlg__txt">' + (est === 'rev' ? 'El caso se retira de la revisión y se libera el cupo. Si vuelve a inscribirlo, deberá cargar los certificados otra vez.'
      : est === 'docs' ? 'Se retira el caso de cambio de delegación y se libera el cupo. Si vuelve a inscribirlo, deberá cargar los certificados.'
      : 'Sale de la lista larga y se libera su cupo en ' + esc(p.dep + ' · ' + p.mod + ' · ' + GL[p.g]) + '. Puedes volver a inscribirlo después.') + '</p>',
      btn('Cancelar', { a: ' data-act="cerrar"' }) + btn('Quitar de la lista', { v: 'loud', a: ' data-act="quitar-ok" data-id="' + esc(id) + '"' }));
  }

  /* ─── Carga masiva: plantilla → archivo → validación → inscribir ─── */
  var COLS = ['tipo_documento', 'numero_documento', 'nombres', 'apellidos', 'sexo', 'fecha_nacimiento', 'deporte', 'modalidad', 'pruebas', 'prueba_cupo', 'rol'];
  var PASOS = ['Descargar plantilla', 'Subir archivo', 'Revisar validación', 'Inscribir'];
  function impHtml() {
    var m = S.imp, body = '<ol class="ll-steps" aria-label="Pasos">' + PASOS.map(function (p, i) {
      var n = i + 1; return '<li class="' + (n < m.step ? 'done' : n === m.step ? 'cur' : '') + '"' + (n === m.step ? ' aria-current="step"' : '') + '><span></span>' + n + '. ' + p + '</li>';
    }).join('') + '</ol><div class="ll-imp">', foot = '';
    if (m.step === 1) {
      body += '<p class="ll-dlg__txt">Descarga la plantilla, llénala con una fila por deportista y guárdala como CSV. Las columnas son:</p>' +
        '<ul class="ll-cols">' + COLS.map(function (c) { return '<li><code>' + c + '</code></li>'; }).join('') + '</ul>' +
        '<p class="ll-hint">El sexo va como Mujer u Hombre y la fecha como dd/mm/aaaa. Deporte y modalidad se escriben como aparecen en tus cupos; el género lo toma del sexo. Las pruebas van separadas por coma, escritas como en la matriz oficial, y al menos una si la modalidad las tiene. Si el cupo va por prueba, <code>prueba_cupo</code> dice en cuál ocupa el cupo y tiene que ser una de las pruebas de la fila; si va por modalidad o por deporte, déjala vacía. El rol va como Atleta o Suplente y cuenta contra su propio máximo.</p>';
      foot = btn('Descargar plantilla', { icon: 'download', a: ' data-act="plantilla"' }) + '<span class="ll-spacer"></span>' + btn('Siguiente', { v: 'loud', a: ' data-act="imp-paso" data-n="2"' });
    } else if (m.step === 2) {
      body += '<label class="ll-drop">' + I.up + '<b>Elige el archivo CSV</b><span>Revisamos cada fila antes de inscribir a nadie.</span><input type="file" accept=".csv,text/csv" data-act="archivo"></label>' +
        (m.err ? alerta('negative', esc(m.err), ' class="ll-msg" role="alert" icon="negative"') : '') +
        '<p class="ll-hint">¿No tienes un archivo a mano? <button type="button" class="ll-link" data-act="ejemplo">Usar un archivo de ejemplo</button></p>';
      foot = btn('Atrás', { a: ' data-act="imp-paso" data-n="1"' });
    } else if (m.step === 3) {
      var r = m.res, bad = r.filter(function (x) { return x.err; }).length, camb = r.filter(function (x) { return x.de >= 0; }), tot = r.length - bad, ok = tot - camb.length;
      body += '<div class="ll-file">' + I.file + '<b>' + esc(m.nombre) + '</b><span>' + r.length + ' filas</span></div>' +
        '<div class="ll-kpis ll-kpis--4">' + kpi('Filas en el archivo', r.length, '') +
        '<div class="ll-kpi ll-kpi--ok"><span class="ll-kpi__l">Listas para inscribir</span><span class="ll-kpi__v">' + ok + '</span></div>' +
        '<div class="ll-kpi ll-kpi--camb"><span class="ll-kpi__l">Con cambio de delegación · se inscriben incompletas</span><span class="ll-kpi__v">' + camb.length + '</span></div>' +
        '<div class="ll-kpi ll-kpi--bad"><span class="ll-kpi__l">Con error · no se inscriben</span><span class="ll-kpi__v">' + bad + '</span></div></div>' +
        (camb.length ? '<div><h3>Filas con cambio de delegación</h3><p class="ll-hint">No son errores. Se inscriben y ocupan cupo; después cargue los certificados de cada deportista desde la lista.</p></div>' + tabla(COLS_CAMB, camb.map(function (x) {
            return fila(COLS_CAMB, ['<span class="tab muted">' + x.fila + '</span>', nomP(x.p), esc(x.p.dep + ' · ' + x.p.mod), esc(corto(CON.delegaciones[x.de]))]);
          }), ' class="ll-dt ll-dt--box"') : '') +
        (bad ? '<h3>Filas con error</h3>' + tabla(COLS_ERR, r.filter(function (x) { return x.err; }).map(function (x) {
            return fila(COLS_ERR, ['<span class="tab muted">' + x.fila + '</span>', esc((x.p.nombres + ' ' + x.p.apellidos).trim() || '—'), esc([x.p.dep, x.p.mod].filter(Boolean).join(' · ') || '—'), '<span class="ll-bad">' + esc(x.err) + '</span>']);
          }), ' class="ll-dt ll-dt--box"') : alerta('positive', 'Todas las filas están bien.', ' class="ll-msg" icon="positive"'));
      foot = (bad ? btn('Descargar filas con error', { icon: 'download', a: ' data-act="csv-err"' }) : '') + '<span class="ll-spacer"></span>' +
        btn('Subir otro archivo', { a: ' data-act="imp-paso" data-n="2"' }) +
        btn('Inscribir ' + tot + ' deportista' + (tot === 1 ? '' : 's'), { v: 'loud', dis: !tot, a: ' data-act="imp-ok"' });
    } else {
      body += '<div class="ll-done">' + I.ok + '<b>Se inscribieron ' + m.hechos + ' deportista' + (m.hechos === 1 ? '' : 's') + '</b><span>' + resultadoTxt(m) + '</span></div>';
      foot = '<span class="ll-spacer"></span>' + btn('Ver la lista', { v: 'loud', a: ' data-act="cerrar"' });
    }
    return dlg('ll-timp', 'Importar inscripciones', 'Revisamos el archivo antes de inscribir a nadie.', body + '</div>', foot, true);
  }

  function resultadoTxt(m) {
    var ok = m.hechos - m.camb, una = m.malas === 1;
    return (!m.camb ? 'Ya aparecen en la lista con estado Inscrito.'
      : (ok ? ok + (ok === 1 ? ' ya aparece' : ' ya aparecen') + ' en la lista con estado Inscrito. ' : '') + m.camb + (m.camb === 1 ? ' quedó' : ' quedaron') + ' con cambio de delegación: cargue sus documentos desde la lista.') +
      (!m.malas ? '' : una ? ' La fila con error no se inscribió; si se puede corregir, corríjala y vuelva a importarla.' : ' Las ' + m.malas + ' filas con error no se inscribieron; corrija las que se puedan corregir y vuelva a importarlas.');
  }
  var COLS_CAMB = [{ t: 'Fila', size: '64px' }, { t: 'Deportista', size: '1fr' }, { t: 'Modalidad', size: '1fr' }, { t: 'Delegación en 2023', size: '1fr' }];
  var COLS_ERR = [{ t: 'Fila', size: '64px' }, { t: 'Deportista', size: '1fr' }, { t: 'Modalidad', size: '1fr' }, { t: 'Qué hay que corregir', size: '2fr' }];
  function parseCsv(txt) {
    txt = txt.replace(/^﻿/, '');
    var first = txt.split(/\r?\n/)[0] || '', sep = (first.match(/;/g) || []).length >= (first.match(/,/g) || []).length ? ';' : ',';
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < txt.length; i++) {
      var ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return c.trim(); }); });
  }
  function rolDe(s) { s = norm(s); return /^(a|atleta|atletas|titular)$/.test(s) ? 'A' : /^(s|suplente|suplentes)$/.test(s) ? 'S' : ''; }
  function sexoDe(s) { s = norm(s); return /^(m|f|mujer|femenino)$/.test(s) ? 'M' : /^(h|hombre|masculino)$/.test(s) ? 'H' : ''; }
  function fechaOk(s) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s) || (/^(\d{4})-(\d{2})-(\d{2})$/.exec(s) ? [0, s.slice(8), s.slice(5, 7), s.slice(0, 4)] : null);
    if (!m) return null; var d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d);
    return dt.getMonth() === mo - 1 && y > 1950 && y < 2020 ? pad(d + '/' + mo + '/' + y) : null;
  }
  function validarArchivo(txt) {
    var rows = parseCsv(txt); if (!rows.length) return { err: 'El archivo está vacío.' };
    var head = rows[0].map(function (h) { return norm(h).replace(/ /g, '_'); }), ix = {};
    var falta = COLS.filter(function (c) { ix[c] = head.indexOf(c); return ix[c] < 0; });
    if (falta.length) return { err: 'Al archivo le faltan columnas de la plantilla: ' + falta.join(', ') + '. Descarga la plantilla y vuelve a intentarlo.' };
    if (rows.length < 2) return { err: 'El archivo solo tiene la fila de títulos; agrega al menos un deportista.' };
    var x = ctx(), usados = {}, docs = {};
    x.us.forEach(function (u) { usados[u.c.k + '|A'] = u.ua; usados[u.c.k + '|S'] = u.us; });
    var res = rows.slice(1).map(function (r, i) {
      var g = function (c) { return String(r[ix[c]] || '').trim(); };
      var p = { tipo: /^cc|cedula/.test(norm(g('tipo_documento'))) ? 'CC' : 'TI', doc: g('numero_documento').replace(/[.\s]/g, ''), nombres: g('nombres'), apellidos: g('apellidos'),
        sexo: sexoDe(g('sexo')), sexoTxt: g('sexo'), nac: g('fecha_nacimiento'), dep: g('deporte'), mod: g('modalidad'), prTxt: g('pruebas'), prc: g('prueba_cupo'), pr: g('pruebas').split(/[,|]/).map(function (n) { return n.trim(); }).filter(Boolean), rol: rolDe(g('rol')), rolTxt: g('rol') };
      (docs[p.doc] = docs[p.doc] || []).push(i + 2);
      return { fila: i + 2, p: p };
    });
    res.forEach(function (x0) {
      var p = x0.p, falt = [];
      [['nombres', 'nombres'], ['apellidos', 'apellidos'], ['doc', 'número de documento'], ['sexoTxt', 'sexo'], ['nac', 'fecha de nacimiento'], ['dep', 'deporte'], ['mod', 'modalidad'], ['rolTxt', 'rol']]
        .forEach(function (f) { if (!p[f[0]]) falt.push(f[1]); });
      if (falt.length) return (x0.err = 'Falta: ' + falt.join(', ') + '.');
      if (!/^\d{6,11}$/.test(p.doc)) return (x0.err = 'El número de documento no es válido (solo números, 6 a 11 dígitos).');
      if (!p.sexo) return (x0.err = 'El sexo debe ser Mujer u Hombre.');
      if (!p.rol) return (x0.err = 'El rol debe ser Atleta o Suplente.');
      var f = fechaOk(p.nac); if (!f) return (x0.err = 'La fecha de nacimiento debe ir como dd/mm/aaaa.'); p.nac = f;
      if (docs[p.doc].length > 1) return (x0.err = 'Este documento está ' + docs[p.doc].length + ' veces en el archivo (filas ' + docs[p.doc].join(' y ') + ').');
      if (CD.vetado(ATL, p.doc)) return (x0.err = VETADO);
      var ya = x.ins.filter(function (q) { return q.doc === p.doc; })[0];
      if (ya) return (x0.err = 'Ya está inscrito en la lista (' + ya.dep + ' · ' + ya.mod + ').');
      // Con cupo por prueba la modalidad puede venir sola y la prueba_cupo elige la unidad (DEP-1215).
      var mismas = x.cu.filter(function (c) {
        if (norm(c.dep) !== norm(p.dep)) return false; if (norm(c.mod) === norm(p.mod)) return true;
        var cp0 = pruebaCupo(c.dep, c.mod); return !!(p.prc && cp0 && norm(cp0) === norm(p.prc) && (norm(c.mod) === norm(p.mod + ' - ' + p.prc) || norm(c.mod) === norm(p.prc)));
      });
      if (!mismas.length) {
        var porPr = x.cu.some(function (c) { return norm(c.dep) === norm(p.dep) && pruebaCupo(c.dep, c.mod) && norm(c.mod).indexOf(norm(p.mod + ' - ')) === 0; });
        if (porPr && !p.prc) return (x0.err = 'Falta: prueba que ocupa el cupo. Esta modalidad va con cupo por prueba.');
        return (x0.err = porPr ? 'No declaraste cupo en la prueba ' + p.prc + ' de esta modalidad.' : 'No declaraste esta modalidad en la inscripción numérica.');
      }
      var c = mismas.filter(function (c) { return c.g === p.sexo; })[0] || mismas.filter(function (c) { return c.g === 'X'; })[0];
      if (!c) return (x0.err = 'El sexo no coincide con la modalidad (es de ' + GL[mismas[0].g].toLowerCase() + ').');
      var cat = pruebasDe(c.dep, c.mod, p.sexo), cp = pruebaCupo(c.dep, c.mod);
      if (cat.length && !p.pr.length) return (x0.err = 'Falta: pruebas. Esta modalidad pide al menos una.');
      var malas = p.pr.filter(function (n) { return !cat.some(function (m) { return norm(m) === norm(n); }); });
      if (malas.length) return (x0.err = (malas.length > 1 ? 'Estas pruebas no son' : 'Esta prueba no es') + ' de ' + c.dep + ' · ' + c.mod + ' para ' + SXN[p.sexo].toLowerCase() + ': ' + malas.join(', ') + '.');
      // No se toma la primera prueba escrita: el orden de la celda no puede mover el cupo (DEP-1215).
      if (cp && !p.prc) return (x0.err = 'Falta: prueba que ocupa el cupo. Esta modalidad va con cupo por prueba.');
      if (!cp && p.prc) return (x0.err = 'Esta modalidad no va con cupo por prueba: deja vacía la prueba que ocupa el cupo.');
      if (cp && norm(p.prc) !== norm(cp)) return (x0.err = 'En ' + c.mod + ' el cupo se ocupa en ' + cp + ', no en ' + p.prc + '.');
      if (cp && !p.pr.some(function (n) { return norm(n) === norm(cp); })) return (x0.err = 'La prueba que ocupa el cupo (' + cp + ') tiene que estar entre las pruebas de la fila.');
      p.pr = cat.filter(function (m) { return p.pr.some(function (n) { return norm(m) === norm(n); }); });
      var rk = c.k + '|' + p.rol, max = p.rol === 'S' ? c.s : c.a;
      if (p.rol === 'S' && !c.s) return (x0.err = 'No declaraste suplentes en esta modalidad.');
      if ((usados[rk] || 0) >= max) return (x0.err = 'Los cupos de ' + RLN[p.rol].toLowerCase() + ' de la modalidad están completos (' + max + ' de ' + max + ').');
      usados[rk] = (usados[rk] || 0) + 1; x0.c = c; x0.de = CD.cruce(ATL, p.doc);
    });
    return { res: res };
  }
  function cargar(txt, nombre) {
    var v = validarArchivo(txt);
    if (v.err) { S.imp.err = v.err; S.imp.step = 2; }
    else { S.imp = { step: 3, res: v.res, nombre: nombre }; }
    render();
  }
  function ejemplo() {
    var x = ctx(), out = [COLS.join(';')], n = 0, libres = x.us.filter(function (u) { return u.q > 0 && u.c.g !== 'X'; });
    function fila(p, dep, mod, sx, rol, pr, prc) { out.push([p.tipo, p.doc, p.nombres, p.apellidos, sx, p.nac, dep, mod, (pr || pruebasEjemplo(p.id, dep, mod, sexoDe(sx))).join(', '), prc != null ? prc : pruebaCupo(dep, mod) || '', rol || 'Atleta'].join(';')); }
    /* La primera fila cruza con la base 2023: toma el primer documento de prueba que aún se pueda inscribir. */
    var enLista = {}; leerMios().forEach(function (p) { enLista[p.doc] = 1; });
    var cruza = ['1047120963', '1043557204', '1042906531', '1044718290', '1045332118'].filter(function (d) { return !enLista[d] && CD.cruce(ATL, d) >= 0 && !CD.vetado(ATL, d); })[0];
    libres.slice(0, 14).forEach(function (u, i) { var p = persona('ej' + i + u.c.k, u.c.g, u.c); if (!i && cruza) p.doc = cruza; fila(p, u.c.dep, u.c.mod, SXN[p.sexo], u.qa > 0 ? 'Atleta' : 'Suplente'); n++; });
    /* Errores por rol: se pasa del máximo de atletas en una modalidad y se inscribe un suplente donde no se declararon. */
    var usada = {}; libres.slice(0, 14).forEach(function (u) { usada[u.c.k] = 1; });
    var lleno = x.us.filter(function (u) { return u.qa <= 0 && u.c.g !== 'X'; })[0] || x.us.filter(function (u) { return u.c.g !== 'X' && !usada[u.c.k]; }).sort(function (a, b) { return a.qa - b.qa; })[0];
    if (lleno) for (var i = 0; i <= lleno.qa; i++) { var p = persona('ll' + i, lleno.c.g, lleno.c); fila(p, lleno.c.dep, lleno.c.mod, SXN[p.sexo], 'Atleta'); }
    var sinS = x.us.filter(function (u) { return !u.c.s && u.c.g !== 'X'; })[0];
    if (sinS) { var pS = persona('ss', sinS.c.g, sinS.c); fila(pS, sinS.c.dep, sinS.c.mod, SXN[pS.sexo], 'Suplente'); }
    var u0 = libres[0] || x.us[0];
    /* Para el error de sexo hace falta una modalidad de un solo género. */
    var solo = x.us.filter(function (u) { return u.c.g !== 'X' && !x.cu.some(function (c) { return c !== u.c && c.dep === u.c.dep && c.mod === u.c.mod; }); })[0];
    if (solo) { var o = solo.c.g === 'M' ? 'H' : 'M', ps = persona('sx', o, solo.c); fila(ps, solo.c.dep, solo.c.mod, SXN[o]); }
    if (u0) {
      var p2 = persona('dup', u0.c.g, u0.c); fila(p2, u0.c.dep, u0.c.mod, SXN[p2.sexo]); fila(p2, u0.c.dep, u0.c.mod, SXN[p2.sexo]);
      var p3 = persona('nd', 'H', u0.c); fila(p3, 'Golf', 'Individual', 'Hombre');
      var p4 = persona('nf', u0.c.g, u0.c); p4.nac = ''; fila(p4, u0.c.dep, u0.c.mod, SXN[p4.sexo]);
      var p5 = persona('nr', u0.c.g, u0.c); fila(p5, u0.c.dep, u0.c.mod, SXN[p5.sexo], 'Entrenador');
      /* Errores de pruebas: una que no es de la modalidad y una fila sin pruebas donde la modalidad las pide. */
      var cp = x.us.filter(function (u) { return u.c.g !== 'X' && u.qa > 0 && pruebasDe(u.c.dep, u.c.mod, u.c.g).length; });
      if (cp[0]) { var p6 = persona('pm', cp[0].c.g, cp[0].c); fila(p6, cp[0].c.dep, cp[0].c.mod, SXN[p6.sexo], 'Atleta', [cp[0].c.dep === 'Esgrima' ? 'Salto Triple' : 'Florete Individual']); }
      if (cp[1]) { var p7 = persona('pv', cp[1].c.g, cp[1].c); fila(p7, cp[1].c.dep, cp[1].c.mod, SXN[p7.sexo], 'Atleta', []); }
      /* Error de cupo por prueba: la fila no dice en qué prueba ocupa el cupo. */
      var up = x.us.filter(function (u) { return u.c.g !== 'X' && u.qa > 0 && pruebaCupo(u.c.dep, u.c.mod); })[0];
      if (up) { var p8 = persona('pc', up.c.g, up.c); fila(p8, up.c.dep, up.c.mod, SXN[p8.sexo], 'Atleta', null, ''); }
      if (x.ins[0]) { var y = x.ins[0]; out.push([y.tipo, y.doc, y.nombres, y.apellidos, SXN[y.sexo], y.nac, y.dep, y.mod, (y.pr || []).join(', '), pruebaCupo(y.dep, y.mod) || '', RLN[y.rol === 'S' ? 'S' : 'A']].join(';')); }
    }
    cargar(out.join('\n'), 'inscripciones-atlantico.csv');
  }
  function importarValidas() {
    var l = leerMios(), camb = 0, ok = S.imp.res.filter(function (x) { return !x.err; });
    ok.forEach(function (x, i) { var p = x.p, n = { id: 'i' + Date.now().toString(36) + i, tipo: p.tipo, doc: p.doc, nombres: p.nombres, apellidos: p.apellidos, sexo: p.sexo, nac: p.nac, dep: x.c.dep, mod: x.c.mod, g: x.c.g, fecha: hoyTxt(), rol: p.rol, pr: p.pr }; l.unshift(n); if (CD.abrir(ATL, n)) camb++; });
    guardarMios(l);
    S.imp = { step: 4, hechos: ok.length, camb: camb, malas: S.imp.res.length - ok.length }; S.page = 1;
    render();
  }

  /* ─── Descargas ─── */
  function bajar(nombre, filas) {
    var csv = '﻿' + filas.map(function (r) { return r.map(function (c) { c = String(c == null ? '' : c); return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = nombre;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* ─── Eventos ─── */
  function cerrar() { S.dlg = null; S.imp = null; F = null; render(); }
  function onClick(e) {
    if (!e.target.closest('.ll-combo')) comboAbrir(false);
    var t = e.target.closest('[data-act],[data-filtro],[data-deleg],[data-quitar],[data-k],[data-inscribir-k],[data-ver-k]');
    if (!t || !S.el.contains(t)) {
      if (e.target.tagName === 'DIALOG') cerrar(); // clic en el fondo
      return;
    }
    if (!edita() && (t.hasAttribute('data-quitar') || t.hasAttribute('data-inscribir-k') || /^(inscribir|importar|imp-ok|quitar-ok|caso-enviar|caso-sin-archivo)$/.test(t.getAttribute('data-act') || ''))) { toast(motivo()); return; }
    if (t.hasAttribute('data-k')) { if (!t.hasAttribute('aria-disabled')) comboElegir(t.getAttribute('data-k')); return; }
    if (t.hasAttribute('data-inscribir-k')) { F = { tipo: 'TI', k: t.getAttribute('data-inscribir-k') }; S.dlg = 'form'; render(); return; }
    if (t.hasAttribute('data-ver-k')) { S.filtro = t.getAttribute('data-ver-k'); S.sub = null; S.q = ''; S.page = 1; render(); arriba(); return; }
    if (t.hasAttribute('data-filtro')) {
      var k = t.getAttribute('data-filtro');
      S.filtro = k && S.filtro !== k ? k : null; S.page = 1; render();
      var b = S.el.querySelector('[data-filtro="' + (S.filtro || '').replace(/"/g, '\\"') + '"]'); if (b && t.closest('.ll-cupos, .ll-mods')) b.focus({ preventScroll: true });
      return;
    }
    if (t.hasAttribute('data-deleg')) { S.deleg = +t.getAttribute('data-deleg'); S.filtro = null; S.q = ''; S.page = 1; render(); arriba(); return; }
    if (t.hasAttribute('data-quitar')) { S.dlg = { quitar: t.getAttribute('data-quitar') }; render(); return; }
    switch (t.getAttribute('data-act')) {
      case 'volver': S.deleg = null; S.filtro = null; S.q = ''; render(); break;
      case 'cerrar': cerrar(); break;
      case 'enviar': var fm = S.el.querySelector('#ll-form'); if (fm) fm.requestSubmit(); break;
      case 'combo': comboAbrir(S.el.querySelector('.ll-pop').hidden); break;
      case 'ver-cupos': S.sub = 'cupos'; S.qc = ''; S.est = ''; render(); arriba(); break;
      case 'cupos-volver': S.sub = null; render(); arriba(); break;
      case 'inscribir': F = { tipo: 'TI', k: S.filtro || '' }; S.dlg = 'form'; render(); break;
      case 'importar': S.imp = { step: 1 }; S.dlg = 'imp'; render(); break;
      case 'imp-paso': S.imp = { step: +t.getAttribute('data-n') }; render(); break;
      case 'ejemplo': ejemplo(); break;
      case 'imp-ok': importarValidas(); break;
      case 'plantilla':
        var ej = [COLS, ['TI', '1042318760', 'Valentina', 'Ríos Mejía', 'Mujer', '14/03/2009', 'Atletismo', 'Pista', '100 m, 200 m', '', 'Atleta']];
        var cpu = ctx().cu.filter(function (c) { return c.g !== 'X' && pruebaCupo(c.dep, c.mod); })[0];
        if (cpu) { var cpp = pruebaCupo(cpu.dep, cpu.mod), otra = pruebasDe(cpu.dep, cpu.mod, cpu.g).filter(function (n) { return n !== cpp; })[0];
          ej.push(['TI', '1043551208', 'Juan', 'Pérez Gómez', SXN[cpu.g], '02/08/2008', cpu.dep, cpu.mod, [cpp].concat(otra ? [otra] : []).join(', '), cpp, 'Atleta']); }
        bajar('plantilla-lista-larga.csv', ej); break;
      case 'csv-err': bajar('filas-con-error.csv', [['fila'].concat(COLS, ['error'])].concat(S.imp.res.filter(function (x) { return x.err; }).map(function (x) {
        var p = x.p; return [x.fila, p.tipo, p.doc, p.nombres, p.apellidos, p.sexoTxt, p.nac, p.dep, p.mod, p.prTxt, p.prc, p.rolTxt, x.err]; }))); break;
      case 'caso': S.dlg = { cambio: t.getAttribute('data-doc'), idx: +t.getAttribute('data-idx') }; render(); break;
      case 'caso-aprobar': case 'caso-rechazar':
        S.dlg = { decidir: t.getAttribute('data-act').slice(5), doc: t.getAttribute('data-doc'), idx: +t.getAttribute('data-idx') };
        if (!decide(casoDlg())) { S.dlg = null; S.toast = 'El caso ya no está en revisión: no se puede decidir.'; }
        render(); break;
      case 'caso-aprobar-ok': resolver(true); break;
      case 'caso-rechazar-ok': resolver(false); break;
      case 'caso-ver': S.dlg.ver = t.getAttribute('data-cual'); render(); break;
      case 'caso-sin-archivo': adjuntarCert(t.getAttribute('data-cual'), null); break;
      case 'caso-enviar': var ce = casosDe(ATL)[S.dlg.cambio]; if (ce) CD.enviar(ce, hoyTxt()); render(); break;
      case 'caso-visto': var cv = casosDe(ATL)[t.getAttribute('data-doc')]; if (cv) CD.visto(cv); render(); break;
      case 'quitar-ok':
        var id = t.getAttribute('data-id'), l = leerMios(), p = l.filter(function (q) { return q.id === id; })[0];
        var cq = p && casosDe(ATL, l)[p.doc]; if (CD.abierto(cq)) CD.retirar(cq);
        guardarMios(l.filter(function (q) { return q.id !== id; }));
        S.dlg = null; S.toast = p ? p.nombres + ' ' + p.apellidos + ' salió de la lista; se liberó un cupo en ' + p.dep + ' · ' + p.mod + '.' : ''; render(); break;
      case 'csv':
        var x = ctx(), nom = corto(CON.delegaciones[S.deleg] || '');
        bajar('lista-larga-' + slug(nom) + '.csv', [['Nombre completo', 'Tipo de documento', 'Número de documento', 'Sexo', 'Fecha de nacimiento', 'Fecha de inscripción', 'Deporte', 'Modalidad', 'Género', 'Pruebas', 'Rol', 'Estado']]
          /* El reporte es de toda la lista, no de la modalidad filtrada (DC-115). */
          .concat(x.ins.map(function (p) { return [p.nombres + ' ' + p.apellidos, p.tipo, p.doc, SXN[p.sexo], p.nac, p.fecha, p.dep, p.mod, GL[p.g], (p.pr || []).join(', '), RLN[p.rol === 'S' ? 'S' : 'A'], estadoTxt(p, x.cs[p.doc])]; }))); break;
      case 'csv-del':
        bajar('lista-larga-delegaciones.csv', [['Delegación', 'Nombre oficial', 'Inscritos', 'Atletas inscritos', 'Suplentes inscritos', 'Cupos declarados', 'Atletas declarados', 'Suplentes declarados', 'Avance %', 'Modalidades completas', 'Modalidades declaradas', 'Última inscripción']]
          .concat(CON.delegaciones.map(function (n, i) { var r = totales(i); return [corto(n), n, r.ins, r.insA, r.ins - r.insA, r.dec, r.decA, r.dec - r.decA, r.dec ? Math.round(r.ins / r.dec * 100) : 0, r.comp, r.mods, r.ult || '']; }))); break;
    }
  }
  function onInput(e) {
    if (e.target.name === 'doc' && S.dlg === 'form') { var cr = S.el.querySelector('.ll-cruce'); if (cr) cr.innerHTML = cruceHtml(e.target.value.trim()); }
    var lab = e.target.closest && e.target.closest('#ll-form .has-err');
    if (lab) { lab.classList.remove('has-err'); var sm = lab.querySelector('small'); if (sm) sm.remove(); e.target.removeAttribute('aria-invalid'); if (F && F.err) delete F.err[e.target.name]; }
  }
  /* Buscadores, paginación y segmentado del SDK avisan con nwtChange (también al borrar con la X). */
  function onCambio(e) {
    var t = e.target, v = e.detail, q = t.getAttribute && t.getAttribute('data-q');
    if (t.localName === 'nwt-file-field') { if (v && !CD.validarArchivo(v)) adjuntarCert(t.getAttribute('data-cert'), v); return; }
    if (t.localName === 'nwt-text-area') { if (S.dlg && S.dlg.decidir) { S.dlg.mot = v || ''; if (S.dlg.err) { S.dlg.err = ''; t.error = false; t.message = undefined; } } return; }
    if (t.localName === 'nwt-pagination') { S.page = +v || 1; if (S.el.querySelector('.ll-card--ban')) repintarBandeja(); else repintarTabla(); return; }
    if (t.getAttribute && t.getAttribute('data-seg') === 'cest') { S.cest = v === 'todas' ? '' : v; S.page = 1; repintarBandeja(true); return; }
    if (t.getAttribute && t.getAttribute('data-seg') === 'est') { S.est = v === 'todas' ? '' : v; repintarCupos(true); return; }
    var i = t.querySelector && t.querySelector('input'), pos = i && document.activeElement === i ? i.selectionStart : null;
    if (q === 'q') { S.q = v || ''; S.page = 1; repintarTabla(); }
    else if (q === 'qc') { S.qc = v || ''; repintarCupos(); }
    else if (q === 'qk') comboPintar(v || '');
    else if (q === 'qd') { S.qd = v || ''; render(); if (pos != null) enfocarQ(S.el, 'qd', pos); }
  }
  function onChange(e) {
    /* nwt-file-field descarta sin avisar un tipo no permitido: el error sale del change nativo. */
    var ct = e.target.type === 'file' && e.target.closest('[data-cert]'), cf = ct && e.target.files && e.target.files[0];
    if (ct) { if (cf && CD.validarArchivo(cf)) adjuntarCert(ct.getAttribute('data-cert'), cf); return; }
    if (e.target.matches('[data-act="archivo"]')) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      if (!/\.csv$/i.test(f.name)) { S.imp.err = 'Sube el archivo en formato CSV. Desde Excel: Archivo › Guardar como › CSV.'; render(); return; }
      var rd = new FileReader(); rd.onload = function () { cargar(String(rd.result), f.name); }; rd.readAsText(f, 'utf-8');
      return;
    }
    if (S.dlg === 'form' && e.target.closest('#ll-form') && (e.target.name === 'k' || e.target.name === 'sexo' || e.target.name === 'rol')) {
      leerForm(); if (F.err) { delete F.err[e.target.name]; } var n = e.target.name; render();
      var el = S.el.querySelector(n === 'sexo' || n === 'rol' ? 'input[name="' + n + '"]:checked' : '[name="k"]'); if (el) el.focus();
    }
  }
  function onSubmit(e) { if (e.target.id === 'll-form') { e.preventDefault(); if (edita()) inscribirForm(); else toast(motivo()); } }
  function arriba() { window.scrollTo(0, 0); var pg = document.getElementById('page'); if (pg) pg.scrollTop = 0; }
  function repintarCupos(seg) {
    var c = S.el.querySelector('.ll-card--cupos'); if (!c) return;
    var a = document.activeElement, enQ = a && a.closest && a.closest('[data-q="qc"]'), pos = enQ ? a.selectionStart : null;
    c.innerHTML = cuposTabla(ctx());
    segInit(seg);
    if (enQ) enfocarQ(c, 'qc', pos);
  }
  /* Esc del <dialog> nativo: primero cierra el popover; si no hay, cierra por el estado. */
  document.addEventListener('cancel', function (e) {
    // Cancelar el selector de archivos también emite «cancel»; ese no cierra el diálogo.
    if (!S.el || !S.el.contains(e.target) || e.target.tagName !== 'DIALOG') return;
    e.preventDefault();
    var p = S.el.querySelector('.ll-pop');
    if (p && !p.hidden) { comboAbrir(false); S.el.querySelector('.ll-combo__btn').focus(); } else cerrar();
  }, true);

  function toast(msg) {
    var t = S.el.querySelector('.ll-toast-n'); if (!t) return;
    t.message = msg; t.visible = true;
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.visible = false; }, 4500);
  }

  /* Otra pestaña (el delegado inscribiendo) actualiza la vista de Admin/Comité al momento. */
  window.addEventListener('storage', function (e) { if (S.el && document.body.contains(S.el) && !S.dlg && (e.key === KEY || e.key === RES || e.key === CD.KEY)) render(); });

  /* Contrato para la nominal: cupos declarados por rol e inscritos del más antiguo al más nuevo (copias, no el estado). */
  function datos(idx) {
    idx = +idx; TD = {};
    if (!(idx >= 0 && idx < CON.delegaciones.length)) return { cupos: [], inscritos: [] };
    // Con un caso de cambio de delegación, a la nominal solo pasa el aprobado.
    var l = todosDe(idx), m = casosDe(idx, l);
    return {
      cupos: cuposDe(idx).map(function (c) { return { k: c.k, dep: c.dep, mod: c.mod, g: c.g, a: c.a, s: c.s, n: c.a + c.s }; }),
      inscritos: l.filter(function (p) { return CD.pasa(m[p.doc]); }).reverse().map(function (p) {
        return { id: p.id, tipo: p.tipo, doc: p.doc, nombres: p.nombres, apellidos: p.apellidos, sexo: p.sexo, nac: p.nac, dep: p.dep, mod: p.mod, g: p.g, fecha: p.fecha, rol: p.rol === 'S' ? 'S' : 'A', pr: (p.pr || []).slice() };
      })
    };
  }

  return { mount: mount, datos: datos, corto: corto, ATL: ATL };
})();
