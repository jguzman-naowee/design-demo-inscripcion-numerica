/* Casos guiados del rol: la numérica (recorridos por historia, dentro de la maqueta con «>>») y la lista larga y la nominal. */
window.CASOS = [
  {
    "id": "HU-IN-05",
    "titulo": "Visualización del cupo máximo en el consolidado",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html?p=c1&v=fase:abierta",
        "body": "Como comité organizador, quiero ver el cupo máximo de atletas y suplentes de cada deporte y modalidad en el consolidado de intenciones, para comparar de un vistazo lo declarado con el tope del reglamento."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .cq-h",
        "body": "Hay cuatro columnas nuevas después de Modalidad: «Cupos» y «Suplentes» de hombres y de mujeres.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:bySport\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .rw",
        "body": "Mira estos casos: Subacuáticas tiene 18 y 2 en ambos géneros; Ajedrez, 5 y 1 solo en mujeres; Arquería, 4 y 1.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:bySport\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .cq-h .sh.j",
        "body": "Una columna más, «Límite conjunto H+M», para las modalidades con pruebas mixtas. Se declaran Hombres y Mujeres, y el límite es la suma de los dos.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:bySport\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .toolbar",
        "body": "Lo de antes sigue igual: Por deporte / Por delegación, filtros, buscador de delegaciones, conteo por fila y Exportar."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 [data-t=\"po-list\"]",
        "body": "En Por delegación ves las 34 delegaciones con su avance y su estado (Completo, Parcial, Sin declarar o Habilitada). Busca por nombre, filtra por estado y elige una para ver su detalle al lado.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:byOrg\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .po-hd",
        "body": "El encabezado dice de qué delegación se trata: nombre, departamento, región, última modificación y estado (Completo, Parcial, Sin declarar o Habilitada).",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:byOrg\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 [data-t=\"po-chips\"]",
        "body": "Junto al cupo ves lo declarado en cada modalidad y si falta por declarar o ya está completo. Lo declarado se compara con el máximo declarable (cupo oficial + 40 % de sobreestimación en atletas; los suplentes van contra el oficial) y debajo se lee el cupo oficial: en la nominal vuelve ese cupo y el comité escoge quiénes quedan. Los chips filtran por estado y cada deporte se abre o se cierra.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:byOrg\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c1 .po-sp th.j",
        "body": "Si la modalidad tiene límite conjunto, el estado compara la suma de hombres y mujeres con ese límite. Las columnas de cada género solo muestran lo declarado.",
        "abrir": "iframe[name=\"maqueta\"] >> #c1 [data-a=\"fv:byOrg\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-14",
    "titulo": "Reporte consolidado de inscripción numérica",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html?p=c5&v=fase:abierta",
        "body": "Como comité organizador, quiero descargar un reporte consolidado de lo declarado por todas las delegaciones, para hacer seguimiento y apoyar la planeación del evento."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c5 .xl thead",
        "body": "El reporte tiene once columnas, de Delegación a Correo electrónico: Delegación, Deporte, Modalidad, Género, atletas y suplentes de Hombres y de Mujeres, Fecha de registro, Rol registrador y Correo electrónico. El archivo descargado conserva los encabezados oficiales (Sexo, Cupos Masculinos…)."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c5 .nota-conj",
        "body": "Al pie está la nota «Límite conjunto Hombres + Mujeres». Esas modalidades salen con atletas y suplentes de Hombres y de Mujeres (el género va en cada fila)"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c5 .pager-note:not(.nota-conj)",
        "body": "Cada fila es una combinación de delegación × deporte × modalidad × sexo. Hoy el reporte tiene 3.467 filas."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c5 .hdr-a .btn.pri",
        "body": "Se descarga en Excel: un archivo .xlsx con las pestañas «Membrete» y «Consolidado» (once columnas). Si no se puede preparar, se baja un CSV y te avisamos."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-15",
    "titulo": "Exportación desde el consolidado",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html?p=c4&v=fase:abierta",
        "body": "Como comité organizador, quiero exportar lo que estoy viendo en el consolidado con los filtros aplicados, para trabajar sobre el corte que me interesa."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c4 .menu",
        "body": "El botón Exportar ahora ofrece dos opciones: lo que estás viendo o el reporte completo del evento.",
        "abrir": "iframe[name=\"maqueta\"] >> #c4 [data-a=\"c4m\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c4 .menu .it:first-child",
        "body": "«Lo que estoy viendo» trae las columnas nuevas de cupos y cantidades, y usa tus filtros y la pestaña activa.",
        "abrir": "iframe[name=\"maqueta\"] >> #c4 [data-a=\"c4m\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c4 .toolbar",
        "body": "Cambia la pestaña o el deporte y la vista previa te dice qué se exportaría. Esta opción es una propuesta por validar con Negocio."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-17",
    "titulo": "Membrete oficial en las descargas",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html?p=c5&v=fase:abierta",
        "body": "Como comité organizador, quiero que todas las descargas de la plataforma salgan con el membrete oficial del evento, para que sirvan como documento formal ante las delegaciones y el Ministerio."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #c5 .hdr-a .btn.pri",
        "body": "Cada descarga, como este reporte, sale con ese membrete oficial. Así sirve como documento formal ante las delegaciones y el Ministerio."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "NO-1",
    "hu": ["HU-NO-P01"],
    "titulo": "Decidir quién se promueve en una delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#nominal",
        "body": "Las 34 delegaciones con su estado: pendiente, promoción en curso o finalizada."
      },
      {
        "t": "note",
        "sel": "[aria-label=\"Estado de la delegación\"]",
        "body": "Se puede filtrar por estado: pendientes, promoción en curso o finalizadas. Seguimos con Atlántico."
      },
      {
        "t": "click",
        "sel": "[data-deleg=\"16\"]",
        "body": "Abrimos Atlántico."
      },
      {
        "t": "note",
        "sel": "[data-fila]",
        "body": "Cada fila es deporte × modalidad × género, contra el cupo oficial. La decisión se toma en un modal."
      },
      {
        "t": "note",
        "sel": "[data-act=\"finalizar\"]",
        "body": "Cuando no quedan excesos, «Finalizar delegación» le muestra el resultado al delegado."
      }
    ],
    "grupo": "Inscripción nominal"
  },
  {
    "id": "NO-4",
    "hu": ["HU-NO-P09"],
    "titulo": "Decidir en lote y completar cupos",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#nominal",
        "body": "A última hora el comité necesita decidir a muchos deportistas de una vez, sin saltarse los cupos."
      },
      {
        "t": "note",
        "sel": "[aria-label=\"Estado de la delegación\"]",
        "body": "Se puede filtrar por estado: pendientes, promoción en curso o finalizadas. Seguimos con Atlántico."
      },
      {
        "t": "click",
        "sel": "[data-deleg=\"16\"]",
        "body": "Abrimos Atlántico: arranca en la primera modalidad con gente por decidir."
      },
      {
        "t": "click",
        "sel": "[data-act=\"completar\"]",
        "body": "«Completar cupo» llena la modalidad con quienes siguen por decidir, en el orden de inscripción: atleta si cabe, si no suplente, si no no promovido."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "Antes de aplicar, el resumen dice cuántos quedan como atleta, como suplente y no promovidos. Lo que el comité ya decidió no cambia."
      },
      {
        "t": "click",
        "sel": "dialog [data-act=\"dlg-ok\"]",
        "body": "Aplicamos. La delegación queda en promoción en curso; el delegado todavía no ve nada."
      },
      {
        "t": "click",
        "sel": "[data-pick-all]",
        "body": "«Seleccionar todos» marca a toda la modalidad; cada deportista también tiene su casilla."
      },
      {
        "t": "note",
        "sel": ".nm-masiva",
        "body": "Promover como atleta, como suplente o No promover aplican solo si caben todos los seleccionados. Si no, el botón no aplica y la barra dice por qué."
      },
      {
        "t": "note",
        "sel": "[data-act=\"resolver\"]",
        "body": "«Resolver pendientes» hace lo mismo en toda la delegación, con su resumen. No finaliza: «Finalizar delegación» sigue siendo un paso aparte."
      }
    ],
    "falta": "El criterio de negocio para escoger a quién se promueve (hoy, el orden de inscripción), resolver las 34 delegaciones a la vez y un registro auditable de las acciones en lote.",
    "grupo": "Inscripción nominal"
  },
  {
    "id": "NO-2",
    "hu": ["HU-NO-P07"],
    "titulo": "Pedir una sobreestimación por deporte",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#nominal",
        "body": "Si un deporte tiene atletas por fuera del cupo con razón justificada."
      },
      {
        "t": "click",
        "sel": "[data-deleg=\"16\"]",
        "body": "Abrimos Atlántico."
      },
      {
        "t": "click",
        "sel": "[data-act=\"solicitar\"]",
        "body": "«Solicitar sobreestimación» abre el formulario."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "Deporte completo, con el % global y una justificación. La aprueba el admin; mientras tanto no se puede finalizar."
      }
    ],
    "grupo": "Inscripción nominal"
  },
  {
    "id": "NO-3",
    "hu": ["HU-NO-P04"],
    "titulo": "Cerrar la inscripción nominal",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#nominal",
        "body": "El cierre es global y definitivo."
      },
      {
        "t": "note",
        "sel": "[data-act=\"cerrar-fase\"]",
        "body": "Se habilita cuando las 34 delegaciones están finalizadas; después nadie puede reabrir."
      }
    ],
    "grupo": "Inscripción nominal"
  },
  {
    "id": "LL-1",
    "hu": ["HU-LL-P06"],
    "titulo": "Seguir la lista larga de todas las delegaciones",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#lista-larga",
        "body": "Lo inscrito por cada delegación frente a lo que declaró, en solo lectura."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "Arriba, el avance global: deportistas inscritos frente a los cupos declarados y delegaciones con inscritos."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"ll-tdel\"]",
        "body": "Cada fila es una delegación; «Ver detalle» abre su lista en solo lectura. «Descargar consolidado» baja todo."
      }
    ],
    "grupo": "Lista larga"
  },
  {
    "id": "LL-2",
    "hu": ["HU-LL-P10"],
    "titulo": "Aprobar o rechazar un cambio de delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html?v=ciclo:abierta#lista-larga",
        "body": "Quien compitió en 2023 por otra delegación necesita la aprobación del comité antes de la nominal."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "La cabecera dice cuántos cambios hay por revisar y en cuántas delegaciones."
      },
      {
        "t": "note",
        "sel": "[data-vt-tabs=\"lista-larga\"]",
        "body": "La pestaña «Cambios de delegación» reúne los casos de todas las delegaciones."
      },
      {
        "t": "goto",
        "url": "../../../comite.html?v=ll:cambios,ciclo:abierta#lista-larga",
        "body": "Abrimos esa pestaña."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"ll-tban\"]",
        "body": "Primero los casos en revisión. Si faltan documentos, la fila espera a la delegación y no tiene acciones."
      },
      {
        "t": "click",
        "sel": ".ll-dt--ban [data-act=\"caso\"]",
        "body": "«Ver documentos» abre el caso."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "La delegación de 2023, la actual, cuándo se envió y los dos certificados."
      },
      {
        "t": "click",
        "sel": "dialog [data-act=\"caso-aprobar\"]",
        "body": "«Aprobar» pide confirmación."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "Al aprobar conserva su cupo y llega a la nominal con el resto de la lista. La delegación ve la decisión."
      },
      {
        "t": "click",
        "sel": "dialog [data-act=\"cerrar\"]",
        "body": "Cerramos sin confirmar para ver el otro camino."
      },
      {
        "t": "click",
        "sel": ".ll-dt--ban [data-act=\"caso-rechazar\"]",
        "body": "«Rechazar» también está en la fila."
      },
      {
        "t": "note",
        "sel": "dialog [data-motivo]",
        "body": "El motivo es obligatorio y la delegación lo ve. El deportista sale de la lista, libera el cupo y esa delegación no puede volver a inscribirlo."
      }
    ],
    "falta": "El recorrido no escribe ni confirma: el motivo del rechazo, la confirmación de cada decisión y cómo la ve la delegación se prueban a mano. Si ya no quedan casos en revisión, hay que reiniciar la demo.",
    "grupo": "Lista larga"
  }
];
