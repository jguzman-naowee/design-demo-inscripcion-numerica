/* Nivel del cupo por deporte (correo de Daniel, 2-dic-2026): el Admin decide si el cupo se asigna por deporte,
   modalidad o prueba. Los datos fuente siguen por modalidad; aquí se derivan las unidades de cupo que leen
   los tres roles. Se carga después de datos-inscnum, datos-consolidado, pruebas-catalogo y limites-conjuntos. */
(function () {
  var D = window.INSCNUM_DATA; if (!D || !D.reglas || window.InscNumNivel) return;
  var C = window.INSCNUM_CONSOLIDADO || null, PR = window.INSCNUM_PRUEBAS || {}, LC = window.INSCNUM_LC || {};
  var KEY = 'naowee-inscnum-nivel-cupo', FIRMA = 'naowee-inscnum-datos-firma';
  // Canotaje (Slalom y Kayak Cross) comparte cupo; Vela y Porrismo lo asignan por prueba.
  var DEF = { 'Canotaje': 'deporte', 'Vela': 'prueba', 'Porrismo (exhibición)': 'prueba' };
  var NIV = ['deporte', 'modalidad', 'prueba'];
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) { } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (_) { } }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function slug(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  var SRC = {
    reglas: copia(D.reglas), mapa: copia(D.mapaNombres), atl: copia(D.atlantico || []), grupo: {},
    filas: C ? copia(C.filas) : null, comb: C ? copia(C.combinaciones) : null, claves: C && C.conjunto ? C.conjunto.claves.slice() : null
  };
  (D.reglasGrupo || []).forEach(function (g) { SRC.grupo[g.id] = g; });
  var RS = {}; SRC.reglas.forEach(function (r) { RS[r.id] = r; });

  function guardado() { try { return JSON.parse(lsGet(KEY) || '{}') || {}; } catch (_) { return {}; } }
  function nivel(dep) { var o = guardado(); return NIV.indexOf(o[dep]) >= 0 ? o[dep] : DEF[dep] || 'modalidad'; }
  // Modalidades en el orden de la hoja de reglas (Slalom antes que Kayak Cross), no en el alfabético del mapa.
  function pos(m) { var i = SRC.reglas.findIndex(function (r) { return idsDe(m).indexOf(r.id) >= 0; }); return i < 0 ? 1e9 : i; }
  function modsDe(dep) { return SRC.mapa.filter(function (m) { return m.deporte === dep; }).sort(function (a, b) { return pos(a) - pos(b); }); }
  function deportes() { var l = []; SRC.mapa.forEach(function (m) { if (l.indexOf(m.deporte) < 0) l.push(m.deporte); }); return l; }
  function idsDe(m) { return m.reglaIds && m.reglaIds.length ? m.reglaIds : m.reglaId ? [m.reglaId] : []; }
  function lista(l) { return l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0] || ''; }
  function gen(r, sx) { return sx === 'Hombres' ? r.generos.H || r.generos.X : sx === 'Mujeres' ? r.generos.M || r.generos.X : r.generos.X; }
  function cupoIgual(rs, f) { var a = rs.map(function (r) { return JSON.stringify([r[f].atletas, r[f].suplentes]); }); return a.every(function (x) { return x === a[0]; }) ? rs[0][f] : null; }
  function vacio() { return { atletas: 0, suplentes: 0, nota: null }; }

  /* En una prueba mixta con un solo género en la hoja, el otro toma el límite conjunto como cupo (D19).
     Sin suplentes en la hoja ni en el límite conjunto queda «sin suplentes»: no existe «sin tope». */
  function deMixta(r) {
    var l = LC[r.id]; if (!r.generos.X || !l || !l.a) return r;
    ['masc', 'fem'].forEach(function (f, i) { var o = r[i ? 'masc' : 'fem']; if (r[f].atletas == null) r[f] = { atletas: l.a, suplentes: l.s != null ? l.s : o.suplentes, nota: null }; });
    ['masc', 'fem'].forEach(function (f) {
      if (r[f].suplentes == null) r[f] = l.s != null ? { atletas: r[f].atletas, suplentes: l.s, nota: r[f].nota } : { atletas: r[f].atletas, suplentes: 0, nota: r[f].nota, sinSuplentes: true };
    });
    return r;
  }
  /* Unidades de cupo de una modalidad (o del deporte entero): etiqueta y regla. Sin cupo oficial quedan «por asignar». */
  function unidades(dep, mod) {
    var n = nivel(dep), ms = modsDe(dep);
    if (n === 'deporte' && ms.length > 1) {
      var rs = [], pr = [], etq = ms.length <= 3 ? lista(ms.map(function (m) { return m.modalidad; })) : 'Todas las modalidades';
      ms.forEach(function (m) { idsDe(m).forEach(function (i) { if (RS[i]) rs.push(RS[i]); }); (PR[dep + '|' + m.modalidad] || []).forEach(function (p) { pr.push([p[0] === m.modalidad ? p[0] : m.modalidad + ' - ' + p[0], p[1]]); }); });
      var h = cupoIgual(rs, 'masc'), f = cupoIgual(rs, 'fem'), x = rs[0] || {};
      var r = { id: slug(dep) + '--deporte', deporte: x.deporte || dep.toUpperCase(), modalidad: etq, nivel: 'deporte', agrupaModalidades: ms.map(function (m) { return m.modalidad; }),
        generos: { H: rs.some(function (r) { return r.generos.H; }), M: rs.some(function (r) { return r.generos.M; }), X: false },
        masc: h ? copia(h) : vacio(), fem: f ? copia(f) : vacio(), mixtaComposicion: null, notas: [], minimo: null, topeDelegacion: null, heredado: false, sinCupo: false, composicion: [], porAsignar: !h || !f };
      return [{ etq: etq, regla: r, pruebas: pr, reemplaza: rs.map(function (r) { return r.id; }) }];
    }
    var m = ms.filter(function (x) { return x.modalidad === mod; })[0]; if (!m) return null;
    if (n !== 'prueba') return null;
    var g = SRC.grupo[m.reglaId];
    if (g && g.agrupa) return g.agrupa.map(function (a) {
      var e = a.modalidad.indexOf(mod) >= 0 ? a.modalidad : mod + ' - ' + a.modalidad, r = deMixta(copia(RS[a.id]));
      r.modalidad = e; r.nivel = 'prueba';
      return { etq: e, regla: r, pruebas: null, reemplaza: [] };
    });
    var ps = PR[dep + '|' + mod] || [], base = RS[idsDe(m)[0]];
    if (ps.length < 2 || !base) return null;
    return ps.map(function (p) {
      var e = mod + ' - ' + p[0], r = { id: base.id + '--' + slug(p[0]), deporte: base.deporte, modalidad: e, nivel: 'prueba',
        generos: { H: p[1].indexOf('H') >= 0, M: p[1].indexOf('M') >= 0, X: p[1].indexOf('X') >= 0 }, masc: vacio(), fem: vacio(),
        mixtaComposicion: null, notas: [], minimo: null, topeDelegacion: null, heredado: false, sinCupo: false, composicion: [], porAsignar: true };
      return { etq: e, regla: r, pruebas: null, reemplaza: [base.id] };
    });
  }

  /* Reescribe en sitio los datos globales con las unidades del nivel elegido; los consumidores leen después. */
  function aplicar() {
    var reglas = copia(SRC.reglas), mapa = [], porDep = {}, quita = {}, nuevas = [], pruebas = {};
    deportes().forEach(function (dep) {
      var hecho = false;
      modsDe(dep).forEach(function (m) {
        var us = unidades(dep, m.modalidad);
        if (!us) { mapa.push(copia(m)); return; }
        porDep[dep + '|' + m.modalidad] = us;
        if (hecho && us[0].regla.nivel === 'deporte') return;
        hecho = true;
        us.forEach(function (u) {
          u.reemplaza.forEach(function (i) { quita[i] = 1; });
          if (!RS[u.regla.id] || u.reemplaza.length) nuevas.push(u.regla); else reglas = reglas.map(function (r) { return r.id === u.regla.id ? u.regla : r; });
          mapa.push({ deporte: dep, modalidad: u.etq, reglaId: u.regla.id, reglaIds: [u.regla.id], confianza: 'alta', sinRegla: false, nivel: u.regla.nivel });
          if (u.pruebas && u.pruebas.length) pruebas[dep + '|' + u.etq] = u.pruebas;
        });
      });
    });
    // Las reglas nuevas ocupan el lugar de las que reemplazan, para no mover el orden de la tabla del Admin.
    var pos = reglas.findIndex(function (r) { return quita[r.id]; }), resto = reglas.filter(function (r) { return !quita[r.id]; });
    if (pos < 0) pos = resto.length; else pos = resto.indexOf(reglas.slice(pos).filter(function (r) { return !quita[r.id]; })[0]); if (pos < 0) pos = resto.length;
    reglas = resto.slice(0, pos).concat(nuevas, resto.slice(pos));
    var R2 = {}; reglas.forEach(function (r) { R2[r.id] = r; });
    // Una fila de intención se reparte en sus unidades; las «por asignar» no se muestran al Delegado (cupo 0).
    function reparte(dep, mod, sx) {
      var us = porDep[dep + '|' + mod]; if (!us) return [[dep, mod]];
      return us.filter(function (u) { return !u.regla.porAsignar && gen(u.regla, sx); }).map(function (u) { return [dep, u.etq]; });
    }
    function filas(src, toRow, fromRow) {
      var out = [], vistos = {};
      src.forEach(function (f) {
        var x = toRow(f);
        reparte(x.dep, x.mod, x.sx).forEach(function (u) {
          var k = x.key + '|' + u[0] + '|' + u[1] + '|' + x.sx; if (vistos[k] != null) { var o = out[vistos[k]]; if (x.fecha < fromRow.fecha(o)) fromRow.setFecha(o, x.fecha); return; }
          vistos[k] = out.length; out.push(fromRow.make(f, u[0], u[1]));
        });
      });
      return out;
    }
    D.reglas.length = 0; Array.prototype.push.apply(D.reglas, reglas);
    D.mapaNombres.length = 0; Array.prototype.push.apply(D.mapaNombres, mapa);
    var atl = filas(SRC.atl, function (a) { return { dep: a.deporte, mod: a.modalidad, sx: a.sexo, fecha: a.fecha, key: '' }; },
      { fecha: function (o) { return o.fecha; }, setFecha: function (o, v) { o.fecha = v; },
        make: function (a, dep, mod) { var o = copia(a); o.deporte = dep; o.modalidad = mod; if (mod !== a.modalidad) { var m = mapa.filter(function (x) { return x.deporte === dep && x.modalidad === mod; })[0]; o.reglaId = m ? m.reglaId : null; o.sinRegla = !m; delete o.motivo; } return o; } });
    if (D.atlantico) { D.atlantico.length = 0; Array.prototype.push.apply(D.atlantico, atl); }
    (D.resumenDelegaciones || []).forEach(function (r) { if (/ATL[ÁA]NTICO/i.test(r.nombre)) r.filas = atl.length; });
    for (var k in pruebas) PR[k] = pruebas[k];
    if (C) {
      var fs = filas(SRC.filas, function (f) { return { dep: f[1], mod: f[2], sx: f[3], fecha: f[4], key: f[0] }; },
        { fecha: function (o) { return o[4]; }, setFecha: function (o, v) { o[4] = v; }, make: function (f, dep, mod) { return [f[0], dep, mod, f[3], f[4]]; } });
      C.filas.length = 0; Array.prototype.push.apply(C.filas, fs);
      var g = {}, orden = [];
      fs.forEach(function (f) { var k = f[1] + '|' + f[2], e = g[k]; if (!e) { e = g[k] = { deporte: f[1], modalidad: f[2], org: {}, porSexo: {} }; orden.push(k); } e.org[f[0]] = 1; e.porSexo[f[3]] = (e.porSexo[f[3]] || 0) + 1; });
      var comb = [], puestos = {};
      SRC.comb.forEach(function (c) {
        var k = c.deporte + '|' + c.modalidad;
        (porDep[k] ? orden.filter(function (x) { return x.split('|')[0] === c.deporte && !puestos[x] && !SRC.comb.some(function (o) { return o.deporte + '|' + o.modalidad === x; }); }) : [k]).forEach(function (x) {
          var e = g[x]; if (!e || puestos[x]) return; puestos[x] = 1;
          var o = Object.keys(e.org).map(Number).sort(function (a, b) { return a - b; });
          comb.push({ deporte: e.deporte, modalidad: e.modalidad, organizaciones: o.length, porSexo: e.porSexo, orgIdx: o });
        });
      });
      C.combinaciones.length = 0; Array.prototype.push.apply(C.combinaciones, comb);
      if (SRC.claves) {
        var cl = SRC.claves.filter(function (k) { return !porDep[k]; });
        mapa.forEach(function (m) { var r = R2[m.reglaId]; if (m.nivel && r && r.generos.X && cl.indexOf(m.deporte + '|' + m.modalidad) < 0) cl.push(m.deporte + '|' + m.modalidad); });
        C.conjunto.claves = cl;
      }
    }
    firma();
  }
  /* La declaración del delegado se guarda por posición de fila: si cambian las unidades, se empieza de nuevo. */
  function firma() {
    var f = 'u1:' + D.mapaNombres.map(function (m) { return m.deporte + '|' + m.modalidad; }).join(';').length + ':' + (D.atlantico || []).length + ':' + JSON.stringify(guardado());
    var antes = lsGet(FIRMA); if (antes === f) return;
    if (antes !== null || lsGet('naowee-inscnum-declaracion') || lsGet('naowee-inscnum-lista-larga'))
      ['naowee-inscnum-declaracion', 'naowee-inscnum-decl-resumen', 'naowee-inscnum-avance', 'naowee-inscnum-lista-larga', 'naowee-inscnum-lista-larga-src'].forEach(lsDel);
    lsSet(FIRMA, f);
  }

  /* Opciones del selector del Admin: solo los niveles que la matriz sostiene para ese deporte. */
  function opciones(dep) {
    var ms = modsDe(dep);
    var conPr = ms.some(function (m) { return SRC.grupo[m.reglaId] || (PR[dep + '|' + m.modalidad] || []).length > 1; });
    return [
      { v: 'deporte', ok: ms.length > 1, why: ms.length > 1 ? '' : 'El deporte tiene una sola modalidad.' },
      { v: 'modalidad', ok: true, why: '' },
      { v: 'prueba', ok: conPr, why: conPr ? '' : 'La matriz no trae varias pruebas para sus modalidades.' }
    ];
  }
  function fijar(dep, n) { var o = guardado(); if (n === (DEF[dep] || 'modalidad')) delete o[dep]; else o[dep] = n; lsSet(KEY, JSON.stringify(o)); aplicar(); }
  window.InscNumNivel = { nivel: nivel, defecto: function (dep) { return DEF[dep] || 'modalidad'; }, deportes: deportes, opciones: opciones, fijar: fijar,
    unidadesDe: function (dep) { var l = []; modsDe(dep).forEach(function (m) { var u = unidades(dep, m.modalidad); (u || [{ etq: m.modalidad, regla: RS[idsDe(m)[0]] }]).forEach(function (x) { if (!l.some(function (y) { return y.etq === x.etq; })) l.push(x); }); }); return l; } };
  aplicar();
})();
