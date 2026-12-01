/* Mapa de flujos por rol (flujos.html). Un nodo es una vista real: p = pantalla de fase.html, vista = sección del rol,
   v = variante (?v=). principal: va en el camino del rol; aparte: abre columna propia junto a su padre; sin eso, se apila debajo.
   rel 'accion' = flecha llena (navegación); por defecto las ramas son punteadas. Agregar un nodo es agregar una línea. */
window.INSCNUM_FLUJOS = {
  roles: {
    admin: [
      { id: 'a5', p: 'a5', principal: true, t: 'Ventana de la fase', hu: ['03'],
        d: 'Define apertura, cierre y el % de sobreestimación. Hoy (simulado 15-03-2027) la fase está abierta.',
        tec: 'Guarda naowee-inscnum-ventana {abre, cierra, hoy}; el delegado la lee al instante.' },
      { id: 'a5-antes', de: 'a5', p: 'a5', v: 'hoy:2027-02-15T12:00', t: 'Aún no abre',
        d: 'Antes de la apertura el % de sobreestimación todavía se puede editar.', tec: 'Fecha de hoy simulada antes de abre.' },
      { id: 'a5-cerrada', de: 'a5', p: 'a5', v: 'hoy:2027-04-05T12:00', t: 'Cerrada',
        d: 'Pasado el cierre lo declarado queda congelado y se habilita el informe de cierre.', tec: 'Fecha de hoy simulada después de cierra.' },

      { id: 'a1', de: 'a5', rel: 'accion', et: 'Continuar', p: 'a1', principal: true, t: 'Cupos', hu: ['01'],
        d: 'Cupo oficial de atletas y suplentes por deporte, modalidad y género, con mínimos y topes.', tec: 'Reglas de datos-inscnum.js; los cambios de la sesión viven en memoria.' },
      { id: 'a2', de: 'a1', rel: 'accion', et: 'Importar', p: 'a2', t: 'Importar desde Excel', hu: ['01'],
        d: 'Carga masiva de combinaciones deporte + modalidad + género.', tec: 'Estado del archivo: vacío.' },
      { id: 'a2-err', de: 'a2', p: 'a2', v: 'archivo:errores', t: 'Archivo con errores', d: 'Filas rechazadas con su motivo, antes de aplicar.', tec: 'a2Set(\'errores\')' },
      { id: 'a2-ok', de: 'a2', p: 'a2', v: 'archivo:exito', t: 'Importación exitosa', d: 'Resumen de lo que entró.', tec: 'a2Set(\'exito\')' },
      { id: 'a3', de: 'a1', aparte: true, rel: 'accion', et: 'Editar una modalidad', p: 'a3', t: 'Editar cupo · Baloncesto 5x5', hu: ['01', '02'],
        d: 'Editor del cupo de una modalidad: máximo, mínimo, suplentes y tope por delegación.', tec: 'a3Draw(\'bal\')' },
      { id: 'a3-lc', de: 'a3', p: 'a3', v: 'ejemplo:lc', t: 'Cheer Nivel 4 · límite conjunto', hu: ['02'], d: 'El máximo entre ambos géneros reparte el cupo en vivo.', tec: 'a3Draw(\'lc\')' },
      { id: 'a3-box', de: 'a3', p: 'a3', v: 'ejemplo:box', t: 'Boxeo', d: 'Modalidad por categorías de peso.', tec: 'a3Draw(\'box\')' },
      { id: 'a3-sub', de: 'a3', p: 'a3', v: 'ejemplo:sub', t: 'Subacuáticas · total 4', d: 'Cupo total compartido entre pruebas.', tec: 'a3Draw(\'sub\')' },
      { id: 'a3-tiro', de: 'a3', p: 'a3', v: 'ejemplo:tiro', t: 'Tiro · Rifle', d: 'Aparece «Suplentes por arma».', tec: 'a3Draw(\'tiro\')' },
      { id: 'a3-ecu', de: 'a3', p: 'a3', v: 'ejemplo:ecu', t: 'Ecuestre · Mixto', hu: ['02'], d: 'El cupo Mixto es un tercer campo junto a Hombres y Mujeres.', tec: 'a3Draw(\'ecu\')' },

      { id: 'a4', de: 'a1', rel: 'accion', et: 'Pestaña Límites', p: 'a4', principal: true, t: 'Límites conjuntos', hu: ['02'],
        d: 'Hombres + Mujeres comparten un límite general; solo Ecuestre conserva el cupo mixto.', tec: 'limites-conjuntos.js' },
      { id: 'a6', de: 'a4', rel: 'accion', et: 'Cambio a mitad de fase', p: 'a6', principal: true, t: 'Bajar un cupo con declaraciones', hu: ['01'],
        d: 'Antes de aplicar se confirma: se recalcula, se avisa a las delegaciones afectadas y se registra.', tec: 'a6Load(null) abre el modal de confirmación.' },
      { id: 'a6-ok', de: 'a6', p: 'a6', v: 'cambio:aplicado', t: 'Cambio aplicado', d: 'Queda en el registro de cambios: quién, cuándo y a cuántas delegaciones se avisó.', tec: 'commit(true)' },

      { id: 'll', de: 'a6', rel: 'accion', et: 'Siguiente etapa', vista: 'lista-larga', principal: true, t: 'Lista larga (consulta)',
        d: 'El admin solo consulta lo inscrito por las delegaciones.', tec: 'shared/lista-larga.js montado por sidebar.js' }
    ],

    delegado: [
      { id: 'n2', p: 'n2', principal: true, t: 'Inscripción numérica', hu: ['04', '06', '16'],
        d: 'Grilla por deporte y modalidad: la delegación declara atletas y suplentes contra el cupo.', tec: 'Lee la ventana y el % de sobreestimación; guarda la declaración en localStorage.' },
      { id: 'n2-abre', de: 'n2', p: 'n2', v: 'ventana:abre', t: 'Ventana aún no abre', d: 'La grilla se ve, pero deshabilitada hasta la apertura.', tec: 'WIN=abre → x.dis' },
      { id: 'n2-aux', de: 'n2', p: 'n2', v: 'rol:auxiliar', t: 'Como auxiliar', d: 'Mismo formulario; queda registrado si cambió el gestor o el auxiliar.', tec: 'naowee-inscnum-rol-ver=auxiliar' },
      { id: 'n2-av', de: 'n2', p: 'n2', v: 'accion:avance', t: 'Avance de la declaración', d: 'Resumen imprimible y en Excel de lo declarado.', tec: 'data-act=avance' },
      { id: 'n2-bor', de: 'n2', p: 'n2', v: 'accion:save', t: 'Guardar borrador', d: 'Guarda sin confirmar; se puede seguir editando.', tec: 'data-act=save' },
      { id: 'n2-conf', de: 'n2', p: 'n2', v: 'confirmada:1', t: 'Declaración confirmada', hu: ['06'], d: 'Queda confirmada y se puede modificar hasta el cierre.', tec: 'x.confirmed' },
      { id: 'n2-mod', de: 'n2-conf', p: 'n2', v: 'confirmada:1,accion:modify', t: 'Modificar lo confirmado', d: 'Reabre la edición dentro de la ventana.', tec: 'data-act=modify' },

      { id: 'n3', de: 'n2', aparte: true, et: 'Supera el cupo', p: 'n3', t: 'Error de cupo', hu: ['07'],
        d: 'Lo declarado pasa el cupo de la modalidad: se marca y no deja confirmar.', tec: 'analyze(x) → errores de cupo' },
      { id: 'n4', de: 'n2', aparte: true, et: 'Equipo incompleto', p: 'n4', t: 'Composición de equipo', hu: ['08'],
        d: 'En deportes de conjunto se avisa el mínimo de atletas mientras se edita.', tec: 'Vista «Al editar»' },
      { id: 'n4-conf', de: 'n4', p: 'n4', v: 'vista:conf', t: 'Al confirmar', hu: ['08'], d: 'Al confirmar, el mínimo no cumplido bloquea.', tec: 'x.tried=true' },
      { id: 'n5', de: 'n2', aparte: true, et: 'Supera el tope', p: 'n5', t: 'Tope de delegación', hu: ['09'],
        d: 'La suma del deporte pasa el tope por delegación.', tec: 'topeDelegacion de la regla' },

      { id: 'n6', de: 'n2', rel: 'accion', et: 'Confirmar sin errores', p: 'n6', principal: true, t: 'Guardar y confirmar', hu: ['06'],
        d: 'Confirmación final de la declaración.', tec: 'Estado: sin guardar' },
      { id: 'n6-ok', de: 'n6', p: 'n6', v: 'vista:ok', t: 'Guardado', d: 'Confirmación exitosa.', tec: 'state=ok' },
      { id: 'n6-err', de: 'n6', p: 'n6', v: 'vista:err', t: 'Error al guardar', d: 'Falla al guardar: se puede reintentar.', tec: 'state=err' },

      { id: 'n7', de: 'n6', rel: 'accion', et: 'Al cierre de la ventana', p: 'n7', v: 'ventana:cerrada', principal: true, t: 'Cerrada', hu: ['16'],
        d: 'Solo consulta lo declarado y descarga reportes y certificado.', tec: 'WIN=cerrada → solo lectura' },
      { id: 'n7-cert', de: 'n7', p: 'n7', v: 'ventana:cerrada,accion:cert', t: 'Certificado de cierre', hu: ['16'], d: 'Certificado de inscripción numérica de la delegación.', tec: 'x.cert=true' },

      { id: 'll', de: 'n7', rel: 'accion', et: 'Siguiente etapa', vista: 'lista-larga', principal: true, t: 'Lista larga',
        d: 'Inscribe atletas y suplentes, cada rol hasta su máximo declarado en la numérica.', tec: 'naowee-inscnum-lista-larga' },
      { id: 'll-ins', de: 'll', vista: 'lista-larga', v: 'll:inscribir', t: 'Inscribir deportista', d: 'Alta individual como atleta o suplente, contra el máximo declarado de ese rol.', tec: 'data-act=inscribir' },
      { id: 'll-imp', de: 'll', vista: 'lista-larga', v: 'll:importar', t: 'Importar lista', d: 'Carga por plantilla, con la columna rol (atleta o suplente).', tec: 'data-act=importar' },
      { id: 'll-cup', de: 'll', vista: 'lista-larga', v: 'll:ver-cupos', t: 'Ver cupos', d: 'Atletas y suplentes declarados y cuánto queda de cada uno.', tec: 'data-act=ver-cupos' },

      { id: 'ev', p: 'estados', principal: true, t: 'Estados de la ventana · abierta', d: 'Referencia: cómo se ve la cabecera en cada momento.', tec: 'Tablero EV' },
      { id: 'ev-abre', de: 'ev', p: 'estados', v: 'vista:abre', t: 'Aún no abre', d: 'Cuenta los días para abrir.', tec: 'EV state=abre' },
      { id: 'ev-cerrada', de: 'ev', p: 'estados', v: 'vista:cerrada', t: 'Cerrada', d: 'Muestra cuándo cerró.', tec: 'EV state=cerrada' }
    ],

    comite: [
      { id: 'c1', p: 'c1', principal: true, t: 'Consolidado por deporte', hu: ['05'],
        d: 'Declarado contra cupo, por deporte y modalidad.', tec: 'datos-consolidado.js (dato real)' },
      { id: 'c1-org', de: 'c1', p: 'c1', v: 'vista:byOrg', t: 'Por delegación', hu: ['05'], d: 'Dos paneles: delegaciones y su detalle.', tec: 'S.f.view=byOrg' },
      { id: 'c1-flt', de: 'c1', p: 'c1', v: 'filtros:1', t: 'Filtros', d: 'Deporte, género y delegación.', tec: 'S.c1.fm' },
      { id: 'c3', de: 'c1', rel: 'accion', et: 'Pestaña', p: 'c3', principal: true, t: 'Quién falta',
        d: 'Avance de cada delegación mientras la fase está abierta.', tec: 'c3Data()' },
      { id: 'c3-sin', de: 'c3', p: 'c3', v: 'falta:Sin declarar', t: 'Sin declarar', d: 'Delegaciones que no han empezado.', tec: 'S.c3.f' },
      { id: 'c3-par', de: 'c3', p: 'c3', v: 'falta:Parcial', t: 'Parcial', d: 'Empezaron, no han confirmado todo.', tec: 'S.c3.f' },
      { id: 'c3-com', de: 'c3', p: 'c3', v: 'falta:Completo', t: 'Completo', d: 'Declaración completa.', tec: 'S.c3.f' },
      { id: 'c3-hab', de: 'c3', p: 'c3', v: 'falta:Habilitada', t: 'Habilitada', d: 'Vichada, habilitada de forma preventiva.', tec: 'HAB' },
      { id: 'c3-rec', de: 'c3', p: 'c3', v: 'recordatorio:1', t: 'Recordatorio enviado', d: 'Se le recordó a una delegación pendiente.', tec: 'S.c3.sent' },
      { id: 'c4', de: 'c3', rel: 'accion', et: 'Pestaña', p: 'c4', principal: true, t: 'Exportar', hu: ['15'],
        d: 'Descarga del consolidado con la vista actual.', tec: 'S.c4.mode=vista' },
      { id: 'c4-full', de: 'c4', p: 'c4', v: 'exportar:completo', t: 'Exportación completa', hu: ['15'], d: 'Todo el consolidado, sin filtros.', tec: 'S.c4.mode=completo' },
      { id: 'c5', de: 'c4', rel: 'accion', et: 'Pestaña', p: 'c5', principal: true, t: 'Reporte consolidado', hu: ['14', '17'],
        d: 'Reporte de toda la fase con membrete oficial.', tec: 'exportar(ALL, …)' },
      { id: 'll', de: 'c5', rel: 'accion', et: 'Siguiente etapa', vista: 'lista-larga', principal: true, t: 'Lista larga (consulta)',
        d: 'El comité consulta lo inscrito.', tec: 'shared/lista-larga.js' }
    ]
  },

  /* Lo que un rol le dispara a otro (solo en la vista «Todos»). */
  cruces: [
    { de: 'admin:a5', a: 'delegado:n2', et: 'Abre la ventana' },
    { de: 'admin:a1', a: 'delegado:n3', et: 'El cupo valida lo declarado' },
    { de: 'admin:a6-ok', a: 'delegado:n3', et: 'Lo que supere el nuevo cupo queda excedido' },
    { de: 'admin:a5-cerrada', a: 'delegado:n7', et: 'Cierra la ventana' },
    { de: 'delegado:n2', a: 'comite:c3', et: 'El avance se ve en Quién falta' },
    { de: 'delegado:n6', a: 'comite:c1', et: 'Lo confirmado entra al consolidado' },
    { de: 'delegado:n7-cert', a: 'comite:c5', et: 'Cierre: reporte de la fase' },
    { de: 'delegado:ll', a: 'comite:ll', et: 'Lo inscrito se consulta' }
  ]
};
