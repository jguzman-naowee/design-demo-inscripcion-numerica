/* Generado por scripts/registrar.mjs: no editar a mano. */
window.DEMO = {
  "nombre": "Inscripción numérica",
  "cliente": "Juegos Deportivos Nacionales 2027",
  "iniciales": "IN",
  "sdk": "original",
  "logo": "demo-logo.png"
};
window.PROYECTOS = [
  {
    "id": "inscripcion-numerica",
    "motor": 1,
    "nombre": "Inscripción numérica",
    "fase": "Fase 1",
    "etiqueta": "Ministerio del Deporte",
    "descripcion": "Cupos, declaración de atletas y consolidado de la fase numérica.",
    "roles": [
      {
        "id": "admin",
        "etiqueta": "Admin de plataforma",
        "quien": "Naowee",
        "ini": "AP",
        "desc": "Carga los cupos oficiales y la ventana de la fase.",
        "puede": [
          "cupos",
          "limites",
          "ventana",
          "sobreestimacion",
          "cambios-cupo",
          "ll-consultar",
          "ll-descargar",
          "no-aprobar",
          "no-avance"
        ]
      },
      {
        "id": "delegado",
        "etiqueta": "Delegado",
        "quien": "Representante encargado",
        "ini": "DE",
        "desc": "Declara atletas y suplentes de su delegación y descarga el certificado.",
        "puede": [
          "declarar",
          "confirmar",
          "avance",
          "certificado",
          "ll-inscribir",
          "ll-pruebas",
          "ll-descargar",
          "no-resultado"
        ]
      },
      {
        "id": "comite",
        "etiqueta": "Comité organizador",
        "quien": "Ministerio",
        "ini": "CO",
        "desc": "Sigue el avance: consolidado, quién falta y reportes.",
        "puede": [
          "consolidado",
          "quien-falta",
          "reportes",
          "ll-consultar",
          "ll-descargar",
          "no-promover",
          "no-finalizar",
          "no-cerrar",
          "no-solicitar",
          "no-avance"
        ]
      }
    ],
    "capacidades": [
      {
        "id": "cupos",
        "etiqueta": "Parametrizar cupos (uno a uno o desde Excel)",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "limites",
        "etiqueta": "Definir límites conjuntos",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "ventana",
        "etiqueta": "Abrir y cerrar la ventana",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "sobreestimacion",
        "etiqueta": "Fijar el % de sobreestimación (hasta la apertura)",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "cambios-cupo",
        "etiqueta": "Cambiar cupos a mitad de fase",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "declarar",
        "etiqueta": "Declarar atletas y suplentes",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "confirmar",
        "etiqueta": "Confirmar y modificar la declaración",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "avance",
        "etiqueta": "Descargar el avance de la declaración",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "certificado",
        "etiqueta": "Descargar el certificado de cierre",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "consolidado",
        "etiqueta": "Ver el consolidado por deporte y por delegación",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "quien-falta",
        "etiqueta": "Seguir quién falta y enviar recordatorios",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "reportes",
        "etiqueta": "Exportar y descargar reportes",
        "grupo": "Inscripción numérica"
      },
      {
        "id": "ll-inscribir",
        "etiqueta": "Inscribir deportistas (uno a uno o por plantilla)",
        "grupo": "Lista larga"
      },
      {
        "id": "ll-pruebas",
        "etiqueta": "Registrar las pruebas de cada deportista",
        "grupo": "Lista larga"
      },
      {
        "id": "ll-consultar",
        "etiqueta": "Consultar la lista larga de todas las delegaciones",
        "grupo": "Lista larga"
      },
      {
        "id": "ll-descargar",
        "etiqueta": "Descargar la lista larga",
        "grupo": "Lista larga"
      },
      {
        "id": "no-promover",
        "etiqueta": "Decidir quién se promueve",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-finalizar",
        "etiqueta": "Finalizar y reabrir delegaciones",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-cerrar",
        "etiqueta": "Cerrar la inscripción nominal",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-solicitar",
        "etiqueta": "Solicitar sobreestimación por deporte",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-aprobar",
        "etiqueta": "Aprobar o rechazar solicitudes de sobreestimación",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-avance",
        "etiqueta": "Seguir el avance de la fase nominal",
        "grupo": "Inscripción nominal"
      },
      {
        "id": "no-resultado",
        "etiqueta": "Consultar el resultado de su delegación",
        "grupo": "Inscripción nominal"
      }
    ],
    "apps": [
      {
        "id": "admin",
        "nombre": "Admin de plataforma",
        "sdk": "original",
        "rolInicial": "admin",
        "almacen": "naowee-inscnum-",
        "pantallas": [
          {
            "id": "a5",
            "codigo": "A5",
            "titulo": "Ventana de la fase",
            "query": {
              "p": "a5"
            }
          },
          {
            "id": "a1",
            "codigo": "A1",
            "titulo": "Pestaña Cupos",
            "query": {
              "p": "a1"
            }
          },
          {
            "id": "a2",
            "codigo": "A2",
            "titulo": "Importar desde Excel",
            "query": {
              "p": "a2"
            }
          },
          {
            "id": "a3",
            "codigo": "A3",
            "titulo": "Editar el cupo de una modalidad",
            "query": {
              "p": "a3"
            }
          },
          {
            "id": "a4",
            "codigo": "A4",
            "titulo": "Límites conjuntos",
            "query": {
              "p": "a4"
            }
          },
          {
            "id": "a6",
            "codigo": "A6",
            "titulo": "Cambios a mitad de fase",
            "query": {
              "p": "a6"
            }
          },
          {
            "id": "lista-larga",
            "codigo": "LL",
            "titulo": "Lista larga",
            "hash": "#lista-larga"
          },
          {
            "id": "nominal",
            "codigo": "NO",
            "titulo": "Nominal",
            "hash": "#nominal"
          }
        ],
        "web": {
          "inicio": "../../../admin.html",
          "roles": [
            "admin"
          ]
        }
      },
      {
        "id": "delegado",
        "nombre": "Delegado",
        "sdk": "original",
        "rolInicial": "delegado",
        "almacen": "naowee-inscnum-",
        "pantallas": [
          {
            "id": "n2",
            "codigo": "N2",
            "titulo": "Inscripción numérica (etapas + grilla)",
            "query": {
              "p": "n2"
            }
          },
          {
            "id": "n3",
            "codigo": "N3",
            "titulo": "Error de cupo",
            "query": {
              "p": "n3"
            }
          },
          {
            "id": "n4",
            "codigo": "N4",
            "titulo": "Composición de equipo",
            "query": {
              "p": "n4"
            }
          },
          {
            "id": "n5",
            "codigo": "N5",
            "titulo": "Tope de delegación",
            "query": {
              "p": "n5"
            }
          },
          {
            "id": "n6",
            "codigo": "N6",
            "titulo": "Guardar y confirmar",
            "query": {
              "p": "n6"
            }
          },
          {
            "id": "n7",
            "codigo": "N7",
            "titulo": "Cerrada y certificado",
            "query": {
              "p": "n7",
              "v": "ventana:cerrada"
            }
          },
          {
            "id": "estados",
            "codigo": "EV",
            "titulo": "Estados de la ventana",
            "query": {
              "p": "estados"
            }
          },
          {
            "id": "lista-larga",
            "codigo": "LL",
            "titulo": "Lista larga",
            "hash": "#lista-larga"
          },
          {
            "id": "nominal",
            "codigo": "NO",
            "titulo": "Nominal",
            "hash": "#nominal"
          }
        ],
        "web": {
          "inicio": "../../../delegado.html",
          "roles": [
            "delegado"
          ]
        }
      },
      {
        "id": "comite",
        "nombre": "Comité organizador",
        "sdk": "original",
        "rolInicial": "comite",
        "almacen": "naowee-inscnum-",
        "pantallas": [
          {
            "id": "c1",
            "codigo": "C1",
            "titulo": "Consolidado: por deporte y por delegación",
            "query": {
              "p": "c1"
            }
          },
          {
            "id": "c3",
            "codigo": "C3",
            "titulo": "Quién falta",
            "query": {
              "p": "c3"
            }
          },
          {
            "id": "c4",
            "codigo": "C4",
            "titulo": "Exportar",
            "query": {
              "p": "c4"
            }
          },
          {
            "id": "c5",
            "codigo": "C5",
            "titulo": "Reporte consolidado",
            "query": {
              "p": "c5"
            }
          },
          {
            "id": "lista-larga",
            "codigo": "LL",
            "titulo": "Lista larga",
            "hash": "#lista-larga"
          },
          {
            "id": "nominal",
            "codigo": "NO",
            "titulo": "Nominal",
            "hash": "#nominal"
          }
        ],
        "web": {
          "inicio": "../../../comite.html",
          "roles": [
            "comite"
          ]
        }
      }
    ],
    "docs": {
      "historias": "docs/historias.json",
      "fases": [
        {
          "id": "f1",
          "nombre": "1 · Inscripción numérica",
          "actual": true,
          "titulo": "Cupos y declaración",
          "pestanas": [
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "parametrizacion-de-cupos",
                "captura-de-cantidades",
                "validaciones",
                "reportes",
                "certificado-de-cierre",
                "experiencia-del-delegado",
                "seguimiento",
                "delegado",
                "admin",
                "comite",
                "Inscripción numérica"
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "parametrizacion-de-cupos",
                "captura-de-cantidades",
                "validaciones",
                "reportes",
                "certificado-de-cierre",
                "experiencia-del-delegado",
                "seguimiento",
                "delegado",
                "admin",
                "comite",
                "Inscripción numérica"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Mapa de flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-numerica.json"
            },
            {
              "id": "roles-fase",
              "etiqueta": "Qué puede cada rol",
              "seccion": "roles",
              "grupos": [
                "parametrizacion-de-cupos",
                "captura-de-cantidades",
                "validaciones",
                "reportes",
                "certificado-de-cierre",
                "experiencia-del-delegado",
                "seguimiento",
                "delegado",
                "admin",
                "comite",
                "Inscripción numérica"
              ]
            },
            {
              "id": "descargas",
              "etiqueta": "Archivos generables",
              "url": "../../../comparativo-descargas.html"
            }
          ]
        },
        {
          "id": "f2",
          "nombre": "2 · Lista larga",
          "titulo": "Deportistas hasta lo declarado",
          "pestanas": [
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Mapa de flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-lista-larga.json"
            },
            {
              "id": "roles-fase",
              "etiqueta": "Qué puede cada rol",
              "seccion": "roles",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            }
          ]
        },
        {
          "id": "f3",
          "nombre": "3 · Inscripción nominal",
          "titulo": "El comité promueve contra el cupo oficial",
          "pestanas": [
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Mapa de flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-nominal.json"
            },
            {
              "id": "roles-fase",
              "etiqueta": "Qué puede cada rol",
              "seccion": "roles",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            }
          ]
        }
      ],
      "vistas": "docs/vistas.json"
    },
    "cambios": {
      "pendiente": [
        {
          "id": "CH-002",
          "tipo": "ajuste",
          "texto": "Sin panel de casos en la vista Demo hasta tener historias de usuario",
          "fecha": "2026-11-30"
        },
        {
          "id": "CH-003",
          "tipo": "nuevo",
          "texto": "Panel de la demo con pantallas, historias por rol y simulación",
          "detalle": "Dentro del marco la app ya no muestra «Configuraciones Demo»; perfil Gestor/Auxiliar y controles de simulación pasan al panel.",
          "fecha": "2026-11-30"
        }
      ],
      "versiones": [
        {
          "version": "0.1.0",
          "fecha": "2026-11-30",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "texto": "Demo montada en el marco: tres apps por rol, casos de entrada y documentación de la fase",
              "detalle": "Admin, Delegado y Comité como apps web; mapa de flujos y comparativo de descargas como pestañas."
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/design-demo-inscripcion-numerica"
    }
  }
];
