/* Casos guiados del rol: la numérica (recorridos por historia, dentro de la maqueta con «>>») y la lista larga y la nominal. */
window.CASOS = [
  {
    "id": "HU-IN-04",
    "titulo": "Grilla de captura de la delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n2&v=ventana:activa",
        "body": "Como Gestor de una Delegación, quiero ver los deportes y modalidades en los que mi delegación declaró intención de participación y registrar allí las cantidades, para declarar el tamaño de mi delegación sin salirme de lo que ya manifesté."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .ini-flt",
        "body": "La grilla lista únicamente los deportes, modalidades y géneros que la delegación declaró en la intención de participación (donde hay cupo mixto, Mixto se captura como hombres + mujeres). Ningún otro aparece para capturar."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .sport-r",
        "body": "Cada deporte se abre en una fila por declaración (modalidad + género) y dice cuántas lleva declaradas («N de M») y en qué estado está: Sin declarar, Parcial o Completo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .np-dc",
        "body": "La delegación solo ve y edita lo suyo. La declaración nunca muestra datos de otras delegaciones. La barra inferior, con el nombre de la delegación, aparece al hacer cambios."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-06",
    "titulo": "Registro de cantidad de atletas y suplentes",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n2&v=ventana:activa",
        "body": "Como Gestor de una Delegación, quiero ingresar la cantidad de atletas y de suplentes por deporte, modalidad y género, para declarar formalmente cuántas personas llevará mi delegación."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .gr.gh",
        "body": "Por cada fila habilitada se capturan atletas y suplentes de hombres y de mujeres. Donde hay cupo mixto, no hay columna mixta: el límite es la suma hombres + mujeres."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .stp",
        "body": "Escriba la cantidad o use − / +. Los totales de la barra inferior se recalculan al instante."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .cell small",
        "body": "Debajo de cada celda se ve el máximo declarable de esa combinación («máx. 26»): el cupo oficial (18) más la sobreestimación del 40 %, redondeada hacia arriba. Al delegado no se le explica el cálculo: ve el máximo ya elevado. Cada valor se limita a ese máximo y lo declarado aquí es el tope de su lista larga."
      },
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n6&v=ventana:activa",
        "body": "Siguiente pantalla: la confirmación de la declaración."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n6 .modal p",
        "body": "Tras confirmar, la declaración sigue modificable hasta el cierre con «Modificar declaración», las veces que sea necesario; vale la última versión guardada. El Auxiliar tiene los mismos permisos que el Gestor y el rol de quien registra queda guardado para el reporte."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-07",
    "titulo": "Validación contra el cupo parametrizado",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n3&v=ventana:activa",
        "body": "Como sistema, quiero validar que la cantidad de atletas no exceda el máximo declarable (cupo oficial más la sobreestimación) y la de suplentes no exceda el cupo oficial para esa combinación de deporte, modalidad y género, para que ninguna delegación declare por encima de ese tope."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n3 .cell.lim",
        "body": "El tope es duro: no se puede superar. Si escribes o pegas más del cupo de la combinación exacta (o de la suma hombres + mujeres del cupo mixto), el sistema limita el valor al máximo; no hay error ni bloqueo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n3 .cell.lim small",
        "body": "Junto a cada campo se lee el máximo que le queda («máx. 2»). Al llegar a él el botón + se deshabilita."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n3 input[aria-label^=\"Suplentes hombres\"]",
        "body": "Atletas y suplentes se limitan por separado, cada uno a su propio máximo: aquí los suplentes llegan a 2, su cupo oficial (la sobreestimación no aplica a suplentes), y los atletas, en cambio, comparten la suma de 6 entre hombres y mujeres."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n3 .sidep",
        "body": "Como nada se puede exceder, Confirmar no se bloquea por topes; solo los mínimos de equipo impiden confirmar.",
        "abrir": "iframe[name=\"maqueta\"] >> #n3 [data-act=\"caps\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-08",
    "titulo": "Validación de reglas de composición de equipo",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n4&v=ventana:activa",
        "body": "Como sistema, quiero aplicar las reglas de composición propias de cada modalidad, para que lo declarado sea inscribible según el reglamento y no solo un número dentro del tope."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n4 .mlab",
        "body": "Algunas modalidades traen reglas que no son un simple máximo: aquí Baloncesto exige un mínimo de 3 atletas por equipo en 3x3 y de 10 en 5x5; el máximo es el cupo de la modalidad. Si no se alcanza el mínimo, el aviso aparece bajo la fila."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n4 .msg.warn",
        "body": "Al editar, quedar por debajo del mínimo es un aviso ámbar que dice cuántos faltan.",
        "abrir": "iframe[name=\"maqueta\"] >> #n4 [data-ctl=\"edit\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n4 .msg.err",
        "body": "Al pulsar Confirmar el mismo mínimo se vuelve un bloqueo rojo: la declaración no es inscribible. Los mínimos siguen siendo la única regla que bloquea.",
        "abrir": "iframe[name=\"maqueta\"] >> #n4 [data-ctl=\"conf\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n4 .sport:last-child .cell.lim",
        "body": "Los máximos de composición no se pueden superar: en Tiro Deportivo el reglamento dice 1 suplente por arma y la sobreestimación no lo eleva: el campo limita el valor, sin mensaje de error. Los mínimos no se elevan."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-09",
    "titulo": "Validación de topes agregados de la delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n5&v=ventana:activa",
        "body": "Como sistema, quiero validar los topes que aplican al conjunto de la delegación y no a una fila individual, para que el total declarado respete los límites del evento."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n5 .sidep",
        "body": "Algunos topes cuentan a toda la delegación, no a una fila: este resumen fijo los muestra mientras capturas."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n5 .cp",
        "body": "Esgrima: máx. 17 atletas por delegación y género (12 del reglamento + 40 %), sumando Espada, Florete y Sable. Atletismo: hasta 126 atletas (90 + 40 %) entre todas sus modalidades. Cada fila puede estar dentro de su cupo y aun así la suma llega al tope. Las pruebas no entran en esta fase: se declara solo por deporte, modalidad y género.",
        "abrir": "iframe[name=\"maqueta\"] >> #n5 [data-act=\"caps\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n5 .cp.lim",
        "body": "El tope de la delegación también es duro: la suma no se puede superar. Al llegar a «17 de 17» el resumen dice Tope alcanzado y cada campo restante limita su máximo a lo que queda.",
        "abrir": "iframe[name=\"maqueta\"] >> #n5 [data-act=\"caps\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-16",
    "titulo": "Certificado de inscripción numérica por delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n7",
        "body": "Como Gestor de una Delegación, quiero descargar el certificado oficial de mi inscripción numérica al cierre de la fase, para tener el soporte formal de lo que declaró mi delegación."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n7 .closed-n",
        "body": "Al cerrar la ventana la declaración queda en solo lectura: se consulta y se descargan los reportes y el certificado; solo un cambio extraordinario del comité la reabre."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n7 .tbar [data-act=\"cert\"] button",
        "body": "Aparece Descargar certificado (PDF) al terminar la fase: un documento por delegación, descargable las veces que se quiera y siempre el mismo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n7 .doc .dh",
        "body": "Mismo formato del certificado de la fase anterior: banner, «XXIII Juegos deportivos nacionales · Córdoba – Sucre 2027», fecha de última actualización y delegación.",
        "abrir": "iframe[name=\"maqueta\"] >> #n7 [data-act=\"cert\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n7 .doc thead",
        "body": "Se añaden las columnas nuevas: Cupos MASC, Suplentes MASC, Cupos FEM, y Suplentes FEM, con lo que capturaste en la grilla.",
        "abrir": "iframe[name=\"maqueta\"] >> #n7 [data-act=\"cert\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-P10",
    "titulo": "Descargar avance de la declaración",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?p=n2&v=ventana:activa",
        "body": "Como Gestor de una Delegación, quiero descargar un reporte ligero de mi avance mientras inscribo, para revisar cómo voy antes de confirmar."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .sidep [data-act=\"avance\"] button",
        "body": "Mientras la declaración es un borrador, Descargar avance está en el panel «Revisión» de la barra inferior. También aparece en el inicio, junto al botón principal de la tarjeta «Inscripción numérica».",
        "abrir": "iframe[name=\"maqueta\"] >> #n2 [data-act=\"caps\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .doc.av .dh",
        "body": "Mismo membrete del certificado, pero rotulado como borrador sin confirmar, con la delegación y la fecha y hora de generación.",
        "abrir": "iframe[name=\"maqueta\"] >> #n2 .sidep [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"caps\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .doc.av .wm",
        "body": "La marca de agua y la leyenda «BORRADOR — no es el certificado» evitan confundirlo con el certificado oficial del cierre.",
        "abrir": "iframe[name=\"maqueta\"] >> #n2 .sidep [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"caps\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 .doc.av .avs",
        "body": "Resume los totales declarados frente al cupo; debajo, cada deporte, modalidad y género con sus atletas y suplentes declarados contra el cupo. Es la vista previa del borrador.",
        "abrir": "iframe[name=\"maqueta\"] >> #n2 .sidep [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"caps\"]"
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #n2 [data-act=\"avxlsx\"] button",
        "body": "Descargar Excel genera un .xlsx con una hoja «Membrete» y otra con las columnas Delegación, Deporte, Modalidad, Sexo, cupos y suplentes masculinos y femeninos, fecha de registro, rol registrador y correo. La vista previa PDF sigue disponible con «Imprimir / Guardar como PDF».",
        "abrir": "iframe[name=\"maqueta\"] >> #n2 .sidep [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"avance\"] || iframe[name=\"maqueta\"] >> #n2 [data-act=\"caps\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "LL-1",
    "hu": ["HU-LL-P01"],
    "titulo": "Inscribir un deportista en la lista larga",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?v=ciclo:abierta#lista-larga",
        "body": "La lista larga del delegado: cada modalidad muestra atletas y suplentes declarados en la numérica."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "Arriba, el estado de la fase y el avance de la delegación."
      },
      {
        "t": "click",
        "sel": "[data-act=\"inscribir\"]",
        "body": "«Inscribir deportista» abre el formulario."
      },
      {
        "t": "note",
        "sel": "dialog [name=\"doc\"]",
        "body": "Documento de 6 a 11 dígitos; no se puede repetir en la delegación."
      },
      {
        "t": "note",
        "sel": "dialog legend",
        "body": "Luego el sexo, el rol (atleta o suplente), la modalidad y sus pruebas. Cada rol se valida contra lo que declaraste."
      }
    ],
    "grupo": "Lista larga"
  },
  {
    "id": "LL-2",
    "hu": ["HU-LL-P04"],
    "titulo": "Importar la lista por plantilla",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?v=ciclo:abierta#lista-larga",
        "body": "Para inscribir a muchos de una vez."
      },
      {
        "t": "click",
        "sel": "[data-act=\"importar\"]",
        "body": "«Importar inscripciones» guía en pasos: plantilla, archivo, validación e inscribir."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "Las filas con error se descargan con su motivo; las correctas se inscriben."
      }
    ],
    "grupo": "Lista larga"
  },
  {
    "id": "LL-3",
    "hu": ["HU-LL-P05"],
    "titulo": "Ver todos los cupos declarados",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html#lista-larga",
        "body": "El resumen muestra unas pocas modalidades."
      },
      {
        "t": "click",
        "sel": "[data-act=\"ver-cupos\"]",
        "body": "«Ver todos los cupos» lleva a la vista con todas las modalidades."
      },
      {
        "t": "note",
        "sel": ".ll-search",
        "body": "Con búsqueda y filtro por estado: todas, con cupo o completas. Con la lista cerrada, «Inscritos por modalidad» deja solo el título y el acceso a todos los cupos."
      }
    ],
    "grupo": "Lista larga"
  },
  {
    "id": "LL-4",
    "hu": ["HU-LL-P09"],
    "titulo": "Completar un cambio de delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html?v=ciclo:abierta#lista-larga",
        "body": "Al inscribir, el sistema cruza el documento con la base de 2023. Si el deportista estaba en otra delegación, queda en la lista con la etiqueta «Cambio de delegación»."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "La cabecera cuenta los cambios de delegación por completar y los que están en revisión."
      },
      {
        "t": "note",
        "sel": ".ll-dt--ins [data-act=\"caso\"]",
        "body": "«Completar», en la fila del deportista, abre su caso. Si ya se envió, el botón dice «Ver caso»."
      },
      {
        "t": "goto",
        "url": "../../../delegado.html?v=ll:cambio,ciclo:abierta#lista-larga",
        "body": "Abrimos un caso al que le faltan documentos."
      },
      {
        "t": "note",
        "sel": "dialog",
        "body": "Arriba, de qué delegación viene y a cuál llega. El caso ocupa cupo mientras se resuelve."
      },
      {
        "t": "note",
        "sel": "dialog [data-cert=\"retiro\"]",
        "body": "Certificado de retiro, de la liga anterior: PDF, JPG o PNG de hasta 5 MB."
      },
      {
        "t": "note",
        "sel": "dialog [data-cert=\"ingreso\"]",
        "body": "Certificado de ingreso, de la liga nueva, con las mismas condiciones."
      },
      {
        "t": "note",
        "sel": "dialog [data-act=\"caso-enviar\"]",
        "body": "Se habilita con los dos certificados. Se envía una sola vez: después el caso queda en revisión y ya no se cambian los archivos."
      },
      {
        "t": "click",
        "sel": "dialog [data-act=\"cerrar\"]",
        "body": "Cerramos el caso para ver qué pasa cuando el comité decide."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"ll-tfuera\"]",
        "body": "El rechazado sale de la lista, libera su cupo y queda aquí con el motivo. Esta delegación no puede volver a inscribirlo."
      },
      {
        "t": "note",
        "sel": ".ll-avisos",
        "body": "Cada decisión llega como aviso y se queda hasta que el delegado la descarta. El aprobado ya figura como Inscrito."
      }
    ],
    "falta": "El recorrido no escribe ni adjunta archivos: el aviso al digitar el documento, la carga de los certificados, el envío y el bloqueo al inscribir de nuevo a un rechazado se prueban a mano. Si ya se envió el caso de ejemplo o se descartaron los avisos, hay que reiniciar la demo.",
    "grupo": "Lista larga"
  },
  {
    "id": "NO-1",
    "hu": ["HU-NO-P05"],
    "titulo": "Consultar el resultado de la nominal",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html#nominal",
        "body": "El delegado solo ve la última versión finalizada por el comité: promovidos y no promovidos, con nombre."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "Arriba, el estado de la revisión del comité y, cuando la finaliza, cuántos quedaron como atleta, como suplente y no promovidos."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"nm-tdep\"]",
        "body": "La lista de deportistas con el resultado de cada uno. Mientras el comité revisa, aquí no hay nada que hacer."
      }
    ],
    "grupo": "Inscripción nominal"
  }
];
