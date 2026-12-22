/* Pestañas de fase (lista larga y nominal) y «Configuración de la fase» del Admin: misma ventana de registro que A5
   de la numérica, más lo heredado de las fases anteriores en solo lectura. La montan lista-larga.js y nominal.js. */
window.InscNumVentana = (function () {
  'use strict';
  var CI = window.InscNumCiclo;
  var ED = {}; // borrador por fase mientras se edita: { ao, ho, ac, hc }
  var TXT = {
    'lista-larga': { t: 'lista larga', reg: 'Inscripción de las delegaciones' },
    'nominal': { t: 'inscripción nominal', reg: 'Promoción del comité organizador' }
  };
  var PREV = { 'lista-larga': ['numerica'], 'nominal': ['numerica', 'lista-larga'] };
  var PILL = { sin: 'neutral', antes: 'informative', abierta: 'positive', cerrada: 'neutral' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function dmy(s) { return s.slice(8, 10) + '-' + s.slice(5, 7) + '-' + s.slice(0, 4); }
  function fh(s) { return dmy(s) + ' · ' + s.slice(11); }
  function btn(v, tx, a) { return '<nwt-button nwt-variant="' + v + '" nwt-size="medium"' + (a || '') + '>' + tx + '</nwt-button>'; }
  function badge(th, tx) { return '<nwt-badge nwt-size="medium" nwt-variant="quiet" nwt-theme="' + th + '">' + tx + '</nwt-badge>'; }

  /* En la nominal, «Cerrada» también es el cierre manual del comité guardado en su estado. */
  function estado(f) {
    var c = CI.cfg(f);
    if (f === 'nominal' && c.st !== 'sin') {
      try { var n = (JSON.parse(localStorage.getItem('naowee-inscnum-nominal') || 'null') || {}).cerrada; if (n) { c.st = 'cerrada'; c.label = 'Cerrada'; c.cerro = n.fecha || ''; } } catch (_) { }
    }
    return c;
  }
  function editable(c) { return c.st === 'sin' || c.st === 'antes'; }

  var TAB = { del: 'Delegaciones', cambios: 'Cambios de delegación', config: 'Configuración de la fase' };
  /* `ids` lo decide cada fase según el rol; sin él quedan las dos pestañas del Admin (nominal). */
  function tabs(f, cur, ids) {
    ids = ids || ['del', 'config'];
    return '<nwt-tabs class="vt-tabs" data-vt-tabs="' + f + '" data-tabs="' + ids.join(' ') + '" data-tab="' + (ids.indexOf(cur) >= 0 ? cur : 'del') + '" aria-label="Secciones de la fase"></nwt-tabs>';
  }

  function campo(f, id, lbl, type, val, dis) {
    return '<label class="ll-f"><span>' + lbl + '</span><input type="' + type + '" data-vt-in="' + id + '" value="' + esc(val) + '"' + (dis ? ' disabled' : '') + '></label>';
  }

  function html(f) {
    var c = estado(f), x = TXT[f], ed = editable(c), sin = c.st === 'sin';
    if (!ed) delete ED[f];
    if (sin && !ED[f]) ED[f] = { ao: '', ho: '', ac: '', hc: '' };
    var d = ED[f], v = d || { ao: c.abre.slice(0, 10), ho: c.abre.slice(11), ac: c.cierra.slice(0, 10), hc: c.cierra.slice(11) };
    var acts = !ed ? '' : d ? (sin ? '' : btn('quiet', 'Cancelar', ' data-vt-act="cancelar"')) + btn('loud', 'Guardar', ' data-vt-act="guardar" disabled')
      : btn('quiet', 'Editar', ' data-vt-act="editar"');
    var nota = sin ? 'Define la apertura y el cierre. ' + orden(f) : c.st === 'antes' ? 'Se edita solo hasta la apertura. ' + orden(f)
      : c.st === 'abierta' ? 'La fase ya abrió: fechas fijas.' : 'La fase cerró: fechas fijas.';
    var h = '<div class="vt" data-vt="' + f + '"><div class="vt-col">' +
      '<section class="ll-card" aria-labelledby="vt-h-' + f + '"><div class="ll-bar"><h2 id="vt-h-' + f + '">Ventana de registro de la ' + x.t + '</h2><div class="ll-acts">' + acts + '</div></div>' +
      '<p class="vt-nota">' + esc(nota) + '</p>' +
      '<div class="ll-grid">' + campo(f, 'ao', 'Apertura (fecha)', 'date', v.ao, !d) + campo(f, 'ho', 'Apertura (hora)', 'time', v.ho, !d) +
      campo(f, 'ac', 'Cierre (fecha)', 'date', v.ac, !d) + campo(f, 'hc', 'Cierre (hora)', 'time', v.hc, !d) + '</div>' +
      '<p class="vt-err" role="alert" hidden></p></section>' + heredado(f) + (f === 'lista-larga' ? base2023() : '') + '</div>' +
      '<div class="vt-col vt-col--side"><section class="ll-card" aria-labelledby="vt-e-' + f + '"><div class="ll-bar"><h2 id="vt-e-' + f + '">Estado de la fase</h2>' + badge(PILL[c.st], c.label) + '</div>' +
      '<nwt-timeline class="vt-et" data-props="' + esc(JSON.stringify({ items: etapas(f, c) })) + '"></nwt-timeline>' +
      (f === 'nominal' ? '<p class="vt-nota">El cierre lo hace el comité organizador a mano, o la fase cierra sola al llegar la fecha de cierre.</p>' : '') +
      '</section></div></div>';
    return h;
  }
  function orden(f) {
    var i = ['numerica', 'lista-larga', 'nominal'].indexOf(f), p = i > 0 ? ['numerica', 'lista-larga'][i - 1] : null, n = f === 'lista-larga' ? 'nominal' : null;
    return 'Abre después del cierre de ' + CI.nombre(p) + ' (' + dmy(CI.cfg(p).cierra) + ')' + (n ? ' y cierra antes de que abra ' + CI.nombre(n) + ' (' + dmy(CI.cfg(n).abre) + ').' : '.');
  }
  /* DC-216: etapas con su tiempo; la edición termina en la apertura. */
  function etapas(f, c) {
    var i = { abierta: 1, cerrada: 2 }[c.st] || 0, sd = c.st === 'sin', th = { 0: 'informative', 1: 'positive', 2: 'neutral' }[i];
    var L = [['Edición de la configuración', sd ? 'Hasta la apertura, sin definir' : (i > 0 ? 'Terminó el ' : 'Hasta el ') + fh(c.abre)],
      [TXT[f].reg, sd ? 'Hasta el cierre, sin definir' : c.cerro ? 'Terminó el ' + c.cerro.replace(/\//g, '-') : (i > 1 ? 'Terminó el ' : 'Hasta el ') + fh(c.cierra)],
      ['Cierre', f === 'nominal' ? 'La lista de quienes viajan queda en firme.' : 'Lo inscrito queda en firme, salvo los casos en revisión.']];
    return L.map(function (x, k) { var t = { title: x[0] + (k === i && !sd ? ' · ahora' : ''), subtitle: x[1] }; if (k === i && !sd) t.nwtTheme = th; return t; });
  }
  /* Lo heredado se ve aquí pero se cambia en su propia fase. */
  function heredado(f) {
    var S = window.InscNumSobre, pct = S ? S.pct() : 40, filas = PREV[f].map(function (p) {
      var c = CI.cfg(p);
      return fila('Ventana de ' + CI.nombre(p), c.st === 'sin' ? 'Sin configurar' : 'Del ' + fh(c.abre) + ' al ' + fh(c.cierra), c.label);
    });
    filas.push(f === 'lista-larga'
      ? fila('Sobreestimación del cupo', pct + ' %: cada delegación inscribe hasta su máximo declarado (un cupo de 10 deja hasta ' + (S ? S.max(10) : 14) + ').', 'Fijado en la numérica')
      : fila('Sobreestimación del cupo', 'No aplica: vuelve el cupo oficial. En la lista larga rigió el ' + pct + ' %.', 'Cupo oficial'));
    return '<section class="ll-card" aria-labelledby="vt-r-' + f + '"><div class="ll-bar"><h2 id="vt-r-' + f + '">Heredado de las fases anteriores</h2>' + badge('neutral', 'Solo lectura') + '</div>' +
      '<p class="vt-nota">Se configura en su propia fase; aquí se muestra para tener a la vista todo lo que rige.</p><dl class="vt-dl">' + filas.join('') + '</dl></section>';
  }
  /* La base ya viene cargada (D2): la tarjeta informa, sin acción de carga. */
  function base2023() {
    var B = (window.InscNumCambios || {}).INFO; if (!B) return '';
    return '<section class="ll-card" aria-labelledby="vt-b23"><div class="ll-bar"><h2 id="vt-b23">Base 2023</h2>' + badge('neutral', 'Solo lectura') + '</div>' +
      '<p class="vt-nota">Con esta base se detecta a quien compitió por otra delegación en 2023.</p><dl class="vt-dl">' +
      fila('Registros', String(B.registros).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' deportistas', B.evento) +
      fila('Recibida el', B.recibida.replace(/\//g, '-'), 'Origen: ' + B.origen) +
      fila('Cruce', 'Cruce por número de documento', 'Al inscribir uno a uno o por archivo') + '</dl></section>';
  }
  function fila(t, v, n) { return '<div><dt>' + esc(t) + '</dt><dd><span>' + esc(v) + '</span>' + (n ? '<small>' + esc(n) + '</small>' : '') + '</dd></div>'; }

  /* Conecta lo que es propiedad (items de nwt-tabs y nwt-timeline) y revalida el borrador. */
  function wire(root) {
    if (!root) return;
    [].forEach.call(root.querySelectorAll('nwt-tabs[data-vt-tabs]'), function (t) {
      var ids = t.getAttribute('data-tabs').split(' ');
      var set = function () { t.items = ids.map(function (i) { return { id: i, label: TAB[i], value: i }; }); t.value = t.getAttribute('data-tab'); };
      if (window.customElements && !customElements.get('nwt-tabs')) customElements.whenDefined('nwt-tabs').then(set); else set();
      if (t._vt) return; t._vt = 1;
      t.addEventListener('nwtChange', function (e) {
        var v = e.detail && (e.detail.value || e.detail); if (ids.indexOf(v) < 0) return;
        if (v === t.getAttribute('data-tab')) return;
        try { window.dispatchEvent(new CustomEvent('inscnum-fase-tab', { detail: { fase: t.getAttribute('data-vt-tabs'), tab: v } })); } catch (_) { }
      });
    });
    [].forEach.call(root.querySelectorAll('.vt-et[data-props]'), function (h) {
      var o = JSON.parse(h.getAttribute('data-props')), set = function () { Object.keys(o).forEach(function (k) { h[k] = o[k]; }); };
      if (window.customElements && !customElements.get('nwt-timeline')) customElements.whenDefined('nwt-timeline').then(set); else set();
    });
    [].forEach.call(root.querySelectorAll('.vt[data-vt]'), validarUI);
  }
  function leer(el) { var o = {}; [].forEach.call(el.querySelectorAll('[data-vt-in]'), function (i) { o[i.getAttribute('data-vt-in')] = i.value; }); return o; }
  function validarUI(el) {
    var f = el.getAttribute('data-vt'), d = ED[f]; if (!d) return '';
    var v = leer(el), ab = v.ao && v.ho ? v.ao + 'T' + v.ho : '', ci = v.ac && v.hc ? v.ac + 'T' + v.hc : '';
    var vacio = !v.ao && !v.ho && !v.ac && !v.hc, msg = CI.validar(f, ab, ci), e = el.querySelector('.vt-err'), g = el.querySelector('[data-vt-act="guardar"]');
    if (e) { e.textContent = vacio ? '' : msg; e.hidden = vacio || !msg; }
    if (g) g.disabled = !!msg;
    return msg;
  }
  function repintar(f) {
    try { window.dispatchEvent(new CustomEvent('inscnum-ventana', { detail: { fase: f } })); } catch (_) { }
  }
  document.addEventListener('input', function (e) {
    var i = e.target.closest && e.target.closest('[data-vt-in]'); if (!i) return;
    var el = i.closest('.vt'), f = el.getAttribute('data-vt'); if (!ED[f]) return;
    ED[f][i.getAttribute('data-vt-in')] = i.value; validarUI(el);
  });
  document.addEventListener('change', function (e) { var i = e.target.closest && e.target.closest('[data-vt-in]'); if (i) validarUI(i.closest('.vt')); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vt-act]'); if (!b) return;
    var el = b.closest('.vt'), f = el.getAttribute('data-vt'), a = b.getAttribute('data-vt-act'), c = CI.cfg(f);
    if (a === 'editar') { ED[f] = { ao: c.abre.slice(0, 10), ho: c.abre.slice(11), ac: c.cierra.slice(0, 10), hc: c.cierra.slice(11) }; repintar(f); }
    else if (a === 'cancelar') { delete ED[f]; repintar(f); }
    else if (a === 'guardar') {
      if (b.disabled || validarUI(el)) return;
      var v = leer(el);
      if (!CI.guardar(f, v.ao + 'T' + v.ho, v.ac + 'T' + v.hc)) return;
      delete ED[f];
      try { window.dispatchEvent(new CustomEvent('inscnum-ciclo')); } catch (_) { }
      repintar(f);
      toast('Ventana guardada: las delegaciones ya la ven.');
    }
  });
  /* Simular otro momento del ciclo descarta el borrador. */
  window.addEventListener('inscnum-ciclo', function () { ED = {}; });
  function toast(m) {
    var t = document.createElement('nwt-toast'); t.setAttribute('role', 'status'); t.setAttribute('nwt-theme', 'positive'); t.message = m; document.body.appendChild(t);
    requestAnimationFrame(function () { t.visible = true; });
    t.addEventListener('nwtClose', function () { t.remove(); });
    setTimeout(function () { t.visible = false; setTimeout(function () { t.remove(); }, 400); }, 4000);
  }
  return { tabs: tabs, html: html, wire: wire };
})();
