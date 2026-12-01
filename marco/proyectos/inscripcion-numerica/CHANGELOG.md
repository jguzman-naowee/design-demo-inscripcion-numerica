# Changelog · Inscripción numérica

Generado desde `proyecto.json → cambios` con `npm run cambio`; no se edita a mano.

## v0.5.1 · 2026-12-01

- `CH-017` **Ajuste**: Panel: una sola forma de animar, desde Historias — Sin sección Casos en Simular ni «Ver recorrido»: cada historia es una tarjeta y al abrirla muestra solo Reproducir, Paso a paso y sus pasos con el actual marcado; los casos de lista larga y nominal se enlazan a su historia (motor 1.6.0). · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite)

## v0.5.0 · 2026-12-01

- `CH-016` **Nuevo**: Mapa de la inscripción en Para qué existe — Roles × las cinco etapas con su ciclo de vida; marca «Estás aquí» en la fase que se está viendo y detalla qué ve y qué puede cada rol en cada momento (motor 1.5.0). · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f3&d=para)

## v0.4.0 · 2026-12-01

- `CH-015` **Nuevo**: Nominal: ciclo de vida de la fase en Simular — Aún no abre · Abierta · Lista para cerrar · Cerrada en los tres roles; cerrar sigue siendo del comité. Historias, vistas, base técnica y flujos de la nominal al día. _(comite)_ · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado) · código en GitHub: [2c0670c](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/2c0670c)

## v0.3.2 · 2026-12-01

- `CH-014` **Ajuste**: Casos por fase en la Documentación — Cada fase muestra solo sus casos: 14 en la numérica, 5 en la lista larga y 5 en la nominal (motor 1.4.4).

## v0.3.1 · 2026-12-01

- `CH-013` **Arreglo**: Roles: las historias de varios roles cuentan en cada uno — En la lista larga el admin y el comité mostraban 0 historias (motor 1.4.3). · código en GitHub: [1f774a5](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/1f774a5)

## v0.3.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/compare/58f2ea3...388ad77)

- `CH-010` **Nuevo**: Casos guiados de la lista larga y la nominal para los tres roles — Diez casos que corre el marco desde el panel: inscribir, importar y ver cupos (delegado); decidir, pedir sobreestimación y cerrar la nominal (comité); solicitudes y consulta (admin). Los recorridos de la numérica siguen en «Ver recorrido» de cada historia. · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=comite&rol=comite&caso=NO-1)
- `CH-011` **Nuevo**: Casos de la numérica: los 14 recorridos por historia corren en el marco — Los recorridos de HU-IN-01 a HU-IN-17 y HU-IN-P10 pasan a casos del panel: entran a la maqueta con «>>» y abren paneles solo si hace falta (motor 1.4.1). Con la lista larga y la nominal son 24 casos. · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&caso=HU-IN-04)
- `CH-012` **Arreglo**: Sin velo sobre la app mientras corre un caso — El velo del panel oscurecía la app y cortaba el caso con cualquier clic (motor 1.4.2).

## v0.2.0 · 2026-12-01 · [ver en GitHub](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commits/58f2ea3)

- `CH-002` **Ajuste**: Sin panel de casos en la vista Demo hasta tener historias de usuario
- `CH-003` **Nuevo**: Panel de la demo con pantallas, historias por rol y simulación — Dentro del marco la app ya no muestra «Configuraciones Demo»; perfil Gestor/Auxiliar y controles de simulación pasan al panel.
- `CH-004` **Nuevo**: Panel de Configuraciones en pestañas: Simular · Historias · Pantallas — Contexto fijo arriba (rol con su perfil y la pantalla abierta); opciones de simulación con detalle; un velo cubre la app y tocarlo cierra el panel; Presentar reemplaza a Abrir solo. · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=delegado&rol=delegado&pant=n2) · código en GitHub: [86dd09b](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/86dd09b)
- `CH-005` **Nuevo**: Lista larga: atletas y suplentes contra su máximo declarado, con pruebas de la matriz — Cada inscrito se marca atleta o suplente; al menos una prueba cuando la modalidad las trae; carga por plantilla con la columna rol. _(delegado)_ · [abrir en la demo](../../../delegado.html#lista-larga) · código en GitHub: [c4a552b](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/c4a552b)
- `CH-006` **Nuevo**: Nominal: el comité promueve contra el cupo oficial — Promovido, promovido como suplente o no promovido; borrador y finalización por delegación, cierre global y solicitud de sobreestimación que aprueba el admin (HU-NO-P01 a P08). _(comite)_ · [abrir en la demo](../../../comite.html#nominal) · código en GitHub: [35d1531](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/35d1531)
- `CH-007` **Ajuste**: La Ventana se simula igual en todos los roles — Aún no abre · Abierta · Cerrada con detalle en admin (A5) y delegado (N2, EV); N7 siempre cerrada; sin el Reiniciar repetido en el panel. La raíz de la demo entra por el marco. · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&app=admin&rol=admin&pant=a5) · código en GitHub: [9a4dea4](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/9a4dea4), [c9ebb98](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/c9ebb98)
- `CH-008` **Nuevo**: Ciclo de vida por fase y ajustes DC-083 a DC-101 — Numérica y lista larga con su propia ventana (shared/ciclo.js), sobreestimación como protagonista de A5 y fase cerrada en solo lectura. · código en GitHub: [afc904c](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/afc904c)
- `CH-009` **Nuevo**: Documentación en tres fases con las diez secciones del marco — Numérica, lista larga y nominal, cada una con Para qué existe, Historias, Roles, Superficie, Flujos con vistas en vivo, Datos, Base técnica, Anexos, Responsive y Cambios (motor 1.3.0, modelo IVC SVN). Reglas de negocio vigentes en las HU y archivo de historias de la lista larga. · [abrir en la demo](../../proyecto/?p=inscripcion-numerica&v=docs&f=f1&d=para) · código en GitHub: [51a3065](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/51a3065), [05c0589](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/05c0589), [58f2ea3](https://github.com/jguzman-naowee/design-demo-inscripcion-numerica/commit/58f2ea3)

## v0.1.0 · 2026-11-30

- `CH-001` **Nuevo**: Demo montada en el marco: tres apps por rol, casos de entrada y documentación de la fase — Admin, Delegado y Comité como apps web; mapa de flujos y comparativo de descargas como pestañas.
