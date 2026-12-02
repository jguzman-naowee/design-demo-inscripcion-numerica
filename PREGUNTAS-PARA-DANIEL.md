# Inscripción numérica: segunda ronda de preguntas para Daniel

Fecha: 19-oct-2026. Preparado por diseño (Jorge Guzmán).
Demo en línea: https://jguzman-naowee.github.io/design-demo-inscripcion-numerica/

Gracias por las respuestas. Ya las aplicamos en el demo (resumen abajo). Quedan pocas dudas, ahora con el contexto completo, porque varias preguntas de la primera ronda llegaron cortadas. Para cada una marca **✅ correcto** o **✏️ cambiar a…**.

## Lo que ya aplicamos con tus respuestas

- La declaración es por **deporte, modalidad y género**. Las pruebas no entran en esta fase, así que quitamos los topes por prueba (por ejemplo, el tope de 4 del Triatlón queda para la nominal); desde el 2-dic, Vela y Porrismo son la excepción y se declaran por prueba.
- Se declaran **atletas**, no equipos, respetando cupos y suplentes de cada instructivo.
- El delegado puede **modificar cuantas veces quiera** mientras la ventana esté abierta, y vale la última versión guardada. Al cerrar solo hay reportes y certificado.
- El **auxiliar tiene los mismos permisos que el gestor**.
- Si cambia un cupo: **se recalcula, se avisa y queda trazabilidad**. Fuera de la ventana nadie puede cambiar nada.
- El **certificado** se descarga al terminar la fase, las veces que quieran, siempre el mismo. El **reporte es Excel real** con las 12 columnas que indicaste.
- Son **34 delegaciones**; Vichada queda habilitada de forma preventiva y marcada «sin intención».
- Etapas y fechas oficiales: intención (30-ago-2025), deportes y modalidades (30-ago-2026), numérica (hasta 30-mar-2027), lista larga (30-may-2027), nominal (30-sep-2027).
- **Membrete:** se queda el banner del certificado actual en todas las descargas, mientras llega el Manual de Marca (Daniel lo vuelve a pedir en la próxima reunión).
- **Cupos mixtos:** en los deportes con cupos mixtos por sus pruebas se declaran Hombres y Mujeres, y el límite general es la suma de las dos columnas. Solo Ecuestre conserva cupo mixto.
- Prensa, Voluntarios, Federaciones, Comités y Proveedores no tienen fase numérica; Personal de Apoyo entra desde lista larga.

### Respuestas del 2-dic-2026

- **Apertura (P1):** se deja «presunta» la del 1-mar-2027 hasta que haya fecha oficial.
- **Intenciones tardías (P3):** valen las registradas hasta el 1-sep-2026.
- **Choques entre documentos (P4):** manda la hoja de reglas; las historias de usuario se nivelan a ella.
- **Edad (P5):** se valida desde la lista larga, no en la numérica.
- **Género que el instructivo no habilita (P6):** se corrige la intención de la delegación. Ajedrez queda solo para mujeres y salen las filas Mixto de Gimnasia Trampolín, Natación Carreras y Squash. Ecuestre conserva su Mixto.
- **Límite conjunto H+M (P7):** si la hoja trae menos que el cupo de un género, cada género conserva su cupo y el límite general es la suma (Actividades Subacuáticas Cortas y Largas 36, Arquería Recurvo 8, Hapkido Combate 16, Tiro Deportivo Rifle y Pistola 48, Triatlón y Duatlón 14). Donde la hoja no trae cifra mixta no se valida un límite general.
- **Parametrización de cupos (correo del 2-dic):** Canotaje se divide en Canotaje Velocidad (modalidad única) y Canotaje, donde Slalom y Kayak Cross comparten un solo cupo de 6 + 2 por género. Vela y Porrismo asignan el cupo por prueba (Optimist, Snipe, ILCA 6, Cheer Nivel 3…), así que desaparece el rango 2–3. La matriz de pruebas suma las categorías de peso de Lucha.

## Pregunta que queda

**P2. Cupos que no coinciden entre dos archivos.**
Tenemos dos archivos con cupos: la hoja de reglas (con los máximos de cada instructivo) y la hoja de declaraciones de la intención de participación. En 312 de 756 filas comparables, el cupo de la hoja de declaraciones es menor que el de las reglas (ejemplos: Actividades Subacuáticas hombres 9 + 1 contra 18 + 2; Ajedrez mujeres 2 + 1 contra 5 + 1; Atletismo hombres 8 + 1 contra 90).
¿Qué representan esos cupos menores: un cupo particular por delegación, un cálculo previo o un error? Hoy los ignoramos y usamos el máximo del instructivo.

---

## Archivos que seguimos necesitando

1. Las demás pestañas de `Inscripción_Numérica_V3.xlsx` y de `DEPORTES MODALIDADES JN 2027.xlsx`, incluidas las ocultas.
2. Los instructivos de competencia de Tenis, Atletismo, Natación artística, Patinaje, Triatlón/Duatlón, Boxeo, Surf, Esgrima y Vela.
4. Un certificado de varias páginas de la fase anterior.
5. El acta del 25-ago-2026.
6. La Resolución 001258 de 2024, artículo 69.
