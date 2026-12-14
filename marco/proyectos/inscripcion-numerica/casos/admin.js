/* Casos guiados del rol: la numérica (recorridos por historia, dentro de la maqueta con «>>») y la lista larga y la nominal. */
window.CASOS = [
  {
    "id": "HU-IN-01",
    "titulo": "Cupos máximos por deporte, modalidad y género",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html?p=a1",
        "body": "Como administrador de la plataforma, quiero que el sistema tenga cargado el cupo máximo de atletas y de suplentes de cada deporte, modalidad y género según las reglas oficiales de cada deporte, para que toda cantidad que registre una delegación se valide contra el tope oficial."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1 .ph-tabs",
        "body": "Los cupos viven en una pestaña «Cupos» del catálogo deportivo del evento, junto a las modalidades."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-app nwt-datatable-header",
        "body": "Por cada combinación deporte + modalidad + género el sistema guarda el cupo máximo de atletas y el de suplentes."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-b nwt-datatable-record",
        "body": "Cada fila es una modalidad: una sola celda resume el cupo de Hombres / Mujeres (atletas + suplentes) y un solo botón, «Editar cupo», abre el formulario con ambos géneros a la vez. Si la modalidad tenía cupo mixto, la fila lleva el límite conjunto Hombres + Mujeres; solo Ecuestre conserva el cupo Mixto."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-e",
        "body": "El cupo no es una constante: en Boxeo los hombres llevan 13 atletas y las mujeres 12. El filtro «Cupo distinto por género» de «Estados» muestra las modalidades donde difieren; es un dato parametrizable por modalidad y género."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a2",
        "body": "Siguiente pantalla: la carga de cupos por archivo Excel."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a2-app .drop",
        "body": "Los cupos se cargan por archivo Excel, con vista previa que separa filas válidas, con alerta y con error, y confirmación."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a3",
        "body": "Siguiente pantalla: el formulario para editar el cupo de una modalidad."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-grid",
        "body": "Hay un solo formulario por modalidad, con atletas y suplentes en secciones separadas por una línea. En «Atletas» van primero, lado a lado, el mínimo y el cupo máximo (entre ambos), y debajo Hombres y Mujeres (y, solo en Ecuestre, también Mixto), que se reparten ese máximo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-max-H",
        "body": "Las correcciones puntuales se hacen con campos estructurados y sin texto libre: aquí el cupo de atletas de cada género, dentro del máximo de arriba. Si la modalidad tiene un tope por delegación, se muestra solo como texto informativo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-sup-H",
        "body": "Y aquí el cupo máximo de suplentes, que cada campo valida de forma independiente: no acepta negativos. El mínimo, junto al cupo máximo de atletas, avisa en amarillo si supera ese cupo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-armas",
        "body": "«Suplentes por arma» aparece solo en las modalidades cuya regla lo trae (hoy Tiro Deportivo, donde cada modalidad es un arma): máximo por arma, sin pasar el cupo de suplentes, y las armas del deporte a la vista.",
        "abrir": "iframe[name=\"maqueta\"] >> #a3-ex button[data-e=\"tiro\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-02",
    "titulo": "Cupos de las modalidades mixtas",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html?p=a4",
        "body": "Como administrador de la plataforma, quiero parametrizar el cupo de las modalidades de composición mixta, para que las delegaciones puedan declarar equipos mixtos dentro del tope reglamentario."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a4-limites",
        "body": "Las modalidades con cupos mixtos por sus pruebas habilitan Hombres y Mujeres, y el límite general es la suma de ambos: atletas con atletas y suplentes con suplentes."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a4-limites [data-r=\"porrismo-exhibicion--cheer-nivel-4\"]",
        "body": "Por ejemplo, Porrismo Nivel 4 (Cheer): 4 hombres y 8 mujeres, y un límite conjunto de 12 atletas + 1 suplente. Cada género conserva su cupo y además aplica el total."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a3",
        "body": "Abrimos el formulario de cupo con el ejemplo de Cheer Nivel 4, que tiene límite conjunto."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-lca",
        "body": "El cupo máximo (entre ambos) va primero, junto al mínimo, y se edita aquí y reparte el cupo: al cambiar Hombres, el máximo de Mujeres se recalcula en vivo (y al revés). No admite negativos y, si ya hay delegaciones que declararon la modalidad, avisa antes de guardar.",
        "abrir": "iframe[name=\"maqueta\"] >> #a3-ex button[data-e=\"lc\"]"
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a4",
        "body": "Volvemos a la lista de modalidades mixtas."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a4-mixto",
        "body": "Solo Ecuestre es mixto abierto: hombres y mujeres compiten juntos, la delegación declara Mixto sin composición fija y conserva el cupo mixto."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a3",
        "body": "Otra vez el formulario de cupo, ahora con el ejemplo de Ecuestre."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a3 #f-max-X",
        "body": "El cupo Mixto de Ecuestre es un tercer campo del mismo formulario, junto a Hombres y Mujeres.",
        "abrir": "iframe[name=\"maqueta\"] >> #a3-ex button[data-e=\"ecu\"]"
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-03",
    "titulo": "Ventana de la fase de inscripción numérica",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html?p=a5",
        "body": "Como administrador de la plataforma, quiero definir la fecha y hora de apertura y de cierre de la fase de inscripción numérica, para que las delegaciones solo registren dentro del plazo oficial y el cierre dispare la emisión de certificados."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a5-app .win.new",
        "body": "La fase tiene su propia ventana, con fecha y hora de apertura y de cierre."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #w-sob",
        "body": "La sobreestimación es un solo porcentaje para todos los juegos: con 40 %, un cupo de 10 atletas deja declarar hasta 14 (redondeo hacia arriba); los suplentes se quedan en su cupo oficial. La delegación ve el máximo ya elevado. Se edita solo antes de la apertura; con la fase abierta queda bloqueada. Lo declarado es el máximo de la lista larga, y en la nominal vuelve el cupo oficial: el comité organizador escoge quiénes quedan."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a5-app .prev",
        "body": "El sistema acepta registros únicamente dentro de la ventana: el estado cambia entre Aún no abre, Abierta y Cerrada según la fecha."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a5-app .warnb",
        "body": "Al cerrar, se congela lo registrado y se habilita el certificado de cierre."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "HU-IN-P11",
    "titulo": "Nivel del cupo: por deporte, modalidad o prueba",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html?p=a1&v=hoy:2027-02-15T12:00,nivel:Canotaje",
        "body": "Antes de abrir la numérica, el Admin decide por cada deporte si el cupo va al deporte completo, a cada modalidad o a cada prueba."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-nv-n",
        "body": "Canotaje va por deporte: Slalom y Kayak Cross comparten un solo cupo de 6 + 2 por género (correo de Daniel, 2-dic)."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-nv-no",
        "body": "Un nivel que la hoja no sostiene no se ofrece y dice por qué: en 0, el deporte quedaría oculto para el Delegado."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-nv-u",
        "body": "Antes de aplicar se ven las filas de cupo que quedarían, con el cupo de cada una."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a1&v=hoy:2027-02-15T12:00,nivel:Vela",
        "body": "Vela va por prueba: cada bote y cada tabla con su cupo, sin el rango 2–3 de antes."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-nv-u",
        "body": "ILCA 7, Optimist, Sunfish, Snipe… La prueba mixta sin suplentes en la hoja queda «sin suplentes»."
      },
      {
        "t": "goto",
        "url": "../../../admin.html?p=a1&v=hoy:2027-03-15T12:00,nivel:Canotaje",
        "body": "Con la numérica abierta, el nivel queda fijo."
      },
      {
        "t": "note",
        "sel": "iframe[name=\"maqueta\"] >> #a1-nv-lk",
        "body": "Cambiar el nivel cambia las filas que declaran las delegaciones, por eso se bloquea al abrir y el aviso dice cómo probarlo."
      }
    ],
    "grupo": "Inscripción numérica"
  },
  {
    "id": "NO-1",
    "hu": ["HU-NO-P08"],
    "titulo": "Revisar solicitudes de sobreestimación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html#nominal",
        "body": "El admin sigue la nominal en solo lectura: decide el comité."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"nm-tsol\"]",
        "body": "Aquí llegan las solicitudes de sobreestimación que pide el comité, y el admin las aprueba o rechaza. Mientras una esté pendiente, esa delegación no se puede finalizar. Si todavía no hay ninguna, la tabla lo indica."
      }
    ],
    "grupo": "Inscripción nominal"
  },
  {
    "id": "LL-1",
    "hu": ["HU-LL-P06"],
    "titulo": "Consultar la lista larga",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html#lista-larga",
        "body": "Lo inscrito por cada delegación, sin editar."
      },
      {
        "t": "note",
        "sel": ".ll-hd",
        "body": "Arriba, el estado de la fase y el avance de todas las delegaciones: deportistas inscritos frente a los cupos declarados."
      },
      {
        "t": "note",
        "sel": "section[aria-labelledby=\"ll-tdel\"]",
        "body": "Cada fila es una delegación con lo inscrito, lo declarado y el avance. «Ver detalle» abre su lista, sin editar."
      }
    ],
    "grupo": "Lista larga"
  }
];
