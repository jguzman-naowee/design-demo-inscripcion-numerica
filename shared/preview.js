/* Variante por URL (?v=clave:valor,clave:valor) y modo miniatura del mapa de flujos (?preview=1).
   En preview la ventana escribe en memoria: las miniaturas no se pisan entre sí ni tocan la demo real.
   Va antes que cualquier otro script de la página. */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  window.InscNumV = function () {
    var o = {};
    (q.get('v') || '').split(',').forEach(function (p) { var i = p.indexOf(':'); if (i > 0) o[p.slice(0, i)] = p.slice(i + 1); });
    return o;
  };
  window.InscNumPreview = q.get('preview') === '1';
  if (!window.InscNumPreview) return;

  document.documentElement.classList.add('is-preview');
  /* Sin animaciones: la miniatura queda en su estado final y no gasta el hilo que comparte con el marco. */
  var st = document.createElement('style');
  st.textContent = '.is-preview *,.is-preview *::before,.is-preview *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}';
  (document.head || document.documentElement).appendChild(st);
  var S = Storage.prototype, get = S.getItem, mem = { l: {}, s: {} }, fuera = { l: {}, s: {} };
  function m(st) { return st === window.localStorage ? 'l' : 's'; }
  S.getItem = function (k) {
    var t = m(this);
    if (Object.prototype.hasOwnProperty.call(mem[t], k)) return mem[t][k];
    return fuera[t][k] ? null : get.call(this, k);
  };
  S.setItem = function (k, v) { var t = m(this); mem[t][k] = String(v); delete fuera[t][k]; };
  S.removeItem = function (k) { var t = m(this); delete mem[t][k]; fuera[t][k] = 1; };
  S.clear = function () { var t = m(this); mem[t] = {}; for (var i = 0; i < this.length; i++) fuera[t][this.key(i)] = 1; };
  /* Lo que escriba la demo real en otra pestaña no mueve la miniatura. */
  window.addEventListener('storage', function (e) { e.stopImmediatePropagation(); }, true);
})();
