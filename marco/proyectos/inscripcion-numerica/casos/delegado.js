/* Casos guiados del rol: lista larga y nominal (la numérica tiene sus recorridos por historia). */
window.CASOS = [
  {
    "id": "LL-1",
    "titulo": "Inscribir un deportista en la lista larga",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html#lista-larga",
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
    ]
  },
  {
    "id": "LL-2",
    "titulo": "Importar la lista por plantilla",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html#lista-larga",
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
    ]
  },
  {
    "id": "LL-3",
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
        "body": "Con búsqueda y filtro por estado: completa, parcial o sin inscribir."
      }
    ]
  },
  {
    "id": "NO-1",
    "titulo": "Consultar el resultado de la nominal",
    "plataforma": "web",
    "steps": [
      {
        "t": "goto",
        "url": "../../../delegado.html#nominal",
        "body": "El delegado solo ve la última versión finalizada por el comité: promovidos y no promovidos, con nombre."
      }
    ]
  }
];
