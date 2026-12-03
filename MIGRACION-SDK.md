# Migración de la demo al SDK (Stencil + foundations)

Rama `feat/migracion-sdk-stencil` sobre `main` @ f7b74c7, 1-dic-2026. La demo pasó del DS legacy (`.naowee-*`, copiado a mano y con colores fijos)
a los componentes web de `sdk-stencil-components` y al CSS y los tokens de `sdk-frontend-foundations`.

## Cómo se consume el SDK

Todo queda vendorizado en `shared/vendor/` (ver `VERSIONES.txt`); no depende de red ni de `NPM_TOKEN` al abrir la demo:

| Pieza | Versión | Qué es |
|---|---|---|
| `foundations/` | 4.7.0 | `styles.css` (tokens y fuentes), `components.css` y `icons.css` |
| `stencil/` | 4.8.0 (develop-daniel @ 13638f8) | build `dist/nwt`, carga perezosa con `<script type="module">` |
| `sdk-frontend-web/` | 3.13.0 | bundle ESM: el Stencil compilado lo importa por nombre y se resuelve con un import map |

Orden en cada página: import map → foundations → Stencil → `shared/sdk-ajustes.css` (parches locales, cada uno con su hueco) → CSS propio.
Ojo: `shared/vendor/foundations` es una segunda copia junto a `marco/motor/vendor/foundations`; `sync-foundations` solo actualiza la del marco.
La demo elige Google Sans con la opción de foundations (`fonts/google-sans.scss` → `google-sans.css`, cargado justo después de `styles.css`). `sync-foundations` solo trae la fuente por defecto: al volver a copiar, conservar `google-sans.css` y `fonts/google-sans/`.
`shared/tokens.css` traduce los alias viejos de la demo (`--accent`, `--text-primary`…) a `--naotech-*`.

## Estado

- **Verificación, después de rebasar sobre `main`:**
  - Humo: 16 vistas (3 shells, lista larga y nominal por rol, 3 `fase.html`, portada, flujos, comparativo y el marco) con 0 errores de consola o red, 0 componentes sin hidratar y tipografía Inter (antes de volver a Google Sans).
  - Flujos con Playwright, todos OK y sin errores:
    - 85 chequeos de Delegado (fase, lista larga y recorrido por HU).
    - Nominal en los 3 roles y C1–C6 de Comité.
    - A1–A6 de Admin, shell y los recorridos HU-IN-01 a 03.
  - Casos del marco: los 24 casos corren igual que en `main`. Falla solo `NO-2`, que ya fallaba ahí (`MOSTRAR_SOLICITUD=false`).
  - Mayúsculas: ninguna en títulos ni rótulos de tabla, a 1440 y a 375 px.
  - `check-sdk` del marco: 0 errores.
- **Clases legacy `.naowee-*`: 0.** Se borraron `shared/components.css` (la copia del DS) y `shared/naowee-ds-tokens.css`,
  que ninguna página cargaba.
- **Colores literales:** solo quedan en documentos que copian un original externo: la simulación del Excel y del
  certificado del Ministerio (`comparativo-descargas.html`, 50; certificado en `rol-delegado/fase.html`, 4).
  El azul institucional `--azul` queda en un solo lugar.
- **Componentes Stencil en uso:**
  - Estructura: sidebar, toolbar y avatar.
  - Acciones e indicadores: button, icon-button, badge, tag, alert, toast, tooltip y progress-bar.
  - Búsqueda y navegación: searchbox, select, tabs y pagination.
  - Contenedores y estados: modal, empty-state y datatable (con header, title, record, cell y subheader).
- **Tablas:**
  - **Pasaron a `nwt-datatable`:**
    - Admin: 7 tablas.
    - Lista larga: delegaciones, inscritos, cupos con el deporte como subencabezado y errores de importación.
    - Nominal: delegaciones, personas por modalidad, solicitudes y lista del delegado.
    - Comité: C3 «Quién falta».
  - **Se quedan en `table.nt` (`tablas.css`, solo tokens):** las de encabezado de dos pisos Hombres/Mujeres × Atletas/Suplentes
    (`pvHead`, `.po-t`, el resumen N6 `.smt`) y la grilla de captura N2.
- **Se quedan nativos, solo con tokens:** los formularios de los `<dialog>` (inscribir, quitar, importar, decisión de la nominal),
  el stepper numérico, las fechas y horas de la ventana A5 y los controles del panel Simular.
  El porqué está en los huecos 11 a 15.

## Cambios visibles (sin lógica nueva)

- La tipografía sigue en Google Sans, ahora con la opción `fonts/google-sans` de foundations y no con Google Fonts (decisión de Jorge, 2-dic-2026). El marco (portada, panel y Documentación) también, desde el motor 1.12.0 (`motor.json → fuente`).
- La paleta de género pasa al azul y el rosa de foundations.
- La X del toast ahora cierra el aviso.
- En la vista de cupos, el deporte pasa de columna a subencabezado.
- El secundario con borde (`.btn.sec`) pasa a `quiet`, con relleno tenue.
- La tabla de Cupos del admin pierde el encabezado fijo (hueco 5).
- **El sidebar es 100 % `nwt-sidebar` (decisión de Jorge, 2-dic-2026):** el SDK decide forma y comportamiento. La demo solo le pasa los menús, el logo y la clave donde guarda el colapso.
  Esto reemplaza DC-076 (Eventos y Calendario ahora tienen hover y foco aunque no navegan) y DC-078 (colapsado, las fases salen en un menú flotante con monogramas).
  Las fases pendientes van sin icono, como las pinta el SDK.
  Debajo de 1024 px (el breakpoint del SDK) arranca compacto con `defaultCollapsed` y no guarda el colapso; expandido corre el contenido a la derecha sin apretarlo (`.main` conserva su ancho en `shell.css`; decisión de Jorge, 3-dic-2026).

---

# Huecos: qué falta en el SDK para que la demo no necesite parches

Cada hueco dice dónde lo resuelve hoy la demo. Prioridad: **A** bloquea o fuerza un parche frágil; **B** se pierde algo
visible o de accesibilidad; **C** es mejora.

## Stencil (`sdk-stencil-components`)

| # | Prio | Hueco | Propuesta | Cómo lo resuelve hoy la demo |
|---|---|---|---|---|
| 1 | A | El build `dist/nwt` importa `@naowee-tech/sdk-frontend-web` sin empaquetarlo. Sin import map no se hidratan button, badge, alert, icon ni avatar, aunque aparezcan registrados. | Empaquetar esa dependencia en `dist/nwt` o mover las 3 funciones de archivo a `utils/`. Publicar un build consumible desde HTML plano. | Import map hacia `shared/vendor/sdk-frontend-web/index.js` |
| 2 | A | `nwt-datatable` no escala: Stencil reubica cada hijo del slot. Con 1.445 filas, 3–4 s por render y ~1,2 s por tecla. | Modo `rows` (datos por propiedad) o virtualización. Slot `body` que acepte un solo contenedor. | Filas en un envoltorio `display:contents`; la lista del delegado se pinta con las clases de foundations y no con componentes (`nominal.js`) |
| 3 | A | `nwt-button` tiene host `display:contents`: sin caja, el recorrido (`tour.js`, `runner.js`) no lo encuentra y no acepta ancho. Tampoco reenvía `aria-label`, `aria-expanded` ni `aria-pressed`. | Host con caja (o `display` por hook) y props aria que lleguen al `<button>`. | `display:inline-flex !important` local; los recorridos apuntan al `button` interno |
| 4 | A | `nwt-modal` siempre va al top layer: tapa el recorrido guiado y los toasts. Tampoco está basado en `<dialog>`: le faltan Escape cancelable, trampa de foco y slot `footer` fijo. | Construirlo sobre `<dialog>` con `nwtCancel` cancelable, más un modo `inline`. | Editar cupo (A3) con las clases estáticas de foundations; el resto sigue en `<dialog>` nativo |
| 5 | B | `nwt-datatable` no tiene encabezado fijo: el `overflow:auto` de `__table` impide el sticky. | Prop `stickyHeader` con offset contra el scroll del documento. | Se perdió en Cupos (A1); las tablas `.nt` conservan su `is-pin` |
| 6 | B | `nwt-datatable`: la celda `actions` mide 56 px y no coincide con el título (`10rem`). `__cell > span` trunca cualquier span. `width:max-content` desborda la card. No hay fila de detalle a todo el ancho ni `nwt-theme` por celda o título. | Ancho de acciones configurable, truncar solo con `truncated`, `layout="fill"`, `nwt-datatable-detail`, tema por columna. | `size=` por celda, envoltorio `div.dtc`, `width:100%; min-width:min-content` en `sdk-ajustes.css` para todas las tablas (crece con scroll solo si las columnas no caben) |
| 7 | B | `nwt-datatable mobile-cards`: la celda no pinta su `label` (el CSS espera `.nwt-table__mobile-label`, que no se genera). La heurística `narrow` manda a tarjetas tablas de 7 columnas incluso en escritorio (y la de decisión de la nominal, de 5, a 1280 px). En modo tarjetas el encabezado no se ve, así que una casilla «Seleccionar todos» ahí se pierde. | Que la celda pinte el label; solo el breakpoint decide el modo tarjeta. | `::before { content: attr(data-label) }`; sin `mobile-cards` en las tablas anchas; «Seleccionar todos» de la nominal va sobre la tabla y la casilla de cada persona en la celda del nombre. En la nominal, el `size` de cada columna repite el mínimo de su plantilla CSS para que la heurística pase a tarjetas justo cuando no cabe (2-dic: «Ver perfil» en columna propia; edición y lectura pasan a tarjetas a 1280 px) |
| 8 | B | `nwt-segmented-control` y `nwt-tabs` no aceptan `data-*` ni `id` por ítem. El segmentado además solo recibe `items` por propiedad. | `items[].attrs` o `data-value` reflejado; hijos `<nwt-segment>` declarables en HTML. | Segmentados de la nominal y chips de A2 nativos; `segInit()` en la lista larga |
| 9 | B | `nwt-button` sin «deshabilitado blando»: un botón que se ve apagado pero explica por qué al pulsarlo (Cerrar nominal, Finalizar delegación, Importar con la fase cerrada, acciones en lote de la nominal que no caben). | Prop `softDisabled` con estilo de foundations. | `aria-disabled` en el host y opacidad local |
| 10 | B | Accesibilidad de campos: `nwt-searchbox` sin `aria-label`; `nwt-text-field` sin `inputmode`, `autocomplete`, `aria-describedby`, label con `for` ni estado de aviso; `nwt-tooltip` solo abre con mouse. | Reenviar esos atributos al input; `nwtTheme="warning"`; tooltip con `focusin` y `aria-describedby`. | Labels ocultos y `span` de ayuda propios |
| 11 | B | Los campos no participan del `<form>` (`form.elements`, `:checked`, validación). | `formAssociated` (ElementInternals) con `name`. | Formularios de los diálogos con campos nativos y tokens |
| 12 | B | `nwt-input-counter`: prefijo `#` fijo, `max` estático y sin `data-*` ni `aria-label` en el input interno. | `prefix-text=""`, `max` reactivo con aviso de tope, reenvío de atributos. | Stepper nativo con tokens |
| 13 | B | `nwt-select` sin grupos, búsqueda ni opciones deshabilitadas con motivo. | Grupos, búsqueda y `disabled` con texto por opción. | Combo propio en el diálogo de inscribir |
| 14 | B | `nwt-date-field` trabaja con `Date`, no con `AAAA-MM-DD`. `nwt-time-field` tiene `minuteStep=5`, así que 23:59 no se alcanza. | `value` como string ISO; paso de 1 minuto. | Fecha y hora nativas en A5 |
| 15 | B | `nwt-sidebar`: los hijos sin icono no reservan su espacio, así que «Numérica», «Lista larga» y «Nominal» quedan corridas respecto de las que tienen check. Sin ítem deshabilitado (solo contexto). Colapsado, los hijos salen en un flyout con monogramas. Usa el icono `menu`, que no existe. `persistKey` no admite el formato de la demo. | `disabled`/`inert` por ítem, respetar el `icon` del hijo, glifo `menu`. | Eventos y Calendario ahora tienen hover pero no navegan; colapso controlado desde la demo |
| 16 | C | `nwt-progress-bar` de un solo valor; faltan las barras multisegmento (completos/parciales, hombres/mujeres). | `segments=[{value, theme}]` con leyenda. | Spans con tokens |
| 17 | C | `nwt-button` sin variante outline (secundario blanco con borde). | Variante `outline`/`bordered`. | `quiet` (cambio visible) |
| 18 | C | `nwt-pagination` con «Previous page» y «Next page» en inglés y fijos. | Props `label-previous` y `label-next`. | Sin resolver |
| 19 | C | `nwt-toast` siempre pinta la X. | Prop `closable`. | La X cierra el aviso |
| 20 | C | Hidratación: el `componentOnReady()` del hijo resuelve antes que el de sus ancestros, así que `focus()` falla en silencio. Al re-renderizar se destruye el searchbox y se pierden teclas. | Método `setFocus()` que espere su propia visibilidad. | Reintento cada 50 ms; se reinserta el mismo host |
| 21 | C | Faltan piezas: radio-card (título, descripción y motivo), FAB con anillo de avance, campo numérico grande de display, tarjeta seleccionable con `aria-pressed`, `nwt-tag` interactivo. | Componentes o variantes nuevas. | Propios con tokens |
| 22 | B | Tamaño de objetivo: `--naotech-target-size-min` es 24 px (WCAG 2.2 AA) y `nwt-button` mide 32, 40 o 48 px; la regla de accesibilidad de las demos pide 44 px. | Decidir si el mínimo sube a 44 px o si 24 px es la regla del SDK, y que las demos la sigan. | Sin resolver: casillas de 24 px y botones medianos de 40 px en la promoción en lote (HU-NO-P09) |

## Foundations (`sdk-frontend-foundations`)

| # | Prio | Hueco | Propuesta | Cómo lo resuelve hoy la demo |
|---|---|---|---|---|
| F1 | A | **No hay paridad entre Stencil 4.8.0 y foundations 4.7.0:** `nwt-user-menu`, `nwt-text-link` y `nwt-segmented-control` existen pero no tienen CSS, y `.nwt-tabs__sizer` (la fila de medida) se ve como una lista duplicada. | Agregar esos estilos (`tabs.scss`: sizer `position:absolute; visibility:hidden; height:0`). Conviene correr `/check-halves` entre los dos repos. | Regla local para el sizer; avatar en vez de user-menu; `nwt-button mute` como enlace |
| F2 | A | **Títulos de `nwt-datatable` y `data-label` en mayúsculas fijas**, sin hook. Choca con la regla de tablas sin mayúsculas. | `--naotech-datatable-title-text-transform` (default `uppercase`). | `text-transform:none` en `tablas.css` |
| F3 | A | **`nwt-datatable native`** (admite colspan y rowspan) no tiene estilos de `thead th` ni de celdas. Con ellos migrarían las tablas de dos pisos. | Estilos de `.nwt-datatable--native` con filas de grupo. | Esas tablas siguen en `table.nt` |
| F4 | B | Sin tokens de género: solo existen pink-100 y pink-700, sin rampa. | Rampa pink 050–900 o `--naotech-gender-{male,female}-{head,band,font}`. | blue-100/050/900, pink-100/700 y `color-mix` |
| F5 | B | Sin color institucional del tenant (azul Ministerio `#002B5B`), contra la regla «nada hardcodeado a un tenant». | `--naotech-tenant-color-*` inyectable por tenant. | `--azul` en `:root` de `tokens.css`, usado por el lanzador del recorrido |
| F6 | B | `warning` quiet con poco contraste (amarillo sobre amarillo). | Oscurecer `--naotech-warning-color-800`. | Se usa `caution` |
| F7 | C | Sin familia monoespaciada. | `--naotech-sdk-font-family-mono`. | Pila del sistema en `--font-mono` |
| F8 | C | Faltan glifos: hombre, mujer, mixto, `menu`, `check` (stepper y `nwt-checkbox`), `minus` (`nwt-checkbox` indeterminado) y punto de fase pendiente. Sin `check` ni `minus`, una casilla marcada y una indeterminada se ven iguales. | Agregarlos a `icons.css`. | SVG en línea y pseudo-elementos; los de `nwt-checkbox`, dibujados con borde en `sdk-ajustes.css` |
| F9 | C | Sin tokens de documento (verde y resaltado del certificado oficial). | `--naotech-document-brand` y `--naotech-document-highlight`, o asumir que un documento externo lleva sus literales. | Literales comentados |
| F10 | C | Las sombras son solo neutras; no hay sombra con tinte de marca. | Opcional: `--naotech-shadow-primary-*`. | `color-mix` sobre `--naotech-primary-color-700` donde hacía falta |
| F11 | B | `nwt-profile-card` no se adapta a anchos chicos: la banda de `nwt-banner-information` queda en una fila y se recorta, y lo que va en el slot de `nwt-card-information` tapa el nombre. | Banda que envuelve a dos columnas sin divisores y fila del perfil con `flex-wrap` bajo un breakpoint o container query. | `@container (max-width: 640px)` en `sdk-ajustes.css` (perfil del deportista de la nominal) |

## Para el equipo del SDK: lo que más rinde

1. **Hueco 1 y F1:** que el build de Stencil sea consumible solo y que salga emparejado con foundations. Hoy cada consumidor
   en HTML plano se topa con los dos el primer día.
2. **F2 y F3:** con el hook de mayúsculas y los estilos de `native`, todas las tablas de esta demo usarían `nwt-datatable`.
3. **Huecos 2, 3 y 4:** rendimiento del datatable, caja del botón y un modal sobre `<dialog>`. Son los tres parches más frágiles
   de la demo.
