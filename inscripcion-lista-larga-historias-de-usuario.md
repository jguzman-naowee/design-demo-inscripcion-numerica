# Inscripción lista larga — historias de usuario (propuesta de diseño)

> Origen: lo que ya hace la demo (`shared/lista-larga.js`) y las decisiones de Jorge Guzmán del 27-nov y el
> 1-dic-2026. No hay hoja de historias de negocio para esta fase; todo es **propuesta de diseño**
> (prefijo `HU-LL-P`) hasta validarlo con Daniel. Fase oficial: hasta el 30-05-2027.

## Índice

- **HU-LL-P01** · Delegado · Inscribir un deportista contra lo declarado
- **HU-LL-P02** · Delegado · Atleta o suplente, cada uno contra su máximo
- **HU-LL-P03** · Delegado · Registrar las pruebas de cada deportista
- **HU-LL-P04** · Delegado · Carga masiva desde plantilla
- **HU-LL-P05** · Delegado · Ver sus cupos y el avance
- **HU-LL-P06** · Admin y comité · Seguir la lista larga de todas las delegaciones
- **HU-LL-P07** · Todos · Descargar la lista larga
- **HU-LL-P08** · Admin · Configurar la ventana de la lista larga

---

## Reglas de la fase

- **El tope es lo declarado en la numérica**, no el cupo oficial. Si la delegación declaró 10 atletas, inscribe
  hasta 10; si declaró 14 (con la sobreestimación), hasta 14.
- **Atletas y suplentes por separado** (1-dic-2026): cada inscrito se marca atleta o suplente y cada rol se
  valida contra su propio máximo declarado. Los suplentes también se sobreestiman (18-dic-2026), igual que los atletas.
- **Solo se inscriben modalidades declaradas.** Lo que la delegación no declaró en la numérica no aparece.
- **Una persona, una inscripción:** el número de documento no se repite en la lista de la delegación.
- **Sexo y modalidad deben coincidir**, salvo en las modalidades mixtas.
- **Pruebas solo aquí** (1-dic-2026): atletas y suplentes eligen sus pruebas; al menos una cuando la
  modalidad trae pruebas en la matriz oficial. Sin pruebas en la matriz (Billar, Lucha) no hay selector.
  El catálogo sale de la matriz con `scripts/gen-pruebas.py`; no se inventan pruebas.
- **Sin configurar** (11-dic-2026): primer momento de la fase. Se ven los cupos declarados en la numérica,
  con 0 inscritos, sin fechas y sin inscribir, importar ni quitar.
- **Solo el delegado edita** (gestor o auxiliar). El admin y el comité consultan.
- **Lo que sigue:** en la nominal vuelve el cupo oficial y el comité escoge a quién promueve
  (`inscripcion-nominal-historias-de-usuario.md`). Los topes por prueba (D14) se validan allá.

## HU-LL-P01 — Inscribir un deportista contra lo declarado

**Historia:** Como Gestor de una Delegación, quiero inscribir a cada deportista con sus datos en una modalidad
que declaré, para armar la lista larga sin pasarme de lo que manifesté en la numérica.

**Criterios de aceptación:**

- El formulario pide tipo y número de documento, nombres, apellidos, fecha de nacimiento, sexo, rol
  (atleta o suplente), deporte y modalidad, y las pruebas cuando la modalidad las tiene.
- El documento lleva solo números, entre 6 y 11 dígitos, y no puede estar ya inscrito; el error dice en qué
  deporte y modalidad está.
- Solo se ofrecen las modalidades declaradas en la numérica, con buscador.
- Si el sexo no coincide con la modalidad, no deja guardar y lo explica.
- Si la modalidad ya está completa, no deja guardar y dice cuántos van de cuántos.

## HU-LL-P02 — Atleta o suplente, cada uno contra su máximo

**Historia:** Como Gestor de una Delegación, quiero marcar a cada inscrito como atleta o suplente, para que
cada rol respete lo que declaré y la nominal sepa con qué trabaja.

**Criterios de aceptación:**

- El rol es obligatorio.
- Atletas: hasta el máximo de atletas declarado (puede estar sobre el cupo oficial por la sobreestimación).
- Suplentes: hasta los suplentes declarados; si no se declararon, el error lo dice («No declaraste suplentes
  en esta modalidad»).
- El avance de cada modalidad se ve por rol: «2 de 4 atletas · 1 de 1 suplente».

## HU-LL-P03 — Registrar las pruebas de cada deportista

**Historia:** Como Gestor de una Delegación, quiero indicar en qué pruebas participa cada deportista, para
que la nominal pueda validar los topes por prueba.

**Criterios de aceptación:**

- Las pruebas salen de la matriz oficial según deporte, modalidad y sexo; las mixtas aplican a los dos sexos.
- Atletas y suplentes eligen **al menos una** cuando la modalidad tiene pruebas.
- Las modalidades sin pruebas en la matriz no muestran el selector.
- Al cambiar el sexo se sueltan las pruebas que ya no le aplican.

## HU-LL-P04 — Carga masiva desde plantilla

**Historia:** Como Gestor de una Delegación, quiero subir a muchos deportistas en un archivo, para no
inscribirlos uno por uno.

**Criterios de aceptación:**

- Se descarga una plantilla CSV con las columnas `tipo_documento`, `numero_documento`, `nombres`, `apellidos`,
  `sexo`, `fecha_nacimiento`, `deporte`, `modalidad`, `pruebas`, `prueba_cupo` y `rol`, y una fila de ejemplo.
- Con cupo por prueba (11-dic-2026, DEP-1215), `prueba_cupo` es obligatoria y tiene que ser una de las
  pruebas de la fila; no se toma la primera escrita. Con cupo por modalidad o por deporte va vacía.
- Cada fila se valida con las mismas reglas del formulario, más: documento repetido dentro del archivo,
  fecha en dd/mm/aaaa, sexo «Mujer» u «Hombre», rol «Atleta» o «Suplente», modalidad no declarada y prueba
  que no es de la modalidad.
- Se inscriben las filas correctas y las que tienen error se descargan en un CSV con la causa.

## HU-LL-P05 — Ver sus cupos y el avance

**Historia:** Como Gestor de una Delegación, quiero ver cuánto me queda por inscribir en cada modalidad, para
saber qué me falta antes del cierre.

**Criterios de aceptación:**

- La cabecera sigue el mismo formato que la de la numérica: estado e indicadores de avance.
- El resumen muestra unas pocas modalidades y lleva a una vista con todas, con búsqueda y estado.
- Fase cerrada: «Inscritos por modalidad» deja solo el título y «Ver todos los cupos», sin cards ni «cupos libres»; lo mismo si ya no queda ningún cupo libre.
- En la tabla de modalidades de la vista completa, el grupo por deporte queda fijo al desplazar, con fondo y sombra mientras está pegado.

## HU-LL-P06 — Seguir la lista larga de todas las delegaciones

**Historia:** Como comité organizador (o admin de plataforma), quiero ver lo inscrito por cada delegación
frente a lo que declaró, para hacer seguimiento sin poder editar.

**Criterios de aceptación:**

- Lista de delegaciones con inscritos, atletas y suplentes frente a lo declarado.
- El detalle de cada delegación es la misma vista del delegado, en solo lectura.
- Si la delegación aún no inscribe a nadie, se dice así.

## HU-LL-P07 — Descargar la lista larga

**Historia:** Como usuario de la fase, quiero descargar la lista larga, para trabajarla o archivarla fuera de la plataforma.

**Criterios de aceptación:**

- El delegado descarga su lista: nombre, documento, sexo, fecha de nacimiento, fecha de inscripción, deporte,
  modalidad, pruebas y rol.
- El admin y el comité descargan el resumen por delegación: inscritos y declarados por rol.

## HU-LL-P08 — Configurar la ventana de la lista larga (admin)

> Origen: Jorge Guzmán, 21-dic-2026: cada fase con su propia «Configuración de la fase», como la numérica.

**Historia:** Como admin de plataforma, quiero fijar la apertura y el cierre de la lista larga, para que la fase abra y cierre en las fechas del evento sin depender de una fecha fija.

**Criterios de aceptación:**

- El admin ve dos pestañas en la lista larga, con el mismo formato que la numérica: «Delegaciones» y «Configuración de la fase». La pestaña abierta queda en la ruta (#lista-larga/configuracion).
- La ventana de registro tiene apertura y cierre con fecha y hora. En «Sin configurar» los campos nacen vacíos y en edición; en «Aún no abre» se editan con Editar, Cancelar y Guardar. Con la fase abierta o cerrada las fechas quedan fijas.
- Nada se aplica hasta Guardar. Guardar desde «Sin configurar» pasa la fase a «Aún no abre».
- Orden entre fases: la apertura va después del cierre de la numérica y el cierre antes de la apertura de la nominal. Si no se cumple, no se guarda y se explica el motivo con la fecha que choca.
- «Estado de la fase» muestra el momento actual y las etapas: edición de la configuración, inscripción de las delegaciones y cierre, cada una con su fecha.
- «Heredado de las fases anteriores», en solo lectura: la ventana de la numérica y el % de sobreestimación que fija el máximo de cada delegación. Se cambian en su propia fase.
- El menú Inscripciones y la línea de etapas muestran las fechas guardadas.

---

## Abiertos

- **Edad:** la nominal da por hecho que la edad «ya se validó en la lista larga», pero la demo solo limita
  la fecha de nacimiento (1980 a 2015); no valida la edad por deporte. Falta la regla de negocio.
- **Ventana de la lista larga:** el admin la fija en «Configuración de la fase» (HU-LL-P08); el panel «Simular»
  sigue cambiando el momento. Con la fase cerrada la lista queda en firme y no se puede inscribir.
- **Pruebas:** Marcha ↔ «Media Maratón Marcha» y si los deportes por peso se limitan a una sola categoría.
