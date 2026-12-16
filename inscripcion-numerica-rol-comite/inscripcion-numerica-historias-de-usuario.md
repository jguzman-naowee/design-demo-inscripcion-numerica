# Módulo de inscripción numérica — rol comité organizador — historias de usuario

> Fuente: Google Sheet `PR-08_VM_2026-10-01_MODULO_INSCRIPCION_NUMERICA.xlsx` (propietario d***@naowee.com, modificado 2026-10-05).
> Hoja: https://docs.google.com/spreadsheets/d/1Qhh1jiNRdnF5628IZlsMCULt3c1aELsD2XuZrz7RNJM
> Bajado el 2026-10-08, solo la primera pestaña (gid=0). 17 historias, HU-IN-01 a HU-IN-17.

## Índice

- **HU-IN-05** · — · Visualización del cupo máximo en el consolidado
- **HU-IN-10** · Dashboard · Renombrar y ajustar los indicadores del tablero
- **HU-IN-11** · — · Nuevos indicadores por género
- **HU-IN-12** · — · Retirar del tablero lo que no aplica
- **HU-IN-13** · — · Filtro por grupo de inscripción
- **HU-IN-14** · Reportes · Reporte consolidado de inscripción numérica
- **HU-IN-15** · — · Exportación desde el consolidado
- **HU-IN-17** · — · Membrete oficial en las descargas

> Las otras 9 HU son de los roles delegado y admin; ver ../inscripcion-numerica-fuente/

## Reglas de negocio vigentes (al 1-dic-2026)

> Cómo funciona hoy la fase. Cuando contradice el texto original de una HU, manda esto; el texto original
> se conserva tal cual. Mismo bloque en los tres archivos de la numérica (admin, delegado, comité).

**Sobreestimación (27-nov-2026)**

- Un solo porcentaje para todos los juegos (40 % en el demo). Lo fija el admin en la ventana de la fase (A5)
  y queda **bloqueado al abrir** la ventana.
- **Máximo declarable de atletas** = cupo oficial × (1 + %), redondeado hacia arriba. También suben los topes
  de atletas por delegación.
- **Suplentes, mínimos y reglas de composición no se sobreestiman** (1-dic-2026), incluido el suplente por arma.
- El delegado ve el máximo ya elevado como «máximo declarable», sin el cálculo.

**Ventana**

- Sin configurar (11-dic-2026): la fase no tiene fechas; se ven deportes, modalidades y cupos oficiales, lo
  declarado va en cero y el % de sobreestimación no cuenta hasta que el admin lo guarde.
- Aún no abre: la grilla se ve, deshabilitada. Abierta: se declara y se modifica; vale la última versión
  guardada (D17). Cerrada: solo lectura, reportes y certificado.
- El admin y el delegado la simulan con el mismo control: **Ciclo de vida de la fase · Sin configurar · Aún no abre · Abierta · Cerrada**.

**Fases siguientes**

- **Lista larga:** cada delegación inscribe hasta lo que declaró, atletas y suplentes cada uno contra su
  máximo; las pruebas se registran solo ahí. Ver `inscripcion-lista-larga-historias-de-usuario.md`.
- **Nominal:** vuelve el cupo oficial y el comité escoge a quién promueve. Ver
  `inscripcion-nominal-historias-de-usuario.md`.

---

## HU-IN-05 — Visualización del cupo máximo en el consolidado

- **Submódulo:** —

**Historia:** Como comité organizador, quiero ver el cupo máximo de atletas y suplentes de cada deporte y modalidad en la pantalla de consolidado de intenciones, para comparar de un vistazo lo declarado con el tope del reglamento.

**Criterios de aceptación:**

- En la pantalla «Consolidado de intenciones» se agregan cuatro columnas entre Modalidad y los indicadores de género: bajo MASC «Cupos» y «Suplentes», y bajo FEM «Cupos» y «Suplentes».
- Los valores anotados a mano por Daniel en el mockup son: Actividades Subacuáticas Cortas-Piscina y Largas-Aguas Abiertas = 18 y 2 en ambos géneros; Ajedrez Blitz, Clásico y Rápido = 5 y 1 en ambos géneros; Arquería Compuesto y Recurvo = 4 y 1 en ambos géneros.
- Se conserva lo existente en la pantalla: pestañas «Por deporte» / «Por delegación», filtros, selector de delegación, paginación, conteo de delegaciones por fila y botón Exportar.
- (D19, 19-oct-2026) No hay columna de cupos mixtos. En las modalidades con cupos mixtos por sus pruebas (todas, salvo Ecuestre) se agrega una columna «Límite conjunto H+M» y el género «Mixto» del filtro queda solo para Ecuestre.

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx (mockup a mano) · Inscripción_Numérica_V3.xlsx

## HU-IN-10 — Renombrar y ajustar los indicadores del tablero

- **Submódulo:** Dashboard

**Historia:** Como comité organizador, quiero que el tablero de inscripciones hable el lenguaje de los Juegos Nacionales y no el de Intercolegiados, para leer el avance del evento sin traducir conceptos.

**Criterios de aceptación:**

- «Instituciones Registradas» pasa a llamarse «Delegaciones Registradas».
- Se conserva el indicador «Deportistas Registrados».
- Se conserva el indicador «Personal de Apoyo Registrado».
- Todo textual del documento guía (29-sep-2026), sección DashBoard.

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx — imágenes 2 a 4

## HU-IN-11 — Nuevos indicadores por género

- **Submódulo:** —

**Historia:** Como comité organizador, quiero ver cuántos inscritos hay por género y qué porcentaje representa cada uno, para verificar el equilibrio de la participación.

**Criterios de aceptación:**

- Se agrega el indicador «Cantidades de inscritos por género».
- Se agrega el indicador «Porcentajes de inscritos por género».
- Textual del documento guía (29-sep-2026).

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx — imágenes 2 a 5

## HU-IN-12 — Retirar del tablero lo que no aplica

- **Submódulo:** —

**Historia:** Como comité organizador, quiero que el tablero no muestre «Instituciones» ni «Regionales», porque no son categorías de los Juegos Nacionales.

**Criterios de aceptación:**

- Se retira «Instituciones» del tablero.
- Se retira «Regionales» del tablero.
- Textual del documento guía: «Quitar “Instituciones” y “Regionales”».

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx — imágenes 2 a 6

## HU-IN-13 — Filtro por grupo de inscripción

- **Submódulo:** —

**Historia:** Como comité organizador, quiero filtrar el tablero por grupo de inscripción, para analizar por separado a deportistas, personal de apoyo, prensa y demás grupos acreditables.

**Criterios de aceptación:**

- Se agrega al filtro la dimensión «grupos de inscripción» con estos ocho valores, textuales del documento guía: Deportistas · Personal de Apoyo · Prensa · Voluntarios · Autoridades de Juzgamiento (Federaciones) · Comités Organizadores · Proveedores · Otros.
- El filtro convive con los existentes: periodo, región, departamento, tipo de deporte y deporte.

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx — imágenes 2 a 7

## HU-IN-14 — Reporte consolidado de inscripción numérica

- **Submódulo:** Reportes

**Historia:** Como comité organizador, quiero descargar un reporte consolidado de lo declarado por todas las delegaciones, para hacer seguimiento y apoyar la planeación del evento.

**Criterios de aceptación:**

- El reporte tiene exactamente estas doce columnas, tomadas del reporte propuesto por Daniel: Delegación · Deporte · Modalidad · Sexo · Cupos MASC · Suplentes MASC · Cupos FEM · Suplentes FEM · Cupos mixtos · Fecha de Intención · Rol · Correo Electrónico. Desde D19 (19-oct-2026), «Cupos mixtos» queda vacía salvo en Ecuestre; las modalidades con límite conjunto se reportan con sus cupos y suplentes masculinos y femeninos (el valor de Sexo va por fila) y al pie de la vista previa se lee la nota «Límite conjunto Hombres + Mujeres».
- Una fila por combinación delegación × deporte × modalidad × sexo. Volumen actual del insumo: 3.467 filas (3.916 antes de D19, cuando 513 filas Mixto pasaron a Hombres y Mujeres).
- Descargable en Excel.

**Adjuntos/referencias:** Inscripción_Numérica_V3.xlsx

## HU-IN-15 — Exportación desde el consolidado

- **Submódulo:** —

**Historia:** Como comité organizador, quiero exportar lo que estoy viendo en el consolidado con los filtros aplicados, para trabajar sobre el corte que me interesa.

**Criterios de aceptación:**

- El botón «Exportar» de la pantalla «Consolidado de intenciones» incluye las nuevas columnas de cupos y cantidades.
- La exportación respeta los filtros y la pestaña activa (Por deporte / Por delegación).
- (propuesta — validar) Ninguno de los insumos habla del botón Exportar; se deduce de que ya existe en la pantalla base.

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx — imagen 1

## HU-IN-17 — Membrete oficial en las descargas

- **Submódulo:** —

**Historia:** Como comité organizador, quiero que todas las descargas de la plataforma salgan con el membrete oficial del evento, para que sirvan como documento formal ante las delegaciones y el Ministerio.

**Criterios de aceptación:**

- Las descargas de los distintos roles llevan el membrete definido para el evento.
- El certificado de la fase anterior ya trae el encabezado del evento; sirve de referencia.
- (D19, 19-oct-2026) El membrete queda como está, es decir, el banner del certificado, y aplica a todas las descargas de todos los roles (confirmado por negocio).

**Adjuntos/referencias:** Acta 25-ago-2026 · Intención de participación.pdf

## Dónde vive hoy

Hallazgos del código de `suite-web-v2` (verificados):

- **Consolidado de intenciones** (HU-IN-05, 15): existe en `src/app/features/preinscripciones/pages/consolidado/`, ruta `/home/events/:eventCode/consolidado`, con roles EVENT_MANAGER, ADMIN, ROOT, SUPPORT y ACCESS_MANAGER. Su botón Exportar baja el reporte oficial `intencion-de-participacion` en xlsx SIN filtros.
- **Tablero de inscripciones** (HU-IN-10 a HU-IN-13): es un iframe a un dashboard externo (`features/analytics/.../dashboard-frame`). Los textos «Instituciones Registradas», los indicadores y los filtros NO están en este repo; se cambian en ese dashboard externo.

## Notas de revisión (8-oct-2026)

- Consolidado: la pantalla real es una lista de filas desplegables con chips Hombre / Mujer / Mixto y «N delegaciones». Las columnas de Daniel (HU-IN-05) van entre la modalidad y los chips, no entre los indicadores de género.
- HU-IN-10 a HU-IN-13: ya tienen capturas del tablero real (Intercolegiados) como referencia en ADJUNTOS/REFERENCIAS/images/.
- HU-IN-17: el certificado real ya trae un banner superior con los logos del evento, que puede ser el membrete. Confirmado por negocio el 19-oct-2026 (ver D19).
- HU-IN-15 sigue marcada «(propuesta — validar)».

### Decisiones del 9-oct-2026 (Jorge Guzmán)

- **D1 · HU-IN-07:** el exceso de cupo **bloquea**. «Cupo excedido: Bloquea» es el valor por defecto; el interruptor «Solo avisa» de «Simular» queda solo como herramienta de demo.
- **D2/D3 · Criterio oficial:** manda lo documentado, con precedencia matriz (transcribe el instructivo de competencia) > hoja de reglas > texto de las HU. Muchos «conflictos» eran complementarios: la hoja da el total por modalidad y la matriz el tope por prueba. Tenis de Campo: 4 + 1 por modalidad y, por prueba, 2 en Individual y 1 pareja en Dobles. Atletismo: hasta 90 en total y 3 por prueba (aviso). Natación artística: equipo de 4 a 8 + 2 reservas (matriz) con máximo 2 hombres en el mixto (hoja), confirmado y validado. Patinaje: el tope de 2 por delegación es solo de Velocidad y por prueba (aviso). Duatlón 3 y Triatlón 4 por género, sin sumarse. Boxeo 13 + 3 / 12 + 3 queda tal cual (sin contraste). `conflictos[]` pasa a `criteriosAplicados[]` y la pantalla dice «Criterio aplicado: …» con la cita; ya no queda ningún dato «por confirmar».
- **D4 · Todo cupo lo asigna el Admin (revisado 01-dic-2026, reemplaza «sin cupo = sin tope»):** en la fase numérica el Admin asigna el cupo de cada modalidad y género; es la base de la lista larga del Delegado y de la promoción del comité en la nominal. Una modalidad que queda en 0 no se le muestra al Delegado. Donde la hoja venía en blanco, la demo trae un cupo asignado: Atletismo y Ecuestre femenino copian el masculino (90 + 0 y 5 + 3), Ajedrez Clásico y Blitz masculino copian Rápido (5 + 1), Billar 2 + 1 y Lucha 10 + 0 por género.
- **D5 · Suplentes en blanco = sin suplentes (cupo 0):** la celda queda deshabilitada con «Sin suplentes». Excepciones documentadas: Surf Shortboard (1 por género, nota de la hoja) y Natación artística (2 reservas, matriz). Si atletas y suplentes están en blanco, el Admin asigna el cupo (D4).
- **D6 · HU-IN-13:** se queda el filtro de región (Caribe, Andina, Pacífica, Orinoquía, Amazonía, Insular), combinable con los demás; la Federación Deportiva Militar queda «Sin región». «Regionales» como indicador y gráfico sigue retirado (HU-IN-12).
- **D7 · Propuestas P01 a P09:** validadas por Jorge Guzmán.
- **D8 · Equivalencias de nombres V3 → hoja/matriz:** renombres (Esgrima Espada/Florete/Sable → «Única», con el 12 + 3 sumado entre las tres armas; Arquería → Tiro con Arco; Fútbol Salón → Fútbol de Salón; Rugby 7 → Rugby Siete; Tenis Mesa → Tenis de Mesa; SUP Racing → SUP Race) y agrupaciones (Vela Bote, Vela Tabla, Cheer, Performance Cheer, Skateboarding): la fila usa el mayor cupo documentado del grupo y un tooltip lista las modalidades y sus cupos. Filas sin regla por nombre: 0; las 9 filas de Atlántico con un género no habilitado siguen deshabilitadas.
- **D9 · Intenciones posteriores al 30-08:** las fechas hasta el 01-09-2026 son válidas (casos excepcionales); no se marcan ni se filtran.
- **D10 · Hero (reemplazada por D14.4):** las etapas quedan como están y la actual es «Inscripción numérica». Las fechas de la ventana son de ejemplo y se rotulan así.
- **D11 · Rol auxiliar:** captura pero no confirma; la grilla arranca vacía.
- **D12 · Delegaciones (reemplazada por D14.1):** se usan las 33 de la hoja. El acta menciona 34: queda como diferencia sin resolver.
- Tablero (D6): la tabla delegación → región vive en `shared/datos-consolidado.js` (`regiones`), con el criterio y los casos de borde (Antioquia → Andina; Cauca y Nariño → Pacífica; Guainía y Guaviare → Amazonía).

### Decisiones del 16-oct-2026 (respuesta de Daniel, negocio)

- **D14 · Aplicación de las respuestas de Daniel en el comité:**
  1. **34 delegaciones** (32 departamentos + Bogotá D.C. + Federación Deportiva Militar). Se agrega VICHADA al consolidado sin filas ni correo: «Sin intención · habilitada preventivamente» (no hizo la intención; posible permiso extraordinario del comité). Se muestra «34 · 33 con intención + 1 habilitada» en C1, C3, C5 y el tablero; el tablero suma la habilitada solo según región y departamento. Vichada no entra en el avance global ni en «Sin declarar», y no tiene «Recordar» (sin correo).
  2. **Pruebas fuera de esta fase:** la unidad es deporte + modalidad + género; «Varía por prueba» pasa a «Varía según la modalidad». No había columna de matriz en C1.
  3. **Reporte en Excel real** (.xlsx con SheetJS 0.18.5 desde cdnjs, carga perezosa; si falla, CSV con aviso). Doce columnas: Delegación, Deporte, Modalidad, Sexo, Cupos Masculinos, Suplentes Masculinos, Cupos Femeninos, Suplentes Femeninos, Cupos Mixtos, Fecha de registro, Rol registrador, Correo electrónico. Hoja inicial «Membrete» y hoja «Consolidado». C4 respeta los filtros; C5 es siempre el reporte completo. «Rol registrador» = Gestor o Auxiliar (el insumo solo trae Gestor). «Fecha de registro» es la de la intención (2026).
  4. **Etapas oficiales:** Intención en deportes y modalidades (01-08-2026 al 30-08-2026), Inscripción numérica (01-03-2027 al 30-03-2027), Lista larga (Nacionales 01-05 al 30-05-2027; Paranacionales 01-06 al 30-06-2027), Nominal (Nacionales 01-09 al 30-09-2027; Paranacionales 01-10 al 30-10-2027). Se retira «Preinscripción de delegaciones». El indicador del tablero «Preinscripciones» pasa a «Intenciones registradas» (solo rótulo; cifra de ejemplo).
  5. **Tablero C6:** Prensa, Voluntarios, Federaciones, Comités y Proveedores no tienen fase numérica (se inscriben en convocatoria o nominal) y Personal de Apoyo entra desde Lista larga. Se mantiene «sin dato» con el motivo en la leyenda de la distribución (sin párrafo aparte) y el indicador «Personal de Apoyo Registrado». Se quita la franja «En proceso · Datos pendientes» y el atenuado en gris: el tablero se ve a color y con los filtros activos.
  6. **Edad:** nada que mostrar (aplica desde lista larga).
### Decisiones del 19-oct-2026 (Daniel, negocio)

- **D19 · Cupos mixtos, límite conjunto H+M:** la columna «Cupos mixtos» no sirve. En los deportes y modalidades con cupos mixtos por sus pruebas se declaran Hombres y Mujeres, y el límite general es la **suma de ambas columnas** contra el cupo mixto total. **Ecuestre** es completamente mixto y conserva el cupo mixto. Aplicación en el comité:
  - **Qué modalidades:** 25 combinaciones (27 reglas de la hoja), exactamente la lista de «Límites conjuntos» del Admin (A4): 13 con límite definido y 12 sin definir (se rotulan «Sin tope»). Casos de borde: Ajedrez (3 modalidades) tiene Mixto en la hoja pero no filas; Porrismo Performance Cheer era solo Mixto y ahora se declara en Hombres y Mujeres (la hoja solo trae cupo masculino). Natación Carreras, Gimnasia Trampolín y Squash tienen filas Mixto en el consolidado aunque la hoja no habilita Mixto: no tienen límite conjunto (columna «—») y cada género se compara con su propio cupo.
  - **Qué número es el límite:** el que parametriza el Admin, leído de `shared/limites-conjuntos.js` (fuente única de los tres roles; ya no se deriva sumando cupos). Donde la hoja no trae cifra el límite queda sin definir y el comité lo rotula «Sin tope»: no se valida un tope conjunto. En las agrupaciones (Vela Bote) se muestra el rango de las reglas del grupo (2–3); la delegación valida el mayor. **Pendiente de confirmar con negocio (ver P7 en PREGUNTAS-PARA-DANIEL.md).**
  - **C1:** sin columna de cupos mixtos; nueva columna «Límite conjunto H+M» donde corresponde; el filtro de género «Mixto» queda solo para Ecuestre.
  - **C1, por delegación** (antes C2, «Declarado vs cupo», que ya no es pantalla aparte): en las modalidades con límite definido la columna de cada género muestra solo lo declarado y el estado (falta por declarar o completo) compara la suma H + M contra el límite conjunto; ningún valor puede superar su cupo; donde el límite no está definido, cada género se compara con su propio cupo.
  - **C3:** sin cambio; los conteos por modalidad no dependen del género.
  - **C4 y C5:** el Excel conserva sus **doce columnas exactas, en el mismo orden**. «Cupos Mixtos» queda vacía salvo Ecuestre (valor derivado: 5 + 3 suplentes, de la hoja); las modalidades con límite conjunto salen con sus cupos y suplentes masculinos y femeninos, y en «Sexo» el valor de cada fila. Al pie de la vista previa de C5 (y de C4) se agrega la nota «Límite conjunto Hombres + Mujeres».
  - **Datos de ejemplo:** `shared/datos-consolidado.js` pasa de 3.916 a 3.467 filas: 513 filas Mixto fuera de Ecuestre se reemplazan por Hombres y Mujeres (64 filas nuevas, las que faltaban), se conservan las 33 de Ecuestre, las 34 delegaciones y Vichada sin filas. El detalle queda en el campo `conjunto` del archivo.
  - **Membrete:** queda como está (el banner del certificado) y aplica a todas las descargas de todos los roles; confirmado por negocio.
- Las menciones de «matriz» en D2, D3 y D8 son decisiones históricas sobre la precedencia de fuentes y se conservan.

## Historias propuestas (validadas por Jorge Guzmán, 9-oct-2026)

## HU-IN-P08 — Declarado contra cupo en el consolidado

_Vive en «Consolidado», vista «Por delegación»: lista de delegaciones a la izquierda y, a la derecha, una tabla por deporte con lo declarado frente al cupo de cada modalidad. No hay pestaña aparte._

- **Submódulo:** Consolidado de intenciones

**Historia:** Como comité organizador, quiero ver en cada fila del consolidado cuánto declaró la delegación frente al cupo, para detectar de un vistazo quién se pasa y quién se queda corto.

**Criterios de aceptación:**

- Cada chip de género (Hombre, Mujer y, solo en Ecuestre, Mixto) muestra «declarado / cupo» para atletas y para suplentes. En las modalidades con límite conjunto (D19) se compara la suma de hombres y mujeres contra ese límite.
- Un valor por encima del cupo se marca con estado de alerta, y el filtro permite ver solo esos casos.
- Las combinaciones sin cupo parametrizado muestran «sin cupo» en lugar de un número.

**Adjuntos/referencias:** Levantamiento Inscripción Numérica.docx (mockup a mano) · HU-IN-05 (columnas de cupo).

**Nota:** Propuesta del equipo de diseño. Validada por Jorge Guzmán el 9-oct-2026.

## HU-IN-P09 — Seguimiento «quién falta» por delegación

- **Submódulo:** Seguimiento

**Historia:** Como comité organizador, quiero ver qué delegaciones todavía no han declarado o tienen filas pendientes mientras la ventana está abierta, para contactarlas antes del cierre.

**Criterios de aceptación:**

- Lista las delegaciones con filas sin cantidades y cuántas filas les faltan.
- Permite ordenar por cantidad de filas pendientes.
- Permite exportar la lista con el correo de contacto de la delegación.

**Adjuntos/referencias:** HU-IN-14 (columna Correo Electrónico del reporte).

**Nota:** Propuesta del equipo de diseño. Validada por Jorge Guzmán el 9-oct-2026.

### Decisión del 21-oct-2026 (Jorge): «Declarado vs cupo» se fusiona en el consolidado

- La pestaña «Declarado vs cupo» (C2) se retira; `#c2` lleva a C1 por delegación. «Por delegación» pasa a dos paneles (lista y detalle) con el estado por modalidad (falta por declarar o completo) y, en la cabecera de cada deporte, el máximo que la delegación puede inscribir (suma de los máximos de sus modalidades). «Por deporte» no cambia.
- Las cantidades declaradas de ejemplo salen de un solo generador por delegación, modalidad y celda: alimenta el detalle, el avance de la lista, «Quién falta» (C3) y el estado de cada delegación.

### Decisión del 21-oct-2026 (Jorge): textos en lenguaje sencillo

- Los textos de las pantallas y de los recorridos del comité se reescribieron en lenguaje natural (tuteo, frases cortas). No cambian reglas, cifras, columnas del Excel ni estados. Se quitó de pantalla la procedencia de los datos (hojas, actas, códigos de decisión).

### Decisión del 21-oct-2026 (Jorge): Tablero oculto por ahora

- El Tablero (C6) y HU-IN-10 a HU-IN-13 están ocultos por `INSCNUM_CONFIG.tablero=false` (`shared/config-demo.js`); el código sigue intacto y `true` los reactiva.

### Decisión del 1-dic-2026 (Jorge): atletas y suplentes en la lista larga

- En la lista larga cada inscrito se marca atleta o suplente; cada rol contra su máximo declarado. La nominal promueve contra los cupos oficiales de cada rol por separado.
