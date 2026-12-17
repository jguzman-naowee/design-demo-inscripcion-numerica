# Contexto para desarrollo: Configuración de la fase y Lista larga, antes y después

**Fecha:** 17-dic-2026 · **Cambios:** CH-084 a CH-093 · **Roles:** Admin (principal), Delegado

Este documento explica cómo se comportaba la demo antes de esta tanda y cómo se comporta ahora, para quien la vaya a llevar al producto real. Todo lo descrito es de la demo (front); al final se indica qué implica para el backend.

---

## 1. La demo en dos párrafos

La demo muestra la **inscripción numérica** de los Juegos: la delegación declara cuántos atletas y suplentes inscribirá por deporte, modalidad y género, dentro de unos cupos que fija el Admin. Tiene tres roles (Admin, Comité, Delegado) y corre en el marco de demos; cada pantalla es una maqueta con el SDK de Naowee (`nwt-*` más tokens `--naotech-*`).

Cada fase tiene un **ciclo de vida** con cuatro estados: *Sin configurar* → *Aún no abre* → *Abierta* → *Cerrada*. El ciclo lo lee `shared/ciclo.js` (`InscNumCiclo`) y lo comparten los tres roles. El Admin configura la ventana de la numérica en la pantalla **A5**; el panel «Simular» del marco cambia el momento (select `#w-now`) y cada cambio reinicia la fase y las siguientes. Datos guardados: `localStorage['naowee-inscnum-ventana']` = `{abre, cierra, hoy, sin, pct}` para las fechas, y la clave de `InscNumSobre` para el porcentaje de sobreestimación.

---

## 2. Admin · A5 «Configuración de la fase» (archivo: `inscripcion-numerica-rol-admin/fase.html`)

### 2.1 Pestañas y entrada

| | Antes | Ahora |
|---|---|---|
| Nombre | «Ventana de la fase» | «Configuración de la fase» (también en menú, documentación y mapa de pantallas) |
| Posición | Primera pestaña; el Admin sin hash entraba por aquí | Última: Cupos, Límites conjuntos, Configuración de la fase; el Admin sin hash entra por Cupos |
| Sincronía | Cada pantalla tiene su propia barra de pestañas; la de origen quedaba con el valor del clic y, al volver, marcaba una pestaña distinta a la mostrada | Al cambiar de pantalla, la barra de la pantalla visible se pone en su valor y la de origen vuelve al suyo |
| Encabezado | Cupos mostraba Evento en dos líneas y una cifra grande; las otras, una línea: la pantalla «saltaba» ~30 px al cambiar | Altura mínima igual en las tres; en Cupos el Evento va en una línea con elipsis y los demás datos ocupan solo lo que necesitan |

### 2.2 Cards: de una a dos independientes

**Antes:** una sola card «Ventana de registro» con dos cajas dentro: la ventana (`.win.new`) y la sobreestimación (`#w-sob`, `.win`). Las fechas **se guardaban solas** en cada cambio válido (`chg()` → `saveV()`); el porcentaje tenía su botón «Guardar porcentaje».

**Ahora:** dos cards hermanas en la columna izquierda, sin cajas anidadas; «Estado de la fase» queda a la derecha.

| Card | id | Contiene |
|---|---|---|
| Ventana de registro de inscripción numérica | `#w-vent` | título + insignia «Nuevo» y descripción (columna de texto), botones (columna derecha, ancho reservado de 216 px), cuatro campos de fecha/hora |
| Sobreestimación del cupo | `#w-sob` | título + ayuda (tooltip) + insignia de estado, botones, % grande y «Así queda» |

Los ids de los campos y de los botones no cambiaron (`w-ao`, `w-ho`, `w-ac`, `w-hc`, `w-err`, `w-sp`, `w-ss`, etc.); los nuevos son `w-ed/w-cn/w-sv` (ventana) y `w-pe/w-pc/w-ss` (%).

### 2.3 Editar · Cancelar · Guardar (las dos cards)

**Regla nueva: nada se aplica hasta pulsar Guardar.** Mientras se edita, el panel de estado y el delegado siguen viendo lo *guardado*, nunca el borrador (`vOC()`/`vGuard()`).

Estado de edición en memoria: `WED` (ventana) y `WEDP` (porcentaje). Se llaman así porque `EDIT` ya existe en el archivo (A3 «Editar cupo»); no reutilizar ese nombre.

**Ventana (`#w-vent`)**

| Estado de la fase | Botones | Campos |
|---|---|---|
| Sin configurar | Nace en edición. Solo «Guardar» (deshabilitado hasta que las fechas sean válidas). Sin «Cancelar»: no hay nada guardado a lo que volver | Los cuatro, habilitados y vacíos |
| Aún no abre | «Editar»; al pulsarla: «Cancelar» y «Guardar». Guardar solo se habilita con fechas válidas | Los cuatro, solo en edición |
| Abierta | Ninguno (la columna de botones se oculta y el texto ocupa todo el ancho) | Todos bloqueados; **ya no se puede prorrogar el cierre** |
| Cerrada | Ninguno | Todos bloqueados |

- Validación de Guardar (`dOk()`): fechas y horas completas, cierre posterior a la apertura, y cierre anterior a la apertura de la lista larga («cada fase abre cuando cierra la anterior»).
- Guardar desde «Sin configurar» pasa la fase a «Aún no abre»; si el % nunca se definió, queda en 0.
- Cancelar restaura los campos desde `vGuard()`. Guardar sin cambios solo sale de la edición.
- La edición se descarta al cambiar el ciclo (select `#w-now`), al reiniciar la sesión y cuando otra pestaña cambia lo guardado (evento `storage`).

**Sobreestimación (`#w-sob`)**: mismo patrón. El % nace bloqueado con «Editar»; en edición aparecen «Cancelar» y «Guardar» (deshabilitado hasta que haya un valor válido y distinto del guardado). En «Sin configurar» nace en edición, sin «Cancelar», y el Guardar nace deshabilitado: **ya no se puede guardar el 0 sin escribirlo** (antes bastaba pulsar Guardar). Con la fase Abierta o Cerrada queda bloqueado y sin botones. Validación sin cambios: solo enteros de 0 a 100.

### 2.4 «Estado de la fase»

**Antes:** insignia, línea «Edición: …», barra con «Apertura dd-mm-aaaa / Cierre dd-mm-aaaa», un texto con fechas («Registro abierto hasta…») y una alerta «Registros congelados». Las mismas fechas salían 3 o 4 veces; la card de la ventana las repetía en una descripción larga («Importante: al llegar la fecha de apertura…»).

**Ahora:** insignia, barra de «hoy» (solo con las etiquetas «Apertura» y «Cierre») y una línea de etapas (`nwt-timeline`, `#w-et`) con tres etapas. La vigente lleva «· ahora». Cada fecha aparece **una sola vez**:

| Estado | Edición de la configuración | Registro de delegaciones | Cierre |
|---|---|---|---|
| Sin configurar | **ahora** · hasta la apertura, sin definir | hasta el cierre, sin definir | lo registrado queda congelado |
| Aún no abre | **ahora** · hasta el 01-03-2027 · 08:00 | hasta el 30-03-2027 · 23:59 | idem |
| Abierta | terminó el 01-03-2027 · 08:00 | **ahora** · hasta el 30-03-2027 · 23:59 | idem |
| Cerrada | terminó el 01-03-2027 · 08:00 | terminó el 30-03-2027 · 23:59 | **ahora** · lo registrado queda congelado (+ botón «Ver certificado de cierre») |

Las etapas ya terminadas llevan el punto en verde suave y el título en gris (clase por `data-i` en `#w-et-w`); la vigente y las pendientes no cambian.

Si el borrador es inválido, el panel muestra «Fechas no válidas: rige la ventana guardada» y la línea de etapas sigue la ventana guardada. Se eliminó `#w-ew` y la alerta «Registros congelados».

---

## 3. Delegado · Lista larga (archivos: `shared/lista-larga.js`, `shared/lista-larga.css`)

### 3.1 Grupo por deporte fijo al desplazar
**Antes:** el subheader del `nwt-datatable` ya era `position: sticky` en el SDK, pero no funcionaba: `.nwt-datatable__body` y `.nwt-datatable__table` tienen `overflow` propio y capturaban el sticky. **Ahora:** ambos van en `overflow: visible` solo dentro de `.ll-dt`, y un listener de scroll (`fijos()`) agrega la clase `ll-fijo` mientras el grupo está pegado; esa clase le da fondo (`--naotech-app-color-100`) y sombra (`--naotech-shadow-4`). El scroll de la página es `.page`; la clase se calcula contra el primer ancestro con `overflow`.

### 3.2 «Inscritos por modalidad» (cómo funciona)
Muestra hasta **4 cards** (`MUESTRA`): las primeras modalidades con cupo libre, ordenadas por deporte, modalidad y género. Cada card: cupo declarado (atletas + suplentes) contra inscritos por rol, barra con el porcentaje total y, si está llena, insignia «Completo» y barra verde. Una modalidad completa sale de las cards salvo que esté seleccionada; un clic filtra la tabla de abajo y otro clic quita el filtro. «Ver todos los cupos (N)» abre la vista completa; N cuenta modalidades, mientras «cupos libres» cuenta personas.

### 3.3 Qué cambió
- **Fase cerrada:** el bloque deja solo el título «Inscritos por modalidad» y el botón «Ver todos los cupos». Sin cards y sin «· N cupos libres». Lo mismo si no queda ningún cupo libre.
- **Insignia de motivo:** «La lista larga cerró el 30-05-2027: quedó en firme.» va ahora **antes** de «Descargar reporte» en la barra de la tabla de inscritos.

### 3.4 Aprobado pero **todavía no implementado**
Una auditoría de este bloque con la fase cerrada encontró más fallas y se aprobaron estas reglas, que **no se construyeron** (decisión de mantener el cambio corto):
1. En «Cerrada», la vista completa muestra «x de n completas» y «N sin usar»; modalidad llena = «Completa», con sobrante = «Cerrada · N sin usar», barra neutra; filtros Todas / Completas / Con cupo sin usar.
2. Mismo tratamiento para Admin y Comité.
3. «Completo» se define **por rol** (atletas y suplentes llenos). Hoy el código usa tres definiciones distintas (por rol, por total de la modalidad y en la tabla de delegaciones de Admin/Comité), que solo difieren en casos límite.
4. Además: mensaje de estado vacío con la fase abierta y todo completo, foco al deseleccionar una card, y la insignia «Solo lectura: inscribe el delegado» (Admin/Comité) que es falsa con la fase cerrada.

---

## 4. Para el producto real (backend)

- **Guardado por card:** la ventana y el % se guardan por separado, cada uno con su Guardar. Hace falta un endpoint (o dos) que reciba la ventana completa y valide: cierre > apertura, cierre < apertura de la lista larga.
- **Bloqueo desde la apertura:** con la fase Abierta o Cerrada el backend debe rechazar cambios de fechas y de %. Ya no existe la prórroga del cierre; si se necesita, es una decisión de producto nueva.
- **«Completo»:** si el backend calcula «modalidades completas» o exporta el reporte, debe usar la misma definición que se elija (la propuesta es por rol).
- **Sin configurar:** el % sin definir se persiste como 0 solo al guardar la ventana por primera vez.

---

## 5. Cómo probarlo (solo lectura, sin código)

- Admin `#numerica/a5`: recorrer los cuatro ciclos con el select «Ciclo de vida de la fase» y revisar botones, campos y la línea de etapas según las tablas de arriba. Alternar Cupos → Límites → Configuración: la pestaña marcada debe coincidir siempre y el encabezado no debe saltar.
- Delegado `#lista-larga`: desplazar la tabla de modalidades (el grupo queda fijo con fondo y sombra); simular «Cerrada» y revisar que «Inscritos por modalidad» deje solo título y botón, con la insignia antes de «Descargar reporte».

## 5b. Documentación alineada con este cambio

- **HU-IN-03** (Configuración de la fase): criterios nuevos de Editar/Cancelar/Guardar, edición solo antes de la apertura, línea de etapas y orden de pestañas. Actualizada en el md del Admin, `docs/historias.json`, `shared/hu-data.js` y el recorrido guiado de `fase.html`.
- **HU-LL-P05** (cupos del Delegado): criterios de fase cerrada y de grupo fijo; se corrigió la nota que decía que la demo no simula abierta/cerrada.
- **Flujos:** `flujos-numerica.json` (nodos `a5`, `a5-cerrada`) y `flujos-lista-larga.json` (`ll-cup`, `ll-cerrada`). **Casos:** `casos/admin.js` (HU-IN-03) y `casos/delegado.js` (LL-3).
- **Anexos** regenerados con `node scripts/anexos.mjs`. Las capturas (`npm run capturas`) no se regeneraron.
- **Changelog:** cada cambio de esta tanda lleva su HU (HU-IN-01, HU-IN-02, HU-IN-03, HU-LL-P05, HU-LL-P07).

## 6. Archivos tocados

`inscripcion-numerica-rol-admin/fase.html` · `shared/lista-larga.js` · `shared/lista-larga.css` · `shared/sidebar.js` · `admin.html`, `comite.html`, `delegado.html` (solo versión de scripts) · `marco/proyectos/index.js` y `proyecto.json` (rótulos y changelog) · `marco/proyectos/inscripcion-numerica/casos/admin.js` (selector del recorrido) · `docs/` (`vistas`, `tecnica`, `trabajos`, `datos`) · HU del Admin (prórroga y orden de pestañas).

Mejoras anotadas para el SDK: `nwt-timeline` sin estado de etapa actual/completada, y `nwt-progress-bar` sin valor propio ni marcador de «hoy».
