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
        "id": "ll-consultar",
        "etiqueta": "Consultar la lista larga de todas las delegaciones",
        "grupo": "Lista larga",
        "origen": "HU-LL-P06"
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
        },
        "casos": "casos/admin.js"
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
        },
        "casos": "casos/delegado.js"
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
              ]
            },
            {
              "id": "roles",
              "etiqueta": "Roles",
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
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-numerica.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos",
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
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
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
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json"
            },
            {
              "id": "responsive",
              "etiqueta": "Responsive",
              "seccion": "responsive",
              "fuente": "docs/responsive.json",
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
            },
            {
              "id": "cambios",
              "etiqueta": "Cambios",
              "seccion": "cambios"
            },
            {
              "id": "casos",
              "etiqueta": "Casos",
              "seccion": "casos",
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
              ]
            },
            {
              "id": "roles",
              "etiqueta": "Roles",
              "seccion": "roles",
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
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-lista-larga.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json"
            },
            {
              "id": "responsive",
              "etiqueta": "Responsive",
              "seccion": "responsive",
              "fuente": "docs/responsive.json",
              "grupos": [
                "lista-larga",
                "Lista larga"
              ]
            },
            {
              "id": "cambios",
              "etiqueta": "Cambios",
              "seccion": "cambios"
            },
            {
              "id": "casos",
              "etiqueta": "Casos",
              "seccion": "casos",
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
              ]
            },
            {
              "id": "roles",
              "etiqueta": "Roles",
              "seccion": "roles",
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
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-nominal.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json"
            },
            {
              "id": "responsive",
              "etiqueta": "Responsive",
              "seccion": "responsive",
              "fuente": "docs/responsive.json",
              "grupos": [
                "nominal",
                "Inscripción nominal"
              ]
            },
            {
              "id": "cambios",
              "etiqueta": "Cambios",
              "seccion": "cambios"
            },
            {
              "id": "casos",
              "etiqueta": "Casos",
              "seccion": "casos",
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
      "pendiente": [],
      "versiones": [
        {
          "version": "0.5.1",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-017",
              "tipo": "ajuste",
              "texto": "Panel: una sola forma de animar, desde Historias",
              "detalle": "Sin sección Casos en Simular ni «Ver recorrido»: cada historia es una tarjeta y al abrirla muestra solo Reproducir, Paso a paso y sus pasos con el actual marcado; los casos de lista larga y nominal se enlazan a su historia (motor 1.6.0).",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite"
            }
          ]
        },
        {
          "version": "0.5.0",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-016",
              "tipo": "nuevo",
              "texto": "Mapa de la inscripción en Para qué existe",
              "detalle": "Roles × las cinco etapas con su ciclo de vida; marca «Estás aquí» en la fase que se está viendo y detalla qué ve y qué puede cada rol en cada momento (motor 1.5.0).",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=para"
            }
          ]
        },
        {
          "version": "0.4.0",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-015",
              "tipo": "nuevo",
              "texto": "Nominal: ciclo de vida de la fase en Simular",
              "detalle": "Aún no abre · Abierta · Lista para cerrar · Cerrada en los tres roles; cerrar sigue siendo del comité. Historias, vistas, base técnica y flujos de la nominal al día.",
              "app": "comite",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado",
              "commits": [
                "2c0670c"
              ]
            }
          ]
        },
        {
          "version": "0.3.2",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-014",
              "tipo": "ajuste",
              "texto": "Casos por fase en la Documentación",
              "detalle": "Cada fase muestra solo sus casos: 14 en la numérica, 5 en la lista larga y 5 en la nominal (motor 1.4.4)."
            }
          ]
        },
        {
          "version": "0.3.1",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-013",
              "tipo": "arreglo",
              "texto": "Roles: las historias de varios roles cuentan en cada uno",
              "detalle": "En la lista larga el admin y el comité mostraban 0 historias (motor 1.4.3).",
              "commits": [
                "1f774a5"
              ]
            }
          ]
        },
        {
          "version": "0.3.0",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-010",
              "tipo": "nuevo",
              "texto": "Casos guiados de la lista larga y la nominal para los tres roles",
              "detalle": "Diez casos que corre el marco desde el panel: inscribir, importar y ver cupos (delegado); decidir, pedir sobreestimación y cerrar la nominal (comité); solicitudes y consulta (admin). Los recorridos de la numérica siguen en «Ver recorrido» de cada historia.",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite&caso=NO-1"
            },
            {
              "id": "CH-011",
              "tipo": "nuevo",
              "texto": "Casos de la numérica: los 14 recorridos por historia corren en el marco",
              "detalle": "Los recorridos de HU-IN-01 a HU-IN-17 y HU-IN-P10 pasan a casos del panel: entran a la maqueta con «>>» y abren paneles solo si hace falta (motor 1.4.1). Con la lista larga y la nominal son 24 casos.",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&caso=HU-IN-04"
            },
            {
              "id": "CH-012",
              "tipo": "arreglo",
              "texto": "Sin velo sobre la app mientras corre un caso",
              "detalle": "El velo del panel oscurecía la app y cortaba el caso con cualquier clic (motor 1.4.2)."
            }
          ],
          "hasta": "388ad77"
        },
        {
          "version": "0.2.0",
          "fecha": "2026-12-01",
          "cambios": [
            {
              "id": "CH-002",
              "tipo": "ajuste",
              "texto": "Sin panel de casos en la vista Demo hasta tener historias de usuario"
            },
            {
              "id": "CH-003",
              "tipo": "nuevo",
              "texto": "Panel de la demo con pantallas, historias por rol y simulación",
              "detalle": "Dentro del marco la app ya no muestra «Configuraciones Demo»; perfil Gestor/Auxiliar y controles de simulación pasan al panel."
            },
            {
              "id": "CH-004",
              "tipo": "nuevo",
              "texto": "Panel de Configuraciones en pestañas: Simular · Historias · Pantallas",
              "detalle": "Contexto fijo arriba (rol con su perfil y la pantalla abierta); opciones de simulación con detalle; un velo cubre la app y tocarlo cierra el panel; Presentar reemplaza a Abrir solo.",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&pant=n2",
              "commits": [
                "86dd09b"
              ]
            },
            {
              "id": "CH-005",
              "tipo": "nuevo",
              "texto": "Lista larga: atletas y suplentes contra su máximo declarado, con pruebas de la matriz",
              "detalle": "Cada inscrito se marca atleta o suplente; al menos una prueba cuando la modalidad las trae; carga por plantilla con la columna rol.",
              "app": "delegado",
              "ver": "../../../delegado.html#lista-larga",
              "commits": [
                "c4a552b"
              ]
            },
            {
              "id": "CH-006",
              "tipo": "nuevo",
              "texto": "Nominal: el comité promueve contra el cupo oficial",
              "detalle": "Promovido, promovido como suplente o no promovido; borrador y finalización por delegación, cierre global y solicitud de sobreestimación que aprueba el admin (HU-NO-P01 a P08).",
              "app": "comite",
              "ver": "../../../comite.html#nominal",
              "commits": [
                "35d1531"
              ]
            },
            {
              "id": "CH-007",
              "tipo": "ajuste",
              "texto": "La Ventana se simula igual en todos los roles",
              "detalle": "Aún no abre · Abierta · Cerrada con detalle en admin (A5) y delegado (N2, EV); N7 siempre cerrada; sin el Reiniciar repetido en el panel. La raíz de la demo entra por el marco.",
              "ver": "../../proyecto/?p=inscripcion-numerica&app=admin&rol=admin&pant=a5",
              "commits": [
                "9a4dea4",
                "c9ebb98"
              ]
            },
            {
              "id": "CH-008",
              "tipo": "nuevo",
              "texto": "Ciclo de vida por fase y ajustes DC-083 a DC-101",
              "detalle": "Numérica y lista larga con su propia ventana (shared/ciclo.js), sobreestimación como protagonista de A5 y fase cerrada en solo lectura.",
              "commits": [
                "afc904c"
              ]
            },
            {
              "id": "CH-009",
              "tipo": "nuevo",
              "texto": "Documentación en tres fases con las diez secciones del marco",
              "detalle": "Numérica, lista larga y nominal, cada una con Para qué existe, Historias, Roles, Superficie, Flujos con vistas en vivo, Datos, Base técnica, Anexos, Responsive y Cambios (motor 1.3.0, modelo IVC SVN). Reglas de negocio vigentes en las HU y archivo de historias de la lista larga.",
              "ver": "../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para",
              "commits": [
                "51a3065",
                "05c0589",
                "58f2ea3"
              ]
            }
          ],
          "hasta": "58f2ea3"
        },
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
