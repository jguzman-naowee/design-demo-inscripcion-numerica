/* Ciclo de vida de cada fase (Sin configurar · Aún no abre · Abierta · Cerrada): fechas propias y un «hoy» simulado.
   Sin configurar: lo heredado de la fase anterior ya está; lo propio de la fase arranca en cero.
   La numérica usa la misma clave que escribe A5 del admin; las demás fases, la suya. */
window.InscNumCiclo = (function () {
  'use strict';
  var DEF = {
    'numerica': { datos: ['naowee-inscnum-declaracion', 'naowee-inscnum-decl-resumen', 'naowee-inscnum-avance', 'naowee-inscnum-sobreestimacion'], k: 'naowee-inscnum-ventana', abre: '2027-03-01T08:00', cierra: '2027-03-30T23:59', hoy: '2027-03-15T12:00' },
    'lista-larga': { datos: ['naowee-inscnum-lista-larga', 'naowee-inscnum-lista-larga-src', 'naowee-inscnum-cambios'], k: 'naowee-inscnum-ll-ventana', abre: '2027-05-01T08:00', cierra: '2027-05-30T23:59', hoy: '2027-05-15T12:00' },
    'nominal': { datos: ['naowee-inscnum-nominal'], k: 'naowee-inscnum-nom-ventana', abre: '2027-09-01T08:00', cierra: '2027-09-30T23:59', hoy: '2027-09-15T12:00' }
  };
  var ST = { sin: 'Sin configurar', antes: 'Aún no abre', abierta: 'Abierta', cerrada: 'Cerrada' };
  /* ?v=ciclo:<momento> (mapa de flujos) fuerza en memoria el momento de la fase que se ve (#lista-larga, #nominal);
     así la pantalla y el stepper dicen lo mismo. Simular desde el panel lo suelta. En la nominal, Cerrada es manual. */
  var FZ = {};
  (function () {
    var v = window.InscNumV ? window.InscNumV() : {}, f = location.hash.slice(1).split('/')[0], m = v.ciclo || '';
    if (!DEF[f] || !/^(sin|antes|abierta|lista|cerrada)$/.test(m)) return;
    FZ[f] = m === 'sin' ? 'sin' : f === 'nominal' ? (m === 'antes' ? 'antes' : 'abierta') : (m === 'lista' ? 'abierta' : m);
  })();
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function loc(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function cfg(f) {
    var d = DEF[f], c = { fase: f, abre: d.abre, cierra: d.cierra, hoy: d.hoy }, sin = false;
    try { var j = JSON.parse(localStorage.getItem(d.k) || 'null'); if (j) { sin = j.sin === true; if (j.abre && j.cierra) { c.abre = j.abre; c.cierra = j.cierra; if ('hoy' in j) c.hoy = j.hoy; } } } catch (_) { }
    // abre/cierra conservan las últimas fechas para volver a ellas; con sin, la vista no las muestra.
    if (FZ[f]) sin = FZ[f] === 'sin';
    if (sin) { c.st = 'sin'; c.sin = true; c.label = ST.sin; return c; }
    if (FZ[f]) c.hoy = FZ[f] === 'abierta' && d.hoy > c.abre && d.hoy < c.cierra ? d.hoy : momento(c, FZ[f]);
    if (c.hoy && c.hoy.length === 10) c.hoy += 'T12:00';
    var n = c.hoy || loc(new Date());
    c.st = n < c.abre ? 'antes' : n > c.cierra ? 'cerrada' : 'abierta';
    c.label = ST[c.st];
    return c;
  }
  /* Simular un momento: el día antes de abrir, la mitad de la ventana o el día después del cierre. */
  function momento(c, st) {
    var a = new Date(c.abre).getTime(), z = new Date(c.cierra).getTime();
    return loc(new Date(st === 'antes' ? a - 864e5 : st === 'cerrada' ? z + 864e5 : (a + z) / 2));
  }
  /* Cada cambio de ciclo reinicia: se borra lo guardado de la fase y de las siguientes, y las
     fechas vuelven a las de ejemplo. Único escritor del momento para los tres roles. */
  var ORDEN = ['numerica', 'lista-larga', 'nominal'];
  function reiniciar(f) {
    ORDEN.slice(ORDEN.indexOf(f)).forEach(function (x) { DEF[x].datos.forEach(function (k) { try { localStorage.removeItem(k); } catch (_) { } }); });
  }
  function simular(f, st) {
    delete FZ[f]; reiniciar(f);
    var d = DEF[f], o = { abre: d.abre, cierra: d.cierra, hoy: st === 'antes' || st === 'cerrada' ? momento(d, st) : d.hoy };
    if (st === 'sin') o.sin = true;
    try { localStorage.setItem(DEF[f].k, JSON.stringify(o)); } catch (_) { }
  }
  /* Fases en orden (9-dic): cada una abre después de que cierra la anterior y cierra antes de que abra la siguiente. */
  var NOM = { 'numerica': 'la inscripción numérica', 'lista-larga': 'la lista larga', 'nominal': 'la inscripción nominal' };
  var T = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/;
  function validar(f, abre, cierra) {
    if (!T.test(abre || '')) return 'Ingresa la fecha y la hora de apertura.';
    if (!T.test(cierra || '')) return 'Ingresa la fecha y la hora de cierre.';
    if (cierra <= abre) return 'El cierre debe ser posterior a la apertura.';
    var i = ORDEN.indexOf(f), p = ORDEN[i - 1], n = ORDEN[i + 1], c;
    if (p && abre <= (c = cfg(p)).cierra) return 'La apertura debe ser posterior al cierre de ' + NOM[p] + ' (' + dmy(c.cierra) + ' a las ' + c.cierra.slice(11) + '): cada fase abre cuando cierra la anterior.';
    if (n && cierra >= (c = cfg(n)).abre) return 'El cierre debe ser anterior a la apertura de ' + NOM[n] + ' (' + dmy(c.abre) + ' a las ' + c.abre.slice(11) + '): cada fase cierra antes de que abra la siguiente.';
    return '';
  }
  /* Guardar fechas a mano no reinicia la fase: sale de «Sin configurar» y queda en «Aún no abre». */
  function guardar(f, abre, cierra) {
    if (validar(f, abre, cierra)) return false;
    delete FZ[f];
    try { localStorage.setItem(DEF[f].k, JSON.stringify({ abre: abre, cierra: cierra, hoy: momento({ abre: abre, cierra: cierra }, 'antes') })); return true; } catch (_) { return false; }
  }
  function dmy(s) { return s.slice(8, 10) + '-' + s.slice(5, 7) + '-' + s.slice(0, 4); }
  function dias(desde, hasta) { return Math.round((new Date(hasta.slice(0, 10)) - new Date(desde.slice(0, 10))) / 864e5); }
  /* Grupo de «Simular» con el mismo nombre y opciones en todos los roles. */
  function grupo(f, det) {
    return { attr: 'ciclo', label: 'Ciclo de vida de la fase', cur: cfg(f).st,
      opts: [['sin', ST.sin, det.sin || 'Lo heredado de la fase anterior ya está; lo propio de la fase arranca en cero.'], ['antes', ST.antes, det.antes], ['abierta', ST.abierta, det.abierta], ['cerrada', ST.cerrada, det.cerrada]] };
  }
  return { cfg: cfg, simular: simular, validar: validar, guardar: guardar, nombre: function (f) { return NOM[f]; }, reiniciar: reiniciar, forzado: function (f) { return FZ[f] || null; }, dmy: dmy, dias: dias, grupo: grupo, key: function (f) { return DEF[f].k; } };
})();
