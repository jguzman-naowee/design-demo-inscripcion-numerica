/* Sobreestimación: % global que el Admin fija antes de abrir la fase. Sube atletas y suplentes con
   redondeo normal (.5 sube, retro de López 15-dic); los mínimos no. En la nominal vuelve el cupo oficial. */
window.InscNumSobre = (function () {
  var KEY = 'naowee-inscnum-sobreestimacion';
  var DEF = (window.INSCNUM_CONFIG && window.INSCNUM_CONFIG.sobreestimacion) != null ? window.INSCNUM_CONFIG.sobreestimacion : 40;
  /* Sin configurar: el % no cuenta hasta que el Admin lo guarde en ese estado (pct:true en la ventana). */
  function sinDefinir() { try { var w = JSON.parse(localStorage.getItem('naowee-inscnum-ventana') || 'null'); return !!w && w.sin === true && w.pct !== true; } catch (_) { return false; } }
  function pct() {
    if (sinDefinir()) return 0;
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && typeof v.pct === 'number' && v.pct >= 0 && v.pct <= 100) return Math.round(v.pct); } catch (_) {}
    return DEF;
  }
  function set(p) { try { localStorage.setItem(KEY, JSON.stringify({ pct: p })); } catch (_) {} }
  function reset() { try { localStorage.removeItem(KEY); } catch (_) {} }
  // Enteros antes de dividir (sin coma flotante): 18 → 25, 4 → 6.
  function max(c) { return typeof c === 'number' && isFinite(c) ? Math.floor((c * (100 + pct()) + 50) / 100) : c; }
  return { KEY: KEY, DEF: DEF, pct: pct, set: set, reset: reset, max: max };
})();
