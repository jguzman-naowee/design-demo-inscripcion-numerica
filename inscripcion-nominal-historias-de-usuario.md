# Inscripción nominal — historias de usuario (propuesta de diseño)

> Origen: conversación de diseño de Jorge Guzmán (1-dic-2026). No hay hoja de historias de negocio
> para esta fase; todo lo de abajo es **propuesta de diseño** (prefijo `HU-NO-P`) hasta validarlo con Daniel.
> Fase oficial: hasta el 30-09-2027 (ver `PREGUNTAS-PARA-DANIEL.md`).

## Índice

- **HU-NO-P01** · Comité · Decidir quién se promueve en cada delegación
- **HU-NO-P02** · Comité · Suplentes contra su propio cupo y paso de atleta a suplente
- **HU-NO-P03** · Comité · Promoción en curso y finalización por delegación
- **HU-NO-P04** · Comité · Cerrar la inscripción nominal
- **HU-NO-P05** · Delegado · Consultar el resultado de su delegación
- **HU-NO-P06** · Admin · Seguir el avance de la fase
- **HU-NO-P07** · Comité · Solicitar la sobreestimación para un deporte de una delegación
- **HU-NO-P08** · Admin · Aprobar o rechazar la solicitud de sobreestimación
- **HU-NO-P09** · Comité · Promover o no promover en lote y completar cupos
- **HU-NO-P10** · Comité, admin y delegado · Consultar el perfil del deportista
- **HU-NO-P11** · Admin · Configurar la ventana de la nominal

---

## Reglas de la fase

- **La sobreestimación no aplica.** En la numérica y la lista larga la sobreestimación (40 % en el
  demo) sube solo los máximos de **atletas** y los topes de delegación; **suplentes, mínimos y
  composición** (ej. 1 suplente por arma) se quedan en el oficial. En la nominal **vuelve el cupo
  oficial** para todo.
- **Consecuencia:** el exceso solo puede estar en **atletas** (y en los topes de delegación). Los
  suplentes nunca llegan pasados de cupo, así que el comité no recorta suplentes, solo atletas.
- **Solo el comité organizador edita.** El admin y el delegado solo consultan.
- **Unidad de decisión:** delegación × deporte × modalidad × género, la misma de la numérica.
- **Criterio de selección libre.** Todavía no hay definición de negocio (ranking, marca, etc.);
  el comité escoge a mano. La lista llega en el orden de la lista larga, y ese es el orden con el que
  «Completar cupo» y «Resolver pendientes» llenan los cupos (HU-NO-P09).
- **Transparencia total:** al finalizar, el delegado ve promovidos y no promovidos con nombre.
- **Topes por prueba** (ej. máximo 4 del Triatlón), aplazados desde la numérica (D14), se validan acá.
  **Fuera de la demo:** la lista larga ya registra las pruebas de cada persona (1-dic-2026), pero la
  nominal todavía no valida estos topes.
- **Límites que cruzan modalidades** sí se validan: una regla repartida en varias modalidades
  (Esgrima: 12 + 3 por género entre Espada, Florete y Sable) y el límite conjunto H+M (D19).
- **Atleta o suplente** viene marcado desde la lista larga (decisión del 1-dic-2026).
- **Excepción puntual de sobreestimación** (1-dic-2026): el comité puede pedir, para una delegación y un
  **deporte completo**, promover con el % global de la fase (40 % en el demo) sobre el cupo oficial de
  **atletas**. Suplentes no. La aprueba el admin de plataforma (HU-NO-P07 y P08).
- Las reglas de edad ya se validaron en la lista larga (P5); acá no se repiten.
- **Ciclo de vida de la fase** (1-dic-2026): Sin configurar · Aún no abre · Abierta · Lista para cerrar · Cerrada.
  En el demo abre el 01-09-2027 a las 08:00 y cierra el 30-09-2027 a las 23:59.
  - **Sin configurar** (11-dic-2026): se ven las personas de la lista larga; nadie promovido, sin fechas y
    sin edición. «Por decidir» muestra «—».
  - **Aún no abre:** nadie edita; las 34 delegaciones aparecen pendientes, «Por decidir» muestra «—» y todos
    ven la fecha de apertura.
  - **Abierta:** el comité promueve y finaliza delegación por delegación.
  - **Lista para cerrar:** sigue abierta, con las 34 finalizadas; el comité ya puede cerrar y todavía
    puede reabrir una delegación.
  - **Cerrada:** la cierra el comité a mano o sola al llegar la fecha de cierre (HU-NO-P04, decisión del
    3-dic-2026). Todo queda en solo lectura.
  - Una delegación finalizada no puede quedar con nadie «Por decidir»: si la lista larga cambió
    después, quien falte se resuelve con la misma regla (promovido si cabe, si no suplente, si no
    no promovido).

## HU-NO-P01 — Decidir quién se promueve en cada delegación

**Historia:** Como comité organizador, quiero escoger qué deportistas de la lista larga de cada
delegación se promueven a la nominal, para que cada delegación quede dentro del cupo oficial.

**Criterios de aceptación:**

- Cada fila (deporte × modalidad × género) muestra el cupo oficial, cuántos inscribió la delegación
  en la lista larga y cuántos sobran.
- **Dentro del cupo:** todos quedan «Promovido» de entrada. El comité puede cambiar a cualquiera.
- **Sobre el cupo de atletas:** la fila queda «Por decidir» y ningún atleta está promovido de entrada.
  El comité marca a quién promueve hasta llenar el cupo; el resto queda «No promovido».
- **Suplentes:** siempre llegan dentro de su cupo oficial, así que quedan «Promovido como suplente»
  de entrada (el comité puede cambiarlos).
- **Topes de delegación:** si al sumar las filas la delegación pasa un tope de delegación (que también
  venía sobreestimado), se marca y no deja finalizar hasta ajustarlo.
- No se puede promover más allá del cupo oficial: al llenarlo, el resto de la lista queda inactiva
  con el motivo a la vista.
- Si una prueba tiene tope propio, se valida igual que el cupo y se dice qué tope se pasó.
- Cada deportista tiene uno de tres estados: **Promovido**, **Promovido como suplente** o **No promovido**.

## HU-NO-P02 — Suplentes contra su propio cupo y paso de atleta a suplente

**Historia:** Como comité organizador, quiero manejar los suplentes contra su propio cupo y poder
pasar a suplente a un atleta que se quedó por fuera, para no perder deportistas que ya estaban inscritos.

**Criterios de aceptación:**

- Los suplentes se promueven contra el **cupo oficial de suplentes**, separado del de atletas, y
  respetan la composición (ej. 1 suplente por arma en Tiro Deportivo).
- Un atleta no promovido puede pasar a «Promovido como suplente» si queda cupo de suplentes.
  La lista larga puede traer suplentes por encima del oficial (sobreestimación); en la nominal vale el
  cupo oficial, así que solo hay espacio cuando quedan menos suplentes promovidos que ese cupo.
- Si el cupo de suplentes está lleno, el comité puede sacar a un suplente ya inscrito para darle el puesto a
  un atleta no promovido, uno por uno: el total no cambia y el diálogo dice quién sale y cómo queda.
- Ese cambio se deshace si después se aprueba el cupo ampliado de ese deporte (HU-NO-P08).
- Si el cupo está lleno y no hay a quién sacar, la acción no está disponible y se dice por qué.
- El cambio es reversible mientras la promoción de la delegación esté en curso.

## HU-NO-P03 — Promoción en curso y finalización por delegación

**Historia:** Como comité organizador, quiero guardar mis decisiones sin cerrarlas y finalizar cada
delegación cuando esté lista, para avanzar por partes sin hacer esperar a las delegaciones ya revisadas.

**Criterios de aceptación:**

- Estados por delegación: **Pendiente** (sin tocar) → **Promoción en curso** (hay cambios guardados) →
  **Finalizada**, y **Reabierta** si se reabre una finalizada.
- Con la promoción en curso todo es editable y se guarda sin validar que todas las filas estén decididas.
- «Finalizar» solo se habilita si ninguna fila queda «Por decidir» y nada supera un cupo o tope.
- Al finalizar, la delegación queda bloqueada y el delegado ve el resultado (HU-NO-P05).
- Mientras la fase siga abierta, una delegación finalizada se puede **reabrir**; queda **Reabierta** (en el filtro cuenta con promoción en curso)
  y queda registro de quién la reabrió y cuándo.

## HU-NO-P04 — Cerrar la inscripción nominal

**Historia:** Como comité organizador, quiero cerrar la inscripción nominal cuando todas las
delegaciones estén finalizadas, para dejar en firme la lista oficial de quienes van a los Juegos.

**Criterios de aceptación:**

- «Cerrar inscripción nominal» solo se habilita con las 34 delegaciones finalizadas; si no, dice
  cuántas faltan y cuáles.
- Con las 34 finalizadas la fase queda **lista para cerrar**: un aviso lo dice al comité («Ya puede
  cerrar») y al admin («Falta que el comité cierre»).
- Antes de que la fase abra no hay botón de cerrar: en su lugar se ve «Abre el <fecha>».
- Una delegación sin inscritos en la lista larga (ej. Vichada) cuenta como finalizada («Sin inscritos»).
- Pide confirmación con un aviso explícito: el cierre es definitivo y nadie podrá cambiar nada.
- Al cerrar, ninguna delegación se puede reabrir y todos los roles quedan en solo lectura.
- **Cierre por fecha:** si llega la fecha de cierre (30-09-2027) con delegaciones sin finalizar, la fase cierra
  sola. A esas delegaciones se les completan los pendientes con la regla de siempre (atleta si cabe, si no
  suplente, si no no promovido). El aviso del comité lo anticipa y, ya cerrada, dice «Cerró sola el <fecha>».
  Una solicitud de sobreestimación sin responder queda **Vencida** y rige el cupo oficial (HU-NO-P08).
- Los dos cierres, el manual y el de fecha, dejan la fase igual: en firme y en solo lectura.
- (Por definir) Si el cierre genera un listado oficial o certificado descargable, como en la numérica.

## HU-NO-P05 — Consultar el resultado de su delegación (delegado)

**Historia:** Como delegado, quiero ver qué deportistas de mi delegación promovió el comité y cuáles
no, para saber quiénes viajan a los Juegos.

**Criterios de aceptación:**

- **Aún no abre:** ve la fecha de apertura, los días que faltan y su lista larga marcada «Por revisar».
  Un aviso le dice que no tiene que hacer nada.
- **Pendiente o con promoción en curso:** ve su lista larga tal cual, con el aviso «En revisión del comité».
  No ve decisiones a medias.
- **Finalizada:** ve a todos con su estado (promovido, promovido como suplente, no promovido),
  con nombre, por deporte, modalidad y género.
- **Reabierta:** sigue viendo la última versión finalizada, con un aviso de que el comité está
  revisando cambios.
- **Lista para cerrar:** ve su resultado con el aviso de que todas las delegaciones finalizaron y
  falta el cierre del comité; hasta entonces su delegación todavía se puede reabrir.
- **Cerrada:** ve el resultado definitivo con la fecha del cierre.
- No tiene ninguna acción de edición.

## HU-NO-P06 — Seguir el avance de la fase (admin)

**Historia:** Como administrador, quiero ver en qué estado está cada delegación en la nominal, para
saber cuánto falta para cerrar la fase.

**Criterios de aceptación:**

- Ve las 34 delegaciones con su estado (pendiente, promoción en curso, finalizada, reabierta) y el conteo de cada uno.
- Ve el detalle de cada delegación igual que el comité, sin poder editar.
- Ve en qué momento está la fase: Sin configurar, Aún no abre, Abierta, Lista para cerrar o Cerrada.

## HU-NO-P07 — Solicitar la sobreestimación para un deporte de una delegación (comité)

**Historia:** Como comité organizador, quiero pedir que en un deporte de una delegación se promueva con la
sobreestimación, para no dejar por fuera atletas cuando hay una razón justificada.

**Criterios de aceptación:**

- Desde el detalle de la delegación, el comité elige un **deporte** (aplica a todas sus modalidades y
  géneros en esa delegación) y escribe una justificación obligatoria.
- Solo se ofrecen deportes donde algún atleta quedó fuera por cupo; no hay más de una solicitud
  pendiente o aprobada por deporte y delegación.
- Mientras esté **pendiente**, el comité sigue decidiendo pero **no puede finalizar** la delegación.
- Si la delegación estaba finalizada, solicitar la reabre (queda registro).
- Con la fase cerrada no se puede solicitar.

## HU-NO-P08 — Aprobar o rechazar la solicitud de sobreestimación (admin)

**Historia:** Como administrador de plataforma, quiero revisar las solicitudes de sobreestimación del comité,
para autorizar excepciones puntuales sin cambiar la regla global.

**Criterios de aceptación:**

- Bandeja «Solicitudes de sobreestimación»: delegación, deporte, justificación, fecha y estado
  (Pendiente, Aprobada, Rechazada, Vencida).
- **Vencida (14-dic-2026):** si la nominal cierra por fecha con una solicitud sin responder, la solicitud
  vence y la delegación se finaliza con el cupo oficial.
- Aprobar sube el cupo de **atletas** de cada fila de ese deporte a `ceil(oficial × (1 + %))`; los límites
  que cruzan modalidades (Esgrima, H+M) suben igual. Suplentes no cambian.
- Rechazar pide un motivo, que el comité ve.
- Las filas con la excepción aprobada muestran «Cupo ampliado por excepción» a los tres roles.

**Decisiones de implementación (1-dic-2026):**

- **Al aprobar cambia lo que seguía «Por decidir» y se deshacen los cambios de suplente.** Si con el cupo
  ampliado una fila ya no se pasa, sus atletas sin decisión quedan «Promovido». Lo demás que el comité ya
  decidió, incluido el «No promovido» de una delegación que estaba finalizada y se reabrió al solicitar,
  no cambia: el comité promueve a mano a quienes ahora caben.
- **Cambio de suplente (decisión del 2-dic, cerrada el 3-dic-2026):** si el comité había sacado a un suplente
  inscrito para darle el puesto a un atleta no promovido en ese deporte, al aprobar el cupo ampliado el
  suplente vuelve y ese atleta **pasa a atleta**; no vuelve a «No promovido». Si el atleta ya no cabe como
  atleta, el cambio se deja como estaba.
- **El delegado ve la marca solo en la versión finalizada que la usó.** Si la excepción se aprueba con la
  delegación reabierta, el delegado sigue viendo la versión anterior sin marca hasta que el comité vuelva
  a finalizar.
- **Una solicitud aprobada no se revoca (3-dic-2026).** No hay más límite de solicitudes que una por deporte
  y delegación, y la fecha tope es el cierre de la nominal: con la fase cerrada no se puede solicitar. El
  delegado ve la marca «Cupo ampliado por excepción» en la versión finalizada que la usó.
- **Una solicitud rechazada no bloquea el deporte:** el comité puede volver a pedirla con otra justificación.
- **La bandeja también vive en el detalle:** el comité y el admin ven las solicitudes de esa delegación en su
  detalle; el admin puede responderlas desde ahí o desde la bandeja general.

## HU-NO-P09 — Promover o no promover en lote y completar cupos (comité)

> Origen: reunión de entrega del 1-dic-2026 (Juan Manuel Armero, Danna Arrieta, Jorge Guzmán). En
> intercolegiados lo que más faltó fue aprobar y rechazar en lote a última hora.

**Historia:** Como comité organizador, quiero decidir a varios deportistas de una vez y completar los
cupos con un clic, para resolver a última hora sin saltarme las validaciones de la decisión individual.

**Criterios de aceptación:**

- En la tabla de cada modalidad, con la delegación en revisión, cada deportista tiene una casilla con su
  nombre y sobre la tabla está «Seleccionar todos», que se ve marcada, sin marcar o a medias.
- Con una o más personas seleccionadas aparecen el conteo («3 seleccionados»), «Quitar selección» y tres
  acciones: **Promover como atleta**, **Promover como suplente** y **No promover**.
- Cada acción aplica solo si caben **todas** las personas seleccionadas, con la misma validación de la
  decisión individual: el cupo de la fila, los límites que cruzan modalidades, el límite conjunto H+M y
  el cupo ampliado por una excepción aprobada. Si no caben, la acción no aplica y dice por qué
  («Seleccionó 6, caben 4 atletas»).
- Quien se inscribió como suplente solo puede quedar como suplente: si está en la selección,
  «Promover como atleta» lo dice y no aplica.
- **No promover** en lote pide una sola confirmación: «Estas N personas no viajarán a los Juegos.
  Mientras la inscripción nominal siga abierta, podrá cambiar esta decisión».
- Al aplicar, la selección se limpia y un aviso dice el resultado («4 promovidos como atleta»). La
  selección también se limpia al cambiar de modalidad, de delegación o de filtro.
- **Completar cupo** (en la modalidad) y **Resolver pendientes** (en toda la delegación) aparecen solo si
  queda gente «Por decidir». Recorren a esas personas en el orden de inscripción de la lista larga:
  atleta si cabe, si no suplente, si no no promovido.
- Antes de aplicar, un resumen dice cuántos quedan promovidos como atleta, como suplente y no promovidos.
  **Lo que el comité ya decidió no cambia.**
- «Resolver pendientes» **no finaliza** la delegación: «Finalizar delegación» sigue siendo un paso aparte
  y una solicitud de sobreestimación pendiente lo sigue bloqueando.
- Toda acción en lote deja la delegación en «Promoción en curso» y se puede cambiar con la decisión
  individual. El delegado no ve nada hasta que el comité finalice.
- No hay casillas ni acciones en lote si la fase aún no abre o está cerrada, para el admin y el
  delegado, ni en una delegación finalizada hasta que se reabra.

**Decisiones de implementación (2-dic-2026):**

- **Alcance:** una modalidad (la tabla de la fila) y una delegación («Resolver pendientes»). Todas las
  delegaciones a la vez queda como pregunta abierta.
- **Criterio de «Completar cupo»:** el orden de inscripción en la lista larga, el mismo con el que la
  demo ya completa al sembrar y al finalizar. Es una sola regla en el código, no una cuarta copia.
- **Selección que no cabe:** se bloquea con el motivo; no se recorta a los primeros que quepan.
- **Casillas del SDK** (`nwt-checkbox`), con el nombre como etiqueta. «Seleccionar todos» va sobre la
  tabla y no en su encabezado, porque en modo tarjetas el encabezado no se ve.
- **Vocabulario de la demo:** en la reunión se dijo «aprobar/rechazar»; acá son Promovido, Promovido
  como suplente y No promovido.

## HU-NO-P10 — Consultar el perfil del deportista (comité, admin y delegado)

> Origen: réplica de athlete-detail de SUID (Eventos › Deportistas › «Ver perfil»), 2-dic-2026.

**Historia:** Como comité organizador, admin o delegado, quiero abrir el perfil de un deportista desde
la tabla de la nominal, para ver sus datos y su deporte antes de decidir o al consultar el resultado.

**Criterios de aceptación:**

- Cada fila de las tablas de la nominal tiene «Ver perfil» en su propia columna, después del estado: en
  la decisión del comité, en la consulta del admin y en el resultado del delegado. En la tabla del
  delegado es un ícono de ojo con la misma etiqueta para lectores de pantalla.
- El perfil replica el detalle del deportista de SUID: tarjeta con nombre, documento, delegación,
  deporte, modalidad e «Inscrito como», el estado de la decisión y la fecha de inscripción.
- Pestañas: **Datos** (personales, adicionales, lugar de nacimiento, ubicación y contacto de
  emergencia; lo que no se tiene va con «-», como en SUID), **Deportes** (el deporte inscrito con sus
  pruebas), **Personal de apoyo** y, solo para quien gestiona la promoción, **Promociones**.
- **Promociones** muestra la decisión tomada (promovido como atleta, como suplente o no promovido), que
  la tomó el comité organizador y si la delegación ya está finalizada. Sin decisión dice «Aún no hay
  registros de una promoción».
- Con la fase abierta y la delegación en revisión, el comité decide desde el perfil con el mismo
  «Promover» o «Cambiar» de la tabla y las mismas validaciones de cupo.
- El admin, y el comité con la fase sin abrir o cerrada o con la delegación finalizada, ven el perfil
  en solo lectura.
- El delegado ve solo la última versión finalizada por el comité (HU-NO-P05): antes de finalizar, el
  estado dice «En revisión» (o «Por revisar» si la fase aún no abre) y no ve la pestaña Promociones.
- «Volver» regresa a la tabla de donde se abrió.

**Decisiones de implementación (2-dic-2026):**

- «Ver perfil» es un botón con texto y no un ícono suelto, porque se lee antes de decidir (DC-180). En
  la tabla del delegado, que se pinta sin hidratar por rendimiento, va el ícono.
- La pestaña Promociones sigue el permiso `canManagePromotions` de SUID: la ve quien gestiona la
  promoción (comité y admin), no el delegado.

## Preguntas abiertas

- **Topes por prueba:** se aplazaron desde la numérica (D14); la nominal todavía no los valida y no se ha hablado de ellos.
- **Salida del cierre:** ¿listado oficial, certificado, o ambos?
- **Criterio de negocio para promover (HU-NO-P09):** ¿a quién se promueve primero cuando no caben todos?
  Juanma dio como ejemplos los primeros inscritos, el orden alfabético y los más jóvenes. Hoy «Completar
  cupo» usa el orden de inscripción.
- **Promoción en lote para todas las delegaciones:** ¿el comité puede resolver los pendientes de las 34 a
  la vez? Hoy llega a una modalidad y a una delegación.
- **Registro de las acciones en lote:** ¿cada acción en lote deja un registro auditable (quién, cuándo,
  a quiénes)? Hoy no se guarda.

## HU-NO-P11 — Configurar la ventana de la nominal (admin)

> Origen: Jorge Guzmán, 21-dic-2026: cada fase con su propia «Configuración de la fase», como la numérica.

**Historia:** Como admin de plataforma, quiero fijar la apertura y el cierre de la inscripción nominal, para que el comité organizador promueva dentro de las fechas del evento.

**Criterios de aceptación:**

- El admin ve dos pestañas en la nominal, con el mismo formato que la numérica: «Delegaciones» y «Configuración de la fase». La pestaña abierta queda en la ruta (#nominal/configuracion).
- La ventana de registro se edita igual que en la lista larga (HU-LL-P08): vacía y en edición en «Sin configurar», con Editar, Cancelar y Guardar en «Aún no abre», y fija con la fase abierta o cerrada.
- Orden entre fases: la apertura va después del cierre de la lista larga. Si no se cumple, no se guarda y se explica el motivo.
- El admin fija las fechas, pero no cierra la fase: el cierre sigue siendo del comité organizador, a mano o solo al llegar la fecha de cierre (HU-NO-P04). La pestaña lo dice así y no tiene botón de cierre.
- «Heredado de las fases anteriores», en solo lectura: las ventanas de la numérica y de la lista larga, y que en la nominal no aplica la sobreestimación (vuelve el cupo oficial).
- El menú Inscripciones y la línea de etapas muestran las fechas guardadas.
