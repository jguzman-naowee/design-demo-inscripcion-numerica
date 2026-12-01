/* Casos guiados del rol: lista larga y nominal (la numérica tiene sus recorridos por historia). */
window.CASOS = [
  {
    "id": "NO-1",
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
        "sel": "[data-sest=\"\"]",
        "body": "Las solicitudes del comité se aprueban o rechazan aquí; mientras estén pendientes, esa delegación no se puede finalizar."
      }
    ]
  },
  {
    "id": "LL-1",
    "titulo": "Consultar la lista larga",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../admin.html#lista-larga",
        "body": "Lo inscrito por cada delegación, sin editar."
      }
    ]
  }
];
