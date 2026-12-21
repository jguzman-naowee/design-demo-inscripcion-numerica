/* NAOWEE INSCRIPCIÓN NUMÉRICA — shell: menú lateral por rol, header, maqueta y datos del demo.
   Script clásico (no módulo) para que la demo abra también con file://.
   Expone window.InscNum: datos (ROLES, HU, FASE) y bootRole()/landing helpers. */
(function () {
  'use strict';

  var P = 'naowee-inscnum-';
  var ROL_KEY = P + 'rol';            // último rol abierto

  /* Con tablero:false se oculta el Tablero (C6) y sus HU 10 a 13 (config-demo.js). */
  var TABLERO = !(window.INSCNUM_CONFIG && window.INSCNUM_CONFIG.tablero === false);
  var HU_TABLERO = ['10', '11', '12', '13'];

  /* ─── Datos (copiados de indice-anterior.html) ─── */
  var ROLES = {
    delegado: { code: 'delegado', page: 'delegado.html', label: 'Delegado', avatar: 'DE', color: 'var(--naotech-informative-color-700)',
      d: 'Gestor de una delegación: declara la cantidad de atletas y suplentes de su delegación y descarga su certificado.',
      dir: 'inscripcion-numerica-rol-delegado', usuario: 'AT' },
    admin: { code: 'admin', page: 'admin.html', label: 'Admin de plataforma', avatar: 'AP', color: 'var(--naotech-primary-color-700)',
      d: 'Carga y mantiene los cupos oficiales y la ventana de la fase. El delegado solo los ve como tope y como estado.',
      dir: 'inscripcion-numerica-rol-admin', sesion: 'AD' },
    comite: { code: 'comite', page: 'comite.html', label: 'Comité organizador', avatar: 'CO', color: 'var(--naotech-positive-color-700)',
      d: 'Sigue el avance del evento: consolidado' + (TABLERO ? ', tablero' : '') + ' y reportes.' + (TABLERO ? ' El tablero vive en un dashboard externo, no en este repo.' : ''),
      dir: 'inscripcion-numerica-rol-comite' }
  };
  var ORDER = ['delegado', 'admin', 'comite'];

  var HU = [
    ['01', 'admin', 'Parametrización de cupos', 'Cupos máximos por deporte, modalidad y género'],
    ['02', 'admin', 'Parametrización de cupos', 'Cupos de las modalidades mixtas'],
    ['03', 'admin', 'Parametrización de cupos', 'Ventana de la fase de inscripción numérica'],
    ['04', 'delegado', 'Captura de cantidades', 'Grilla de captura de la delegación'],
    ['05', 'comite', 'Captura de cantidades', 'Visualización del cupo máximo en el consolidado'],
    ['06', 'delegado', 'Captura de cantidades', 'Registro de cantidad de atletas y suplentes'],
    ['07', 'delegado', 'Validaciones', 'Validación contra el cupo parametrizado'],
    ['08', 'delegado', 'Validaciones', 'Validación de reglas de composición de equipo'],
    ['09', 'delegado', 'Validaciones', 'Validación de topes agregados de la delegación'],
    ['10', 'comite', 'Dashboard', 'Renombrar y ajustar los indicadores del tablero'],
    ['11', 'comite', 'Dashboard', 'Nuevos indicadores por género'],
    ['12', 'comite', 'Dashboard', 'Retirar del tablero lo que no aplica'],
    ['13', 'comite', 'Dashboard', 'Filtro por grupo de inscripción'],
    ['14', 'comite', 'Reportes', 'Reporte consolidado de inscripción numérica'],
    ['15', 'comite', 'Reportes', 'Exportación desde el consolidado'],
    ['16', 'delegado', 'Certificado de cierre', 'Certificado de inscripción numérica por delegación'],
    ['17', 'comite', 'Certificado de cierre', 'Membrete oficial en las descargas']
  ].filter(function (h) { return TABLERO || HU_TABLERO.indexOf(h[0]) < 0; });

  /* [id, código, título, notas opcionales que se listan en Configuraciones → Pantallas] */
  var FASE = {
    delegado: [['n2', 'N2', 'Inscripción numérica (etapas + grilla)'], ['n3', 'N3', 'Error de cupo'], ['n4', 'N4', 'Composición de equipo'], ['n5', 'N5', 'Tope de delegación'], ['n6', 'N6', 'Guardar y confirmar'], ['n7', 'N7', 'Cerrada y certificado'], ['estados', 'EV', 'Estados de la ventana']],
    admin: [['a1', 'A1', 'Pestaña Cupos'], ['a2', 'A2', 'Importar desde Excel'], ['a3', 'A3', 'Editar el cupo de una modalidad'], ['a4', 'A4', 'Límites conjuntos'], ['a5', 'A5', 'Configuración de la fase'], ['a6', 'A6', 'Cambios a mitad de fase']],
    comite: [['c1', 'C1', 'Consolidado: por deporte y por delegación'], ['c3', 'C3', 'Quién falta'], ['c4', 'C4', 'Exportar'], ['c5', 'C5', 'Reporte consolidado']].concat(!TABLERO ? [] : [['c6', 'C6', 'Tablero y membrete', ['Diseño del cambio: el tablero real vive en un dashboard externo, no en este repo.', 'Las cifras son de ejemplo (modelo simple y determinista); solo «Delegaciones Registradas» (33 sin filtros) es real.']]])
  };

  function husOf(code) { return HU.filter(function (h) { return h[1] === code; }); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) { } }

  /* ─── URLs del contenido embebido ─── */
  /* ?p= (pantalla) y ?v= (variante) del rol se reenvían a la maqueta solo en su primera carga; ?preview=1 siempre. */
  var INI = (function () { var q = new URLSearchParams(location.search); return { p: q.get('p'), v: q.get('v'), pv: q.get('preview') === '1' }; })();
  function faseUrl(code) { return ROLES[code].dir + '/fase.html?embed=1' + (INI.pv ? '&preview=1' : ''); }
  function faseInicial(code) {
    var u = faseUrl(code) + (INI.v ? '&v=' + encodeURIComponent(INI.v) : '') + (INI.p ? '#' + INI.p : '');
    INI.p = INI.v = null;
    return u;
  }
  function urlFor(code, kind, id) {
    if (kind === 'fase') return faseUrl(code) + '#' + id;
    if (kind === 'hu') return faseUrl(code) + '&tour=HU-IN-' + id;
    return '#';
  }

  /* ─── Header (nwt-toolbar): a la derecha la campana y el avatar del usuario de la maqueta ─── */
  /* nwt-user-menu no tiene estilos en foundations 4.7.0: el avatar va con nwt-avatar (ver huecos). */
  function headerHtml(role) {
    var ini = role.usuario || role.sesion;
    return '<nwt-toolbar class="hdr-tb">' + (ini ? '<div slot="actions" class="hdr-user">' +
      (role.usuario ? '<nwt-icon class="hdr-bell" value="notification" aria-hidden="true"></nwt-icon>' : '') +
      '<span class="hdr-me" title="' + esc(role.label) + '"><nwt-avatar class="hdr-av" nwt-size="small" nwt-variant="quiet" nwt-theme="primary">' + esc(ini) + '</nwt-avatar>' +
      (role.usuario ? '<nwt-icon class="hdr-chev" value="chevron-down" aria-hidden="true"></nwt-icon>' : '') + '</span></div>' : '') + '</nwt-toolbar>';
  }

  /* «Reiniciar demo»: borra solo las claves del prefijo del demo; el panel ya pidió la confirmación. */
  function resetDemo(confirmado) {
    if (!confirmado && !window.confirm('¿Reiniciar la demo? Se borra lo guardado (rol y avances) y se vuelve al inicio.')) return;
    [sessionStorage, localStorage].forEach(function (store) {
      try {
        for (var i = store.length - 1; i >= 0; i--) {
          var k = store.key(i);
          if (k && k.indexOf(P) === 0) store.removeItem(k);
        }
      } catch (_) { }
    });
    window.location.href = 'index.html';
  }

  var frame = null, compactarFuera = function () { };
  /* Navega la maqueta: kind 'fase' = pantalla (hash), 'hu' = recorrido de la HU. */
  function go(code, kind, id) {
    if (!frame && current.code) render('numerica');
    if (frame) frame.src = urlFor(code, kind, id);
  }

  /* ─── Menú lateral: nwt-sidebar del SDK. Inscripciones → fases, solo icono + label ─── */
  var IC = { grid: 'view-grid', cal: 'calendar', insc: 'file', user: 'user', users: 'avatar', check: 'positive' };
  var CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>';

  /* Fases del proceso; fechas oficiales (PREGUNTAS-PARA-DANIEL.md). done = ya pasó. */
  var FASES = [
    { id: 'intencion-dm', label: 'Intención en deportes y modalidades', done: true, nota: 'Del 01-08-2026 al 30-08-2026' },
    { id: 'numerica', label: 'Numérica', done: false, nota: 'Del 01-03-2027 al 30-03-2027' },
    { id: 'lista-larga', label: 'Lista larga', done: false, ciclo: true, para: 'Paranacionales: del 01-06-2027 al 30-06-2027' },
    { id: 'nominal', label: 'Nominal', done: false, ciclo: true, para: 'Paranacionales: del 01-10-2027 al 30-10-2027' }
  ];
  /* Lista larga y nominal leen su ventana de la configuración del Admin (shared/ciclo.js), no de un texto fijo. */
  function notaDe(f) {
    if (!f.ciclo || !window.InscNumCiclo) return f.nota || '';
    var c = window.InscNumCiclo.cfg(f.id);
    return c.st === 'sin' ? 'Sin configurar' : 'Del ' + dmy(c.abre) + ' al ' + dmy(c.cierra);
  }

  /* Menú global por rol; 'insc' marca dónde cuelga Inscripciones. */
  var MENUS = {
    delegado: [['EVENTOS', [['mis-eventos', 'Mis eventos', 'grid'], 'insc']], ['MI DELEGACIÓN', [['delegacion', 'Mi delegación', 'users']]]],
    admin: [['EVENTOS', [['eventos', 'Eventos', 'grid'], ['calendario', 'Calendario', 'cal'], 'insc']], ['CONSULTA', [['deportistas', 'Consulta deportistas', 'user']]], ['ADMINISTRACIÓN', [['usuarios', 'Usuarios', 'users']]]],
    comite: [['EVENTOS', [['eventos', 'Eventos', 'grid'], ['calendario', 'Calendario', 'cal'], 'insc']], ['CONSULTA', [['deportistas', 'Consulta deportistas', 'user']]]]
  };
  var SB_KEY = P + 'sb-colapsado';

  /* Fuera de Inscripciones los ítems solo dan contexto de SUID (DC-076): sin ruta, el clic no navega. */
  function menusFor(code, cur) {
    var out = [];
    MENUS[code].forEach(function (sec) {
      sec[1].forEach(function (it, i) {
        var m = it !== 'insc' ? { id: it[0], label: it[1], icon: IC[it[2]] } : {
          id: 'insc', label: 'Inscripciones', icon: IC.insc, expanded: true,
          childrens: FASES.map(function (f) { return { id: f.id, label: f.label, icon: f.done ? IC.check : undefined, route: '#' + f.id, active: cur === f.id }; })
        };
        if (i === 0) m.section = sec[0];
        out.push(m);
      });
    });
    return out;
  }
  function menuLabel(id) {
    var l = ''; MENUS[current.code].forEach(function (sec) { sec[1].forEach(function (it) { if (it[0] === id) l = it[1]; }); });
    return l;
  }

  /* Mismo hero que la numérica (fase.html): etapas arriba y la card de la fase debajo. */
  var FASE_TXT = {
    'intencion-dm': 'La delegación declaró en qué deportes y modalidades participará.',
    'lista-larga': 'Inscriba atletas y suplentes hasta el máximo declarado.',
    'nominal': 'El comité organizador define, dentro del cupo oficial, quiénes viajan a los Juegos.'
  };
  var RAIL_LBL = { 'intencion-dm': 'Deportes y modalidades', 'numerica': 'Inscripción numérica' };
  var P2 = function (n) { return (n < 10 ? '0' : '') + n; };
  function dmy(s) { var d = new Date(s); return P2(d.getDate()) + '-' + P2(d.getMonth() + 1) + '-' + d.getFullYear(); }
  /* Misma ventana que lee fase.html (la escribe A5 del admin). */
  // Simular desde el panel suelta el momento que forzaba ?v=, igual que en la pantalla.
  var SUELTO = false;
  function numWin() {
    var c = { abre: '2027-03-01T08:00', cierra: '2027-03-30T23:59', hoy: '2027-03-15T12:00' };
    try { var j = JSON.parse(lsGet('naowee-inscnum-ventana') || 'null'); if (j) { if (j.abre) c.abre = j.abre; if (j.cierra) c.cierra = j.cierra; if ('hoy' in j) c.hoy = j.hoy; c.sin = j.sin === true; } } catch (_) { }
    // El momento que pide ?v= (mapa de flujos) manda sobre lo guardado, igual que en la pantalla.
    var V = !SUELTO && window.InscNumV ? window.InscNumV() : {}, m = V.fase || { abre: 'antes', activa: 'abierta', cerrada: 'cerrada', sin: 'sin' }[V.ventana], a = new Date(c.abre).getTime(), z = new Date(c.cierra).getTime();
    if (V.hoy) c.hoy = V.hoy;
    else if (/^(antes|abierta|cerrada)$/.test(m || '')) c.hoy = new Date(m === 'antes' ? a - 864e5 : m === 'cerrada' ? z + 864e5 : (a + z) / 2).toISOString();
    var n = c.hoy ? new Date(String(c.hoy).length === 10 ? c.hoy + 'T12:00' : c.hoy) : new Date();
    c.st = n < new Date(c.abre) ? 'abre' : (n > new Date(c.cierra) ? 'cerrada' : 'activa');
    // Sin configurar manda salvo que ?v= fuerce un momento.
    if (c.sin && !V.hoy && !/^(antes|abierta|cerrada)$/.test(m || '')) c.st = 'sin';
    if (m === 'sin') c.st = 'sin';
    return c;
  }
  /* Avance que fase.html guarda al pintar la declaración; sin avance real, el simulado de config-demo.js. */
  function avance() {
    var n = parseInt(lsGet('naowee-inscnum-avance'), 10), sim = (window.INSCNUM_CONFIG || {}).avanceSimulado || 0;
    return isNaN(n) || n <= 0 ? sim : Math.min(100, n);
  }
  function railHtml(view) {
    var w = numWin(), vi = -1, back = false;
    var iv = FASES.map(function (f) { return f.id; }).indexOf(view), inum = 1;
    var items = FASES.map(function (f, i) {
      var k = f.done ? 'done' : 'next', sub = notaDe(f);
      if (iv > inum && i <= iv) {
        // En una fase futura se simula que las previas ya cerraron y esa está en curso (DC-025).
        k = i === iv ? 'cur' : 'done';
        sub = i === iv ? 'En curso' : (f.id === 'numerica' ? 'Cerró el ' + dmy(w.cierra) : f.ciclo ? 'Cerró el ' + dmy(window.InscNumCiclo.cfg(f.id).cierra) : sub.replace(/^Hasta el/, 'Cerró el'));
        // Una fase previa sin configurar no tiene fechas que mostrar: no se pinta cerrada con las de ejemplo.
        var sinPrev = i < iv && (f.id === 'numerica' ? w.st === 'sin' : f.ciclo && window.InscNumCiclo && window.InscNumCiclo.cfg(f.id).st === 'sin');
        if (sinPrev) { k = 'next'; sub = 'Sin configurar'; }
      } else if (f.id === 'numerica') {
        k = w.st === 'cerrada' ? 'done' : (w.st === 'abre' || w.st === 'sin' ? 'soon' : 'cur');
        sub = w.st === 'sin' ? 'Sin configurar' : w.st === 'cerrada' ? 'Cerró el ' + dmy(w.cierra) : (w.st === 'abre' ? 'Abre el ' + dmy(w.abre) : 'En curso');
      }
      // En su propia vista, la lista larga sigue su ciclo de vida (shared/ciclo.js).
      if (f.id === 'lista-larga' && view === 'lista-larga' && window.InscNumCiclo) {
        var ll = window.InscNumCiclo.cfg('lista-larga');
        k = ll.st === 'cerrada' ? 'done' : (ll.st === 'antes' || ll.st === 'sin' ? 'soon' : 'cur');
        sub = ll.st === 'sin' ? 'Sin configurar' : ll.st === 'cerrada' ? 'Cerró el ' + dmy(ll.cierra) : (ll.st === 'antes' ? 'Abre el ' + dmy(ll.abre) : 'En curso');
      }
      // La nominal cierra a mano (comité) o sola al pasar la fecha: «Cerrada» es el cierre guardado o la fecha vencida.
      if (f.id === 'nominal' && view === 'nominal' && window.InscNumCiclo) {
        var nm = window.InscNumCiclo.cfg('nominal'), nc = null; try { nc = (JSON.parse(localStorage.getItem('naowee-inscnum-nominal') || 'null') || {}).cerrada; } catch (_) { }
        var vc = (!SUELTO && window.InscNumV ? window.InscNumV() : {}).ciclo; if (vc) nc = vc === 'cerrada' ? { fecha: nm.hoy.slice(8, 10) + '/' + nm.hoy.slice(5, 7) + '/' + nm.hoy.slice(0, 4) } : null;
        if (!vc && !nc && nm.st === 'cerrada') nc = { fecha: nm.cierra.slice(8, 10) + '/' + nm.cierra.slice(5, 7) + '/' + nm.cierra.slice(0, 4) };
        if (nm.st === 'sin') nc = null;
        k = nc ? 'done' : (nm.st === 'antes' || nm.st === 'sin' ? 'soon' : 'cur');
        sub = nc ? 'Cerró el ' + nc.fecha.slice(0, 10).replace(/\//g, '-') : nm.st === 'sin' ? 'Sin configurar' : (nm.st === 'antes' ? 'Abre el ' + dmy(nm.abre) : 'En curso');
      }
      if (f.id === view) { vi = i; back = k === 'done'; }
      return { f: f, i: i, k: k, sub: sub, pct: f.id === 'numerica' && k === 'cur' ? avance() : null };
    });
    return '<nav class="ph-card ph-et" aria-label="Etapas de inscripción"><ol class="ph-rail' + (back ? ' is-back' : '') + '">' + items.map(function (it) {
      var f = it.f, i = it.i, k = it.k, sub = it.sub;
      return '<li class="' + k + (f.id === view ? ' is-view' : '') + (back && i > vi ? ' after' : '') + '"' + (k === 'cur' ? ' aria-current="step"' : '') + '>' +
        '<span class="ph-bar" aria-hidden="true"' + (it.pct !== null ? ' style="--ph-pct:' + it.pct + '%"' : '') + '></span><span class="ph-x"><span class="ph-nd" aria-hidden="true">' + (k === 'done' ? CHECK : i + 1) + '</span>' +
        '<span class="ph-t"><b title="' + esc(RAIL_LBL[f.id] || f.label) + '"><span class="ph-sr">Etapa ' + (i + 1) + ' de ' + FASES.length + ': </span>' + esc(RAIL_LBL[f.id] || f.label) + '</b><span' + (f.para ? ' title="' + esc(f.para) + '"' : '') + '>' + esc(sub) + '</span></span></span></li>';
    }).join('') + '</ol></nav>';
  }
  function faseHero(f) {
    // Al visitarla, una fase futura se simula abierta (DC-025): coincide con la tarjeta de etapas.
    var est = f.done ? ['gr', 'Cerrada'] : ['ok', 'Abierta'];
    return '<div class="ph">' + railHtml(f.id) +
      '<section class="ph-card ph-dc" aria-labelledby="ph-h1"><div class="ph-tt"><h1 id="ph-h1">' + esc(f.label) + '</h1><span class="ph-st ' + est[0] + '">' + est[1] + '</span></div>' +
      '<p>' + esc(FASE_TXT[f.id] || '') + '</p>' +
      '<div class="ph-k"><div class="cz"><span class="ph-kl">' + (f.done ? 'Etapa cerrada' : 'Cierre de la etapa') + '</span><span class="ph-d">' + CAL + esc(notaDe(f)) + (f.para ? ' · ' + esc(f.para) : '') + '</span></div>' +
      '</div></section></div>';
  }

  /* Pantalla de una fase o sección que la demo no cubre: solo su estado y fecha. */
  function stubHtml(id) {
    var f = FASES.filter(function (x) { return x.id === id; })[0];
    if (f) return faseHero(f);
    var label = menuLabel(id);
    var estado = f ? (f.done ? 'Cerrada' : 'Próximamente') : 'Fuera del alcance de la demo';
    return '<section class="nsb-stub"><span class="nsb-stub__eyebrow">' + (f ? 'Inscripciones' : 'SUID') + '</span>' +
      '<h1>' + esc(label) + '</h1><p class="nsb-stub__estado"><b>' + estado + '</b>' + (f ? ' · ' + esc(notaDe(f)) : '') + '</p>' +
      '<p class="nsb-stub__txt">' + (f ? 'Esta fase todavía no tiene pantallas en la demo. Desde aquí se gestionará con los mismos permisos por rol que la numérica.' : 'Esta sección existe en SUID pero no hace parte de esta demo.') + '</p></section>';
  }

  var current = { code: null, view: 'numerica' };

  /* Las etapas van dentro de la columna de contenido de cada pantalla, en el flujo (DC-020, DC-022):
     cada maqueta pone <inscnum-rail> en su header y el shell lo pinta. Shadow DOM aísla shell.css. */
  var CSS_SHELL = null;
  function shellCss() {
    if (CSS_SHELL !== null) return CSS_SHELL;
    var l = document.querySelector('link[href*="shell.css"]'), t = '';
    try { t = [].map.call(l.sheet.cssRules, function (r) { return r.cssText; }).join(''); } catch (_) { return '@import url("' + (l ? l.href : '') + '");'; }
    return (CSS_SHELL = t);
  }
  function pintarRail(el) {
    var sr = el.shadowRoot || el.attachShadow({ mode: 'open' });
    sr.innerHTML = '<style>' + shellCss() + ':host{display:block}*,*::before,*::after{box-sizing:border-box}</style><div class="ph-wrap">' + railHtml('numerica') + '</div>';
  }
  function railEnFrame(fr) {
    var w, d; try { w = fr.contentWindow; d = fr.contentDocument; } catch (_) { return; }
    if (!w || !d || !w.customElements) return;
    w.__inscnumRail = pintarRail;
    // La clase se crea en el contexto del iframe: un custom element debe extender su propio HTMLElement.
    if (!w.customElements.get('inscnum-rail')) w.customElements.define('inscnum-rail', w.Function('return class extends HTMLElement{connectedCallback(){if(window.__inscnumRail)window.__inscnumRail(this)}}')());
    [].forEach.call(d.querySelectorAll('inscnum-rail'), pintarRail);
  }

  function render(view) {
    var code = current.code, role = ROLES[code];
    current.view = view;
    var sub = ''; try { if (view === 'numerica' && frame) sub = frame.contentWindow.location.hash; } catch (_) { }
    // La pestaña del Admin en lista larga y nominal también viaja en la ruta (#lista-larga/configuracion).
    var tab = INI.tab; INI.tab = null; if (tab && view !== 'lista-larga' && view !== 'nominal') tab = null; if (tab) sub = tab;
    reportar(view, sub);
    document.getElementById('nsb').menus = menusFor(code, view);
    // Cada vista vuelve a registrar su simulador local (la lista larga lo hace al montarse).
    window.__inscnumLocalSim = null; try { window.dispatchEvent(new CustomEvent('inscnum-local-sim')); } catch (_) { }
    var page = document.getElementById('page'), stage = document.getElementById('stage');
    page.classList.toggle('page--vista', view !== 'numerica');
    if (view === 'numerica') {
      if (!frame || !stage.contains(frame)) {
        page.classList.add('page--embed');
        stage.innerHTML = '<iframe class="stage-frame" name="maqueta" title="Maqueta de ' + esc(role.label) + '"></iframe>';
        frame = stage.querySelector('iframe');
        frame.src = faseInicial(code);
        var fr = frame; fr.addEventListener('load', function () {
          railEnFrame(fr);
          // Los clics dentro de la maqueta no llegan al documento del shell.
          try { fr.contentDocument.addEventListener('click', function (e) { compactarFuera(e); }, true); } catch (_) { }
          // La pantalla de la fase también viaja en la ruta (#numerica/a5) para sobrevivir al refresco.
          try { var w = fr.contentWindow; reportar('numerica', w.location.hash); w.addEventListener('hashchange', function () { if (current.view === 'numerica') reportar('numerica', w.location.hash); }); } catch (_) { }
        });
      }
      /* Una sola tarjeta de etapas, del mismo tamaño en todos los roles y fases. */
      railEnFrame(frame);
    } else if (view === 'lista-larga' && window.InscNumLL) {
      frame = null;
      page.classList.remove('page--embed');
      stage.innerHTML = '<div class="ph-wrap"><div class="ph-m ph-m--top">' + railHtml(view) + '</div><div class="ph-m"><div class="ll-root"></div></div></div>';
      window.InscNumLL.mount(stage.querySelector('.ll-root'), code, { tab: tab });
      /* ?v=ll:<acción> abre la lista larga con esa acción ya hecha (mapa de flujos). */
      var llv = INI.v && /(?:^|,)ll:([\w-]+)/.exec(INI.v); INI.v = null;
      var llb = llv && stage.querySelector('[data-act="' + llv[1] + '"]'); if (llb) llb.click();
    } else if (view === 'nominal' && window.InscNumNom) {
      frame = null;
      page.classList.remove('page--embed');
      stage.innerHTML = '<div class="ph-wrap"><div class="ph-m ph-m--top">' + railHtml(view) + '</div><div class="ph-m"><div class="nm-root"></div></div></div>';
      window.InscNumNom.mount(stage.querySelector('.nm-root'), code, { tab: tab });
    } else {
      frame = null;
      page.classList.remove('page--embed');
      stage.innerHTML = '<div class="ph-wrap"><div class="ph-m">' + stubHtml(view) + '</div></div>';
    }
  }
  function reportar(view, sub) {
    var h = '#' + view + (sub && sub.length > 1 ? '/' + sub.replace(/^#/, '') : '');
    try { history.replaceState(null, '', h); } catch (_) { }
    // Dentro del marco, la vista viaja como «demo-ruta»: al cambiar de rol se abre la misma (DC-097).
    if (window.parent !== window) { try { parent.postMessage({ type: 'demo-ruta', hash: h }, '*'); } catch (_) { } }
  }

  /* El nwt-sidebar se crea una sola vez (el logo va en su slot); cada vista solo cambia sus menús.
     Colapso, riel en angosto y su memoria los decide el SDK; la clave lleva el prefijo para que «Reiniciar demo» la borre. */
  function bootSidebar() {
    var shell = document.querySelector('.shell');
    var aside = document.createElement('nwt-sidebar');
    aside.id = 'nsb'; aside.className = 'nsb';
    // Bajo el breakpoint del SDK (1024) arranca compacto y no guarda el colapso: si lo guardara,
    // abrirlo en angosto dejaría expandido el escritorio.
    var angosto = window.matchMedia ? window.matchMedia('(max-width: 1023px)') : null;
    if (angosto && angosto.matches) aside.defaultCollapsed = true; else aside.persistKey = SB_KEY;
    if (angosto && angosto.addEventListener) angosto.addEventListener('change', function (e) {
      aside.persistKey = e.matches ? undefined : SB_KEY;
      aside.setCollapsed(e.matches || lsGet(SB_KEY) === 'true');
    });
    // En angosto, tocar fuera del menú expandido lo vuelve a compactar.
    compactarFuera = function (e) {
      if (angosto && angosto.matches && !aside.contains(e.target) && !aside.classList.contains('nwt-sidebar--collapsed')) aside.setCollapsed(true);
    };
    document.addEventListener('click', compactarFuera, true);
    aside.innerHTML = '<img src="shared/logos/juegos-nacionales.png" alt="XXIII Juegos Deportivos Nacionales y VII Juegos Paranacionales" class="nsb-logo">';
    shell.insertBefore(aside, shell.firstChild);
    aside.addEventListener('nwtMenuClick', function (e) {
      var id = e.detail && e.detail.id;
      if (!FASES.some(function (f) { return f.id === id; })) return;
      render(id);
      if (angosto && angosto.matches) aside.setCollapsed(true);
    });
    document.addEventListener('nwtLogout', function () { window.location.href = 'index.html'; });
  }

  /* Si la numérica (en otra pestaña) cambia el avance, la barra en curso se repinta al momento. */
  /* Al simular el ciclo en la misma pestaña solo se repinta la barra de etapas, sin remontar la vista. */
  window.addEventListener('message', function (e) { if (e.data && e.data.type === 'inscnum-ciclo-sim') { SUELTO = true; try { window.dispatchEvent(new CustomEvent('inscnum-ciclo')); } catch (_) { } } });
  window.addEventListener('inscnum-ciclo', function () {
    SUELTO = true;
    var r = document.querySelector('#stage .ph-m--top:not(.ll-demo-top)'); if (r && current.view) r.innerHTML = railHtml(current.view);
  });
  window.addEventListener('storage', function (e) { if ((e.key === 'naowee-inscnum-avance' || e.key === 'naowee-inscnum-ventana' || e.key === 'naowee-inscnum-ll-ventana' || e.key === 'naowee-inscnum-nom-ventana' || e.key === 'naowee-inscnum-nominal') && current.code) render(current.view); });

  function bootRole(code) {
    var role = ROLES[code];
    if (!role) { window.location.href = 'index.html'; return; }
    lsSet(ROL_KEY, code);
    current.code = code;

    document.getElementById('topHeader').innerHTML = headerHtml(role);
    bootSidebar();
    var ruta = location.hash.replace('#', '').split('/'), start = ruta[0];
    if (start === 'numerica' && ruta[1] && !INI.p) INI.p = ruta[1];
    if ((start === 'lista-larga' || start === 'nominal') && ruta[1]) INI.tab = ruta[1];
    var valid = FASES.some(function (f) { return f.id === start; });
    render(valid ? start : 'numerica');
  }

  window.InscNum = {
    ROLES: ROLES, ORDER: ORDER, HU: HU, FASE: FASE,
    huVisible: function (n) { return TABLERO || HU_TABLERO.indexOf(String(n)) < 0; }, tablero: TABLERO,
    husOf: husOf, bootRole: bootRole, go: go, ruta: function (sub) { if (current.view) reportar(current.view, sub); }, resetDemo: resetDemo, esc: esc,
    lastRole: function () { var r = lsGet(ROL_KEY); return ROLES[r] ? r : null; },
    keys: { rol: ROL_KEY }
  };
})();
