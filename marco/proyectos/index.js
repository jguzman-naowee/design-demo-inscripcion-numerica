/* Generado por scripts/registrar.mjs: no editar a mano. */
window.DEMO = {
  "nombre": "Inscripción numérica",
  "cliente": "Juegos Deportivos Nacionales 2027",
  "iniciales": "IN",
  "sdk": "stencil",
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
          "nivel-cupo",
          "ll-consultar",
          "ll-cambio-consultar",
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
          "ll-cambio-completar",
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
          "ll-cambio-consultar",
          "ll-cambio-decidir",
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
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-01 · HU-IN-P06",
        "desc": "Atletas y suplentes por deporte, modalidad y género."
      },
      {
        "id": "limites",
        "etiqueta": "Definir límites conjuntos",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-02"
      },
      {
        "id": "ventana",
        "etiqueta": "Abrir y cerrar la ventana",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-03"
      },
      {
        "id": "sobreestimacion",
        "etiqueta": "Fijar el % de sobreestimación (hasta la apertura)",
        "grupo": "Inscripción numérica",
        "origen": "Decisión 27-nov-2026",
        "desc": "Editable hasta la apertura; luego bloqueado."
      },
      {
        "id": "cambios-cupo",
        "etiqueta": "Cambiar cupos a mitad de fase",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-P07"
      },
      {
        "id": "nivel-cupo",
        "etiqueta": "Fijar el nivel del cupo por deporte",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-P11"
      },
      {
        "id": "declarar",
        "etiqueta": "Declarar atletas y suplentes",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-04 · HU-IN-06",
        "desc": "Solo en modalidades declaradas en la intención; gestor o auxiliar."
      },
      {
        "id": "confirmar",
        "etiqueta": "Confirmar y modificar la declaración",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-06 · D17"
      },
      {
        "id": "avance",
        "etiqueta": "Descargar el avance de la declaración",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-P10"
      },
      {
        "id": "certificado",
        "etiqueta": "Descargar el certificado de cierre",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-16"
      },
      {
        "id": "consolidado",
        "etiqueta": "Ver el consolidado por deporte y por delegación",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-05 · HU-IN-P08"
      },
      {
        "id": "quien-falta",
        "etiqueta": "Seguir quién falta y enviar recordatorios",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-P09"
      },
      {
        "id": "reportes",
        "etiqueta": "Exportar y descargar reportes",
        "grupo": "Inscripción numérica",
        "origen": "HU-IN-14 · HU-IN-15 · HU-IN-17"
      },
      {
        "id": "ll-inscribir",
        "etiqueta": "Inscribir deportistas (uno a uno o por plantilla)",
        "grupo": "Lista larga",
        "origen": "HU-LL-P01 · HU-LL-P02 · HU-LL-P04",
        "desc": "Atleta o suplente, cada rol hasta su máximo declarado."
      },
      {
        "id": "ll-pruebas",
        "etiqueta": "Registrar las pruebas de cada deportista",
        "grupo": "Lista larga",
        "origen": "HU-LL-P03"
      },
      {
        "id": "ll-cambio-completar",
        "etiqueta": "Completar el cambio de delegación de un deportista",
        "grupo": "Lista larga",
        "origen": "HU-LL-P09",
        "desc": "Certificados de retiro y de ingreso, con un solo envío al comité."
      },
      {
        "id": "ll-consultar",
        "etiqueta": "Consultar la lista larga de todas las delegaciones",
        "grupo": "Lista larga",
        "origen": "HU-LL-P06"
      },
      {
        "id": "ll-cambio-consultar",
        "etiqueta": "Consultar los cambios de delegación",
        "grupo": "Lista larga",
        "origen": "HU-LL-P06"
      },
      {
        "id": "ll-cambio-decidir",
        "etiqueta": "Aprobar o rechazar cambios de delegación",
        "grupo": "Lista larga",
        "origen": "HU-LL-P10",
        "desc": "Solo casos en revisión, hasta que abra la nominal."
      },
      {
        "id": "ll-descargar",
        "etiqueta": "Descargar la lista larga",
        "grupo": "Lista larga",
        "origen": "HU-LL-P07"
      },
      {
        "id": "no-promover",
        "etiqueta": "Decidir quién se promueve",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P01 · HU-NO-P02",
        "desc": "Promovido, promovido como suplente o no promovido, contra el cupo oficial."
      },
      {
        "id": "no-finalizar",
        "etiqueta": "Finalizar y reabrir delegaciones",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P03"
      },
      {
        "id": "no-cerrar",
        "etiqueta": "Cerrar la inscripción nominal",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P04"
      },
      {
        "id": "no-solicitar",
        "etiqueta": "Solicitar sobreestimación por deporte",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P07"
      },
      {
        "id": "no-aprobar",
        "etiqueta": "Aprobar o rechazar solicitudes de sobreestimación",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P08"
      },
      {
        "id": "no-avance",
        "etiqueta": "Seguir el avance de la fase nominal",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P06"
      },
      {
        "id": "no-resultado",
        "etiqueta": "Consultar el resultado de su delegación",
        "grupo": "Inscripción nominal",
        "origen": "HU-NO-P05"
      }
    ],
    "apps": [
      {
        "id": "admin",
        "nombre": "Admin de plataforma",
        "sdk": "stencil",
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
        },
        "casos": "casos/admin.js"
      },
      {
        "id": "delegado",
        "nombre": "Delegado",
        "sdk": "stencil",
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
        },
        "casos": "casos/delegado.js"
      },
      {
        "id": "comite",
        "nombre": "Comité organizador",
        "sdk": "stencil",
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
        },
        "casos": "casos/comite.js"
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
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json",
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
              ],
              "junta": [
                {
                  "seccion": "casos"
                }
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
              ],
              "lente": "Catálogo",
              "junta": [
                {
                  "seccion": "responsive",
                  "fuente": "docs/responsive.json",
                  "etiqueta": "Responsive",
                  "como": "lente"
                }
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-numerica.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos.json",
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
              ],
              "junta": [
                {
                  "id": "reglas",
                  "seccion": "tecnica",
                  "fuente": "docs/tecnica.json",
                  "comunes": false,
                  "titulo": "Reglas de la fase",
                  "sub": "Cómo calcula y valida la demo en esta fase, qué se decidió y qué falta confirmar. La arquitectura, el almacenamiento y el contrato con el back están en «Base técnica»."
                }
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "comunes": "solo",
              "final": true
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json",
              "final": true
            },
            {
              "id": "cambios",
              "etiqueta": "Changelog",
              "seccion": "cambios",
              "final": true,
              "transversal": true
            },
            {
              "id": "sdk-app",
              "etiqueta": "Demo → SDK App",
              "url": "../../../demo-sdk-app.html",
              "final": true,
              "transversal": true
            }
          ]
        },
        {
          "id": "f2",
          "nombre": "2 · Lista larga",
          "titulo": "Deportistas hasta lo declarado",
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ],
              "junta": [
                {
                  "seccion": "casos"
                }
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ],
              "lente": "Catálogo",
              "junta": [
                {
                  "seccion": "responsive",
                  "fuente": "docs/responsive.json",
                  "etiqueta": "Responsive",
                  "como": "lente"
                }
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-lista-larga.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ],
              "junta": [
                {
                  "id": "reglas",
                  "seccion": "tecnica",
                  "fuente": "docs/tecnica.json",
                  "comunes": false,
                  "titulo": "Reglas de la fase",
                  "sub": "Cómo calcula y valida la demo en esta fase, qué se decidió y qué falta confirmar. La arquitectura, el almacenamiento y el contrato con el back están en «Base técnica»."
                }
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "comunes": "solo",
              "final": true
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json",
              "final": true
            },
            {
              "id": "cambios",
              "etiqueta": "Changelog",
              "seccion": "cambios",
              "final": true,
              "transversal": true
            },
            {
              "id": "sdk-app",
              "etiqueta": "Demo → SDK App",
              "url": "../../../demo-sdk-app.html",
              "final": true,
              "transversal": true
            }
          ]
        },
        {
          "id": "f3",
          "nombre": "3 · Inscripción nominal",
          "titulo": "El comité promueve contra el cupo oficial",
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ],
              "junta": [
                {
                  "seccion": "casos"
                }
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ],
              "lente": "Catálogo",
              "junta": [
                {
                  "seccion": "responsive",
                  "fuente": "docs/responsive.json",
                  "etiqueta": "Responsive",
                  "como": "lente"
                }
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-nominal.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ],
              "junta": [
                {
                  "id": "reglas",
                  "seccion": "tecnica",
                  "fuente": "docs/tecnica.json",
                  "comunes": false,
                  "titulo": "Reglas de la fase",
                  "sub": "Cómo calcula y valida la demo en esta fase, qué se decidió y qué falta confirmar. La arquitectura, el almacenamiento y el contrato con el back están en «Base técnica»."
                }
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "comunes": "solo",
              "final": true
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json",
              "final": true
            },
            {
              "id": "cambios",
              "etiqueta": "Changelog",
              "seccion": "cambios",
              "final": true,
              "transversal": true
            },
            {
              "id": "sdk-app",
              "etiqueta": "Demo → SDK App",
              "url": "../../../demo-sdk-app.html",
              "final": true,
              "transversal": true
            }
          ]
        }
      ],
      "vistas": "docs/vistas.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
        {
          "version": "0.12.0",
          "fecha": "2026-12-22",
          "cambios": [
            {
              "id": "CH-101",
              "tipo": "nuevo",
              "texto": "Admin: la lista larga y la nominal tienen pestañas «Delegaciones · Configuración de la fase», con la ventana de registro editable hasta la apertura, las etapas de la fase y lo heredado de las fases anteriores en solo lectura",
              "detalle": "Antes sus fechas solo cambiaban desde Simular. Cada fase abre después del cierre de la anterior y cierra antes de que abra la siguiente; si no, no se guarda y se explica el motivo. En la nominal se aclara que el cierre sigue siendo del comité organizador o de la fecha.",
              "donde": "Admin › Lista larga › Configuración de la fase · Admin › Nominal › Configuración de la fase",
              "hu": [
                "HU-LL-P08",
                "HU-NO-P11"
              ],
              "fecha": "2026-12-21",
              "app": "admin",
              "ver": "../../../admin.html#lista-larga/configuracion",
              "commits": [
                "2cca549"
              ]
            },
            {
              "id": "CH-102",
              "tipo": "ajuste",
              "texto": "La línea de etapas muestra las fechas de la lista larga y de la nominal que configuró el Admin (antes eran fijas)",
              "donde": "Etapas de inscripción",
              "hu": [
                "HU-LL-P08",
                "HU-NO-P11"
              ],
              "fecha": "2026-12-21",
              "commits": [
                "2cca549"
              ]
            },
            {
              "id": "CH-103",
              "tipo": "nuevo",
              "texto": "Delegado: al inscribir, la lista larga avisa si el deportista estaba en otra delegación en 2023 y lo deja inscrito con la etiqueta «Cambio de delegación»",
              "ambito": "demo",
              "detalle": "Dice qué delegación era y no bloquea: queda con «Faltan documentos», ocupa cupo y cuenta como inscrito. Si el comité ya lo rechazó en esa delegación, no deja volver a inscribirlo. El cruce es por número de documento, con una base ficticia.",
              "donde": "Delegado › Lista larga › Inscribir deportista",
              "hu": [
                "HU-LL-P09"
              ],
              "fecha": "2026-12-22",
              "app": "delegado",
              "ver": "../../../delegado.html?v=ll:inscribir,ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-104",
              "tipo": "nuevo",
              "texto": "Delegado: la carga masiva cuenta aparte las filas con cambio de delegación, con la delegación de 2023 de cada una",
              "ambito": "demo",
              "detalle": "No son errores: se inscriben y después se completan desde la lista. Un documento ya rechazado por el comité sí sale como fila con error.",
              "donde": "Delegado › Lista larga › Importar inscripciones › Revisar validación",
              "hu": [
                "HU-LL-P09",
                "HU-LL-P04"
              ],
              "fecha": "2026-12-22",
              "app": "delegado",
              "ver": "../../../delegado.html?v=ll:revision,ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-105",
              "tipo": "nuevo",
              "texto": "Delegado: «Completar» abre el cambio de delegación para cargar los certificados de retiro y de ingreso y enviarlos al comité",
              "ambito": "demo",
              "detalle": "PDF, JPG o PNG de hasta 5 MB cada uno. Se envía una sola vez, con los dos; después el caso queda en revisión y en solo lectura.",
              "donde": "Delegado › Lista larga › Completar",
              "hu": [
                "HU-LL-P09"
              ],
              "fecha": "2026-12-22",
              "app": "delegado",
              "ver": "../../../delegado.html?v=ll:cambio,ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-106",
              "tipo": "nuevo",
              "texto": "Delegado: la lista larga avisa qué decidió el comité sobre cada cambio de delegación, con el motivo si lo rechazó",
              "ambito": "demo",
              "detalle": "El aviso se queda hasta descartarlo. Los rechazados salen de la tabla, liberan su cupo y siguen en «Fuera de la lista» con «Ver decisión».",
              "donde": "Delegado › Lista larga",
              "hu": [
                "HU-LL-P09"
              ],
              "fecha": "2026-12-22",
              "app": "delegado",
              "ver": "../../../delegado.html?v=ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-107",
              "tipo": "nuevo",
              "texto": "Comité: pestaña «Cambios de delegación» en la lista larga para ver los certificados y aprobar o rechazar cada caso",
              "ambito": "demo",
              "detalle": "Reúne los casos de todas las delegaciones, con filtro por estado. Rechazar exige un motivo, saca al deportista, libera el cupo e impide que esa delegación lo vuelva a inscribir. Antes el comité solo consultaba esta fase.",
              "donde": "Comité › Lista larga › Cambios de delegación",
              "hu": [
                "HU-LL-P10"
              ],
              "fecha": "2026-12-22",
              "app": "comite",
              "ver": "../../../comite.html?v=ll:cambios,ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-108",
              "tipo": "nuevo",
              "texto": "Admin: la lista larga suma la pestaña «Cambios de delegación», solo de consulta, y la tarjeta «Base 2023» en Configuración de la fase",
              "ambito": "demo",
              "detalle": "La tarjeta dice cuántos registros trae la base, cuándo se recibió y que el cruce es por documento. No tiene carga.",
              "donde": "Admin › Lista larga › Cambios de delegación · Admin › Lista larga › Configuración de la fase",
              "hu": [
                "HU-LL-P06",
                "HU-LL-P08"
              ],
              "fecha": "2026-12-22",
              "app": "admin",
              "ver": "../../../admin.html?v=ll:cambios,ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-109",
              "tipo": "ajuste",
              "texto": "Al quitar a un deportista con un cambio de delegación en revisión, la confirmación avisa que el caso se retira y que deberá cargar los certificados otra vez",
              "ambito": "demo",
              "donde": "Delegado › Lista larga › Quitar",
              "hu": [
                "HU-LL-P09"
              ],
              "fecha": "2026-12-22",
              "app": "delegado",
              "ver": "../../../delegado.html?v=ciclo:abierta#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-110",
              "tipo": "ajuste",
              "texto": "A la nominal solo llegan los deportistas con el cambio de delegación aprobado y los que nunca tuvieron uno",
              "ambito": "demo",
              "donde": "Comité › Nominal",
              "hu": [
                "HU-LL-P10",
                "HU-NO-P01"
              ],
              "fecha": "2026-12-22",
              "app": "comite",
              "ver": "../../../comite.html#nominal",
              "commits": [
                "abc8c5e"
              ]
            },
            {
              "id": "CH-111",
              "tipo": "nuevo",
              "texto": "Al cerrar la lista larga vencen los cambios de delegación sin documentos, y el comité todavía decide los que están en revisión hasta que abra la nominal",
              "ambito": "demo",
              "detalle": "El comité ve cuántos faltan y la fecha límite; el delegado solo conserva «Ver caso». Lo que quede sin decidir también vence.",
              "donde": "Lista larga cerrada › Cambios de delegación",
              "hu": [
                "HU-LL-P09",
                "HU-LL-P10"
              ],
              "fecha": "2026-12-22",
              "ver": "../../../comite.html?v=ll:cambios,ciclo:cerrada#lista-larga",
              "commits": [
                "abc8c5e"
              ]
            }
          ]
        },
        {
          "version": "0.11.2",
          "fecha": "2026-12-21",
          "cambios": [
            {
              "id": "CH-098",
              "tipo": "arreglo",
              "texto": "Porrismo · Cheer Nivel 4: el cupo pasa a 8 hombres y 4 mujeres, como dice el instructivo (estaba invertido)",
              "ambito": "demo",
              "detalle": "La composición mixta queda «MASC 8 / FEM 4 + 1 suplente de cualquier género»; el límite conjunto de 12 + 1 no cambia. Fuente: Instructivo de Competencia de Porrismo, firmado el 4-jul-2025.",
              "donde": "Admin › Numérica › Cupos · Delegado › Declaración numérica",
              "hu": [
                "HU-IN-01",
                "HU-IN-02"
              ],
              "fecha": "2026-12-21",
              "commits": [
                "96a3148"
              ]
            },
            {
              "id": "CH-099",
              "tipo": "arreglo",
              "texto": "Vela: cada prueba lleva 1 suplente por género; Wingfoil, Optimist y Snipe ganan su suplente y Snipe pasa a 2 atletas de cualquier sexo",
              "ambito": "demo",
              "detalle": "Las tres mixtas quedan «N de cualquier sexo + 1 suplente» y su límite conjunto suma 1 suplente (antes sin suplentes); Snipe estaba como 1 hombre + 1 mujer. Confirmado por Producto el 21-dic sobre el Instructivo de Vela.",
              "donde": "Admin › Numérica › Cupos · Delegado › Declaración numérica",
              "hu": [
                "HU-IN-01",
                "HU-IN-02"
              ],
              "fecha": "2026-12-21",
              "commits": [
                "96a3148"
              ]
            },
            {
              "id": "CH-100",
              "tipo": "ajuste",
              "texto": "Porrismo · Pom y Hip Hop: la composición dice «6 de cualquier sexo + 1 suplente» (antes «MASC 6»)",
              "detalle": "Confirmado por Producto el 21-dic sobre el Instructivo de Porrismo; el límite conjunto de 6 + 1 no cambia.",
              "fecha": "2026-12-21",
              "commits": [
                "96a3148"
              ]
            }
          ],
          "hasta": "96e5b6e"
        },
        {
          "version": "0.11.1",
          "fecha": "2026-12-18",
          "cambios": [
            {
              "id": "CH-094",
              "tipo": "ajuste",
              "texto": "Los paginadores de las tablas quedan abajo y centrados: lista larga, vista previa de la carga masiva del Admin y reporte consolidado del Comité",
              "detalle": "Antes estaban arriba a la derecha (lista larga), a la derecha (vista previa del Admin) o a la izquierda (reporte del Comité). Los de Cupos del Admin y «Por deporte» del Comité ya estaban así.",
              "fecha": "2026-12-17",
              "hu": [
                "HU-LL-P05",
                "HU-IN-P06"
              ],
              "donde": "Lista larga · Admin › Carga masiva · Comité › Reporte consolidado",
              "commits": [
                "efefb2d"
              ]
            },
            {
              "id": "CH-095",
              "tipo": "ajuste",
              "texto": "La sobreestimación del cupo también sube los suplentes y redondea de forma normal: con 40 %, 18 pasa a 25 y 4 a 6 (antes, hacia arriba y sin suplentes)",
              "ambito": "demo",
              "detalle": "Aplica en la numérica de los tres roles, en la lista larga y en la excepción de la nominal; los mínimos y la composición no cambian. Origen: retro de López del 15-dic, confirmado el 18-dic.",
              "donde": "Admin › Configuración de la fase · Delegado › Declaración numérica · Comité › Cupos · Lista larga · Nominal › Excepción",
              "hu": [
                "HU-IN-03",
                "HU-IN-07",
                "HU-LL-P05",
                "HU-NO-P07"
              ],
              "fecha": "2026-12-18",
              "commits": [
                "05ca36b"
              ]
            },
            {
              "id": "CH-096",
              "tipo": "ajuste",
              "texto": "El aviso de sobrestimación («Los cupos señalados… corresponden a una sobrestimación respecto a los… instructivos de competencia») aparece en la declaración numérica, el certificado, el avance y sus Excel",
              "ambito": "demo",
              "detalle": "Solo se muestra cuando la sobreestimación está activa. Texto aprobado el 18-dic desde la retro de López, punto 11.",
              "donde": "Delegado › Declaración numérica · Certificado · Avance",
              "hu": [
                "HU-IN-06",
                "HU-IN-16"
              ],
              "fecha": "2026-12-18",
              "app": "delegado",
              "ver": "../../../delegado.html#numerica/n2",
              "commits": [
                "05ca36b"
              ]
            },
            {
              "id": "CH-097",
              "tipo": "ajuste",
              "texto": "Delegado: el certificado de inscripción numérica también se descarga en Excel, con las mismas columnas del avance",
              "ambito": "demo",
              "donde": "Delegado › Certificado de inscripción numérica",
              "hu": [
                "HU-IN-16"
              ],
              "fecha": "2026-12-18",
              "app": "delegado",
              "ver": "../../../delegado.html#numerica/n7",
              "commits": [
                "05ca36b"
              ]
            }
          ],
          "hasta": "528957c"
        },
        {
          "version": "0.11.0",
          "fecha": "2026-12-17",
          "cambios": [
            {
              "id": "CH-075",
              "tipo": "ajuste",
              "texto": "Admin: en «Sin configurar», el porcentaje de sobreestimación muestra 0 mientras no se defina y se puede guardar así; antes el campo salía vacío",
              "fecha": "2026-12-14",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "fcb2621"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-076",
              "tipo": "ajuste",
              "texto": "Admin: el encabezado de la parametrización ya no muestra «Fases del evento»",
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "fcb2621"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-077",
              "tipo": "nuevo",
              "texto": "Nominal: una solicitud de sobreestimación sin responder al cierre por fecha queda «Vencida» y la delegación se finaliza con el cupo oficial",
              "detalle": "La tabla de solicitudes del Admin suma el filtro «Vencidas» y el detalle de la delegación muestra la solicitud vencida. Para verla: Simular › Ciclo de vida de la fase › Cerrada por fecha; Atlántico llega al cierre con una solicitud sin responder.",
              "donde": "Admin › Nominal › Solicitudes de sobreestimación",
              "hu": [
                "HU-NO-P08"
              ],
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "38c7371"
              ]
            },
            {
              "id": "CH-078",
              "tipo": "ajuste",
              "texto": "Nominal: antes de abrir, la columna «Por decidir» de la tabla de delegaciones muestra «—» en vez de contar a todos los inscritos",
              "donde": "Comité › Nominal · Admin › Nominal",
              "fecha": "2026-12-14",
              "commits": [
                "38c7371"
              ],
              "hu": [
                "HU-NO-P06"
              ]
            },
            {
              "id": "CH-079",
              "tipo": "ajuste",
              "texto": "Admin: el porcentaje de sobreestimación solo acepta números enteros de 0 a 100; el punto, la coma y otros caracteres no se pueden escribir ni pegar",
              "detalle": "Al intentarlo, el campo avisa «Solo números enteros: sin decimales.» Con un valor inválido, «Así queda» muestra «—» en vez de un resultado viejo, y los ceros a la izquierda se quitan al salir del campo.",
              "donde": "Admin › Numérica › Ventana de la fase",
              "fecha": "2026-12-14",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "4f1a951"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-080",
              "tipo": "ajuste",
              "texto": "Fechas de las fases según Daniel (7-dic): la lista larga abre el 01-05-2027 y la línea de etapas queda en cuatro",
              "ambito": "demo",
              "detalle": "La lista larga corre del 01-05 al 30-05-2027 (Nacionales); la etapa «Intención de participación» de 2025 sale y la de deportes y modalidades muestra 01-08 al 30-08-2026. Las fechas de Paranacionales (lista larga 01-06 al 30-06, nominal 01-10 al 30-10) se ven al pasar el cursor sobre la etapa. El Admin ya no deja cerrar la numérica a partir del 01-05-2027.",
              "donde": "Delegado › Numérica · Menú Inscripciones · Admin › Ventana de la fase",
              "fecha": "2026-12-16",
              "commits": [
                "e9f128c"
              ],
              "hu": [
                "HU-IN-P01",
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-081",
              "tipo": "ajuste",
              "texto": "Ecuestre sin campo «Mixto»: se declara por Hombres y Mujeres, con el cupo de la matriz (5 + 3 cada uno), en el admin, el comité, el delegado, la nominal y la lista larga; el reporte baja a 11 columnas, sin «Cupos Mixtos»",
              "detalle": "Desaparecen el tercer campo del formulario de cupo, la card «Mixto abierto» de Límites conjuntos, el filtro de género «Mixto» y el ejemplo de Ecuestre.",
              "fecha": "2026-12-17",
              "hu": [
                "HU-IN-01",
                "HU-IN-02",
                "HU-IN-04"
              ]
            },
            {
              "id": "CH-082",
              "tipo": "ajuste",
              "texto": "Admin: la ventana de la fase avisa con claridad que al llegar la apertura ya no se modifican la apertura ni el %, y se quita «Fechas de ejemplo»",
              "ambito": "demo",
              "detalle": "El aviso pasa a ser el subtítulo de la ventana y ya no dice «apertura presunta». También sale «Fechas de ejemplo» del encabezado de las pestañas.",
              "donde": "Admin › Numérica › Ventana de la fase",
              "fecha": "2026-12-17",
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-083",
              "tipo": "ajuste",
              "texto": "Admin: el pie del modal «Editar cupo» queda fijo abajo, con sombra, y el contenido pasa por detrás",
              "ambito": "demo",
              "donde": "Admin › Numérica › Cupos › Editar cupo",
              "fecha": "2026-12-17",
              "hu": [
                "HU-IN-01"
              ]
            },
            {
              "id": "CH-084",
              "tipo": "ajuste",
              "texto": "Admin: la ventana de registro y la sobreestimación del cupo son dos cards independientes, cada una con Editar, Cancelar y Guardar; los campos nacen bloqueados y solo se aplica al guardar (antes las fechas se guardaban solas)",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "doc": "cambios/CH-084-admin-la-ventana-de-registro-y-la.md",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-086",
              "tipo": "ajuste",
              "texto": "Admin: la pestaña «Ventana de la fase» pasa a llamarse «Configuración de la fase»",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-087",
              "tipo": "arreglo",
              "texto": "Admin: las pestañas Cupos, Límites conjuntos y Configuración de la fase marcan siempre la que se está mostrando, y el encabezado mantiene la misma altura en las tres",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a1",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-01",
                "HU-IN-02",
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-088",
              "tipo": "ajuste",
              "texto": "Admin: en Cupos, el encabezado muestra el evento en una línea y los demás datos más compactos",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a1",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-01"
              ]
            },
            {
              "id": "CH-089",
              "tipo": "ajuste",
              "texto": "Delegado: en la lista larga, el grupo por deporte se queda arriba al desplazar y gana fondo y sombra solo mientras está pegado",
              "fecha": "2026-12-17",
              "app": "delegado",
              "ver": "../../../delegado.html#lista-larga",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-LL-P05"
              ]
            },
            {
              "id": "CH-090",
              "tipo": "ajuste",
              "texto": "Delegado: con la lista larga cerrada, «Inscritos por modalidad» deja solo el título y «Ver todos los cupos», sin cards ni «cupos libres»",
              "fecha": "2026-12-17",
              "app": "delegado",
              "ver": "../../../delegado.html#lista-larga",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-LL-P05"
              ]
            },
            {
              "id": "CH-091",
              "tipo": "ajuste",
              "texto": "Admin: «Configuración de la fase» pasa a ser la última pestaña, después de Cupos y Límites conjuntos, y el Admin entra por Cupos (antes entraba por la ventana de la fase)",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a1",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-01",
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-092",
              "tipo": "ajuste",
              "texto": "Admin: con la fase Abierta o Cerrada la ventana ya no se edita (sin prórroga del cierre), y «Estado de la fase» pasa a una línea de etapas (edición, registro y cierre) con la etapa vigente marcada y cada fecha una sola vez",
              "fecha": "2026-12-17",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-IN-03"
              ]
            },
            {
              "id": "CH-093",
              "tipo": "ajuste",
              "texto": "Delegado: en la lista larga cerrada, la insignia «quedó en firme» va antes de «Descargar reporte»",
              "fecha": "2026-12-17",
              "app": "delegado",
              "ver": "../../../delegado.html#lista-larga",
              "commits": [
                "8d3ab4e"
              ],
              "hu": [
                "HU-LL-P07"
              ]
            }
          ],
          "hasta": "8d3ab4e"
        },
        {
          "version": "0.10.2",
          "fecha": "2026-12-14",
          "cambios": [
            {
              "id": "CH-065",
              "tipo": "arreglo",
              "texto": "Nominal: la fecha de finalización de algunas delegaciones salía como «010/09/2027»; ahora sale «10/09/2027»",
              "fecha": "2026-12-14",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-066",
              "tipo": "arreglo",
              "texto": "Admin: las solicitudes de sobreestimación de la nominal solo se aprueban o rechazan con la fase abierta, no antes de abrir ni después de cerrar",
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-067",
              "tipo": "ajuste",
              "texto": "Admin: «Reiniciar cambios de la sesión» también devuelve el Nivel del cupo a su valor inicial y borra lo declarado, la lista larga y la nominal guardados",
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-068",
              "tipo": "arreglo",
              "texto": "Admin: el Nivel del cupo se puede cambiar también en «Sin configurar»; quedaba bloqueado con el aviso de que la numérica ya abrió",
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-069",
              "tipo": "ajuste",
              "texto": "Aún no abre: la lista larga y la nominal arrancan sin inscritos ni decisiones",
              "detalle": "Antes la lista larga mostraba inscritos de ejemplo y la nominal dejaba como finalizadas a las delegaciones sin inscritos.",
              "fecha": "2026-12-14",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-070",
              "tipo": "ajuste",
              "texto": "Ciclo de vida de la fase: elegir un momento en Simular reinicia esa fase y las siguientes, igual en los tres roles",
              "detalle": "Se borra lo guardado (declaración, % de sobreestimación, lista larga y nominal) y las fechas vuelven a las de ejemplo, también de Abierta a Cerrada; antes, lo guardado volvía al regresar a un momento. Los cupos y el Nivel del cupo del Admin no cambian, y editar las fechas a mano no reinicia.",
              "fecha": "2026-12-14",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-071",
              "tipo": "arreglo",
              "texto": "Delegado: «Guardar y confirmar» solo guarda con la fase abierta; entrando directo a la confirmación antes de abrir o después de cerrar, la declaración quedaba confirmada",
              "fecha": "2026-12-14",
              "app": "delegado",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-072",
              "tipo": "arreglo",
              "texto": "Admin: un porcentaje de sobreestimación inválido ya no queda escrito y con su error al pasar a Abierta o Cerrada; vuelve al valor guardado",
              "fecha": "2026-12-14",
              "app": "admin",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-073",
              "tipo": "arreglo",
              "texto": "Ciclo de vida de la fase: los tres roles y la barra de etapas muestran el mismo momento",
              "detalle": "Sin nada guardado, el Admin tomaba la fecha real y decía «Aún no abre» mientras los demás decían «Abierta»; al simular un momento o cerrar la nominal a mano, la barra de etapas se quedaba en el anterior.",
              "fecha": "2026-12-14",
              "commits": [
                "cbb300e"
              ]
            },
            {
              "id": "CH-074",
              "tipo": "arreglo",
              "texto": "Delegado: la pantalla «Estados» marca «Abierta» en el panel Simular, que es el momento que muestra; marcaba «Sin configurar»",
              "fecha": "2026-12-14",
              "app": "delegado",
              "commits": [
                "cbb300e"
              ]
            }
          ],
          "hasta": "cbb300e"
        },
        {
          "version": "0.10.1",
          "fecha": "2026-12-11",
          "cambios": [
            {
              "id": "CH-062",
              "tipo": "arreglo",
              "texto": "Admin: «Ciclo de vida de la fase» también se simula desde las pestañas Cupos y Límites conjuntos, que antes quedaban sin opciones en Simular",
              "fecha": "2026-12-11",
              "app": "admin",
              "commits": [
                "502c8db"
              ]
            },
            {
              "id": "CH-063",
              "tipo": "arreglo",
              "texto": "Admin: «Sin configurar» elegido desde el panel Simular deja la ventana sin fechas y el % de sobreestimación editable; antes la fase quedaba como Abierta y el % bloqueado",
              "fecha": "2026-12-11",
              "app": "admin",
              "commits": [
                "38d94bf"
              ]
            },
            {
              "id": "CH-064",
              "tipo": "arreglo",
              "texto": "Sin configurar: el % de sobreestimación no cuenta hasta que el Admin lo guarde, así que la delegación ve el cupo oficial; al salir de ese estado el campo del Admin ya no queda vacío",
              "detalle": "Si el Admin configura la fase desde cero sin definir el %, queda en 0. Volver a otro momento desde Simular recupera el % que estaba guardado.",
              "fecha": "2026-12-11",
              "commits": [
                "36d0abe"
              ]
            }
          ],
          "hasta": "36d0abe"
        },
        {
          "version": "0.10.0",
          "fecha": "2026-12-11",
          "cambios": [
            {
              "id": "CH-061",
              "tipo": "nuevo",
              "texto": "Ciclo de vida de la fase: nuevo primer momento «Sin configurar» en numérica, lista larga y nominal, con lo heredado de la fase anterior a la vista y lo propio de la fase en cero",
              "detalle": "Se elige en Simular › Ciclo de vida de la fase en los tres roles; los indicadores y el riel de etapas arrancan en cero y sin fechas, y lo guardado vuelve al elegir otro momento. En el Admin la ventana arranca sin fechas ni porcentaje y pasa a «Aún no abre» al definir apertura y cierre.",
              "fecha": "2026-12-11",
              "commits": [
                "8832129"
              ]
            }
          ],
          "hasta": "8832129"
        },
        {
          "version": "0.9.1",
          "fecha": "2026-12-11",
          "cambios": [
            {
              "id": "CH-059",
              "tipo": "ajuste",
              "texto": "Lista larga: la plantilla de carga masiva trae la columna «Prueba que ocupa el cupo», obligatoria con cupo por prueba y vacía en los demás casos (DEP-1215)",
              "detalle": "Tiene que ser una de las pruebas de la fila; la demo ya no toma la primera prueba escrita, para que el orden no cambie dónde cae el cupo.",
              "fecha": "2026-12-11",
              "app": "delegado",
              "commits": [
                "973595c"
              ]
            },
            {
              "id": "CH-060",
              "tipo": "arreglo",
              "texto": "Ventana de la fase: con una fecha u hora vacía ya no aparece «undefined»; el error dice qué falta y que las delegaciones siguen con la ventana guardada, y la apertura y el % siguen bloqueados si la fase está abierta",
              "detalle": "El estado de la fase usa los mismos colores que en el resto de la demo (Aún no abre en azul, Cerrada en gris).",
              "fecha": "2026-12-11",
              "app": "admin",
              "commits": [
                "a2f70f7"
              ]
            }
          ],
          "hasta": "ce3f676"
        },
        {
          "version": "0.9.0",
          "fecha": "2026-12-10",
          "cambios": [
            {
              "id": "CH-051",
              "tipo": "ajuste",
              "texto": "Admin: el porcentaje de sobreestimación se aplica con «Guardar», ya no al escribirlo",
              "detalle": "El botón queda arriba a la derecha de la card y solo se activa si el valor cambió y es válido; mientras tanto la delegación sigue viendo el porcentaje guardado. Con la fase abierta o cerrada no aparece. La etiqueta va dentro del recuadro del número y la ayuda junto al título.",
              "fecha": "2026-12-07",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "b76c646"
              ]
            },
            {
              "id": "CH-052",
              "tipo": "ajuste",
              "texto": "Admin: encabezado de la numérica más compacto, con el título centrado junto a la píldora de estado, que ya no lleva punto",
              "fecha": "2026-12-07",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "b76c646"
              ]
            },
            {
              "id": "CH-054",
              "tipo": "ajuste",
              "texto": "BMX Freestyle pasa a ser una modalidad de Ciclismo con su propio cupo",
              "ambito": "demo",
              "detalle": "Se ve en su propia fila dentro de Ciclismo, con 4 + 1 por género, y no se suma con las otras modalidades. La intención y los cupos van aparte: nunca entra en un cupo «por deporte» de Ciclismo, y en la nominal su cupo ampliado se pide y se aprueba por separado del de Ciclismo. En el consolidado cuenta dentro de Ciclismo.",
              "donde": "Delegado › Numérica · Comité › Consolidado · Admin › Cupos · Nominal › Cupo ampliado",
              "hu": [
                "HU-IN-01",
                "HU-IN-04"
              ],
              "fecha": "2026-12-07",
              "commits": [
                "243b58b"
              ]
            },
            {
              "id": "CH-055",
              "tipo": "nuevo",
              "texto": "Admin: el cupo se puede asignar por prueba en todos los deportes que tienen pruebas",
              "ambito": "demo",
              "detalle": "«Nivel del cupo» ofrece tres opciones por deporte: Deporte, Modalidad o Prueba. Por defecto es Modalidad. Por prueba, cada prueba tiene su propio cupo de atletas y suplentes, por género. Los cupos de las pruebas suman el total de la modalidad, por género, con atletas y suplentes por separado, y no se puede aplicar si la suma no coincide. Cada persona cuenta una sola vez: ocupa el cupo de la prueba en la que se inscribe, aunque compita en varias. Una prueba sin cupo de atletas no se muestra al Delegado y se avisa en el modal. Se ofrece en los deportes que tienen pruebas en la matriz; no en Baloncesto, Balonmano, Béisbol, Billar, Fútbol Salón, Golf, Rugby 7, Surf ni Voleibol. Solo se cambia mientras la fase está en Aún no abre.",
              "donde": "Admin › Numérica › Cupos › Nivel del cupo",
              "hu": [
                "HU-IN-P11"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "bced9d8",
                "7d1aa26"
              ]
            },
            {
              "id": "CH-056",
              "tipo": "ajuste",
              "texto": "Admin: el cierre de la numérica no puede llegar a la apertura de la lista larga",
              "ambito": "demo",
              "detalle": "Si el Admin pone el cierre en la apertura de la lista larga (01-04-2027 · 08:00) o después, la ventana lo rechaza y explica por qué: cada fase abre cuando cierra la anterior. Con la fase abierta o cerrada, las fechas quedan fijas.",
              "donde": "Admin › Numérica › Ventana de la fase",
              "hu": [
                "HU-IN-03"
              ],
              "fecha": "2026-12-09",
              "app": "admin",
              "ver": "../../../admin.html#numerica/a5",
              "commits": [
                "12a6578"
              ]
            },
            {
              "id": "CH-057",
              "tipo": "ajuste",
              "texto": "Cupo por prueba: el mínimo y el límite conjunto Hombres + Mujeres siguen aplicando a toda la modalidad, sobre la suma de sus pruebas",
              "detalle": "Se validan en la declaración del Delegado y en la nominal; antes se perdían al pasar la modalidad a «Por prueba».",
              "fecha": "2026-12-10",
              "commits": [
                "901cea5"
              ]
            },
            {
              "id": "CH-058",
              "tipo": "nuevo",
              "texto": "Lista larga: con cupo por prueba, la prueba de la fila queda fija como la que ocupa el cupo y se marcan las demás pruebas en que compite, sin descontar cupo",
              "fecha": "2026-12-10",
              "app": "delegado",
              "commits": [
                "901cea5"
              ]
            }
          ]
        },
        {
          "version": "0.8.0",
          "fecha": "2026-12-03",
          "cambios": [
            {
              "id": "CH-039",
              "tipo": "ajuste",
              "texto": "La demo vuelve a Google Sans, elegida con la opción oficial de foundations",
              "ambito": "demo",
              "detalle": "Se carga fonts/google-sans de foundations 4.7.0 después de styles.css en vez de Google Fonts. La portada, el panel y la Documentación del marco también, desde el motor 1.12.0.",
              "donde": "Toda la demo",
              "fecha": "2026-12-02",
              "doc": "../../../MIGRACION-SDK.md",
              "commits": [
                "67ad1d0"
              ]
            },
            {
              "id": "CH-040",
              "tipo": "ajuste",
              "texto": "En pantallas angostas el menú lateral arranca compacto; al expandirlo corre el contenido a la derecha sin apretarlo y se compacta al tocar fuera o al elegir una fase",
              "detalle": "Por debajo de 1024 px y en los tres roles; en escritorio sigue recordando si quedó compacto o expandido.",
              "fecha": "2026-12-03",
              "ver": "../../../admin.html#nominal",
              "commits": [
                "b1864fb"
              ]
            },
            {
              "id": "CH-042",
              "tipo": "ajuste",
              "texto": "Nominal: el detalle de cada modalidad muestra el nombre completo con «Ver perfil» antes de Promover, y la tabla de delegaciones del Admin se ve como tabla a 1280 px",
              "fecha": "2026-12-03"
            },
            {
              "id": "CH-043",
              "tipo": "arreglo",
              "texto": "Descargas: la nota de Ecuestre en el reporte consolidado dice «10 + 6 suplentes», igual que la celda",
              "ambito": "demo",
              "detalle": "El texto decía «5 + 3 suplentes», de cuando Ecuestre solo tenía cupo de hombres; ahora sale de los datos.",
              "donde": "Descargas: cómo quedaría y qué falta › Reporte consolidado",
              "hu": [
                "HU-IN-14",
                "HU-IN-17"
              ],
              "fecha": "2026-12-03",
              "ver": "../../../comparativo-descargas.html"
            },
            {
              "id": "CH-044",
              "tipo": "ajuste",
              "texto": "Ciclismo BMX Freestyle es un deporte aparte, con la intención de BMX y 4 + 1 por género",
              "ambito": "demo",
              "detalle": "Ajuste de la intención que pidió Daniel el 2-dic («Ajuste declaraciones intención de participación»): las 26 delegaciones con BMX lo tienen también en Freestyle. La prueba Freestyle pasa al deporte nuevo y BMX queda con RIN 20. Al abrir la demo se reinician la declaración y la lista larga guardadas en el navegador.",
              "donde": "Delegado › Numérica · Comité › Consolidado · Admin › Cupos",
              "hu": [
                "HU-IN-01",
                "HU-IN-04"
              ],
              "fecha": "2026-12-03",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado"
            },
            {
              "id": "CH-045",
              "tipo": "ajuste",
              "texto": "Skateboarding se divide en Skateboarding Park y Skateboarding Street, cada una con 4 + 2 por género",
              "ambito": "demo",
              "detalle": "Mismo correo del 2-dic: las 24 delegaciones con Skateboarding quedan en las dos modalidades y cada una lleva su prueba. Patinaje deja de ofrecer «Por prueba» en el Nivel del cupo.",
              "donde": "Delegado › Numérica · Comité › Consolidado · Admin › Cupos y Nivel del cupo",
              "hu": [
                "HU-IN-01",
                "HU-IN-04",
                "HU-IN-P11"
              ],
              "fecha": "2026-12-03",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=admin&rol=admin&pant=a1"
            },
            {
              "id": "CH-046",
              "tipo": "ajuste",
              "texto": "Técnica: decisiones de BMX Freestyle y Skateboarding según el ajuste de la intención del 2-dic",
              "ambito": "documentacion",
              "detalle": "Cada decisión cita el correo de Daniel y la de BMX Freestyle deja escrita la lectura sobre la prueba Freestyle. El pendiente «Cupo por prueba donde la hoja no lo trae» ya no cuenta a Patinaje.",
              "donde": "Documentación › Base técnica",
              "hu": [
                "HU-IN-01",
                "HU-IN-P11"
              ],
              "fecha": "2026-12-03",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&d=tecnica"
            },
            {
              "id": "CH-047",
              "tipo": "nuevo",
              "texto": "Nominal: la inscripción cierra sola al llegar la fecha de cierre; el comité también puede cerrarla a mano",
              "ambito": "demo",
              "detalle": "Al pasar el 30-09-2027 la fase queda en firme y en solo lectura. A las delegaciones sin finalizar se les completan los pendientes: atleta si cabe, si no suplente, si no no promovido. El aviso del comité lo anticipa y, ya cerrada, dice «Cerró sola el 30/09/2027 23:59». El paso Nominal del avance queda como cerrado y Simular suma la opción «Cerrada por fecha».",
              "donde": "Comité › Nominal · Admin › Nominal · Delegado › Nominal",
              "hu": [
                "HU-NO-P04"
              ],
              "fecha": "2026-12-03",
              "ver": "../../../comite.html#nominal",
              "commits": [
                "9eef4d2"
              ]
            },
            {
              "id": "CH-048",
              "tipo": "ajuste",
              "texto": "Nominal: al aprobar el cupo ampliado de un deporte se deshace el cambio de suplente; el suplente vuelve y el atleta que entró queda como atleta, no como no promovido",
              "ambito": "demo",
              "detalle": "El diálogo de decisión avisa de esto al cambiar un suplente por un atleta, y el mensaje de aprobación del Admin dice quién vuelve y quién queda como atleta.",
              "donde": "Comité › Nominal › Decisión · Admin › Solicitudes de sobreestimación",
              "hu": [
                "HU-NO-P02",
                "HU-NO-P08"
              ],
              "fecha": "2026-12-03",
              "ver": "../../../admin.html#nominal",
              "commits": [
                "9eef4d2"
              ]
            },
            {
              "id": "CH-049",
              "tipo": "ajuste",
              "texto": "Nominal: el comité vuelve a ver «Solicitar sobreestimación» en el detalle de cada delegación",
              "ambito": "demo",
              "detalle": "Pide el cupo ampliado de un deporte con una justificación y el Admin lo aprueba desde la bandeja. Estaba oculta desde DC-118.",
              "donde": "Comité › Nominal › Delegación",
              "hu": [
                "HU-NO-P07",
                "HU-NO-P08"
              ],
              "fecha": "2026-12-03",
              "ver": "../../../comite.html#nominal",
              "commits": [
                "22fc523"
              ]
            }
          ],
          "hasta": "b74226d"
        },
        {
          "version": "0.7.0",
          "fecha": "2026-12-02",
          "cambios": [
            {
              "id": "CH-024",
              "tipo": "nuevo",
              "texto": "Flujos completos: las tres fases con cada rol en Aún no abre, Abierta y Cerrada (y Lista para cerrar en la nominal)",
              "ambito": "documentacion",
              "detalle": "Lista larga: detalle de una delegación para Admin y Comité, revisión del archivo importado, quitar de la lista y los momentos del ciclo. Numérica: Comité antes de abrir y al cierre, cupos y límites congelados del Admin. Nominal: Admin en cada momento y el cierre del Comité. Las vistas abren el momento en memoria y el stepper lo acompaña; el mapa aparte (flujos.html) ahora lleva a esta sección.",
              "donde": "Documentación › Numérica, Lista larga y Nominal › Flujos",
              "hu": [
                "HU-IN-03",
                "HU-IN-05",
                "HU-IN-P09",
                "HU-LL-P01",
                "HU-LL-P04",
                "HU-LL-P06",
                "HU-NO-P04",
                "HU-NO-P06"
              ],
              "fecha": "2026-12-02",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f2&d=flujos",
              "commits": [
                "1c8e9a0",
                "481731a"
              ]
            },
            {
              "id": "CH-025",
              "tipo": "nuevo",
              "texto": "Pestaña «Demo → SDK App»: mapa para llevar la demo a un micro-frontend real con el SDK",
              "ambito": "documentacion",
              "detalle": "Equivalencias por capa, piedra Rosetta de componentes (Stencil, sdk-react-components y envoltorios React), el camino del dato hasta model, factory y repository, la lista larga descompuesta, lo que no viaja y dónde viven las reglas. Hecha con foundations y componentes nwt-*.",
              "donde": "Documentación › Demo → SDK App",
              "fecha": "2026-12-02",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&d=sdk-app",
              "commits": [
                "ef1372b",
                "1c8e9a0"
              ]
            },
            {
              "id": "CH-026",
              "tipo": "nuevo",
              "texto": "La demo usa el SDK oficial: componentes Stencil nwt-* y foundations en las tres apps",
              "ambito": "demo",
              "detalle": "Sidebar, toolbar, botones, insignias, avisos, buscadores, selects, pestañas, paginación, modales y tablas planas son componentes del SDK; lo que no tiene componente usa clases y tokens de foundations, y lo que no cabe en ninguno quedó como hueco para el SDK. El sidebar sigue al SDK al 100 % (reemplaza DC-076 y DC-078). Tipografía Inter.",
              "donde": "Toda la demo",
              "fecha": "2026-12-02",
              "doc": "../../../MIGRACION-SDK.md",
              "commits": [
                "5e10f46",
                "227164c",
                "2da996a",
                "ba85b73",
                "7e4c0bc"
              ]
            },
            {
              "id": "CH-027",
              "tipo": "nuevo",
              "texto": "Nominal: el comité decide en lote, completa el cupo de una modalidad y resuelve los pendientes de una delegación",
              "ambito": "demo",
              "detalle": "Casillas en la tabla de la modalidad y una barra con Promover como atleta, Promover como suplente y No promover (este último con una sola confirmación). Si la selección no cabe o choca con un tope, la acción queda bloqueada y dice por qué. «Completar cupo» por modalidad y «Resolver pendientes» por delegación muestran antes cuántos quedan como atleta, suplente y no promovido, siguen el orden de inscripción y no cambian lo ya decidido. Aplican las mismas validaciones de la promoción uno a uno: grupos entre modalidades, tope conjunto H+M y cupo ampliado por excepción aprobada.",
              "donde": "Comité › Inscripciones › Nominal",
              "hu": [
                "HU-NO-P09"
              ],
              "fecha": "2026-12-02",
              "app": "comite",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite",
              "commits": [
                "57defb2",
                "ca6d3dd",
                "77402f5"
              ]
            },
            {
              "id": "CH-028",
              "tipo": "ajuste",
              "texto": "Documentación compacta: 9 pestañas en vez de 14, sin perder contenido",
              "ambito": "documentacion",
              "detalle": "Cada fase queda en Para qué existe (con el recorrido de cupos y los roles con su matriz), Historias (cada una con su recorrido para correr en la demo), Superficie (Catálogo · Responsive), Flujos y Datos y reglas (entidades + reglas, decisiones y pendientes de la fase). A la derecha, sin número, lo del proyecto: Base técnica común, Demo → SDK App, Anexos (con Archivos generables) y Cambios. Los enlaces viejos (?d=casos, roles, responsive) abren la pestaña que los junta.",
              "donde": "Documentación › barra de pestañas",
              "fecha": "2026-12-02",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para",
              "commits": [
                "1c8e9a0",
                "81acf2a"
              ]
            },
            {
              "id": "CH-029",
              "tipo": "nuevo",
              "texto": "Admin: el cupo de cada deporte se asigna por deporte, modalidad o prueba",
              "ambito": "demo",
              "detalle": "Botón «Nivel del cupo» en Cupos: se elige el nivel por deporte, se ven las filas que quedarían con su cupo y se bloquea al abrir la numérica. Canotaje va por deporte (Slalom y Kayak Cross comparten 6 + 2) y Canotaje Velocidad es un deporte aparte; Vela y Porrismo van por prueba, sin el rango 2–3. Delegado, Comité, lista larga y nominal leen las mismas filas.",
              "donde": "Admin › Numérica › Cupos",
              "hu": [
                "HU-IN-P11"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "b11d1ae",
                "5af5aa4"
              ]
            },
            {
              "id": "CH-030",
              "tipo": "ajuste",
              "texto": "Cupos según las respuestas del 2-dic: Ajedrez solo mujeres, límite H+M que no baja de la suma y matriz de pruebas recargada",
              "ambito": "demo",
              "detalle": "Salen de la intención Ajedrez Hombres y el Mixto de Gimnasia Trampolín, Natación Carreras y Squash; Ecuestre conserva su Mixto. En 8 modalidades el límite conjunto pasa a la suma de los géneros (Subacuáticas 36, Arquería Recurvo 8, Hapkido 16, Tiro 48, Triatlón y Duatlón 14) y ya no queda nada «Por revisar». Lucha suma sus categorías de peso en la lista larga.",
              "donde": "Admin › Numérica › Límites conjuntos",
              "hu": [
                "HU-IN-02",
                "HU-IN-05"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "b11d1ae",
                "5af5aa4"
              ]
            },
            {
              "id": "CH-031",
              "tipo": "ajuste",
              "texto": "Historias niveladas a la hoja de reglas y respuestas del 2-dic como decisiones",
              "ambito": "documentacion",
              "detalle": "HU-IN-05 (Ajedrez solo mujeres) y HU-IN-09 (tope de 2 de Patinaje solo en Velocidad) siguen la hoja. Seis pendientes pasan a decisiones en Datos y reglas (apertura presunta, intenciones tardías, manda la hoja, edad desde la lista larga, se corrige la intención, límite H+M por suma) junto con el nivel del cupo; queda abierto el cupo menor de la hoja de declaraciones. HU-IN-P11 nueva, con su recorrido y su nodo en Flujos.",
              "hu": [
                "HU-IN-05",
                "HU-IN-09",
                "HU-IN-P11"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "0613560",
                "7bd1466"
              ]
            },
            {
              "id": "CH-032",
              "tipo": "nuevo",
              "texto": "Nominal: «Ver perfil» abre el perfil del deportista, igual al de SUID",
              "ambito": "demo",
              "detalle": "Va en su propia columna, después del estado, en las tablas del comité, el admin y el delegado. El delegado ve solo la última versión finalizada y la pestaña Promociones queda para quien gestiona la promoción.",
              "donde": "Comité, Admin y Delegado › Inscripciones › Nominal",
              "hu": [
                "HU-NO-P10",
                "HU-NO-P05"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "77402f5",
                "bf9690b"
              ]
            },
            {
              "id": "CH-033",
              "tipo": "arreglo",
              "texto": "Cupos, Límites conjuntos y Delegaciones de la lista larga caben en su tarjeta sin scroll lateral",
              "ambito": "demo",
              "detalle": "En Cupos cada género va en su propia línea y en Límites conjuntos el número no se separa de su unidad.",
              "donde": "Admin › Numérica › Cupos y Límites conjuntos; Admin y Comité › Lista larga",
              "hu": [
                "HU-IN-01",
                "HU-IN-02",
                "HU-LL-P06"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "bf9690b"
              ]
            },
            {
              "id": "CH-034",
              "tipo": "ajuste",
              "texto": "El sidebar de las tres apps lleva el logo de los XXIII Juegos Deportivos Nacionales",
              "ambito": "demo",
              "donde": "Admin, Comité y Delegado › sidebar",
              "fecha": "2026-12-02",
              "commits": [
                "481731a"
              ]
            },
            {
              "id": "CH-035",
              "tipo": "ajuste",
              "texto": "Ventana de la fase: el porcentaje de sobreestimación va en un recuadro más ancho y centrado, y «Estado de la fase» sin espacio de sobra",
              "ambito": "demo",
              "detalle": "El recuadro tiene un mínimo de 160 px y deja escribir el número completo.",
              "donde": "Admin › Numérica › Ventana de la fase",
              "hu": [
                "HU-IN-03"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "481731a"
              ]
            },
            {
              "id": "CH-036",
              "tipo": "ajuste",
              "texto": "Promoción en lote: la barra de selección va dentro de la tarjeta de la modalidad y un menú selecciona por grupo",
              "ambito": "demo",
              "detalle": "Nada fijo tapa la tabla en móvil. Junto a la casilla maestra se elige Todos, Inscritos como atleta, Inscritos como suplente o Por decidir; si achicar la selección hace que el lote aplique, la barra ofrece esa salida en un clic.",
              "donde": "Comité › Inscripciones › Nominal",
              "hu": [
                "HU-NO-P09"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "77402f5"
              ]
            },
            {
              "id": "CH-037",
              "tipo": "nuevo",
              "texto": "Anexos: la matriz de deportes y modalidades en CSV y el levantamiento en HTML, para abrirlos en el marco",
              "ambito": "documentacion",
              "detalle": "Copias de las hojas de DEPORTES MODALIDADES JN 2027 sin la columna de correos, y el comparativo de archivos generables.",
              "donde": "Documentación › Anexos",
              "fecha": "2026-12-02",
              "commits": [
                "1c8e9a0"
              ]
            },
            {
              "id": "CH-038",
              "tipo": "nuevo",
              "texto": "HU-NO-P10 «Consultar el perfil del deportista» con su vista, un nodo «Ver perfil» por rol en el flujo nominal y capturas del perfil",
              "ambito": "documentacion",
              "donde": "Documentación › Inscripción nominal › Historias, Superficie y Flujos",
              "hu": [
                "HU-NO-P10"
              ],
              "fecha": "2026-12-02",
              "commits": [
                "2360e62"
              ]
            }
          ],
          "hasta": "2360e62"
        },
        {
          "version": "0.6.0",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-019",
              "tipo": "nuevo",
              "texto": "Cambios separados en Demo y Documentación, con dónde y dónde quedó documentado",
              "ambito": "documentacion",
              "detalle": "Cada cambio dice qué cambió en pantallas, lógica o reglas, dónde se ve en la demo y en qué historias quedó documentado. Las entradas anteriores se reescribieron así y lo que era solo del marco de demos salió a su propio changelog.",
              "donde": "Documentación › Cambios",
              "fecha": "2026-12-01",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&d=cambios"
            },
            {
              "id": "CH-020",
              "tipo": "nuevo",
              "texto": "Anexos de entrega A-01 a A-06",
              "ambito": "documentacion",
              "detalle": "Historias de cada fase, reglas y decisiones, modelo de datos y pendientes como documentos limpios y versionados, generados de la misma fuente que la Documentación. Los .md de trabajo dejan de enlazarse.",
              "donde": "Documentación › Anexos",
              "fecha": "2026-12-01",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&d=anexos"
            },
            {
              "id": "CH-021",
              "tipo": "ajuste",
              "texto": "Datos: 16 entidades con relaciones entre fases",
              "ambito": "documentacion",
              "detalle": "Delegación, catálogo, cupos, reglas y límites, ventana, sobreestimación, declaración y sus líneas, cambios a mitad de fase, reportes, inscritos, plantilla, decisiones, estado y cierre de la nominal, y solicitudes.",
              "donde": "Documentación › Datos",
              "hu": [
                "HU-IN-01",
                "HU-IN-04",
                "HU-LL-P01",
                "HU-NO-P01",
                "HU-NO-P07"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-022",
              "tipo": "ajuste",
              "texto": "Base técnica: arquitectura, almacenamiento, cálculos, plantilla, promoción y contrato propuesto",
              "ambito": "documentacion",
              "detalle": "Además, las siete preguntas abiertas de la numérica pasan a «Por confirmar» con lo que la demo asume hoy.",
              "donde": "Documentación › Base técnica",
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-023",
              "tipo": "ajuste",
              "texto": "Responsive: las 23 vistas medidas a 375, 768 y 1280 px",
              "ambito": "documentacion",
              "detalle": "Antes solo se veían 5. Ocho hallazgos: la grilla de captura, el modal de confirmar y las tablas de lista larga y nominal no sirven en celular; las tablas del admin y del comité se desplazan.",
              "donde": "Documentación › Responsive",
              "fecha": "2026-12-01",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&d=responsive"
            }
          ],
          "hasta": "d67fa01"
        },
        {
          "version": "0.5.1",
          "fecha": "2026-12-01",
          "hasta": "76ecf34",
          "cambios": [
            {
              "id": "CH-017",
              "tipo": "ajuste",
              "ambito": "demo",
              "texto": "Las historias del panel se reproducen paso a paso",
              "detalle": "Cada historia muestra «▶ Reproducir», «Paso a paso» y la lista de sus pasos con el actual marcado. Los recorridos de la lista larga y la nominal cuelgan de su historia (por ejemplo, cerrar la nominal está en HU-NO-P04).",
              "donde": "Configuraciones Demo › Historias",
              "hu": [
                "HU-NO-P01",
                "HU-NO-P04",
                "HU-NO-P05",
                "HU-NO-P07",
                "HU-NO-P08",
                "HU-LL-P01",
                "HU-LL-P04",
                "HU-LL-P05",
                "HU-LL-P06"
              ],
              "ver": "../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite",
              "commits": [
                "76ecf34"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.5.0",
          "fecha": "2026-12-01",
          "hasta": "16a86fd",
          "cambios": [
            {
              "id": "CH-016",
              "tipo": "nuevo",
              "ambito": "documentacion",
              "texto": "Mapa de la inscripción",
              "detalle": "Los tres roles frente a las cinco etapas, con el ciclo de vida de cada fase. Marca «Estás aquí» en la fase que se está leyendo y detalla qué ve y qué puede hacer cada rol en cada momento.",
              "donde": "Documentación › Para qué existe › Mapa de la inscripción",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=para",
              "commits": [
                "16a86fd"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.4.0",
          "fecha": "2026-12-01",
          "hasta": "7dbd986",
          "cambios": [
            {
              "id": "CH-015",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Nominal: ciclo de vida de la fase",
              "detalle": "Cuatro momentos: Aún no abre · Abierta · Lista para cerrar · Cerrada. Antes de abrir nadie edita y las 34 delegaciones quedan pendientes; con las 34 finalizadas el comité ya puede cerrar; «Cerrada» es el cierre del comité, no la fecha. Una delegación finalizada no puede quedar con nadie por decidir.",
              "donde": "Comité, Delegado y Admin › Inscripciones › Nominal · Configuraciones Demo › Simular › Ciclo de vida de la fase",
              "hu": [
                "HU-NO-P04",
                "HU-NO-P05",
                "HU-NO-P06"
              ],
              "app": "comite",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado",
              "commits": [
                "2c0670c"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-018",
              "tipo": "ajuste",
              "ambito": "documentacion",
              "texto": "La nominal documentada con sus cuatro momentos",
              "detalle": "Reglas de la fase y criterios de HU-NO-P04, P05 y P06; estados de las tres vistas de la nominal; nota en Base técnica; flujos con una vista en vivo por momento.",
              "donde": "Documentación › Inscripción nominal › Historias, Superficie, Flujos y Base técnica",
              "hu": [
                "HU-NO-P04",
                "HU-NO-P05",
                "HU-NO-P06"
              ],
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=flujos",
              "commits": [
                "7dbd986"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.3.2",
          "fecha": "2026-12-01",
          "hasta": "f322adc",
          "cambios": [
            {
              "id": "CH-014",
              "tipo": "ajuste",
              "ambito": "documentacion",
              "texto": "Cada fase muestra solo sus recorridos",
              "detalle": "14 en la numérica, 5 en la lista larga y 5 en la nominal.",
              "donde": "Documentación › Casos de cada fase",
              "commits": [
                "f322adc"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.3.1",
          "fecha": "2026-12-01",
          "hasta": "1f774a5",
          "cambios": [
            {
              "id": "CH-013",
              "tipo": "arreglo",
              "ambito": "documentacion",
              "texto": "Roles: cada rol ve todas sus historias",
              "detalle": "En la lista larga el admin y el comité mostraban 0 historias porque las historias compartidas no contaban para ninguno.",
              "donde": "Documentación › Lista larga › Roles",
              "hu": [
                "HU-LL-P06",
                "HU-LL-P07"
              ],
              "commits": [
                "1f774a5"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.3.0",
          "fecha": "2026-12-01",
          "hasta": "388ad77",
          "cambios": [
            {
              "id": "CH-010",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Recorridos guiados de la lista larga y la nominal",
              "detalle": "Diez recorridos: inscribir, importar y ver cupos (delegado); decidir, pedir sobreestimación y cerrar la nominal (comité); solicitudes y consulta (admin).",
              "donde": "Configuraciones Demo › Historias",
              "hu": [
                "HU-LL-P01",
                "HU-LL-P04",
                "HU-LL-P05",
                "HU-LL-P06",
                "HU-NO-P01",
                "HU-NO-P04",
                "HU-NO-P05",
                "HU-NO-P07",
                "HU-NO-P08"
              ],
              "ver": "../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite&caso=NO-1",
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-011",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Recorridos guiados de la numérica",
              "detalle": "Los 14 recorridos por historia se reproducen dentro de la demo y abren paneles solo cuando hace falta.",
              "donde": "Configuraciones Demo › Historias",
              "hu": [
                "HU-IN-01",
                "HU-IN-02",
                "HU-IN-03",
                "HU-IN-04",
                "HU-IN-05",
                "HU-IN-06",
                "HU-IN-07",
                "HU-IN-08",
                "HU-IN-09",
                "HU-IN-14",
                "HU-IN-15",
                "HU-IN-16",
                "HU-IN-17",
                "HU-IN-P10"
              ],
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&caso=HU-IN-04",
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.2.0",
          "fecha": "2026-12-01",
          "hasta": "58f2ea3",
          "cambios": [
            {
              "id": "CH-003",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Panel Configuraciones Demo: simular, historias y pantallas",
              "detalle": "El rol, el perfil Gestor/Auxiliar y los controles de simulación salen de la app y pasan al panel, en tres pestañas: Simular, Historias y Pantallas.",
              "donde": "Configuraciones Demo",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&pant=n2",
              "commits": [
                "86dd09b"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-005",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Lista larga: atletas y suplentes contra su máximo, con pruebas",
              "detalle": "Cada inscrito es atleta o suplente y cuenta contra su propio máximo declarado. Si la modalidad trae pruebas en la matriz oficial, se elige al menos una. La carga por plantilla trae la columna rol.",
              "donde": "Delegado › Inscripciones › Lista larga",
              "hu": [
                "HU-LL-P01",
                "HU-LL-P02",
                "HU-LL-P03",
                "HU-LL-P04"
              ],
              "app": "delegado",
              "ver": "../../../delegado.html#lista-larga",
              "commits": [
                "c4a552b"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-006",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Nominal: el comité promueve contra el cupo oficial",
              "detalle": "Cada deportista queda Promovido, Promovido como suplente o No promovido. Borrador y finalización por delegación, cierre global y solicitud de sobreestimación por deporte que aprueba el admin.",
              "donde": "Comité › Inscripciones › Nominal",
              "hu": [
                "HU-NO-P01",
                "HU-NO-P02",
                "HU-NO-P03",
                "HU-NO-P04",
                "HU-NO-P05",
                "HU-NO-P06",
                "HU-NO-P07",
                "HU-NO-P08"
              ],
              "app": "comite",
              "ver": "../../../comite.html#nominal",
              "commits": [
                "35d1531"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-007",
              "tipo": "ajuste",
              "ambito": "demo",
              "texto": "Ventana de la numérica: tres momentos en los tres roles",
              "detalle": "Aún no abre · Abierta · Cerrada con lo que bloquea cada uno: el admin fija fechas y % en A5; el delegado declara solo con la ventana abierta; N7 siempre está cerrada.",
              "donde": "Admin › A5 Ventana · Delegado › N2 · Configuraciones Demo › Simular",
              "hu": [
                "HU-IN-03"
              ],
              "ver": "../../proyecto/?p=inscripcion-numerica&app=admin&rol=admin&pant=a5",
              "commits": [
                "9a4dea4",
                "c9ebb98"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-008",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Lista larga con su propio ciclo de vida",
              "detalle": "Antes de abrir y con la etapa cerrada no se puede inscribir, importar ni quitar. El % de sobreestimación queda fijo al abrir la numérica y la numérica cerrada pasa a solo lectura.",
              "donde": "Delegado › Lista larga · Admin › A5 · Configuraciones Demo › Simular › Ciclo de vida de la fase",
              "hu": [
                "HU-IN-03",
                "HU-LL-P01",
                "HU-LL-P05"
              ],
              "commits": [
                "afc904c"
              ],
              "fecha": "2026-12-01"
            },
            {
              "id": "CH-009",
              "tipo": "nuevo",
              "ambito": "documentacion",
              "texto": "Documentación en tres fases",
              "detalle": "Numérica, lista larga y nominal, cada una con Para qué existe, Historias, Roles, Superficie, Flujos con vistas en vivo, Datos, Base técnica, Anexos, Responsive y Cambios.",
              "donde": "Documentación › selector de fase",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para",
              "commits": [
                "51a3065",
                "05c0589",
                "58f2ea3"
              ],
              "fecha": "2026-12-01"
            }
          ]
        },
        {
          "version": "0.1.0",
          "fecha": "2026-11-30",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "ambito": "demo",
              "texto": "Tres apps por rol: Admin, Delegado y Comité",
              "detalle": "Cada rol entra a su app con la inscripción numérica completa. El mapa de flujos y el comparativo de descargas quedan como pestañas.",
              "donde": "Inicio de la demo › selector de rol",
              "hu": [
                "HU-IN-01",
                "HU-IN-02",
                "HU-IN-03",
                "HU-IN-04",
                "HU-IN-05",
                "HU-IN-06",
                "HU-IN-07",
                "HU-IN-08",
                "HU-IN-09",
                "HU-IN-14",
                "HU-IN-15",
                "HU-IN-16",
                "HU-IN-17",
                "HU-IN-P10"
              ],
              "fecha": "2026-11-30"
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/design-demo-inscripcion-numerica",
      "sub": "Qué cambió en la demo y en qué versión: pantallas, lógica y reglas, dónde se ve y dónde quedó documentado. Solo lo que quedó; lo probado y descartado no se anota.",
      "nota": "Los cambios del marco de demos (panel, motor, Documentación como herramienta) se anotan aparte, en `marco/motor/CHANGELOG.md`."
    }
  }
];
