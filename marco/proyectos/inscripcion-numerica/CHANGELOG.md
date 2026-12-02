# Changelog · Inscripción numérica

Generado desde `proyecto.json → cambios` con `npm run cambio`; no se edita a mano.

## Sin publicar

### Demo

- `CH-026` **Nuevo**: La demo usa el SDK oficial: componentes Stencil nwt-* y foundations en las tres apps — Sidebar, toolbar, botones, insignias, avisos, buscadores, selects, pestañas, paginación, modales y tablas planas son componentes del SDK; lo que no tiene componente usa clases y tokens de foundations, y lo que no cabe en ninguno quedó como hueco para el SDK. El sidebar sigue al SDK al 100 % (reemplaza DC-076 y DC-078). Tipografía Inter. · **Dónde:** Toda la demo · 2026-12-02 · [.md de contexto](../../../MIGRACION-SDK.md) · código en GitHub: [5e10f46](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/5e10f46), [227164c](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/227164c), [2da996a](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/2da996a), [ba85b73](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/ba85b73), [7e4c0bc](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/7e4c0bc)
- `CH-027` **Nuevo**: Nominal: el comité decide en lote, completa el cupo de una modalidad y resuelve los pendientes de una delegación — Casillas en la tabla de la modalidad y una barra con Promover como atleta, Promover como suplente y No promover (este último con una sola confirmación). Si la selección no cabe o choca con un tope, la acción queda bloqueada y dice por qué. «Completar cupo» por modalidad y «Resolver pendientes» por delegación muestran antes cuántos quedan como atleta, suplente y no promovido, siguen el orden de inscripción y no cambian lo ya decidido. Aplican las mismas validaciones de la promoción uno a uno: grupos entre modalidades, tope conjunto H+M y cupo ampliado por excepción aprobada. _(comite)_ · **Dónde:** Comité › Inscripciones › Nominal · **Documentado en:** HU-NO-P09 · 2026-12-02 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite) · código en GitHub: [57defb2](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/57defb2), [ca6d3dd](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/ca6d3dd)
- `CH-029` **Nuevo**: Admin: el cupo de cada deporte se asigna por deporte, modalidad o prueba — Botón «Nivel del cupo» en Cupos: se elige el nivel por deporte, se ven las filas que quedarían con su cupo y se bloquea al abrir la numérica. Canotaje va por deporte (Slalom y Kayak Cross comparten 6 + 2) y Canotaje Velocidad es un deporte aparte; Vela y Porrismo van por prueba, sin el rango 2–3. Delegado, Comité, lista larga y nominal leen las mismas filas. · **Dónde:** Admin › Numérica › Cupos · **Documentado en:** HU-IN-P11 · 2026-12-02
- `CH-030` **Ajuste**: Cupos según las respuestas del 2-dic: Ajedrez solo mujeres, límite H+M que no baja de la suma y matriz de pruebas recargada — Salen de la intención Ajedrez Hombres y el Mixto de Gimnasia Trampolín, Natación Carreras y Squash; Ecuestre conserva su Mixto. En 8 modalidades el límite conjunto pasa a la suma de los géneros (Subacuáticas 36, Arquería Recurvo 8, Hapkido 16, Tiro 48, Triatlón y Duatlón 14) y ya no queda nada «Por revisar». Lucha suma sus categorías de peso en la lista larga. · **Dónde:** Admin › Numérica › Límites conjuntos · **Documentado en:** HU-IN-02, HU-IN-05 · 2026-12-02 · código en GitHub: [b11d1ae](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/b11d1ae)

### Documentación

- `CH-024` **Nuevo**: Flujos completos: las tres fases con cada rol en Aún no abre, Abierta y Cerrada (y Lista para cerrar en la nominal) — Lista larga: detalle de una delegación para Admin y Comité, revisión del archivo importado, quitar de la lista y los momentos del ciclo. Numérica: Comité antes de abrir y al cierre, cupos y límites congelados del Admin. Nominal: Admin en cada momento y el cierre del Comité. Las vistas abren el momento en memoria y el stepper lo acompaña; el mapa aparte (flujos.html) ahora lleva a esta sección. · **Dónde:** Documentación › Numérica, Lista larga y Nominal › Flujos · **Documentado en:** HU-IN-03, HU-IN-05, HU-IN-P09, HU-LL-P01, HU-LL-P04, HU-LL-P06, HU-NO-P04, HU-NO-P06 · 2026-12-02 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f2&d=flujos)
- `CH-025` **Nuevo**: Pestaña «Demo → SDK App»: mapa para llevar la demo a un micro-frontend real con el SDK — Equivalencias por capa, piedra Rosetta de componentes (Stencil, sdk-react-components y envoltorios React), el camino del dato hasta model, factory y repository, la lista larga descompuesta, lo que no viaja y dónde viven las reglas. Hecha con foundations y componentes nwt-*. · **Dónde:** Documentación › Demo → SDK App · 2026-12-02 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&d=sdk-app)
- `CH-028` **Ajuste**: Documentación compacta: 9 pestañas en vez de 14, sin perder contenido — Cada fase queda en Para qué existe (con el recorrido de cupos y los roles con su matriz), Historias (cada una con su recorrido para correr en la demo), Superficie (Catálogo · Responsive), Flujos y Datos y reglas (entidades + reglas, decisiones y pendientes de la fase). A la derecha, sin número, lo del proyecto: Base técnica común, Demo → SDK App, Anexos (con Archivos generables) y Cambios. Los enlaces viejos (?d=casos, roles, responsive) abren la pestaña que los junta. · **Dónde:** Documentación › barra de pestañas · 2026-12-02 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para)
- `CH-031` **Ajuste**: Historias niveladas a la hoja de reglas y respuestas del 2-dic como decisiones — HU-IN-05 (Ajedrez solo mujeres) y HU-IN-09 (tope de 2 de Patinaje solo en Velocidad) siguen la hoja. Seis pendientes pasan a decisiones en Datos y reglas (apertura presunta, intenciones tardías, manda la hoja, edad desde la lista larga, se corrige la intención, límite H+M por suma) junto con el nivel del cupo; queda abierto el cupo menor de la hoja de declaraciones. HU-IN-P11 nueva, con su recorrido y su nodo en Flujos. · **Documentado en:** HU-IN-05, HU-IN-09, HU-IN-P11 · 2026-12-02

## v0.6.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/76ecf34...d67fa01)

### Documentación

- `CH-019` **Nuevo**: Cambios separados en Demo y Documentación, con dónde y dónde quedó documentado — Cada cambio dice qué cambió en pantallas, lógica o reglas, dónde se ve en la demo y en qué historias quedó documentado. Las entradas anteriores se reescribieron así y lo que era solo del marco de demos salió a su propio changelog. · **Dónde:** Documentación › Cambios · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&d=cambios)
- `CH-020` **Nuevo**: Anexos de entrega A-01 a A-06 — Historias de cada fase, reglas y decisiones, modelo de datos y pendientes como documentos limpios y versionados, generados de la misma fuente que la Documentación. Los .md de trabajo dejan de enlazarse. · **Dónde:** Documentación › Anexos · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&d=anexos)
- `CH-021` **Ajuste**: Datos: 16 entidades con relaciones entre fases — Delegación, catálogo, cupos, reglas y límites, ventana, sobreestimación, declaración y sus líneas, cambios a mitad de fase, reportes, inscritos, plantilla, decisiones, estado y cierre de la nominal, y solicitudes. · **Dónde:** Documentación › Datos · **Documentado en:** HU-IN-01, HU-IN-04, HU-LL-P01, HU-NO-P01, HU-NO-P07 · 2026-12-01
- `CH-022` **Ajuste**: Base técnica: arquitectura, almacenamiento, cálculos, plantilla, promoción y contrato propuesto — Además, las siete preguntas abiertas de la numérica pasan a «Por confirmar» con lo que la demo asume hoy. · **Dónde:** Documentación › Base técnica · 2026-12-01
- `CH-023` **Ajuste**: Responsive: las 23 vistas medidas a 375, 768 y 1280 px — Antes solo se veían 5. Ocho hallazgos: la grilla de captura, el modal de confirmar y las tablas de lista larga y nominal no sirven en celular; las tablas del admin y del comité se desplazan. · **Dónde:** Documentación › Responsive · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&d=responsive)

## v0.5.1 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/16a86fd...76ecf34)

### Demo

- `CH-017` **Ajuste**: Las historias del panel se reproducen paso a paso — Cada historia muestra «▶ Reproducir», «Paso a paso» y la lista de sus pasos con el actual marcado. Los recorridos de la lista larga y la nominal cuelgan de su historia (por ejemplo, cerrar la nominal está en HU-NO-P04). · **Dónde:** Configuraciones Demo › Historias · **Documentado en:** HU-NO-P01, HU-NO-P04, HU-NO-P05, HU-NO-P07, HU-NO-P08, HU-LL-P01, HU-LL-P04, HU-LL-P05, HU-LL-P06 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite) · código en GitHub: [76ecf34](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/76ecf34)

## v0.5.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/7dbd986...16a86fd)

### Documentación

- `CH-016` **Nuevo**: Mapa de la inscripción — Los tres roles frente a las cinco etapas, con el ciclo de vida de cada fase. Marca «Estás aquí» en la fase que se está leyendo y detalla qué ve y qué puede hacer cada rol en cada momento. · **Dónde:** Documentación › Para qué existe › Mapa de la inscripción · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=para) · código en GitHub: [16a86fd](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/16a86fd)

## v0.4.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/f322adc...7dbd986)

### Demo

- `CH-015` **Nuevo**: Nominal: ciclo de vida de la fase — Cuatro momentos: Aún no abre · Abierta · Lista para cerrar · Cerrada. Antes de abrir nadie edita y las 34 delegaciones quedan pendientes; con las 34 finalizadas el comité ya puede cerrar; «Cerrada» es el cierre del comité, no la fecha. Una delegación finalizada no puede quedar con nadie por decidir. _(comite)_ · **Dónde:** Comité, Delegado y Admin › Inscripciones › Nominal · Configuraciones Demo › Simular › Ciclo de vida de la fase · **Documentado en:** HU-NO-P04, HU-NO-P05, HU-NO-P06 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado) · código en GitHub: [2c0670c](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/2c0670c)

### Documentación

- `CH-018` **Ajuste**: La nominal documentada con sus cuatro momentos — Reglas de la fase y criterios de HU-NO-P04, P05 y P06; estados de las tres vistas de la nominal; nota en Base técnica; flujos con una vista en vivo por momento. · **Dónde:** Documentación › Inscripción nominal › Historias, Superficie, Flujos y Base técnica · **Documentado en:** HU-NO-P04, HU-NO-P05, HU-NO-P06 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=flujos) · código en GitHub: [7dbd986](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/7dbd986)

## v0.3.2 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/1f774a5...f322adc)

### Documentación

- `CH-014` **Ajuste**: Cada fase muestra solo sus recorridos — 14 en la numérica, 5 en la lista larga y 5 en la nominal. · **Dónde:** Documentación › Casos de cada fase · 2026-12-01 · código en GitHub: [f322adc](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/f322adc)

## v0.3.1 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/388ad77...1f774a5)

### Documentación

- `CH-013` **Arreglo**: Roles: cada rol ve todas sus historias — En la lista larga el admin y el comité mostraban 0 historias porque las historias compartidas no contaban para ninguno. · **Dónde:** Documentación › Lista larga › Roles · **Documentado en:** HU-LL-P06, HU-LL-P07 · 2026-12-01 · código en GitHub: [1f774a5](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/1f774a5)

## v0.3.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/58f2ea3...388ad77)

### Demo

- `CH-010` **Nuevo**: Recorridos guiados de la lista larga y la nominal — Diez recorridos: inscribir, importar y ver cupos (delegado); decidir, pedir sobreestimación y cerrar la nominal (comité); solicitudes y consulta (admin). · **Dónde:** Configuraciones Demo › Historias · **Documentado en:** HU-LL-P01, HU-LL-P04, HU-LL-P05, HU-LL-P06, HU-NO-P01, HU-NO-P04, HU-NO-P05, HU-NO-P07, HU-NO-P08 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite&caso=NO-1)
- `CH-011` **Nuevo**: Recorridos guiados de la numérica — Los 14 recorridos por historia se reproducen dentro de la demo y abren paneles solo cuando hace falta. · **Dónde:** Configuraciones Demo › Historias · **Documentado en:** HU-IN-01, HU-IN-02, HU-IN-03, HU-IN-04, HU-IN-05, HU-IN-06, HU-IN-07, HU-IN-08, HU-IN-09, HU-IN-14, HU-IN-15, HU-IN-16, HU-IN-17, HU-IN-P10 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&caso=HU-IN-04)

## v0.2.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commits/58f2ea3)

### Demo

- `CH-003` **Nuevo**: Panel Configuraciones Demo: simular, historias y pantallas — El rol, el perfil Gestor/Auxiliar y los controles de simulación salen de la app y pasan al panel, en tres pestañas: Simular, Historias y Pantallas. · **Dónde:** Configuraciones Demo · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&pant=n2) · código en GitHub: [86dd09b](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/86dd09b)
- `CH-005` **Nuevo**: Lista larga: atletas y suplentes contra su máximo, con pruebas — Cada inscrito es atleta o suplente y cuenta contra su propio máximo declarado. Si la modalidad trae pruebas en la matriz oficial, se elige al menos una. La carga por plantilla trae la columna rol. _(delegado)_ · **Dónde:** Delegado › Inscripciones › Lista larga · **Documentado en:** HU-LL-P01, HU-LL-P02, HU-LL-P03, HU-LL-P04 · 2026-12-01 · [abrir en la demo](../../../delegado.html#lista-larga) · código en GitHub: [c4a552b](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/c4a552b)
- `CH-006` **Nuevo**: Nominal: el comité promueve contra el cupo oficial — Cada deportista queda Promovido, Promovido como suplente o No promovido. Borrador y finalización por delegación, cierre global y solicitud de sobreestimación por deporte que aprueba el admin. _(comite)_ · **Dónde:** Comité › Inscripciones › Nominal · **Documentado en:** HU-NO-P01, HU-NO-P02, HU-NO-P03, HU-NO-P04, HU-NO-P05, HU-NO-P06, HU-NO-P07, HU-NO-P08 · 2026-12-01 · [abrir en la demo](../../../comite.html#nominal) · código en GitHub: [35d1531](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/35d1531)
- `CH-007` **Ajuste**: Ventana de la numérica: tres momentos en los tres roles — Aún no abre · Abierta · Cerrada con lo que bloquea cada uno: el admin fija fechas y % en A5; el delegado declara solo con la ventana abierta; N7 siempre está cerrada. · **Dónde:** Admin › A5 Ventana · Delegado › N2 · Configuraciones Demo › Simular · **Documentado en:** HU-IN-03 · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=admin&rol=admin&pant=a5) · código en GitHub: [9a4dea4](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/9a4dea4), [c9ebb98](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/c9ebb98)
- `CH-008` **Nuevo**: Lista larga con su propio ciclo de vida — Antes de abrir y con la etapa cerrada no se puede inscribir, importar ni quitar. El % de sobreestimación queda fijo al abrir la numérica y la numérica cerrada pasa a solo lectura. · **Dónde:** Delegado › Lista larga · Admin › A5 · Configuraciones Demo › Simular › Ciclo de vida de la fase · **Documentado en:** HU-IN-03, HU-LL-P01, HU-LL-P05 · 2026-12-01 · código en GitHub: [afc904c](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/afc904c)

### Documentación

- `CH-009` **Nuevo**: Documentación en tres fases — Numérica, lista larga y nominal, cada una con Para qué existe, Historias, Roles, Superficie, Flujos con vistas en vivo, Datos, Base técnica, Anexos, Responsive y Cambios. · **Dónde:** Documentación › selector de fase · 2026-12-01 · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para) · código en GitHub: [51a3065](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/51a3065), [05c0589](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/05c0589), [58f2ea3](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/58f2ea3)

## v0.1.0 · 2026-11-30

### Demo

- `CH-001` **Nuevo**: Tres apps por rol: Admin, Delegado y Comité — Cada rol entra a su app con la inscripción numérica completa. El mapa de flujos y el comparativo de descargas quedan como pestañas. · **Dónde:** Inicio de la demo › selector de rol · **Documentado en:** HU-IN-01, HU-IN-02, HU-IN-03, HU-IN-04, HU-IN-05, HU-IN-06, HU-IN-07, HU-IN-08, HU-IN-09, HU-IN-14, HU-IN-15, HU-IN-16, HU-IN-17, HU-IN-P10 · 2026-11-30
