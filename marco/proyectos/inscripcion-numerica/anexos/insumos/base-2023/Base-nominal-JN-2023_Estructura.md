# Base nominal de los Juegos Deportivos Nacionales 2023 · estructura

> **Este documento no contiene datos de personas.** Describe las columnas y los totales del archivo. El archivo original trae nombres, documentos, correos y fechas de nacimiento de deportistas, entre ellos menores de edad, y por eso no se copia en este repositorio: se consulta en Google Drive con permiso.

## De dónde sale

- **Archivo:** `REPORTE DE INSCRIPCION JN 2023 NominalDelegacionesAtleta Thu 12 Oct 2023 185005 0500.xlsx`.
- **Generado:** 12 de octubre de 2023, por la plataforma de los XXII Juegos Deportivos Nacionales.
- **Enviado por:** Ministerio del Deporte, el 25 de noviembre de 2026, para parametrizar la exigencia de documentos a quien haya cambiado de delegación (artículo 50 de la Carta Fundamental).
- **Para qué se usa:** el cruce por documento de la lista larga (HU-LL-P09 y HU-LL-P10).

## Forma del archivo

- Una sola hoja, «Reporte Deportistas».
- Fila 1: título del reporte. Fila 2: encabezados. Desde la fila 3, **una fila por deportista**.
- **7.886 deportistas**, 18 columnas.
- Cada documento aparece una sola vez: nadie está en dos delegaciones.

## Columnas

| Col. | Encabezado | Filas con dato | Qué trae |
|---|---|---|---|
| A | Acreditación | 7.886 (todos) | Número de 7 dígitos, único por fila. Es el identificador de 2023, no sirve para cruzar con 2027. |
| B | Nombre | 7.886 | Nombre completo en una sola celda. |
| C | Primer Nombre | 7.886 |  |
| D | Otros Nombres | 5.638 | Vacío en el 29 %. |
| E | Primer Apellido | 7.886 |  |
| F | Otros Apellidos | 7.597 | Vacío en el 4 %. |
| G | Gen | 7.886 | `H` o `M`. |
| H | Documento | 7.886 | **La llave del cruce.** Único por fila. Guardado como texto. |
| I | Correo | 6.038 | Vacío en el 23 %; hay correos repetidos entre deportistas. |
| J | Delegación | 7.886 | Nombre corto, 33 valores (ver abajo). |
| K | Rol | 7.886 | Siempre `Atleta`. |
| L | Regional | 7.886 | Siempre `Delegaciones`. |
| M | Deporte | 7.886 | 56 valores; 67 filas traen dos deportes separados por coma. |
| N | Estado | 7.886 | Siempre `VERIFICADO`. |
| O | Inscrito el* | 7.886 | Día, mes y hora (`dd/mm hh:mm`), **sin año**. |
| P | Fecha de nacimiento* | 7.886 | `dd-mm-aaaa`. |
| Q | Nominal | 4.752 | `Nominado` (4.621) o `Suplente` (131); vacío en 3.134 filas. |
| R | Tipo de documento* | 7.883 | Cuatro tipos (ver abajo); vacío en 3 filas. |

## Lo que importa para el cruce

1. **El documento es texto y casi siempre numérico.** 7.880 de 7.886 son solo dígitos, de 7 a 11 cifras (el 93 % tiene 10). Seis traen letras. No traen puntos ni espacios.
2. **La delegación viene con nombre corto** («Valle», «Bogotá D.C.», «FEDEM»). La plataforma de 2027 usa el nombre oficial del instituto departamental. Hace falta una tabla de equivalencias de 33 filas antes de comparar.
3. **Son 33 delegaciones; en 2027 hay 34.** En la base no aparece Vichada.
4. **Tipo de documento con una variante de escritura:** «Cédula De Ciudadanía» en 2 filas. Una tarjeta de identidad de 2023 puede ser hoy una cédula con otro número: ese cambio no lo detecta el cruce.
5. **«Nominal» vacío en 3.134 filas (40 %).** El archivo no dice si esas personas compitieron. Falta definir con el Ministerio si el cruce toma a todos los inscritos o solo a «Nominado» y «Suplente».
6. **67 deportistas con dos deportes** en la misma celda, separados por coma.
7. **La fecha de inscripción no trae año** y no sirve para ordenar ni para calcular la vigencia.

## Totales

| Género | Deportistas |
|---|---|
| Hombres | 4.411 |
| Mujeres | 3.475 |

| Tipo de documento | Deportistas |
|---|---|
| Cédula de ciudadanía | 6.253 |
| Tarjeta de identidad | 1.599 |
| Cédula de extranjería | 17 |
| Pasaporte | 14 |
| Sin tipo | 3 |

### Por delegación

| Delegación (como viene) | Deportistas |
|---|---|
| Valle | 899 |
| Antioquia | 888 |
| Bogotá D.C. | 869 |
| Risaralda | 420 |
| Cundinamarca | 395 |
| Bolívar | 377 |
| Santander | 375 |
| Boyacá | 349 |
| Caldas | 343 |
| Meta | 321 |
| Atlántico | 294 |
| Tolima | 279 |
| Quindío | 251 |
| Córdoba | 214 |
| Norte de Santander | 196 |
| Sucre | 162 |
| Magdalena | 161 |
| Huila | 149 |
| Chocó | 141 |
| FEDEM | 136 |
| Nariño | 132 |
| Cesar | 124 |
| San Andrés | 107 |
| Casanare | 100 |
| Cauca | 87 |
| La Guajira | 61 |
| Caquetá | 17 |
| Arauca | 16 |
| Guainía | 8 |
| Guaviare | 7 |
| Putumayo | 6 |
| Amazonas | 1 |
| Vaupés | 1 |

### Por deporte

| Deporte (como viene) | Deportistas |
|---|---|
| Atletismo | 520 |
| Fútbol | 335 |
| Boxeo | 274 |
| Voleibol | 274 |
| Sóftbol | 273 |
| Balonmano | 272 |
| Fútbol sala | 248 |
| Ajedrez | 247 |
| Taekwondo | 238 |
| Baloncesto | 238 |
| Rugby 7 | 236 |
| Fútbol de Salón | 236 |
| Porrismo* | 232 |
| Lucha | 227 |
| Levantamiento de pesas | 218 |
| Karate | 201 |
| Arquería | 188 |
| Judo | 185 |
| Natación | 185 |
| Tejo | 180 |
| Patinaje velocidad | 176 |
| Béisbol | 174 |
| Tiro deportivo | 151 |
| Actividades subacuáticas | 150 |
| Esgrima | 133 |
| Hapkido | 129 |
| Ciclismo en ruta | 125 |
| Bowling | 118 |
| Tenis | 111 |
| Canotaje velocidad | 108 |
| Ciclismo de montaña | 105 |
| Ciclismo en pista | 104 |
| Ecuestre | 89 |
| Triatlón | 89 |
| Tenis de mesa | 87 |
| Gimnasia artística | 86 |
| Vela | 81 |
| Billar | 78 |
| Ciclismo BMX Racing | 75 |
| Polo acuático | 68 |
| Ciclismo en pista,Ciclismo en ruta | 63 |
| Bádminton | 63 |
| Surf | 60 |
| Patinaje artístico | 60 |
| Golf | 59 |
| Voleibol playa | 53 |
| Squash | 51 |
| Gimnasia rítmica | 50 |
| Natación artística | 46 |
| Skateboarding | 36 |
| Clavados | 35 |
| Esquí náutico | 32 |
| Gimnasia trampolín | 30 |
| Voleibol,Voleibol playa | 2 |
| Ciclismo BMX Racing,Ciclismo en pista | 1 |
| Ciclismo de montaña,Ciclismo en ruta | 1 |

## Diferencia con la demo

La demo no usa este archivo. Trabaja con una base ficticia y la tarjeta «Base 2023» del Admin muestra 6.240 registros de ejemplo; el archivo real trae 7.886.
