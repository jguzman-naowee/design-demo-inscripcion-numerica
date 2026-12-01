/* Casos guiados del rol: lista larga y nominal (la numérica tiene sus recorridos por historia). */
window.CASOS = [
  {
    "id": "NO-1",
    "titulo": "Decidir quién se promueve en una delegación",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#nominal",
        "body": "Las 34 delegaciones con su estado: pendiente, en borrador o finalizada."
      },
      {
        "t": "click",
        "sel": "[data-est=\"pend\"]",
        "body": "Filtramos las pendientes."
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
    ]
  },
  {
    "id": "NO-2",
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
    ]
  },
  {
    "id": "NO-3",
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
    ]
  },
  {
    "id": "LL-1",
    "titulo": "Seguir la lista larga de todas las delegaciones",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../comite.html#lista-larga",
        "body": "Lo inscrito por cada delegación frente a lo que declaró, en solo lectura."
      }
    ]
  }
];
