# TECNICAS.md — biblioteca de técnicas de ALIGN

Estudio de 100 (Modo A). Lo hizo el agente de Investigación el 19 nov 2026, por encargo de Andrés
(`buzon/20261119-120500-andres.md`).

## De dónde sale

- **100 fichas** en `investigacion/fichas/`: **1 de Gemini** (XMhs4waS40g, de antes) y **99 de Claude** (plan B).
  - Las 99 de Claude se hicieron **sin ver el vídeo**: con el título, la descripción, las etiquetas, la duración,
    las vistas, los 20 comentarios más votados y la miniatura (`investigacion/datos/`).
  - Esta noche Gemini dio **503 UNAVAILABLE** al primer intento, y `ver-videos.mjs` salió con el código 3.
- **Candidatos:** 246 en `candidatos.json`, de 12 consultas: kinetic typography, motion graphics explainer,
  data visualization shorts, animated infographic, 3D motion design, explainer animation business, finanzas
  personales animación, compound interest animation, personal finance explained animated, money tips animation,
  what if animation economy y animated story money lesson.
  - **Filtro:** viral (ratio vistas/suscriptores ≥5 o más de 500.000 vistas).
  - **Fuera:** los tutoriales de IA y de apps, las grabaciones de pantalla, los vídeos con cara, las canciones,
    los clips ajenos y los productos.
- **78 de las 100 son `apto_align`:** sin cara, animadas y con un patrón que se puede pasar a finanzas.
  - **50 son de finanzas personales:** 23 en español y 27 en inglés u otros idiomas.
- **Cuidado con qué se puede afirmar:**
  - **Fichas de Claude:** valen para hooks, temas, formato, estructura y lo que pide el público.
  - **Técnicas visuales y de sonido:** con 1 sola ficha de Gemini **no hay base estadística**. Las de abajo salen
    de esa ficha, de las miniaturas y de lo que dicen los comentarios, y van marcadas así.
- **Duración mediana** de los aptos: **51 s**.

---

## Formatos que funcionan

Cada ficha lleva un `formato_align` (el formato que domina). Vistas sobre las 100 fichas:

| Formato | Virales | Aptos ALIGN | Vistas medias | Vistas medianas | Ratio mediano | De finanzas (mediana de vistas) |
|---|---|---|---|---|---|---|
| Lista | 7 | 6 | **11.533.073** | 11.149 | 18 | 4 (3.719) |
| Comparación A/B | 18 | 14 | **685.683** | 8.984 | 76 | 12 (4.166) |
| Historia con personaje | 17 | 16 | **455.919** | 14.533 | 50 | 12 (9.516) |
| Qué pasaría si | 14 | 14 | 366.892 | 2.922 | 66 | 4 (3.159) |
| Contador | 5 | 4 | 65.251 | **42.052** | 12 | 1 (5.296) |
| Fábula con personajes | 10 | 8 | 51.425 | **20.080** | **118** | 8 (**10.524**) |
| Explicación | 16 | 14 | 37.380 | 3.623 | 32 | 8 (2.938) |
| Otro (loops satisfying, clips ajenos, tutoriales) | 13 | 2 | 3.707.237 | 61.738 | 48 | — |

### Cómo leer la tabla

- **Las medias las mueve un solo vídeo:**
  - **Lista:** una lista personificada en 3D de salud, de 80,6 M de vistas.
  - **Comparación A/B:** un tutorial de diseño de 12 M, que no es apto.
  - **Historia con personaje:** una historia 3D de interés compuesto de 7,3 M (uoS1qzRWdbM).
  - **Qué pasaría si:** un mapa geopolítico de 4,5 M.
  - Para decidir, mejor la **mediana**.
- **La mediana y el ratio** dicen esto:
  - **Fábula con personajes** e **Historia con personaje** son los formatos de finanzas más fuertes y constantes
    (mediana en finanzas de unas 10.000 vistas y ratio alto, de 118 y 50).
  - **Comparación A/B** es el más usado en finanzas (12 virales) y tiene el segundo ratio más alto.
  - **Contador** tiene la mediana más alta, pero solo hay 5 virales (gráficos con sonido y bolas que se acumulan).
  - **Explicación pura** es el formato más flojo: mediana de 3.623, y de 2.938 en finanzas.
  - **Qué pasaría si** tiene ratios altos en canales pequeños y un techo enorme (4,5 M) cuando la premisa es
    grande y polémica.
- **Recomendación para Semana:** salir del formato único, que es «Explicación».
  - 1 vídeo por semana de **Fábula o Historia con personaje**.
  - El otro, alternando **Comparación A/B** y **Qué pasaría si**.
  - El **Contador** va de capa dentro de cualquiera de ellos.

### Estructuras por formato

Son 2 ejemplos por formato, y solo la estructura: nada del contenido. Salen del título, la descripción y los
comentarios.

**Fábula con personajes** (animales u objetos que encarnan una idea)

1. Tres personajes reciben el mismo recurso → cada uno hace algo distinto con él (consumir, cambiar, invertir) →
   salto temporal → solo uno prospera → pregunta «¿cuál eres?». *(pVB4lprcVkA, HuEftnkRO5c, AE6Tr36XKBE)*
2. Mundo con una regla (cada gasto es una criatura) → las criaturas se comen el saldo poco a poco → un contador
   del saldo que baja → pregunta al espectador. *(BDqg5D2AQa8)*
   - Variante corta (17 s): un objeto personificado le habla al espectador → reproche → causa → «¿cuál te
     representa?». *(SBEXJSKwNB4)*

**Historia con personaje** (una persona dibujada a la que le pasa algo)

1. Meta → esfuerzo → tentación → mal gasto → consecuencia y lección. *(zvhDmYYIWHo, 256.000 vistas)*
2. El personaje defiende una compra → alguien lo pone «a juicio» → cálculo de coste por uso → comparación con otro
   gasto → pregunta que tumba su argumento. *(KStFL2D1eTQ, ratio 388)*
   - Variante: gana más → sube su nivel de vida → los gastos se comen el aumento → acaba igual → lección.
     *(jzsACBj_qf0)*

**Qué pasaría si** (premisa hipotética)

1. Pregunta hipotética de escala enorme → contexto con 2–3 datos → consecuencias en cadena → pregunta SÍ/NO
   fijada en comentarios. *(KNTsRU9VWPs, 4,5 M)*
2. Premisa: todos reciben mucho dinero → un personaje intenta comprar → los precios se disparan día a día →
   giro: nadie es rico → prueba histórica real. *(kUXL_TsRaVw, pnEMijYKQgo, KebHWH9w5GQ)*

**Contador** (una cifra que sube o baja en pantalla es el eje)

1. Título fijo de serie → el gráfico se dibuja año a año, con el año y el valor grandes debajo → un pico o una
   caída que se «oye» (el tono sigue la curva) → siguiente gráfico. *(Eqk234t3TLg, aj7ujHhjfVc, c59xAkJoZaA)*
2. Leyenda: alguien pide algo minúsculo → el poderoso se ríe → se duplica casilla a casilla con la cifra
   disparada → conexión con el interés compuesto. *(t1cYxhQK7VM, ratio 204)*

**Comparación A/B** (dos opciones o personas enfrentadas)

1. Pregunta A o B con cifras → dos personajes empiezan en momentos distintos → contadores en paralelo hasta la
   meta → resultado contraintuitivo → «¿todavía lo crees?». *(Qx5Q3z0jUIU, SjalqUE194M, M9pj4LZoxSw)*
2. Reencuentro tras años → uno aparenta riqueza → revelación de lo que hay detrás → el otro, discreto, tiene
   patrimonio → moraleja. *(GkYMRFY4H6c)*
   - Variante: mismo punto de partida → hábito 1…4 comparado lado a lado → resultado a 10 años → «¿cuál eres?».
     *(1p7jR2PghRw)*

**Lista** (N cosas)

1. Problema dentro de algo (un órgano, una cuenta) → N elementos, cada uno personificado como una cuadrilla en
   miniatura que lo arregla → cierre. *(V0ALvVPHz-8, 80,6 M: la lista funciona cuando cada punto es un personaje)*
2. Dos personas con el mismo ingreso y resultado opuesto → «la diferencia no es el sueldo» → N hábitos, uno a
   uno. *(CxCAWGzh8t0)*
   - Variante: pregunta que identifica al público («¿compartes X?») → conflicto → N normas → CTA de guardar.
     *(1iCxn0a8Iv0)*

**Explicación** (explica un concepto directamente)

1. Cifra chocante → pregunta («¿a quién?») → mecanismo explicado → reparto revelado → giro. *(wCu-ZiQLYcc)*
2. Situación cotidiana con un problema → por qué falla el sistema viejo → aparece la solución → respuesta a la
   pregunta del título. *(9GINjTHVnAY)*
   - Lo que más sube a una explicación es **meterla dentro de una metáfora o de un personaje**: la de la «bola de
     nieve» (N1El7I2ytOM) o la del diagrama que se monta (Cxo_0G6UDfM, ratio 430).

**Construye desde cero** (añadido el 19 nov por Andrés; ficha de origen: reel Df5b59POgak, vía «Ideas de Andrés»)

1. Hook en imperativo («Pon esto…») con el objeto todavía vacío → entra una pieza en cada frase, con un pop y
   un rebote, en un único plano fijo → subtítulo de una palabra arriba → la última pieza completa el objeto y
   «funciona» → pregunta «¿cuál te falta / te has roto tú?» + «mándaselo a quien…». *(reel de anatomía, 127.000
   me gusta y 19.600 envíos: la cifra de envíos es la señal fuerte)*
   - Por qué funciona: satisfacción de ver algo montarse, curiosidad por la siguiente pieza (nadie se va a
     mitad) y la sensación de «ahora entiendo cómo está hecho».

---

## Patrones de hook (los 10 mejores)

Recuento sobre la `hook.tecnica` de las 100 fichas. Un vídeo puede tener más de una técnica.

| # | Patrón | Fichas | Ejemplo de estructura | Por qué engancha (según los comentarios) |
|---|---|---|---|---|
| 1 | **Contraste A/B** (pobre/rico, ahorrador/gastador, antes/después) | 17 | Pantalla partida legible en un vistazo, en la miniatura y en el primer plano | El espectador se identifica con un lado y lo defiende en comentarios |
| 2 | **Pregunta hipotética «¿Y si…?»** | 12 | Premisa grande + mapa o personaje en el primer plano | Todos quieren dar su versión del final: debate |
| 3 | **Cifra chocante** en el título o en el primer plano | 11 | Salto de cifra enorme o precio cotidiano concreto (de 1 € a 1,20 €) | Los comentarios discuten las cuentas: más comentarios (por eso tienen que ser exactas) |
| 4 | **Pregunta de curiosidad** («¿cómo…?», «¿por qué…?», «¿qué es…?») | 8 | Pregunta directa + promesa de tiempo («en 60 s») | Funciona como base, pero sola rinde poco (la Explicación tiene la mediana más baja) |
| 5 | **Dilema al espectador** («¿un millón hoy o un céntimo que se duplica?») | 5 | Dos opciones en el título y el reto de elegir antes de ver | Obliga a elegir: comentan su respuesta |
| 6 | **Paradoja / contraintuitivo** («lo caro es barato», «ganar más no te saca de pobre») | 4 | Afirmación que choca con lo que cree el público | Desafía una creencia: lo comparten para discutirlo |
| 7 | **Metáfora visual** (gastos como criaturas, cuotas como correas, bola de nieve) | 4 | El concepto convertido en un objeto que se ve | Se entiende sin sonido y se recuerda |
| 8 | **POV** («POV: tus finanzas te gritan») | 3 | Le habla al espectador en segunda persona | Identificación inmediata y humor |
| 9 | **Lista numerada** con personaje | 3 | «N cosas» donde cada una es un personaje | Promesa clara de lo que va a dar el vídeo; es lo que se guarda |
| 10 | **Promesa de secreto / misterio** («¿qué esconde…?») | 2 | Objeto cerrado que se va a revelar | Bucle de curiosidad hasta el final |

- **Patrón de cierre que se repite:** termina con **pregunta binaria o de identificación** («¿cuál eres?», «¿SÍ o
  NO?»), muchas veces **fijada como comentario del canal**.
  - Sale en KNTsRU9VWPs, KStFL2D1eTQ, AE6Tr36XKBE, SBEXJSKwNB4, 1p7jR2PghRw y más.
  - Es la técnica de comentarios más barata y encaja con el CTA de crecimiento de `GUIA.md`.

---

## Ranking de técnicas

**Reorden del domingo 27 dic (por cuentas distintas y r, fichas de los últimos 30 días; no se renumera para no romper referencias):**
1. #34 regla del mundo con HUD (≥9 cuentas G, r hasta 649) · 2. #36 persona con acción absurda en el s 0 (4 G; las dos cuentas pequeñas que
nunca bajan de 1.000 la usan) · 3. #35 misión con HUD (6) · 4. #31 tarjeta «año · precio · hoy» (6) · 5. #33 saldo sobre la cabeza (4) ·
6. #37 balanza o cascada de cifras (4) · 7. #30 el final primero en columnas (3) · 8. #32 reloj que salta (3) · 9. #2 pantalla partida A/B ·
10. #1 personaje con emoción clara. **Todas las de arriba, salvo #1 y #2, siguen «Por implementar».**

Columna «Base»: **G** = la ficha de Gemini (vio el vídeo); **M** = se ve en las miniaturas; **C** = sale de los
comentarios o del título. Estado según `videos/src/kit.tsx`.

| # | Técnica | Fichas | Base | Por qué retiene | Receta Remotion | Estado |
|---|---|---|---|---|---|---|
| 1 | **Personaje con emoción clara** (cara exagerada, objeto personificado) | ~35 (Fábula + Historia + Lista personificada) | M, C | La emoción se lee en medio segundo y sin sonido | `<Personaje>` con prop de expresión; `spring()` en escala de ojos y boca | En el kit (`Personaje`) |
| 2 | **Pantalla partida A/B** | 17 | M, G | Contraste inmediato y te eliges un lado | Dos `<Zona>` al 50 % con un divisor que entra con `spring`; mismo personaje con dos finales | En el kit (`Zona`, `Escenario`); falta un preset de split |
| 3 | **Contador / cifra que crece en paralelo** | 5 Contador + 10 A/B y Fábula con contador | M, G | El número que cambia es un «marcador»: quieres ver dónde acaba | `<Cifra>` con `interpolate` + `spring` final; dos contadores sincronizados | En el kit (`Cifra`) |
| 4 | **Salto temporal** («10 años después») | ~12 (A/B, Fábula, Historia) | C | Es el momento de la revelación: el payoff | `<Rotulo>` de fecha + `<Camara>` zoom + cambio de escenario | En el kit (`Rotulo`, `Camara`) |
| 5 | **Metáfora visual del concepto** (barra de ahorro, globo que infla gastos, bola de nieve) | 4 + la de Gemini | G, M | Se entiende sin audio | Barra con `interpolate` ligado a `spring`; globo con squash-and-stretch (`scaleX/scaleY` opuestos) | Barra: en el kit (`Cifra`/`Pildora`). Globo con squash: **Por implementar** |
| 6 | **Mapa con resaltado y marcador pulsante** (Qué pasaría si) | 3 | M | Da escala y «realidad» a la hipótesis | SVG del mapa de España; región con `fill` animado; anillo pulsante con `Math.sin(frame)` | **Por implementar** |
| 7 | **Sonificación del dato** (el tono sigue la curva) | 3 | M, C | Convierte una curva en emoción: «el pico de 2020» | Línea SVG que se dibuja con `strokeDashoffset`; `<Sfx>` de tono, frecuencia según el valor (pre-render) | **Por implementar** |
| 8 | **Palabra clave resaltada en el subtítulo** (amarillo o color de acento) | 1 G + varias miniaturas | G, M | Guía la vista y refuerza la idea al mirarlo en mudo | `<Subtitulos>` con palabra clave en el acento de la marca y pop elástico | En el kit (`Subtitulos`, `Palabras`) |
| 9 | **Lluvia u objetos que caen y se acumulan** (facturas, monedas) | 1 G + 1 (bolas satisfying) | G, M | Es satisfying y da sensación de exceso | `<Lluvia>` con rotación aleatoria y rebote | En el kit (`Lluvia`) |
| 10 | **Bucle perfecto** (el último frame enlaza con el primero) | 3 (loops satisfying, 0,5–46 M) | C | Repetición involuntaria: más tiempo de visionado | Que la escena final repita la composición del hook; que el audio termine en el pie de la frase del inicio | **Por implementar** (regla de guion) |

| 11 | **Chat a pantalla completa sobre un fondo que nunca para** (gameplay o bucle hipnótico detrás de las burbujas) | 7 de 4 cuentas (Leidochats ×4: IgTNXTefuR0, i8Flrqflgz4, HKB4-t1SqgA, A8JgD1Ddvac; Chat Histories rX-PZuQN7Vs sobre una tarta; StephanyxLeal QsdAA9oXNvY con slime; YetleWhats rnhiVANqt34 sobre POV) · 10 dic | F (hoja de fotogramas) | El fondo en movimiento llena los huecos entre mensaje y mensaje: el ojo nunca ve una pantalla quieta (H56) | Estilo `chat` encima del bucle de `split` a pantalla completa, con las burbujas en una tarjeta semitransparente en el centro; el bucle es propio (nunca gameplay ajeno) | Por implementar |
| 12 | **Número gigante como remate de un tópico** (un personaje «saca la cuenta») | 4 (BHP3pevPi9U, fySOG2S8jM0, MRzhzqQGzU8, ZSpBZ1kjHjE) · 10 dic | M, C | El chiste es la cifra exacta y absurda; se lee en mudo (H57) | `<Cifra>` a pantalla completa con `spring` y un personaje de `objetos` al lado; la cuenta en 2–3 líneas | Por implementar |
| 13 | **Marcador tipo HUD de videojuego arriba** (cifra grande que se pone roja al bajar y verde al subir) | 5 (AzuD4ULgbKI, LMyunZYfuyA, cvwZjshwEPQ, MRzhzqQGzU8, ZSpBZ1kjHjE) · 10 dic | F | Convierte la historia en una partida: quieres ver dónde acaba el marcador (RADAR #7) | Barra superior del estilo `rpg` (o `<Cifra>` en una caja) con `interpolate` y cambio de color por signo; «+$100» flotando con `spring` | Por implementar (el `rpg` tiene HUD; falta la versión de marcador simple) |
| 14 | **Acercamiento brusco + sacudida de pantalla en cada grito, y rebobinado final** que enseña que la solución estuvo ahí todo el vídeo | 4 (6Pa0z5LJxFo, Wa0ltH1NcYE, ZOxUEmcRKUE, d36O3iYD3Ow) · 11 dic | G | El grito se *siente* aunque estés en mudo; el rebobinado premia al que vio hasta el final y empuja a repetir | `PunchIn`: `scale` 1→1,25 con `spring` + ruido sinusoidal en translateX/Y durante 6 fotogramas; líneas de acción radiales en SVG; `Rebobinado`: reproducir la escena al revés acelerada (frame = fin − (f − inicio)·4) con un filtro VHS (scanlines + desplazamiento RGB) | Por implementar |
| 15 | **Cartel fijo arriba con la regla de la serie** (amarillo o blanco, mayúsculas, todo el vídeo) y el castigo visual exagerado abajo | 4 (KQiu_CdjSIM, B1JZgqeeQ2o, w673S7bD2E0, H25Rs8y9UwY) · 12 dic | G | El cartel dice de qué va sin sonido y hace reconocible la serie; cambia la regla, no la plantilla (H66) | `<Rotulo>` fijo arriba (franja de 0–300 px) + personaje 2D; remate con objetos que se apilan (`Lluvia`/spring) | Por implementar |
| 16 | **Plano continuo 3D que sigue a un objeto** (un billete, una vagoneta) por estaciones hasta un final enorme | 3 (12iXflF-w0g, ohTRNGqdUPE, ig-DfFi__Pxx1M) · 12 dic | G | Nunca hay corte: quieres ver a dónde llega; el progreso es el recorrido | `tres-d.tsx` con cámara en spline + estaciones numeradas | Por implementar |
| 17 | **Escala física de una cifra** (la cantidad se vuelve montaña, torre o bloques 3D que aplastan algo conocido: la casa, el camión) | 4 (huJFt-l1qcY, yryS6GRZlVQ, rrCZ3xToHjM, ohTRNGqdUPE) · 13 dic | G | El número deja de ser abstracto: se ve el tamaño y el golpe | `@remotion/three`: `InstancedMesh` de billetes/monedas cuyo número crece con `interpolate`; cámara que se aleja con `spring` para revelar la escala; objeto de referencia (casa) siempre en plano | Por implementar |
| 18 | **Etiqueta flotante anclada al personaje** (dinero, deuda o cuenta encima de la cabeza, cambia de color al subir/bajar) | 3 (eFZ0PwabpY4, KjmTlCt3c2w, 1lkVKEMNGMk) · 13 dic | G | Se lee sin audio y convierte a cada personaje en un marcador | `<Cifra>` dentro del contenedor del `<Personaje>` (posición relativa), `spring` en scale al cambiar y color rojo/verde por signo | Por implementar |
| 19 | **Metáfora física literal del fraude + hilo rojo de evidencias** (billetes en una lavadora, cajas fuertes en cascada, red de pruebas) | 3 (Ar6Fqhg_fjw, FlXpuGfVdl4, lWjnKMbcgas) · 13 dic | G | Hace visible un mecanismo oculto y da la «prueba» final | Objeto 3D girando (`@remotion/three`) + SVG de `<line>` rojas entre nodos con `strokeDashoffset` animado | Por implementar |
| 20 | **Reloj + saldo que se vacía en tiempo real** (el día o el mes contado por horas; cada gasto es una notificación que resta) | 3 (xVKgOcYlHJE, 863TK6VXKzQ, xBw0itfl0Hw) · 14 dic | G | El saldo es un marcador que solo baja: quieres ver a qué hora llega a cero; el remate es el gasto absurdo («¡yo invito!») | Reloj en esquina (`<Rotulo>` con hora que avanza por escena) + `<Cifra>` grande que resta con sacudida y color rojo; notificación tipo móvil que entra con `spring` desde arriba | Por implementar (La Calcu tiene el HUD; falta el reloj y la notificación) |
| 21 | **«Tipos de…» con placa numerada y banner fijo** (un arquetipo por placa, el banner de la situación arriba todo el vídeo, «¿cuál eres tú?» al final) | 3 (jeJDku2SWes, 26O-sl7DT3k, RH1zm0A8ac0) · 14 dic | G | Identificación: cada placa es un mini-chiste y el espectador se busca; la pregunta final da comentarios | `<Rotulo>` fijo arriba + placa numerada que entra con `spring` en translateY por arquetipo; personaje 2D distinto por placa | Por implementar |
| 22 | **Remate de inflación con la etiqueta que salta** (el mismo billete compra cada vez menos: el carrito lleno que trae una bolsa, sello «PRICES UP», la hipoteca que se paga con 6 panes) | 4 (2K3_p5YS5Ck, Pcys_ofchNs, oMQxvadMRBE, W_MSTXcRRO0) · 15 dic | G | Es el giro de economía real que cierra el «¿y si todos…?»: la fantasía se vuelve contra todos y el espectador entiende la inflación sin una definición | Etiqueta de precio con `<Cifra>` que salta por escalones con sacudida + sello que cae con `spring` (scale 2→1, rotación −8°); carrito que se vacía con `interpolate` del número de objetos | Por implementar |
| 23 | **Desglose coste contra precio sobre el propio producto** (callouts que unen cada ración o pieza con su coste real; balanza coste/precio; barra que se llena con lo barato primero) | 5 (mjNO8_HgPP4, cA-v_LN5xcU, YYtbFxEOHQE, OgwxuYBFMb8, VZLW9edVvgY) · 16 dic | G | La paradoja («¿cómo gana si comes de más?») se resuelve a la vista: cada número aparece pegado al objeto y el margen escondido sale solo | Callouts SVG con `strokeDashoffset` + badge con `spring`; balanza = `rotate` según la diferencia de pesos; barra de llenado con `interpolate` (clipPath en una silueta para el estómago o el vaso) | **Por implementar** |
| 24 | **La libreta de cuentas de un negocio de calle** (cifra de arranque gigante en amarillo al segundo 0 sobre el producto; hoja de libreta o papel cuadriculado; ticket que suma línea a línea; báscula de rendimiento; el giro «vendido por pieza deja casi el doble que por kilo») | 6 (DQEEakvIYF8, otPdHULlGQI, z_9rlrM28kM, V7U_VU_c8WA, fZFmlbqHAAw, vs7fgg8Utqw) · 17 dic | G | Promete una cuenta que el espectador quiere saber («¿cuánto deja?») y la resuelve a la vista, número a número; el papel cuadriculado da sensación de análisis serio sin gráficos complejos | Fondo `pizarra` (variante libreta: líneas con `repeating-linear-gradient`); ticket = lista con `spring` escalonado y total con contador `interpolate`; báscula = `rotate` por diferencia; dos montones (kilo contra pieza) con `scaleY` | **Por implementar** |
| 25 | **Personajes-bola con estereotipo** (círculo con ojos grandes y un rasgo fijo; squash & stretch en los ojos al hablar; swap de «skin» con destello blanco de 4 fotogramas; texto grande arriba con el reclamo; voces de caricatura) | 5 G (ZZWIRX05Xdg, iOAD0pwMuMI, uz83RgC6tQ4, kZ8l8qir00s, qByoAQSMVkg) + 5 sin ficha, 18 dic | Comedia / países-bola, México | El personaje se entiende sin presentarlo; el choque arranca en el segundo 0; 2,5–5 s por plano | Círculo SVG + ojos con `spring` en scaleY (parpadeo y squash); `Sequence` por turno de voz; skin = otro SVG con flash blanco opacidad 1→0 en 4 frames; mapa o fondo plano detrás | Por implementar (H78) |
| 26 | **Contador atado al tiempo que llevas mirando** (la cifra arranca en 0 con el vídeo y suma por segundo o por pieza; equivalencias que escalan en los hitos: «1 minuto = una casa»; total fijo arriba) | 3 F (fP_FMFPjClU, NrEC9YCiVoQ, QdlfZrE6a6s) + 5 cuentas sin ficha («¿cuánto gana X por segundo?») · 19 dic | F | Quedarse = ver crecer la cifra; cada hito es una recompensa pequeña y el total es el marcador (H57) | `<Cifra>` = tasa × frame/fps con separador de miles, en caja fija arriba; `Sequence` por hito con icono que entra con `spring`; por pieza: +precio con `spring` y línea guía hacia el objeto | Por implementar (La Calcu tiene el HUD; falta atarlo al reloj y los hitos) |
| 27 | **Aviso y fuente fijos en letra pequeña** («Tasa de ejemplo. Contenido educativo», «Simulación con precios reales a 20 nov 2026. No es consejo») siempre visibles abajo o arriba, sin cortar el ritmo | 3 F (iK__eqT6vVk, JgLMB2D6CY8, QdlfZrE6a6s) · 19 dic | F | Cumple el límite legal sin un plano de aviso que haga irse a la gente; da seriedad | `<Rotulo>` de 22–26 px, opacidad 0,6, fijo en la franja inferior segura durante todo el vídeo | Por implementar (regla de Producción) |
| 28 | **Etiqueta de rol fija sobre cada personaje** («RICH KID» / «POOR KID», «DEX'S STASH 340», el nombre del que habla sobre su subtítulo): el rol o el saldo va pegado al cuerpo, no en un rótulo aparte | 3 F (qO9xp6dG7Io 2,8 M, QyVqXoXDNDY, wcD4Blu2-HM) · 20 dic | F | En mudo se entiende quién es quién en el primer fotograma; en los duelos A/B convierte la historia en un marcador | `<Rotulo>` pequeño (24–28 px, versalitas) anclado a la posición del personaje con la misma interpolación de movimiento; con saldo, `<Cifra>` dentro de una cápsula que sigue a la cabeza | Por implementar (H80, RADAR #3 y #6) |
| 29 | **La cuenta imposible que destapa la estafa** (la promesa con número escrita en grande; a mitad, la pregunta «¿de dónde sale ese 10 %?»; el wow es una sola cuenta en pantalla: «hacían falta 160 millones de cupones; existían 27.000», o la torre que no llega; metáfora física opcional: la bañera sin tapón) | 5 G (ZBmAt556f1A, xSszchHXcO8 calidad 10, 7aHIVCCSg_o, TKop50u4bhw r 1.201, X374q8sIduY r 277) · 23 dic | G | Convierte un concepto abstracto (Ponzi) en una resta que se ve; el espectador «lo descubre» él | `<Cifra>` gigante con la promesa, `<Pregunta>` a mitad, dos barras NECESARIO / EXISTE con la segunda que se queda corta (interpolate de altura), sello final; en DIBUJO, una bañera SVG con nivel de agua que baja | Por implementar (E-29, H69, RADAR #10) |
| 30 | **El final primero en columnas** (los 2–3 destinos ya resueltos en los primeros 5–18 s, en columnas con etiqueta y cifra; después se cuenta cómo llegó cada uno; gráfica final con los iconos) | 3 G (IPwN1ZCEvD4 367 mil r 436, aSx3Wm2s9tI 452 mil, Iu0gPwU817A 514 mil) · 23 dic | G | La pregunta «¿cómo pasó?» queda abierta desde el s 5 y el espectador se busca en una columna | `<Split>` de 2–3 columnas con `<Rotulo>` y `<Cifra>` por columna; salto «AÑO 10» con flash; `<Grafica>` final con un icono por línea | Por implementar (H80, RADAR #2) |
| 31 | **Tarjeta «AÑO · PRECIO · HOY»** (el producto que todos tuvieron con su año, su precio de lanzamiento y su precio en dinero de hoy o en horas de salario mínimo; una tarjeta cada ≈2 s, la conversión como giro y «¿cuál fue la tuya?» al final) | 6 G (rE4MwSagTK4 1,5 M, 5_v6rNuxrP0 r 731, hdN7gYB-_8I r 411, DGlxfPm5WV8 r 451, wE9i9LXEakg r 146, nxLlURRox-o r 173) · 24 dic | G | Nostalgia + una cuenta que el espectador cree saber y que sale al revés; cada uno comenta su recuerdo | Serie de `<Sequence>` de ≈60 fotogramas con una tarjeta (`<Rotulo>` año, `<Cifra>` entonces → `<Contador>` hoy), whoosh en cada cambio; fuente (INEGI, BLS) en pie de tarjeta | Por implementar (H89, RADAR #3) |
| 32 | **Reloj que salta de hora** (HUD de hora digital arriba que avanza a saltos, 9:00 → 11:16 → 14:00 → 23:59, y cada salto es un chiste o un cargo; bucle al volver a la hora inicial) | 3 G (EHyXT0stwk8 1,4 M, tyu6MVFvKdY 255 mil con doble HUD, OiarCE7TnMA r 178) · 24 dic | G | El espectador sabe cuánto falta y quiere ver la hora siguiente: progreso visible sin texto | `<Hud>` con hora en `tabular-nums` que salta con `spring` corto + «tic» de reloj; saldo en otro `<Hud>` que baja en el mismo fotograma | Por implementar (H90, RADAR #4) |
| 33 | **Saldo flotante sobre la cabeza** (cápsula HUD verde/rojo pegada a cada personaje con su saldo o su patrimonio; la historia lo contradice y el número cambia en el momento del giro; versión «regla del mundo»: el número es la vida) | 4 G (lkQHBmb-kVI, _XhQZ8GBYp8 r 104, CMa2AY6APCI r 430, g2-OjBzgDvM) · 25 dic | G | Convierte el secreto social (cuánto tiene cada uno) en un dato visible; el espectador piensa en alguien concreto y lo envía | `<Rotulo>`/`<Cifra>` en cápsula que sigue a la cabeza (misma interpolación de posición que el personaje, técnica 28); color por signo; al giro, `spring` de escala + cambio a rojo con «buzz» | Por implementar (H92, RADAR #2) |
| 34 | **Regla del mundo con HUD de saldo** («¿y si el dinero caducara…?», «todo cuesta 1 €»: la pregunta escrita en grande en el s 0, contador del personaje en una esquina todo el vídeo, escalada y remate con un concepto real) | 7 G (emHiRaplU4o r 649, W8JLFwr0CSc r 148, l_PEenU9tF0 r 144, KvxTqT196Gs r 126, fidTJuaeyBs r 181, nxo65vJojnU, g2-OjBzgDvM) · 25 dic | G | La curiosidad por las consecuencias de la regla sostiene el vídeo; el HUD hace de marcador | `<Pregunta>` grande 0–2 s; `<Hud>` fijo en la esquina con `<Cifra>`; `Sequence` por consecuencia; remate con `<Rotulo>` del concepto (INFLACIÓN) y la cifra real con fuente | Por implementar (H91; La Calcu ya tiene el HUD) |
| 35 | **La misión doméstica con HUD de videojuego** (una situación familiar como nivel: barra de recurso que baja + cuenta atrás + contador de distancia o de objetos: «quedan 3 tamales de 24», «probabilidad de sobrevivir 100 % → 0 %») | 6 (yMKaF8jSmE8 1,6 M r 328, Vfh42VAmtV4 r 381, jVM2OALGUoQ 220 mil r 224, L1V2VV6I6Ww 128 mil r 413, Hbe1L68e08Q r 248, S100tANTmEY 85 mil) · 26 dic | G | Le pone reglas y marcador a una escena cotidiana: el espectador juega la partida y se queda a ver si gana o pierde (el clímax es el HUD a 1 del final) | Estilo `rpg`: barra superior con 2–3 indicadores (`interpolate` + color por umbral), cuenta atrás grande, cartel «NIVEL 1» al arrancar; escena 2D de familia debajo | Por implementar (el `rpg` tiene HUD; falta la plantilla «misión» con temporizador y recurso) |
| 36 | **La persona con una acción absurda en el s 0 que el modelo de negocio explica** (alguien demanda a Ferrari porque no le venden un coche; se hace rico tirando cuchillas; un CEO mete un motor que nadie pidió; un tipo paga 400 más al mes por alquilar a propósito). El negocio o la decisión se cuentan como la respuesta a «¿por qué haría eso?» | 4 G (gBAneHbBCAY 37,8 mil r 107, pWtgh1m_zcI 15,3 mil r 43, ic4kP4ktMSI 5,7 mil, ZaPh71PaSOs 14,5 mil r 38) · 27 dic | G | Un conflicto humano en el primer plano frena el pulgar; la explicación seca llega como recompensa a la curiosidad, no como clase | Escena 2D con `<Personaje>` y `<Rotulo>` de la acción en grande 0–2 s; sello con `spring` (escala 3 → 1, damping 10) para el giro («NO CUALIFICADO»); `<Cifra>` gigante con destello en el wow | Por implementar (H95, RADAR #1) |
| 37 | **Balanza o cascada de cifras** (dos platos que se inclinan según el peso de cada opción, o la cifra anunciada que baja por pasos hasta la que llega de verdad: 1.000 → 120; −20.000 en ventanillas) | 4 G (ZaPh71PaSOs, KFRkYkUAEtw 15,3 mil, FdOmCP3xsXI, 372CHK5PkDE) · 27 dic | G | Pone el número que nadie cuenta delante del que todos repiten; se entiende sin sonido | Balanza: rotación del brazo con `interpolate` de 0–100 a ±15°; cascada: `<Contador>` que baja con un `<Rotulo>` por concepto que resta (impuestos, intereses, amortización) | Por implementar (H96, RADAR #2; sirve a EBITDA) |
| 38 | **La cuota que se celebra y el total que la rompe** (el personaje celebra una cuota pequeña o un «0 %»; a mitad, una grieta roja abre la pantalla y aparece el total o el precio al contado escondido) | 3 G (Cn08yVPSiGM r 342, Bm-mx03kJCI r 88, _wRWnJkhJ3c r 109) · 28 dic | G | El que mira asiente con el personaje y se equivoca con él (mecanismo 2); la grieta marca el giro sin sonido | `<Personaje>` celebrando + `<Cifra>` pequeña; en el giro, máscara SVG de grieta que se abre (`interpolate` del trazo) y `<Cifra>` total en rojo con `spring` | Por implementar (RADAR #4; casilla tipos) |
| 39 | **Un objeto de la compra y sus costes que vuelan a la etiqueta** (pan, café, coche en el centro; harina, sueldo, alquiler como chapas +$ que saltan hacia el precio; cartel final con el sueldo que también sube) | 3 (RUDJeL8Jxlw 13,8 mil r 156 C, HcOM5_0MTG8 G, cOV84FuZ9bM G) · 28 dic | C+G | Convierte la pregunta del súper en una cadena que se ve: el que mira entiende la causa sin oír «inflación» | Objeto central fijo en `objetos-dibujo`; cada coste es una chapa que entra por un lado y vuela con `spring` a la etiqueta, que sube con `<Contador>`; un solo plano | Por implementar (H98, RADAR #3) |
| 40 | **Dos contadores que no cuadran: lo que se vende contra lo que cabe** (SOCIOS 400 contra MÁQUINAS 40; platos servidos contra coste real en una balanza; el que mira se descubre dentro: «tú eres uno de los 360 que pagan y no van») | 3 G (CjtqnhGKff4 r 1.178, ueqyQDjB09c r 820, K6pOutTkDf4 r 161) · 29 dic | G | La paradoja se entiende en 1 s y el que mira se ve reflejado: ironía que se manda a quien está igual | Dos `<Contador>` grandes enfrentados arriba; el local en plano fijo que se llena y se vacía con el tiempo; al final, el que mira como una figura más de la cola | Por implementar (RADAR #4) |
| 41 | **Título de serie con molde fijo: situación en 2.ª persona + «¿A o B?» + «\| Nombre (Parte N)»**, y cierre «comenta A o B para la parte 2 y sígueme» (el voto decide o parece decidir la parte siguiente) | 5 G (aX4dqZWOEic, U-BiUIxmb3s, HnxmkdzCzLE, 9SWWxVsOX4A, riqAavmhZJo) · 30 dic; canales 13 de 13 a 20 de 20 | G | El que vota se compromete a volver; el molde fijo hace que se reconozca la serie en el feed. Vuelta a la parte 2: 10–19 % de la parte 1 | Sin código: título y caption de Decisiones; en pantalla, las dos tarjetas A y B que ya hay | Por implementar (RADAR #1, H107) |
| 42 | **Pista numérica que no cuadra** («somos 24, salimos 25»; cuatro nombres y cinco firmas) y **las dos opciones visibles desde el plano 1** (ascensor dorado y oxidado) | 3 G (HnxmkdzCzLE, 5I_5boSj_9s, xYq4UvjoLgw) · 30 dic | G | El cerebro cuenta solo: una cifra que no cuadra se ve en 1 s y obliga a seguir | Objetos contables en la mesa 3D (sobres, firmas) que la cámara recorre; las dos opciones como dos objetos distintos en el primer plano | Por implementar (RADAR #1) |
| 43 | **La parte siguiente abre con el voto de la mayoría** («La mayoría eligió A… y entonces…», con los comentarios que votaron cayendo en pantalla) y una sola línea de historia, sin ramas 2A/2B | 2 G (9EOabwC_uBw, xqqh-ggu49E) + títulos de Narraith (12 de 20) · 31 dic | G | El que votó ve que su voto contó: razón para volver. Lockdown retiene el 27 % en la parte 2 y queda estable después | Primera frase de la parte 2 y 3 grabada tras leer los votos; las tarjetas A y B de la parte anterior entran un instante en la mesa y una se marca | Por implementar (RADAR #1, H108) |
| 44 | **La cifra dentro de la escena**: el precio cuelga del edificio, flota sobre la cabeza o va en un sello sobre el papel, y cambia cuando pasa algo (30 M → 1,2 M; 12 $ → 0) | 3 G (DF_0HoIF4Vc, 0OIVX4rnZ8g, wDoEknOmOoE) · 31 dic | G | La cifra es parte de lo que pasa, no un rótulo: la voz no tiene que leerla (GUIA: dos cifras como máximo en la voz) | Etiqueta de papel o cartel 3D atado a un objeto de `sets.tsx` que cae con spring (damping 12) y se tacha; sello rojo que baja de escala 2 a 1 con golpe | Por implementar (RADAR #2 y #3) |
| 45 | **La oferta que sube a la vista** (171 $ → 10.000 $; 1 M → 5 M → 10 M) y **«suena fácil… pero hay una condición» en el s 6** | 3 G (EygBmzJXCKo, 2H4fRekQTGg, cV-Au9zpAYA) · 31 dic | G | Cada subida es un gancho nuevo y hace más difícil decir que no | Sobres o fajos que se suman en la mesa a cada subida, con un golpe de sonido por salto | Por implementar (RADAR #7) |
| 46 | **La regla por escrito que se rompe** (una nota «ábrela solo en tu peor momento»; «STOP AT 10» escrito en el brazo y tachado hasta «STOP AT 30»; un contrato sin plazo; la regla del mundo «aquí se paga con recuerdos») y **un contador que revela que llevas más de lo que creías** (31, no 9) | 4 G (XMs8mR0u984, JVxs2ENk7F4, jR1q4zW_Mjg, UZj5vThlDfE) · 1 ene | G | La regla es la promesa: el que mira espera el momento en que se rompe, y cuando se rompe ya es tarde | Un papel de la historia que la cámara lee en primer plano (GUIA: la única cifra escrita, la del papel) y vuelve a salir tachado al final; contador físico (marcas de tiza, sobres apilados) que la cámara descubre al subir | Por implementar (RADAR #5) |
| 47 | **Título-frase que te corrige sobre algo famoso, en 17–30 s** («Hizo 1.000 millones y puede que no recupere lo que costó»; «3.000 empujadores de carritos se hicieron millonarios»; «de 280.000 a 48.000 millones»): afirmación, no pregunta, con un «y», un «pero» o dos cifras que chocan; una sola idea | 1 G (_qKx2sJNtKk) + 3 claude+fotogramas (fR5LqYRHOWk, QhULXl0eCuA, W9tYd6R0nyU) · canales MoneyTalk 18 de 18 (mediana 30,7 mil), MythPop 15 de 20, MapMania 19 de 20, Money Orbit 17 de 20 · 1 ene | C+G | Corrige algo que creías saber: el que mira quiere comprobarlo, y el que no se lo cree comenta (en MoneyTalk discuten la cifra) | Sin código: título del básico y primera frase de Alain; la cifra contraria como objeto que choca en la mesa (el fajo grande y la moneda que queda) | Por implementar (RADAR #2, H110) |
| 48 | **El precio que tienes en la mano, restado hasta la moneda que queda** (la caña de 2,50 €: impuesto, producto, gastos… y al bar le quedan 0,31 €; el depósito de 75 € y una mano que se lleva el montón grande; los 1.000 km del camión en barras que se comen el ingreso) | 3 (N1U1XJ1THQk 30,8 mil, r 411 · -6Lfizy-ZU4 7,5 mil · RkJ0M_NnkZE r 90) · 2 ene | G | El que mira apuesta en silencio cuánto queda y siempre se pasa; la última moneda es el remate y lo que discuten los comentarios (32 en el bar) | En la mesa de Alain: el objeto (café, entrada, caña) como montón de monedas que se reparte en platillos con una mano cada vez; la voz dice solo la cifra final. Nada de barra ni tabla (GUIA, pregunta 9) | Por implementar (el montón que se reparte en la mesa 3D) |
| 49 | **Cuenta atrás 3-2-1 antes de la respuesta o de las tarjetas A/B** (3 cajas fuertes A/B/C y «¿cuánto guarda el banco?»; dos nombres y «pregunta trampa»; el voto de la boda) | 5 (-zEdubcpsoY 1,8 mil · i69MODsCvN4 1,6 mil · Y_N5v1mYqqc 1,2 mil · IvLrGaeJ1hc · RM0zasKW-vE) · 2 ene | G | Obliga a elegir antes de ver la respuesta: el que eligió se queda a comprobar y comenta si acertó («¿lo habías acertado?») | Tres golpes de reloj con la mano de Alain tapando la respuesta (un sobre, un platillo); sin contador en pantalla | Por implementar |

### Ritmo y sonido

- **Ritmo:** solo hay dato de una ficha de Gemini, con **6 planos en 43 s (≈7 s por plano)** y bloques de 5–8 s.
  Sin más base estadística: sin dato.
- **Sonido** (de esa misma ficha):
  - voz en off coloquial;
  - base lo-fi suave con ducking marcado;
  - SFX en cada aparición (swish, monedas, pop).
  - Coincide con el kit (`Sfx`, `Musica`, `LUFS`).
- **Duración:**
  - aptos: mediana de **51 s**;
  - Fábulas: mediana de **38 s**;
  - el mejor Qué pasaría si de finanzas: entre 17 y 45 s.

### Tipografía y color (por las miniaturas)

- **Tipografía:** sans gruesa y redondeada, en mayúsculas en el titular, con 1 palabra en color de acento.
- **Paleta:** reducida, con **un único acento** (rojo o amarillo) sobre fondos neutros u oscuros. Los de datos van
  en negro con un solo color.
- **3D cálido** (luz dorada, desenfoque de fondo): es lo que tienen las fichas con mejor nota visual (8–9).

---

## Qué hace que parezca premium frente a casero

| Premium | Casero |
|---|---|
| Una sola idea visual por vídeo (una gallina, una correa, un globo) | Muchos iconos de stock sin hilo |
| Personajes con expresión clara y luz cálida | Clip-art plano sin emoción |
| Paleta reducida con un acento | Muchos colores saturados a la vez |
| Pantalla partida limpia, simétrica | Texto encima de todo |
| Cifras exactas y con fuente (en los comentarios se discuten las cuentas) | Cifras redondas inventadas, que el público corrige |
| Pregunta final fijada en comentarios | Cierre con «sígueme» sin motivo |
| Formato de serie reconocible (mismo título fijo, mismo personaje) | Cada vídeo con un estilo distinto |

---

## Las 10 ideas más adaptables a ALIGN

Son ideas propias: de la referencia solo se toma el patrón.

| # | Idea ALIGN | Formato | Patrón de | Vistas de la referencia |
|---|---|---|---|---|
| 1 | Tres amigos cobran su primer sueldo: uno lo gasta, otro lo deja en la cuenta, otro invierte una parte. Salto de 10 años. «¿Cuál de los tres eres?» | Fábula / Historia | AE6Tr36XKBE, pVB4lprcVkA | 28.115 (ratio 150) |
| 2 | Una cuadrilla de obreros diminutos dentro de tu cuenta corriente: cada hábito es un obrero que tapa una fuga. Lista de 4 | Lista personificada | V0ALvVPHz-8 | 80,6 M |
| 3 | «¿Qué pasaría si mañana cerrara tu banco?»: qué cubre el Fondo de Garantía y qué no; pregunta SÍ/NO fijada | Qué pasaría si | KNTsRU9VWPs | 4,5 M |
| 4 | Juicio a un gasto: el gimnasio de 40 € contra la suscripción que no usas, por coste por uso | Historia con personaje | KStFL2D1eTQ | 24.413 (ratio 388) |
| 5 | «¿50 € al mes a los 22 o 200 € a los 40?»: dos contadores hasta los 65, con un giro final (cuentas exactas) | Comparación A/B + Contador | Qx5Q3z0jUIU | 6.549 |
| 6 | «Si tu sueldo tuviera sonido»: el salario joven contra el alquiler dibujados año a año; el alquiler «chilla» | Contador | Eqk234t3TLg | 69.439 |
| 7 | POV: tu hucha te habla y te reprocha cada Bizum de cena (15–20 s) | Fábula (objeto) | SBEXJSKwNB4 | 16.330 (ratio 347) |
| 8 | Dos amigos ahorran para un viaje; uno cae cada viernes en «solo es una caña» y el bote baja | Historia con personaje | zvhDmYYIWHo | 255.871 |
| 9 | «¿Y si España no hubiera entrado en el euro?»: tu nómina y tu hipoteca en dos escenarios; «¿mejor o peor?» | Qué pasaría si | JjTeTTE_udw | 549.254 |
| 10 | «¿Qué es un ETF?» con un único diagrama circular que se monta flecha a flecha | Explicación (diagrama) | Cxo_0G6UDfM | 20.984 (ratio 430) |

- **Cifras:** todas las de estas ideas hay que comprobarlas en el guion (p. ej., el límite del Fondo de Garantía).
  En los virales, el público discute las cuentas.

## Carruseles (ronda de tarde, 24 nov 2026)

*Fuente: WebSearch, solo lo público (blogs de marketing, sin ejemplos concretos de cuentas de finanzas mexicanas; las cifras no traen metodología: tratarlas como pistas, no como datos).*

- **Portada:** es el gancho; si aburre, no se desliza. Titular que genere curiosidad inmediata (promesa o número + pérdida).
- **Láminas:** 7–10 con valor en cada una; la lámina 2 debe pagar la promesa de la portada (dato o primer paso), no repetirla.
- **Formato «MITO → REALIDAD»:** una pareja de láminas por mito; cada revelación es ágil y se guarda.
- **CTA:** cierre claro; diseñar pensando en **guardados** (según Metricool, citado por Marketing Directo, pesan más que los likes en 2026; «9× más guardados que una foto» es cifra sin metodología).
- **Para ALIGN (H3):** probar portada con cifra en pesos («$20,000 → $51,516») + 7–8 láminas + CTA «guárdalo para tu quincena». Pendiente: ver carruseles reales de @ cuentas MX de finanzas (no accesibles desde la nube).

### Ronda de tarde 25 nov 2026 (WebSearch, solo lo público)
*Fuentes: Arsys, Tiendanube, Adaptlypost, Skedsocial, SocialKit (blogs de marketing; sin ejemplos reales de cuentas MX de finanzas; sin cifras fiables).*
- **Portada que detiene el scroll + cada lámina empuja a la siguiente** (Adaptlypost). Una lámina sin gancho propio es donde se cae la gente.
- **Segunda oportunidad:** Instagram puede reenseñar el carrusel a quien lo ignoró usando otra lámina como portada → la lámina 2 debe poder valer como portada alternativa.
- **MITO → REALIDAD** repetido lámina a lámina (Skedsocial), trasladable a «mito del ahorro / de la tarjeta».
- **Métrica:** tasa de guardados = guardados / alcance (SocialKit). CTA único de guardar, p. ej. «guárdalo para tu quincena».
- Sin dato de carruseles MX virales concretos (IG no se abre desde la nube) → sigue pendiente verlos en el Mac.

### Ronda nocturna 26 nov 2026 (fichas de Claude por datos; Gemini 503; sin dato visual)
- **Reto con azar visible y ganador incierto («Unboxing Challenge», dados, canicas)** — Por implementar. Aparece en 5 fichas (QQnblvnZAuc 18,8 M, RRsVqn5IXTM 12 M, k505yJ7aCCg 7,9 M, RVOi1zgJ38g 4,2 M, zYVJytpV2aU 5,2 M, de 4–5 canales distintos, algunos de 48–89 k subs). Retiene por el suspense de «quién gana». Receta: cajas/torres en cuadrícula, resultado por dados o caída de canica, contador. Apunta a H16 (y H12).
- **Sonido como contenido («cómo suena X en cada país/día»)** — 2 fichas (psQzp5qSKqc 4,6 M; zYVJytpV2aU 5,2 M). Refuerza H11. No vale como técnica visual hasta verlas con Gemini.
- **Historia con enigma de objeto cotidiano + «se rieron de él… hasta que»** — 1 ficha de ratio extremo (cmis4CPFHx0, 2.489). Todavía menos de 3 fichas: seguir mirando.

### Ronda de tarde 26 nov 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Adaptlypost, SocialKit, Marketing Directo/Metricool, Skillshare (blogs y cursos de marketing). Sin carruseles MX de finanzas concretos ni cifras fiables: repite lo ya anotado.*
- **Límite técnico:** 1080×1350 y hasta 20 láminas, pero el máximo no es objetivo: 7–10 siguen siendo lo razonable.
- **Medir con tasa de guardados (guardados/alcance)**, no con likes (SocialKit). Confirma H3/H14.
- **Sin ejemplos nuevos accesibles:** los carruseles virales MX de finanzas siguen sin verse desde la nube → «mira las ideas» en el Mac.
- **Creadores MX (plan B, sin ver):** el formato «dato INEGI como edificio/escala visual» (V8b-IgbJGXk) y la noticia con fecha de servicio (Lnmg2LaqlgI) son los dos patrones útiles; las vistas altas con 0 likes (2A7Hlgd8wz8, anuncio de Credy: 45 k vistas, 9 subs, 0 likes) son tráfico pagado: **ignorar ratios extremos con 0 likes**.

### Ronda de tarde 27 nov 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Canva MX (plantillas), Nu México (blog), Minuto60, Estrategias de Inversión. Sin carruseles MX de finanzas concretos ni cifras de guardados: la búsqueda no devolvió ejemplos virales.*
- **Nada nuevo en estructura de carruseles:** se repiten portada-promesa, lámina 2 que paga, CTA de guardar. Nu México propone el formato «avance de ahorro» (mostrar progreso) como inspiración: posible idea de serie para carrusel, sin datos.
- **Sigue pendiente:** ver carruseles reales de cuentas MX en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver):** «regla con número + momento de pago» (72 horas tras cobrar, YacKygrTn5M) y «quincena 1 = fijo / quincena 2 = vida» (mEzIgazUY3w): ambos de un canal de 1.110 subs con 5–8× ratio y casi sin comentarios (señal débil). Dos personajes con el mismo sueldo (edw21vIKj4U) refuerza H18.

### Ronda de tarde 28 nov 2026 (WebSearch, solo lo público; Gemini falló → plan B)
*Fuentes: Canva MX (plantillas), Forbes México, Minuto60, Hypeauditor (estimaciones de terceros). Sin carruseles MX de finanzas concretos ni cifras de guardados: la búsqueda no devolvió ejemplos virales.*
- **Nada nuevo en estructura de carruseles.** Único apunte útil: Forbes México y Minuto60 recuerdan que lo viral en finanzas no es lo verdadero → en un carrusel de datos, **la fuente (INEGI/Banxico/Profeco) en la lámina del dato** es diferenciador de confianza frente a los «gurús».
- **Sigue pendiente:** ver carruseles reales de cuentas MX en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver, todo con <120 vistas y canales de 4–60 subs: señal débil):** (1) cifra en pesos con condición en el título («$9,000 de aguinaldo te ahorra $18,100 de intereses, si haces esto», 9FXSu3opzyk); (2) noticia con fecha («el 20 dic cae en domingo», WGrR3xh_-Es); (3) meta diminuta con objeto cotidiano («$50 por quincena = $200 para el celular», scI1N2cVKTU, el único con engagement: 11 likes en 92 vistas); (4) dilema «Aguinaldo vs tarjeta» (vy2c6JHgDM4). El aguinaldo sigue saturado: sirve solo con personaje o reto (H12/H9).

### Ronda de tarde 29 nov 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Forbes MX, Excélsior, Nu México, HypeAuditor (estimaciones de terceros), Canva (plantillas). La búsqueda no devolvió carruseles virales concretos ni cifras de portada/guardados: nada nuevo que añadir a lo anotado.*
- **Cash stuffing (sobres)** aparece en Excélsior como método viral de ahorro; posible portada de carrusel («sobres de la quincena»). Sin dato de rendimiento.
- Cuentas MX de finanzas con engagement alto según HypeAuditor (@ahorrobonito 16,4 %, 64,9 k): ver sus carruseles en el Mac. Sigue pendiente.
- **«Se burlaron de él… hasta que» con una compra absurda** — **Por implementar** (20 dic: 4 fichas, cmis4CPFHx0, tz6-aUWPZ8w 845 k con 952 subs, c9cGamU-nZE Alaska r 594 y 5iwJUlAiLPc «el tonto que compró todo el mercado»). Receta: personaje del que se ríen (risas en off o burbujas «¡JA!»), calendario que avanza arriba y rótulo negro grande con el recurso que aparece («PETRÓLEO»); contador de valor que sube por fecha. RADAR #5.

### Ronda de tarde 30 nov 2026 (WebSearch, solo lo público; Gemini falló → plan B)
*Fuentes: Forbes MX, Publimetro, Nu México, Canva MX, HypeAuditor (estimaciones de terceros). Sin carruseles MX de finanzas concretos ni cifras de portada/guardados: nada nuevo en estructura.*
- **Único apunte:** Forbes MX y Publimetro insisten en verificar con Condusef/Banxico/BMV → la fuente oficial visible en el carrusel sigue siendo diferenciador de confianza.
- **Sigue pendiente:** ver carruseles reales de cuentas MX (@ahorrobonito, @finanzas.conproposito) en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver; todo <40 vistas, señal débil):** «tanda: lo bueno y lo malo» (t7RLZ9gjOBQ), «regla de las 72 horas» (Nnw_8HuDXpA, Rankia; repite YacKygrTn5M), «sigo pagando la Navidad en marzo» (_6Tsq_LSKEI, humor), «meses sin intereses NO son descuento» (MqMoe58gHWg, mito + Black Friday). Útiles como ángulos, no como evidencia de viralidad.

### Ronda de tarde 1 dic 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Forbes MX, Excélsior, Rankia MX, De Dinero (artículos; ninguno describe portadas ni láminas). Sin carruseles MX de finanzas concretos ni cifras de guardados.*
- **Carruseles:** nada nuevo en estructura. Pistas de tema: De Dinero habla de la tendencia de Instagram «adiner-hada» (de «estrés-hada» a «dinero-hada»; sin detalle de formato) y Excélsior del cash stuffing (sobres) como método viral; ambos son ángulos de portada, no evidencia. Forbes MX: citar fuentes verificables. Sigue pendiente verlos en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver; todo <3.500 vistas, canales de 22–266 subs: señal débil):** (1) «Te dicen que eres eventual: igual te deben aguinaldo, $5,000» (dlmcT9ArgJA): identificación + cifra + fuente legal + «mándaselo a…» (reenvío); (2) renta CDMX con tope y calculadora con $10,000 (JpbiBqvWU_c); (3) «¿Te corrieron o renunciaste?» + fórmula con ejemplo (bGaBqyXxXXI); (4) alerta de cargos no reconocidos con marca (0zHInZp2joU): mucho eco en comentarios, pero alarmista y sin verificar; copiar solo el ángulo de utilidad.
- **Patrón repetido (3 fichas):** pregunta o situación del trabajador/inquilino + **un derecho con número y artículo** + «mándaselo a quien…». Candidato a técnica «Derecho en pesos + reenvío» (H12/H9: con personaje).

### Ronda de tarde 2 dic 2026 (WebSearch, solo lo público; Gemini falló → plan B)
*Fuentes: Adaptly, Arsys, Estrategias de Inversión (guías de blog; ninguna con datos de carruseles virales de finanzas MX).*
- **Carruseles:** solo recomendaciones genéricas: gancho en la lámina 1 con problema concreto («3 errores con el dinero que te mantienen en bancarrota»), 7–10 láminas, CTA final de guardar/compartir. Sin evidencia propia: no cambia nuestra estructura. Sigue pendiente verlos en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver; todo <40 vistas, señal débil):** «Por qué la quincena te dura 5 días» (OViH3ZXGGps, Keiner Tapia: identificación + CTA guardar); «¿Quién llena tu Afore?, explicado con tacos» (cKj2jQAtFxM: metáfora de comida); «correo de aguinaldo adelantado» (q15YQrNoz-c: alerta de phishing + reenvío).

### Ronda de tarde 3 dic 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Nu México, Forbes MX, De Dinero, HypeAuditor (artículos y estimaciones; ninguno describe portadas ni láminas).*
- **Carruseles:** nada nuevo en estructura. Pistas: «adiner-hada» (De Dinero) y presupuesto de $1,500 para el hogar que se hizo viral (De Dinero): ángulos de portada con cifra pequeña en pesos, sin dato de rendimiento. Sigue pendiente verlos en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver; todo <40 vistas, canales de 1–21 subs: señal débil):** «repartir la quincena en 3 pasos» (QF4O0a3hsaA, lista numerada), «el aguinaldo se evapora / se va en una semana» (JeUtE2UDCng, BzzLXv7X6v0: verbo de pérdida, 2 canales), tanda lo bueno y lo malo (t7RLZ9gjOBQ), cuesta de enero (_6Tsq_LSKEI).

### Ronda de tarde 4 dic 2026 (WebSearch, solo lo público; Gemini sin respuesta en 2 min → plan B)
*Fuentes: Nu México, Excélsior, Forbes MX, Canva MX, HypeAuditor (artículos y estimaciones de terceros; ninguno describe portadas ni láminas).*
- **Carruseles:** nada nuevo en estructura. @finanzas.conproposito: 1,6 M seguidores y 3,67 % de engagement (HypeAuditor, tercero); no dice qué formato lo causa. Pistas de tema: #GRWM financiero (Nu) y cash stuffing (Excélsior). Sigue pendiente verlos en el Mac («mira las ideas»).
- **Creadores MX (plan B, sin ver; todo <15 vistas, canales de 1–105 subs: señal débil):** «5 señales antes de la cuesta de enero» (uDg5NvaECI0: autodiagnóstico en lista), «aguinaldo $10,000, haz esto» (GBfjAuHEK0U: cifra redonda, saturado), «aguinaldo a la tarjeta: 20 meses y 25,361 pesos menos» (Aid91DJjGBA: consecuencia con cifra exacta), «la tanda de Toña» (o-pJziqGizo: personaje con nombre + tanda).

### Ronda de tarde 5 dic 2026 (WebSearch, solo lo público; Gemini falló → plan B)
- **Carruseles:** búsqueda sin ejemplos reales de carruseles MX virales; solo plantillas (Canva), tasas de engagement por cuenta (HypeAuditor: @ahorrobonito 16 % con 66 k seguidores; @finanzas.conproposito 3,7 % con 1,6 M) y Nu México (#GRWM financiero). No cambia la estructura anotada (portada con cifra, 7–10 láminas, CTA de guardar). Dato útil: las cuentas pequeñas MX de ahorro tienen mucho más engagement que las grandes → nicho concreto + comunidad. Sigue pendiente verlos en el Mac.
- **Shorts MX de finanzas (30 días):** el que despega (Reynaga Capital MX, 153 k con 829 subs, ratio 185) es una noticia con cifra enorme en pesos y comparación contra el coste. Los de miedo/alerta («¿Adiós al EFECTIVO?», «ALERTA…») logran ratio alto con canales de 20–200 subs pero pocas vistas absolutas.

### Ronda de tarde 6 dic 2026 (WebSearch, solo lo público)
- **Carruseles:** nada nuevo: solo guías genéricas (portada-gancho, un punto por lámina, CTA a guardar; formato «mito → realidad» sugerido para finanzas, Sked Social). Sin ejemplos reales de cuentas MX ni cifras: no cambia nuestra estructura. Sigue pendiente verlos en el Mac.
- **Creadores MX:** `buscar-shorts.mjs` (--region MX --idioma es --dias 30) añadió 30 candidatos, ninguno con ≥500 vistas; Gemini (`ver-videos.mjs`) no generó fichas y el plan B no aportó datos nuevos. Sin fichas de creadores hoy (no invento).

### Ronda de tarde 7 dic 2026 (WebSearch, solo lo público; Gemini 503 → plan B)
*Fuentes: Tiendanube, Adaptly, Spurnow (guías de blog; ninguna con datos de carruseles virales de finanzas).*
- **Carruseles:** nada nuevo: la portada frena el scroll, cada lámina empuja a la siguiente, Instagram recorta todo al formato de la primera (usar 1080×1350 en todas). Sin evidencia de rendimiento: no cambia nuestra estructura.
- **Creadores MX (plan B, sin ver; 3 fichas en `investigacion/fichas/`):** (1) Búho de las inversiones, «Pagar tu tarjeta con efectivo te puede generar impuestos» (cziiDVdRpPQ, 292 k, 5.542 likes): titular de consecuencia inesperada sobre un gesto común; (2) Mono de oficio, «El asalto en plena quincena» (3a1GxbZC-hs, 24 k con 7 k subs, ratio 3,4): sketch de 23 s con giro cómico de quincena, engancha por el chiste; (3) InvierteConPepe, «Tu DEUDA ya es GRINGA» (iEJ5RBFB-5A, 493 k, 24,7 k likes): titular de alarma en mayúsculas con una palabra cargada. Solo patrón (gancho), nunca frases.

### Ronda de tarde 8 dic 2026 (WebSearch, solo lo público; sin Gemini → plan B)
*Fuentes: Luzzi Digital, Ciclicko, Kalend (guías de blog; sin carruseles reales de finanzas MX).*
- **Carruseles:** nada nuevo en estructura. Patrones citados: lista numerada con giro en el último ítem y «mito desmontado» (portada = mito, láminas = datos). Ya los tenemos; no cambian nada.
- **Creadores MX (plan B, sin ver; todo <90 vistas, canales de 1–9 subs: señal débil):** MSI con consecuencia en el crédito (ibI_EDdxsEE), «aguinaldo después del 20 dic es ilegal» (kQpytb7EGGM: derecho con fecha + reenvío), Navidad sin deudas (ytcdhcJEeQ4, saturado).

- **Carruseles (ronda de tarde, 9 dic):** búsqueda sin carruseles MX virales concretos; solo Nu México (formatos «antes y después» y «un día en la vida» sin deudas, como ángulo de portada). Sin evidencia de rendimiento: no cambia nuestra estructura.

### Ronda de tarde 10 dic 2026 (WebSearch, solo lo público)
*Fuentes: imagine.art («15 Best Carousel Hooks», 2026), Upgrow («25 Finance Carousel Post Ideas»), instantdm (blogs de marketing que venden plantillas; sin carruseles MX de finanzas concretos ni datos de plataforma).*
- **Carruseles:** nada nuevo en estructura: portada = miniatura con 5–10 palabras y contraste fuerte, hueco de curiosidad que solo se cierra deslizando, una lección y una cifra por lámina, CTA final. La cifra de «3× más deslizamientos con buen gancho» es de un blog y no está verificada. Lo único aprovechable: en finanzas, **láminas cortas con números sencillos**, lo que ya hacemos. Sigue pendiente ver carruseles MX reales en el Mac.
- **Tema del día en Shorts (salario mínimo 2027):** las noticias puras del anuncio (cifra por día y por mes) hacen 73–134 mil vistas en 3 días con canales pequeños (I3ateHLpM7U r 60, 6I2q_SFsj90 r 156): **la cifra oficial nueva + «así queda por día y por mes»** es el gancho que se comparte. Nadie lo hace con humor → EXPRÉS W50-20 (H57).

### Ronda de tarde 11 dic 2026 (WebSearch, solo lo público)
*Fuentes: Social Media Examiner, dev.to (guías de plantillas), imagine.art.*
- **Carruseles (ronda de tarde, 11 dic):** sin ejemplos reales de carruseles de finanzas virales (solo guías de creadores que venden plantillas: dev.to, imagine.art). Lo único nuevo: Social Media Examiner dice que en 2026 los **compartidos pesan más que los guardados** en Instagram (las guías de plantillas dicen lo contrario, sin fuente). Para nosotros, que seguimos con 0–1 compartidos: portada con una cifra que sorprende o algo del día (formato «dato del día → por qué te toca a ti»), no lista para guardar. No cambia la estructura anotada; sigue pendiente ver carruseles reales en el Mac.

### Ronda de tarde 12 dic 2026 (WebSearch, solo lo público)
*Fuentes: Metricool, «Estudio de Instagram 2026» (24 M de publicaciones, 375.000 cuentas; nota de prensa 15 jun 2026, Social Media Today, Marketing Directo, Reason Why), Puro Marketing (16 jun 2026, «guardar vale más que gustar»), Adaptlypost.*
- **Lo primero con cifras grandes y fuente seria:** en 2026 el carrusel es el formato con **más visualizaciones por post (media 27.797)** y **9× más guardados** que la imagen suelta; el reel sigue mandando en **alcance a gente nueva (14.919 cuentas de media frente a 11.573 del carrusel)** y en engagement (4,30 % frente a 3,08 %). Metricool lo resume como «reels para llegar, carruseles para profundizar» (correlación, no causa).
- **Para ALIGN:** el carrusel no es un plan B del reel: es la pieza que se **guarda** (y el guardado pesa más que el like en el algoritmo de 2026). Sirve para lo que el reel deja a medias: la regla de la corrección (W50-23) en 6 láminas («−5 % / −10 % / −20 %: qué nombre tiene cada caída y cada cuánto pasó»), o la vida de Buffett por edades (RADAR #1). Portada = la cifra o la paradoja; lámina 2 = la pregunta que obliga a deslizar; una cifra con fuente por lámina; última = remate + aviso legal (sin CTA de curso).
- **Sigue sin haber carruseles de finanzas en español concretos con cifras** desde la nube (Instagram no se abre): pendiente en el Mac («mira las ideas»). El número óptimo de láminas no sale en el estudio: sin dato.

### Ronda de tarde 13 dic 2026 (WebSearch, solo lo público)
*Fuentes: Coachway (guía de carruseles 2026), Adaptlypost, resumen de un vídeo sobre carruseles sin cara (Dicloak), Metricool (programar carrusel). Sin carruseles de finanzas en español concretos con cifras.*
- **Carruseles:** lo único nuevo es un **tope de palabras por lámina** en una secuencia de 7: portada ≤8 palabras, problema ≤25, 3 láminas de enseñanza ≤30 cada una, prueba ≤20, cierre ≤12 (Coachway; guía, sin datos de rendimiento). Encaja con lo nuestro (portada con cifra, una idea por lámina) y sirve de control para Producción: si una lámina pasa de 30 palabras, se parte. Umbrales de «viral» que circulan (≥7 % de guardados y ≥4 % de compartidos por alcance) vienen de un vídeo de un creador: sin verificar, solo como referencia para Resultados. Metricool: Instagram vuelve a enseñar el carrusel (otra lámina) a quien no interactuó la primera vez.
- **Creadores (Gemini, 7 fichas):** Tesla–SpaceX como «¿quién mató la fusión?» con EBITDA comparado (`HC1OX71onAA`, 42,9 mil, r 36); «¿30 € por apagar y encender?» (`5afMQAPN4Lc`, 31 mil, r 361: el precio tachado con trazo SVG y el remate «saber cuándo cuesta»); el jefe y el aguinaldo con clip de una serie (`Hs-P04c8eIQ`, 23 mil: no adaptable, copyright); hipérbole de 11 s con pirámide que cae y temblor de pantalla (`0a24BzOotss`, r 4,9); «trabaja 0 horas y es el jefe» con cartel-paradoja y calendario que vuela (`j5IViZZJl4U`, r 116, voz neutra: molde para «no hizo nada en 30 años y ganó», interés compuesto); Kevin y el sobre de «buenos deseos» (`fRBmdwfgPvk`, r 19); el casino que aplaude mientras pierdes (`1qT7S6ut_Dk`, r 46, CTA a «tu amigo el donador»).

### Ronda de tarde 14 dic 2026 (WebSearch, solo lo público)
*Fuentes: Upgrow («25 finance carousel post ideas»), guías de dev.to y carouselmaker (plantillas de pago), Puro Marketing y Marketing Directo (estudio de Metricool ya anotado el 12 dic). Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura. Coinciden en portada de ≤8 palabras con una afirmación concreta que sorprende (+ subtítulo de contexto), una idea por lámina y CTA final (guardar, compartir o comentar). Upgrow: los temas que más se guardan en finanzas son presupuesto, deudas, impuestos, historial crediticio, retiro y «primer inversor». Las cifras de «4× guardados» vienen de blogs que venden plantillas: sin verificar. Sigue pendiente ver carruseles reales en el Mac.
- **Creadores (Gemini, 9 fichas; 503 pasajeros sin caer al plan B):** en español, «$100 debajo del colchón 50 años» (`Pjn_i8l3Ih4`, Dátrix Animado, 26 mil, **r 342**: el mismo billete compra la canasta de 1976 frente a la de 2026, bucle); «¿por qué hay gente que gana mucho y sigue pobre?» (`7JWOyxr8ZD0`, 81 mil, r 38: cubeta con agujero desde el fotograma 0, salto a 10 años, CTA «¿ya tapaste tu hoyo?»: RADAR #4); «¿cuánto se queda Hacienda si te toca el Gordo?» (`4CZTqCx8noA`, r 138: impuestos como pizza que se corta; la fecha caliente es el 22 dic). Fuera: «¿cómo funciona el hawala?» en 3D con presentador (`vRI1NuPlyro`, **6,9 M**; refuerza RADAR #3/H69) y el mismo canal en otro tema 3D (`d2laCPOu540`, 8,8 M, sin encaje); animación meme «problema absurdo → solución tóxica» a 1,7 s por plano (`FeR3a1CXpPY`, 6,8 M); cartel fijo «Yo cuando ayudo a alguien» (`sqAEMWfdHsM`, 6,4 M, actuado: RADAR #7); recopilación de memes mexicanos que pide «¿cuál es tu favorito?» (`FVZ0CmXLKS8`, 9 M; material ajeno, solo el patrón de la pregunta); gameplay con historia (`j6xGtZi9YuU`, sin encaje).

### Ronda de tarde 15 dic 2026 (WebSearch, solo lo público; Gemini 3 fichas y se colgó → plan B con hoja de fotogramas)
*Fuentes: Marketing Directo y Perfil (estudio Metricool 2026, ya anotado), Puro Marketing (jun 2026), guías de carruseles (Arsys, Tiendanube, Adaptlypost). Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura. Dos datos de referencia sin metodología pública: objetivo orientativo de ≥7 % de guardados y ≥4 % de compartidos sobre alcance para considerar viral un carrusel; las cuentas de empresa o creador admiten hasta 20 láminas (7–10 sigue siendo lo razonable). Perfil: los carruseles se usan un 37 % menos que la imagen suelta (frecuencia de uso, no rendimiento): hay hueco.
- **Creadores (8 fichas: 3 G, 5 plan B):** «X gana tanto por segundo» con contador que corre mientras miras y cartel de serie numerada (`FjQi9MDjfZY`, r 46) → RADAR #1; «mi jefe cuando entrega el aguinaldo» en 5 cuentas pequeñas (r 5–144) → RADAR #3; «¿qué se compra el famoso con su canción?» con chapa verde de ingresos y chapa roja de lo que se reparte (`X7c9Sz0irtQ`, 73,8 mil, r 4,6) → RADAR #6.

### Ronda de tarde 16 dic 2026 (WebSearch, solo lo público; Gemini 8 de 8)
*Fuentes: Upgrow, imagine.art («15 best carousel hooks»), instantdm («7 viral carousel types»), guías de dev.to (venden plantillas). Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura (portada ≤8 palabras, una idea por lámina, «mito → realidad», CTA de guardar). Una pista útil: el formato «enseña casi todo y deja una pieza para el final» funciona como el candado del vídeo (RADAR #1: «el último truco es el más fuerte»): en carrusel, la lámina final con el truco 3 que paga la portada. Sin datos de rendimiento: sigue pendiente ver carruseles reales en el Mac.
- **Creadores (Gemini, 8 fichas, todas en español):** «¿cuánto deja vender pollos asados?» (`V7U_VU_c8WA`, **280 mil, r 31**: inversión inicial en grande a los 0 s, libreta y ticket animado, el medio pollo deja más que el entero) → RADAR #1, ya hay quien lo hace en español; «¿cómo gana Spotify si es gratis?» (`hD8OaqNZoOU`, r 103: la cuota partida 3/7 en un segundo, cierre con pregunta binaria) y los desguaces (`f9596Fh4SaA`, r 95) → RADAR #1; «compró todos los yogures» (`bYmey5V_cK0`, 126 mil, r 61: acción absurda en el fotograma 0 y la jugada que la explica al final) → RADAR #1/#4; «Crónica de un aguinaldo» con reportero absurdo por fechas (`Q16WcVolYHc`, 48 mil) y «se sintió millonario con el aguinaldo» (`C8ok2KjYEAQ`, 44 mil) → RADAR #7; «la patrona le negó el aguinaldo» (`ofBcOqrJvh4`, r 81: el derecho con su autoridad como giro) → patrón «derecho + reenvío» de nov; «el secreto que Raúl ignoró» (`LOkaRlkV4h4`, r 112: balanza que compara precio y coste real).

### Ronda de tarde 17 dic 2026 (WebSearch, solo lo público; Gemini 1 de 8, se pasó de tiempo → plan B con hoja de fotogramas)
*Fuentes: guías de dev.to (WEDGE Method, venden plantillas), imagine.art, Upgrow. Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura (portada con cifra o «deja de hacer esto», valor en láminas 2–8, las de consulta se guardan). Las tasas de guardado que citan (2,1 % carrusel contra 0,8 % reel) no tienen fuente primaria: sin verificar. Sigue pendiente ver carruseles reales en el Mac.
- **Creadores (8 fichas: 1 G, 7 plan B, todas en español):** «si te toca el Gordo no cobras 400.000 €» (`OuqlXY0J4hI`, 65 mil, **r 307**, G: cifra tachada que encoge a 328.000 € a los 0 s, consejos numerados de 5–8 s) → tema del día (sorteo del 22 dic); «tu tarjeta: 50 días sin intereses» (`EPEW9ucoU2w`, **291 mil, r 55**, 13 mil likes: calendario con CORTE y «+20 días» en amarillo, y **los intereses como monstruo rojo «%» que come**: villano listo para E-17); carretera privada con peaje (`M20Pq37tdtg`, r 410) y ladrillos de uva (`jYGXhPQM7pY`, r 164) → RADAR #1; cocinero con IA contra licenciado (`7f_Unk_hYZc`, r 448) → RADAR #5; «la cabra en la casa: por qué tu sueldo nunca llega» (`Flj4kdbXD2M`, r 68: fábula antigua que salta a la oficina de hoy) → RADAR #4/#9; la tía que paga «con mi aguinaldo» en Roblox (`0MY8LzK8OO8`, 156 mil, r 28: pagaré en mano y «−$500» en rojo; un comentario pregunta «¿qué es aguinaldo?»: la palabra no es neutra); meme de cartel fijo del jefe y el aguinaldo (`JS9E38d0l7E`, r 209, 10 s, clip ajeno: no adaptable).


### Ronda de tarde 18 dic 2026 (WebSearch, solo lo público)
*Fuentes: Metricool (estudio de Instagram 2026, vía Marketing Directo y Perfil), Puro Marketing (16 jun 2026), Adaptlypost («anatomía de un carrusel que la gente termina»), Coachway, Tiendanube, Arsys. Sin carruseles de finanzas en español concretos con cifras.*
- **Carruseles:** nada nuevo en estructura (portada-gancho, una idea por lámina, CTA final; secuencia de 7: portada → problema → 3 de enseñanza → prueba → cierre). Lo único útil para el tema del día: el **«premio que encoge»** es un carrusel natural de 5 láminas (400.000 → 40.000 libres → −72.000 → 328.000 → 1 entre 100.000), cada lámina con la cifra que cambia, como el HUD del reel. Sin evidencia de rendimiento propia: pendiente ver carruseles reales en el Mac.
- **Tema del día en Shorts (Lotería de Navidad):** 15 Shorts españoles de los últimos 14 días repiten «Hacienda se queda 72.000 €» con voz y texto (1,2–6 mil vistas, r 5–200). El que despega es el **práctico** («décimo compartido: cómo evitar que te cobren dos veces», `ju2MoGCxfrY`, 57 mil, r 433), no el de la cifra. Lo nuestro (W51-13) va con personaje y con la probabilidad de remate, que nadie usa.
- **Creadores (8 fichas: 5 G, 3 plan B con fotogramas, todas en español):** «décimo compartido: que Hacienda no te cobre dos veces» (`ju2MoGCxfrY`, **57 mil, r 433**, G: tijeretazo del impuesto dentro de la caja de regalo; CTA «envíaselo a quien discute de política en la cena») → la **tijera como impuesto/comisión** (W51-13 y E-17); «¿y si todos vieran tu saldo flotando encima de la cabeza?» (`nKuiRUabGqc`, r 453, G: cobra, corona, y tras el alquiler vuelve a 32,50 €, bucle) → RADAR #4; gimnasio 6 años = −2.160 € en **12 s** (`1BJ_hbv9nIg`, **r 861**, G) → RADAR #9, una sola cuenta brevísima; diario «Día 1…7» con remate corporativo absurdo (`XqD5iUZp0Ek`, 90 mil, r 119, G; tono escatológico no adaptable, la estructura sí); la tía que se entera del aguinaldo y te lo «cuida» cobrando custodia (`7vLt9sYEurY`, r 145, G, plano fijo de 36 s); frutería con la caja pintada en la pared (`DpwxPmZqaak`, r 312) → RADAR #2; «tu décimo de 20 € vale 14» (`FS_zNGWQc74`, r 41: valor esperado, sin personaje); Maxi ep. 43 con **tarjeta final de serie «Palabras aprendidas 43» + próximo episodio** (`zuwYDVHmHbU`, 31 mil) → H64 entre vídeos.


### Ronda de tarde 19 dic 2026 (WebSearch, solo lo público)
*Fuentes: dev.to (WEDGE Method, vende plantillas), Upgrow («25 finance carousel post ideas»), imagine.art, instantdm, Social Media Examiner. Sin carruseles de finanzas en español concretos con cifras.*
- **Carruseles:** nada nuevo en estructura. Lo único que cambia: las fuentes **no se ponen de acuerdo** en si la lámina 2 da contexto (por qué importa, con una cifra) o adelanta ya el paso más importante; y Social Media Examiner dice que los **compartidos** pesan ya más que los guardados (WEDGE dice lo contrario; ninguna cita a Instagram). Para nosotros: carrusel de reenvío antes que de consulta. Aplicado al tema del día: **«12 cofres» es un carrusel natural de 5 láminas** (12 cofres, uno brilla → 11 de 12 = 0 → «¿y en la bolsa?» → mar de 26.000 con unos pocos brillando → «un pedacito de todos»). Pendiente ver carruseles reales en el Mac.
- **Tema del día en Shorts («Secreto millonario», Netflix, estreno 18 dic):** el teaser de una participante hace **3,7 M** (`HVymTO1zsEs`, r 106: ella reacciona en selfie a la tele con el tráiler y rótulo-pregunta arriba); lo demás es chisme (René Franco 1,8–2,5 mil; Caio Martín 4,5 mil). Nadie lo cruza con dinero → EXPRÉS W51-14.
- **Creadores (7 fichas: 3 de Gemini —el reality, el préstamo 3D y el fondo indexado— y 4 mías con fotogramas, porque Gemini se pasó de los 15 min; todas en español):** «te piden prestado en Navidad… ¿y en enero quién paga?» (`vcAeyL03Ss4`, **r 619**: muñeco 3D low-poly con gorro de Papá Noel, chip blanco con la frase «¿Me prestas?» y chip amarillo «Firmado»; anuncio de una app de préstamos) → **H48** (3D low-poly) y el chip de diálogo como subtítulo; «fondo indexado en 30 s» (`FrMD3vcnkzo`, r 84: personaje 2D con gafas, karaoke con palabra en amarillo, CTA «comenta PLANTILLA») → mismo concepto que W51-14, sin metáfora: la nuestra es el cofre; «lo humillaban por pobre… escondía un secreto millonario» (`B080w8S7jlI`, r 62: micronovela hecha con IA realista, comentarios piden «siguiente parte») → la telenovela de dinero con giro de clase, pero con imágenes realistas de IA: no adaptable tal cual (sin personas reconocibles; nosotros, dibujo); «tu paga extra de Navidad» (`SOHmOi0g9ng`, r 52: teatrillo de papel recortado, calendario de 12 nóminas con +1 en junio y diciembre, CTA a vídeo largo); «de dónde sale el aguinaldo» (`PM5icnjq3kA`, r 19,5: tarjetas oscuras por país, «Brasil 1962 · 13.º salario» y sello rojo «LEY» sobre el calendario) → el origen histórico como bucle; «qué es un fondo indexado» (`b481OnwuIcY`, r 99 con 3 suscriptores: infografía en 3 pasos numerados, poco dato).

### Ronda de tarde 20 dic 2026 (WebSearch, solo lo público; 7 fichas de Gemini 3.x flash-lite)
*Fuentes: Luzzidigital («10 patrones de carruseles virales»), Coachway, Adaptlypost, DICloak, Tiendanube (blogs de marketing; sin carruseles de finanzas en español concretos con cifras).*
- **Carruseles:** nada nuevo en estructura. Una secuencia concreta de 7 láminas con tope de palabras (Coachway): portada ≤8 · problema ≤25 · 3 de enseñanza ≤30 · prueba ≤20 · invitación ≤12; Luzzidigital insiste en «portada = el mito que vas a derribar» y en que la estructura pesa más que el diseño. Umbral orientativo (un vídeo, no un estudio): ≥7 % de guardados y ≥4 % de compartidos sobre alcance. No cambia nuestra plantilla (portada con cifra, 7–10 láminas, CTA de guardar).
- **Tema del día (Lee Majors, «El hombre nuclear», murió el 13 dic):** en Shorts se cuenta la anécdota (ACnews `ZikCaZfiVFg`, 9 mil, r 20: rostro en blanco y negro + «Adiós al hombre nuclear») o la escala física de la cifra (`-ODMp0V_pbg`, «¿cuánto pesan 6 M en billetes?», cinta transportadora, r 30). Nadie hace guardar contra invertir → EXPRÉS W51-15.
- **Creadores (7 G, todas en español):** meme de gatos con frase de dinero de casa (`TwBeOdoiSfk`, **r 579**: el más fuerte de la ronda; RADAR #4) · «tipos de personas» pegado a un estreno (`2GzuEydrNPk`, **r 616**; RADAR #8) · lotería «$2 → $1,34 antes del sorteo», el valor esperado en el gancho (`rKAS4udKDKI`, r 388, 63 s) · cartel fijo «SU NAVIDAD LE COSTÓ $4.650» sobre la historia de Diego y la tarjeta (`VLtC43RmhQw`, r 58: el total real arriba todo el vídeo, como nuestro HUD) · personaje que «ya se gastó el aguinaldo» antes de cobrarlo (`9l075tZaGlc`, r 56) · Papá Noel aporreando la puerta «¡no operes!» (`6Cg_9rbDPo8`, r 47, nota visual 9). Patrón que se repite en 3 de 7: **la cifra final o el total real fijo arriba desde el segundo 0** (H49).
- **Carruseles (tarde 21 dic):** WebSearch sin carruseles virales concretos de diciembre; solo la referencia de rendimiento de una guía de carruseles sin rostro (≥7 % de guardados y >4 % de compartidos para considerarlo viral). Lo útil para láminas viene de los Shorts de hoy: el **sello «HIPOTÉTICO · no garantizado» dentro de la barra** (wdGBmOJEKVM) como aviso legal visual y la **barra de saldo que se vacía con chapas de gasto** «DICIEMBRE = TRAMPA» (byutuPBwNkI), que sirve de lámina 2 para la cuesta de enero. Sigue pendiente verlos en el Mac.

### Ronda de tarde 22 dic 2026 (WebSearch, solo lo público; Gemini 5 de 8, se pasó de tiempo → plan B con hoja de fotogramas para 3)
- **Carruseles:** WebSearch sin carruseles virales de finanzas concretos de diciembre; solo Luzzidigital otra vez («la portada tiene 1–2 s», la comparación resuelve una duda concreta). Nada nuevo en estructura.
- **Tema del día:** sorteo de la Lotería de Navidad (2.870 M € en premios; Gordo 11076 según el directo de El Nacional, sin verificar en SELAE). **Sin exprés:** lotería en MATAR y Navidad ya cargada en cola.
- **Creadores (5 G + 3 F, 14 días, español):** «¿cuánto cobró cada uno en el reality?» con barras por persona (`w7g9sVsQ8qs`, 64 mil, **r 98**) · «el taxista que paga 135.000 € por un papelito» y la licencia que rinde más que la bolsa (`0O-UerfLu5w`, **r 65**; H73) · DINERO vs TRABAJO DURO, dos etiquetas ante el mismo muro (`sr1w-ibVQmY`, **r 90**; RADAR #2) · «¿cuánto ganó cada GTA?» (`5kTeEPlZVB8`, 67 mil) · «¿cuánto se gana con 5 vacas?» en 5 fases con ticket (`WSdA6HIi7hA`, r 45; H73) · «¿Y la novia?» con imagen fija y **chapas de capítulo** PREGUNTA → PLAN DE DEFENSA → EL POSTRE SALVA (`7Y7etkfzoJc`, **r 202**) · «¿cuánto costó el propósito que dejaste?» con cartel de fuente (`l7O7_rb-c6I`, r 54; RADAR #4) · **«En este pueblo, si dicen tu nombre, ganas $10»**, regla absurda + contador verde sobre la cabeza (`YtkmFDnAfoQ`, 29 mil, **r 100**).
- **Patrón a vigilar (1 cuenta, plantilla de serie):** «En este pueblo / en este país…» + regla de dinero absurda + contador encima del personaje. Variante para La Calcu sin famoso por segundo (aviso de RADAR #1): «En este país, cada vez que alguien dice INFLACIÓN, tu billete pierde 1 %».

### Ronda de tarde 23 dic 2026 (WebSearch, solo lo público; 8 fichas de Gemini 3.x flash, vídeo visto entero)
- **Carruseles:** la búsqueda pública no da ningún carrusel viral de finanzas nuevo con estructura descrita (plantillas de Canva y temas: cash stuffing, Kakebo para 2026). Sin evidencia nueva: no cambia la estructura. Ángulo de portada para enero: «el método de 2026» con la cuenta hecha en la lámina 1.
- **Tema del día:** Nochebuena y *All I Want for Christmas Is You* (1994): se estiman 2,5–3 M$ al año y ≈100 M$ acumulados (Forbes/The Economist vía Essence, CNN Chile, El Imparcial). → **EXPRÉS W52-14** (E-32, H84; caduca el 26). Noticias económicas de México del día: sin nada más fuerte (el buscador no da notas del 23 dic).
- **Creadores (8 G, 14 días, español; 3 de Mariah, 5 de aguinaldo/cuesta de enero):** todo pequeño (507–3.113 vistas, r 43–239): **nada entra en el top 10 del RADAR**. Lo útil: (1) **calendario de Adviento como serie numerada** («casilla 15 → sígueme para la 16», `Ts5y89csTwE`, r 239): bucle de serie de temporada (H64), para diciembre de 2027 o una serie de 12 cifras de Año Nuevo; (2) **objetos con cara que se deforman con el calendario** (regalo que adelgaza hasta enero, facturas que se asoman: `YAZIuOYS0Xk`; tarjeta congelada en un vaso: `2URRNZv1ehM`): para E-31; (3) **cierre de identidad «¿eres Leo o Nico?»** (`LIJtRz5LkRY`) para comentarios; (4) el **sello que cae como segundo gancho** a los 5 s (`ngvFrAmKhtk`), ya en W52-13.
- **Para H84 (Resultados pidió buscar «compra histórica contra cifra de hoy» fuera):** en 14 días y en español, «compraron por millones y hoy vale» y «si hubieras invertido 1.000 dólares» dan 1 y 0 candidatos nuevos: el mecanismo no está saturado en Shorts en español. La variante cercana que sí aparece es «cuánto gana X mientras duerme» (3 cuentas esta semana con Mariah).

### Ronda de tarde 24 dic 2026 (WebSearch, solo lo público; Gemini 3.5 flash-lite)
- **Carruseles:** la búsqueda pública vuelve a no dar carruseles virales de finanzas concretos (solo guías genéricas y artículos de cuesta de enero de bancos). Sin evidencia nueva: no cambia la estructura. Ángulo de portada útil para enero: «el 90 % dice que usará el aguinaldo para pagar deudas; menos del 40 % lo logra» (CONDUSEF vía Forbes MX; verificar año antes de usarlo).
- **Tema del día:** INEGI (23 dic): inflación anual de México 4,68 % en la 1.ª quincena de diciembre (nov 3,88 %), +1,02 % quincenal, y el **jitomate +58,20 % en la quincena** (mayor incidencia al alza). En Shorts el precio del jitomate ya corre: `5CONfCnO-_o` 46 mil con 34 subs (r 1.352). → **EXPRÉS W52-15** (caduca el 26 dic), con personaje y HUD para no repetir el exprés de dato suelto (W50-19, 130).
- **Creadores (8 G, 14 días, español):** `lRMuaUoZvHk` calendario que salta de año con personajes que envejecen (r 941; RADAR #4) · `AUHWQB64AK4` el que paga la cuenta de todos, chat con sticker (r 263; confirma nuestra tanda fuera) · `hpnZJz3umUM` aguinaldo escondido en el pavo, dos vidas (r 432) · `bqeDf-iVC2k` recibo gigante de la cena navideña contra porciones diminutas (r 70, 12 s) · `5CONfCnO-_o` jitomate a 113 pesos (r 1.352) · `m6zGEWEFB-A` «la máquina que imprime dinero» = pirámide con una persona dentro de la caja (r 723, papercraft; apoya W53-03/H87) · `V0r-WKbVrCQ` tarifa plana de café, Lego, giro «tila ilimitada» (r 125) · `9Q7rppC6gqM` misma cena, dos precios, estantería que suma el ahorro (r 85). Nada cambia el orden del top 10: refuerzan #4 (Navidad, el reloj que salta).

### Ronda de tarde 25 dic 2026 (WebSearch, solo lo público; Gemini 3.x flash, vídeo visto entero)
- **Carruseles:** Navidad: la búsqueda pública no da ningún carrusel viral de finanzas concreto de diciembre (solo fichas de HypeAuditor de cuentas grandes, sin el post, y guías de marketing). El único patrón nuevo, de un blog de marketing (Luzzi Digital, opinión, sin datos): **la estructura pesa más que el diseño** («un carrusel feo con buena estructura viraliza; uno bonito con mala estructura no pasa de 1.000 de alcance»). No cambia lo que ya teníamos: portada con cifra + pérdida, lámina 2 que paga la promesa, 7–10 láminas, cierre pensado para guardados.
- **Tema del día:** el Gordo de Navidad de la Lotería Nacional de México (24 dic): 204 M de pesos de premio mayor (N+, El Comercio). **Sin exprés:** lotería en MATAR (W51-13) y «Secreto millonario» (final hoy) ya tuvo el suyo (W51-14). Cifra guardada para La Calcu/H91: 204 M ≈ 1.774 años de salario mínimo de 2026.
- **Creadores (14 días, español):** `6r-GNLkoWew` «Tu quincena» r 389, 13 s: euforia del día de pago → saldo a $3 en el s 8 (el HUD de saldo que baja, en corto) · `LVgbNm_dxJU` el Gordo y Hacienda r 614 con 2 subs: **segundo gancho «quédate, que si lo juegas a medias la cuenta cambia»** (sirve para cualquier calculadora) · `kgDNQkFT8y8` la bañera del pago mínimo vaciada con cuchara mientras el grifo corre, el personaje envejece (s 45) r 59 · `yZrznianudE` la bici y el reloj vendido, 44,6 mil, wow = un detalle que falta (la muñeca sin reloj), CTA «mándaselo a tu padre» · `HrORkwZwQRQ` promesa de pareja rota con el regalo (r 129) · `127kvhIx_Jg` «Enero 2027: la tarjeta no perdona» r 83: **la cuesta de enero ya se busca y nadie la ha hecho grande** (8 candidatos en 14 días, todos de cuentas pequeñas) · `oc9P0wOxxAM` «cómo cobrarle a tu amigo que…» tutorial falso con tono autoritario, CTA «etiqueta a ese amigo que te debe» (r 61; tiene vídeo espejo «cómo no pagarle») · `2ri9hH4s-jo` «si todos fuéramos millonarios» troceado en capítulos con **sello «DÍA 2»** sobre mapa isométrico (r 109; H91 hecho serie: 4 Shorts en 3 días).
- **Carruseles (26 dic, tarde):** sin casos nuevos con cifras públicas. Guías de 2026 (Luzzi Digital, Adaptly) coinciden en: portada que contradice una creencia o enfrenta dos opciones, una idea por lámina, CTA de guardar al final; umbrales citados de «carrusel viral» ≥7 % de guardados y ≥4 % de compartidos (sin fuente primaria: úsalo como referencia, no como dato). No cambia nuestra estructura.

### Carruseles · ronda de tarde, 27 dic 2026
- WebSearch («viral Instagram carousel personal finance December 2026»): **ningún carrusel concreto de finanzas con cifras públicas**; solo guías de marketing (upgrow, dev.to, Visme) que repiten «los carruseles dan ~3× la interacción de una imagen y 1,4× el alcance de un reel» (Later/Hootsuite, sin verificar) y que los más guardados son los de «ingresos pasivos» (sin fuente). Nada nuevo de estructura: sigue valiendo lo de arriba. Pista de tema para una portada: «moneymaxxing» (Fast Company), sin formato ni cifras.

### Carruseles · ronda de tarde, 28 dic 2026
- WebSearch («viral Instagram finance carousel December 2026», «carrusel Instagram finanzas viral guardados 2026»): **ningún carrusel concreto de finanzas con cifras públicas**; solo guías (Luzzi Digital, Upgrow, dev.to, Puro Marketing, Marketing Directo citando el estudio de Metricool de 2026). Repiten lo ya anotado: portada con lista numerada y giro en el último ítem, guardados por encima del like, carrusel con ~9× más guardados que una foto. Una cifra nueva y débil (un solo ponente): «viral» desde ~7 % de guardados y ~4 % de compartidos. No cambia nuestra estructura.
- **Tema del día:** Moderna, la acción que más sube del S&P 500 en 2026 (+745 % al 22 dic) → exprés W53-14 («mismo dinero, dos amigos, uno vendió al doblar»).
- **Creadores (14 días; 4 consultas: cómo gana dinero una empresa, «por qué es tan caro», mismo sueldo dos personas; 8 vistos por Gemini, 5 virales con ficha):** cajero entre bancos (JrzDV8iS8-U, r 324), buffet ilimitado (NpaQ3FbAa8I, r 249), cómo gana el banco (M1aViONT-tk, 213 mil en 1 día), trigo y harina (89h_merlQV0, r 35, ruso), «por esto el lightstick es tan caro» (_0z2BewDZeQ, 705 mil en 21 s). Vistos sin ficha por no ser virales según la regla (r < 5 y < 500 mil): Laika (A64t_9VbSFo), dilema dormir/despierto (hx1NpM6S_nI, 378 mil, r 3,7), golf (5zpJWHYb3bM).

### Carruseles · ronda de tarde, 29 dic 2026
- WebSearch («viral Instagram finance carousel December 2026», «instagram carousel went viral personal finance creator saves»): **otra vez ningún carrusel concreto de finanzas con cifras públicas**; solo guías (dev.to, Upgrow, InstantDM) que repiten «los guardados son la señal que más pesa» y un caso anónimo de 17,5 M de vistas sin decir qué contenía. Nada que cambie nuestra estructura. Cuatro rondas seguidas sin dato: **se deja de buscar carruseles por WebSearch hasta que haya una fuente nueva**; se ven en el Mac («mira las ideas»).
- **Tema del día:** «The Great Lock In» (reto viral de ordenar el dinero que termina el 31 dic) → sin vídeo de ACTUALIDAD (cupo ocupado por W53-14; pasa al banco de temas de enero).
- **Creadores (14 días; 8 consultas en inglés, español, portugués, francés y alemán: «por qué es tan caro», «cómo gana dinero», historia de empresa, bolsa, experimento de psicología del dinero; 8 vistos por Gemini):** madre de O'Leary que escondió su fortuna (JOCFmEDy1wo, r 831), inventor del cubículo (SMj3L9vT0vs, r 1.315), Buffett llama a un banco (YU-l9mHFHbw, r 59), periódico del año que viene (x4T6qUT2NRg, r 172), hermanos Dodge (Jw5zNsppGpw, r 123, 2:52), Cybertruck (JSGYyU6H-tw, r 72), mayor empresa de cada estado (i24d9FJPEqs, r 595, ficha incompleta) y el contraste SIP (QGLFKlZmNZs, r 3,6). Además, 2 fichas de Gemini de candidatos viejos fuera de tema (89DKdNzOvNw, Qh3SpHTgR28). Gemini va lento (503 en cadena, ~3 min por vídeo) pero funciona: no hizo falta plan B.

### Carruseles · ronda de tarde, 30 dic 2026
- WebSearch («Instagram carousel finance viral case study saves 2026 new data»): **sin fuente nueva**: las mismas guías (dev.to, Upgrow, InstantDM, eMarketer citando el estudio de Metricool ya anotado). Sigue en pie lo del 29: no se busca más por WebSearch; se ven en el Mac («mira las ideas»).
- **Tema del día:** el balance del año: con datos al 22 dic, **10.000 $ el 1 ene en el S&P 500 → ~10.690 $; en oro → ~8.357 $; en bitcoin → ~5.483 $** (S&P +6,9 %, oro −16,4 %, bitcoin −45,2 %; tabla de Charlie Bilello citada por Clark.com; cifras sin el cierre del 31 dic, se confirman antes de usar). Mecanismo «el que mira tiene que elegir y se equivoca» (casi todos dirían oro o bitcoin tras 2025). **Sin vídeo de ACTUALIDAD:** GUIA.md dice ARRANQUE (la noche de ChatGPT es para «La herencia»). Al banco de temas de enero: «Hace un año te daban 10.000 $: ¿S&P, oro o bitcoin?» (básico con Alain, con la cifra del cierre).
- **Creadores (14 días; 8 consultas: «¿qué harías? parte 2», «would you accept… part 2», «choose A or B money story», «cómo gana dinero», fondos indexados, «por qué es tan caro»; 8 vistos por Gemini, 8 de 8):**
  - **Historias por partes con dilema (4):** «Wedding or House? · Episode 1» (`kUJBKZWI38s`, r 339, 14 s, sin voz: los dos tienen 30 K$, suman la boda en pantalla y se pasan a 33 K$ en el s 7,5; cierra con «¿boda o casa?») · «¿Tu mejor amigo o el doble de dinero? PARTE 2» (`qFQFvYWolo8`, Última Decisión, r 41: abre en el clímax, A y B con **barras de estadísticas** de cada camino en el s 42, «vota para decidir el futuro») · «¿Dejarías a tu mejor amigo por 10 millones?» (`cV-Au9zpAYA`, Datocadabra, 8,4 mil, r 34: la oferta **sube de 1 M a 5 M y 10 M**, contra sus deudas; giro en el s 57: «le ofrecí lo mismo a tu amigo hace una hora»; CTA «mándaselo a tu mejor amigo») · «Dinero por mentiras · Parte 1» (`Wy7H9B6OdLQ`, r 45, 2:09: una app te paga 1.000 $ por cada mentira que te dicen; el saldo sube con cada personaje; cierra con **A, B o C** para la parte 2).
  - **Cuánta gente vuelve a la parte 2 (dato nuevo, API de YouTube):** en **Última Decisión** (canal nuevo, 15 vídeos del 26 al 29 dic) la parte 1, la 2 y la 3 sacan **lo mismo: 1.100–1.450 cada una** (p. ej., «Tu mejor amigo o el doble» parte 2: 1.445). En YouTube cada parte se reparte como un Short nuevo: **la vista de la parte 2 no mide quién vuelve, mide si la parte 2 se entiende sola.** Ojo también con el «suelo» de ~1.200–1.400: Inspectora Tarde y Última Decisión lo dan en casi todo, incluso en vídeos sin un solo comentario: **es el lote de prueba de YouTube, no éxito.** Para H107 vale más el % en Instagram (que sí manda de la parte 1 a la 2) que la cifra de YouTube.
  - **«¿Aceptarías…?» con cifra en euros:** «¿Aceptarías 100.000 € si tu mejor amigo recibe el doble?» (`ZsNsMc5XiOg`, Fuera de Lógica, **33,7 mil**, 5 dic; sin ficha) frente a la misma premisa en otro canal, 33 vistas: **gana la versión con cifra y amigo en el título, en pregunta directa.** El dilema «tú ganas, el otro gana el doble» (envidia contra dinero) sirve para una historia.
  - **Explicar dinero y que se guarde (4):** «900 ventas contra 90: ¿quién ganó más?» (`aX2FlWWQB8Q`, 33,6 mil, **r 501**, 9 s: pantalla partida con **dos contadores** que corren; el de 900 cierra agotado y el de 90 gana más; sin voz) · «Una comisión pequeña se come 66.000 $» (`CkaUMs0ys90`, r 31, 33 s: «2 fondos, el mismo índice» en el s 2; la diferencia a 30 años se ve como **dos coches**) · «Otis casi no gana vendiendo ascensores» (`0C_LNFU7ipA`, r 203, 51 s: el 91 % del beneficio es mantenimiento, barra verde contra roja en el s 11; documento oficial con la cifra resaltada como prueba) · «DoorDash gana mientras el restaurante pierde» (`4nJsKcyeY0s`, r 44, 22 s: el cliente paga 30,59 $, el local recibe 15 $ y acaba en **−1 $ en rojo** en el s 9; diálogo entre dos personajes y «¿irías tú a recogerlo?»).
  - **Para ALIGN:** (1) en la historia, **la oferta que sube** (1 M → 5 M → 10 M) es la pista que llega cada pocos segundos y el giro «al otro le ofrecieron lo mismo» es un final de parte; (2) en el básico, **«mismo X, dos resultados»** con dos contadores a la vez (900/90, dos fondos del mismo índice) es el molde más corto que se guarda; (3) **el recibo partido** (pagas 30,59, al local le llegan 15) es una cifra que el que mira tiene en la mano.

### Ronda de tarde 31 dic 2026 (WebSearch, solo lo público; 8 fichas, las 8 de Gemini)
*Fuentes de carruseles: dev.to (plantillas), Upgrow, Kontentino («el guardado es el nuevo like»), Adaptlypost. Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura. Repiten que el guardado pesa más que el like y que una portada floja hunde el resto; las cifras (3× engagement, 1,4× alcance frente al reel) vienen de blogs que venden plantillas y chocan con el estudio de Metricool (12 dic): sin verificar, no cambian nada.
- **Historias por partes con dilema (4):**
  - «The Inheritance, Part 1» (`TWZHjEtSYZY`, Buck E. Explains, 19 subs, **r 71**, 79 s): el notario reparte 100.000 $ a cada nieto con una regla (quien tenga más en 10 años se queda la casa); tres perfiles y un **segundo sobre en la caja fuerte** en el s 64 («uno de ellos va a odiar esto») como corte. Es nuestra «La herencia» desde fuera: el documento nuevo que aparece al final es la pista que trae a la parte 2.
  - «¿Olvidarías a alguien que quieres por 50 M$?» (`oc7n8llYmdE`, 6 subs, **r 675**, 42 s): **marcador fijo arriba** («LA OFERTA: 50.000.000 $» · «LAS PUERTAS SE CIERRAN EN 00:35») que cuenta hacia atrás todo el vídeo; 2,6 s por plano; la revelación (era tu hermana) en el s 31 y el A/B con el reloj a cero.
  - «Boleto de 5 millones en la basura — Parte 1» (`JI4eLMeLv8I`, ¿Qué harías tú?, r 12, 73 s, español): solo 6 planos; las pistas son **personas que entran una tras otra** con un interés distinto en el dinero (el cómplice que propone repartir, el dueño que llora porque pierde la casa mañana).
  - «Pides un café y te cobran toda la semana · Parte 1» (`qwMBJi60UwE`, 26 subs, r 52, español): **un papel que se lee en pantalla y adelanta lo que va a pasar** (el ticket kilométrico que ya cobraba el chicle que te ofrecen en el s 33).
  - **Dónde cortan:** las cuatro, justo después de la revelación (entre el 75 % y el 85 % del vídeo) y con A/B en pantalla. **Vuelta a la parte 2: sin dato** (ninguna tiene aún parte 2 con edad).
- **Explicar dinero y que se guarde (4):**
  - «¿La leche o la vaca?» (`epuBoPv5DHI`, Pocket Economics, 4 subs, **r 308**, 44 s): consumo frente a activo con dos personas y un **contador de días**; en el día 50 se cruzan; eliges antes de que acabe el contador. Sin una palabra técnica.
  - «¿Por qué el perrito de Costco sigue a 1,50 $?» (`P0qUMxJPEqE`, 24 subs, r 61, 80 s): metáfora literal (el perrito es el cebo; sales con un kayak y una tele). RADAR #2.
  - «Los mismos 100.000 $, cinco casas» (`tvwnGJw8jKY`, r 7,9, 5,9 mil): un **bloque de dinero que viaja** de casa en casa; el riesgo llega como **cambio de tiempo** (tormenta, el dinero tras barrotes, s 45); tarjeta final «guárdalo».
  - «La lógica del presupuesto de cada empresa» (`TQZidMqECOI`, 37,7 mil, 9 s): diálogo de dos frases y remate (20.000 $ al consultor que dice lo mismo que el obrero). RADAR #5.
- **Para ALIGN (técnicas, «Por implementar»):** (1) **marcador fijo de oferta y reloj** en las partes de historia (ya en 3 fichas: `oc7n8llYmdE`, Theo & Bloop `yY9X2Pwi4Vs`, Última Decisión `cV-Au9zpAYA`) → pasa a técnica; (2) **el riesgo como cambio de luz en el set** (noche, lluvia) en vez de una gráfica, encaja con el escenario 3D; (3) **el documento que se lee y adelanta la pista** (testamento, contrato, ticket).

### Ronda nocturna 1 ene 2027 (25 fichas: 18 de Gemini, 7 de Claude con hoja de fotogramas; Gemini salió con 429 en la 19)
- **Canales pequeños revisados (36, `datos/canales-2027-01-01.txt`):** MoneyTalk 18 de 18 (mediana **30,7 mil**, 17–26 s) · MapMania 19 de 20 · Mapa de lo Increíble 19 de 20 · DECIDES EL FINAL 11 de 12 · Pokat 17 de 20 · Money Orbit 17 de 20 · MythPop 15 de 20 · Copper Explains 13 de 20. **Lo común:** molde fijo, una sola idea y un título que te corrige o te pone delante de una elección; en las series, un subtítulo nuevo por parte («La caja empezó a respirar», «Sé dónde vives»).
- **La herencia está saturada en español este mes:** 6 «Parte 1» de herencias en 30 días. Las que son drama familiar con condición o trampa: 1,3–1,8 mil. **La que la cuenta como lección de finanzas** («Herencia de 20.000 $: ¿pagas deudas o inviertes?», finamina.school, `mgyuPzmc1Bo`): **30 vistas.** Tensión primero, lección después (GUIA).
- **Dónde cortan las series:** en la revelación (el 75–85 % del vídeo) y con A/B en pantalla; DECIDES EL FINAL corta sin votar en la parte 2, con la amenaza nueva en el título.
- **Cómo hacen que un tema seco se comparta:** (1) frase-título que te corrige (MoneyTalk, MythPop); (2) la paradoja de lo barato (seguros que pagan y ganan por el *float*, `-hBvyqze9Uo`, r 303; la hamburguesa de 1 $ que pierde 0,13 por la comisión de la tarjeta, `CnsuSEP-Aok`, r 424); (3) la cifra convertida en cosa contable (10 manzanas y 10 billetes → 20 billetes, `agdhcnfP8iI`, r 93; dos monedas que lloran, `CKACGjehtdI`).

### Ronda de tarde 1 ene 2027 (WebSearch, solo lo público; 8 fichas: 1 de Gemini, 7 de Claude con hoja de fotogramas)
*Fuentes de carruseles: Upgrow, dev.to (plantillas), FluxNote, Kiplinger. Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura (otra vez blogs que venden plantillas; «el guardado manda» sin método). Pista de tema para enero: el reto «No Buy» / «Low Buy» (Kiplinger, Cape Times) como portada de carrusel o básico.
- **Historias por partes con dilema (4):**
  - «¿Aceptarías TODO PAGADO con esta condición?» (`-iddXF-cv1Q`, ¿Qué pasaría si…? animado, 803 subs, **22,8 mil**, 34 s): la tarjeta en tus manos (POV); cada compra (un celular nuevo, con rayos de luz) alterna con **el mismo plano de tu padre en la puerta, «UNA HORA TARDE»**, cada vez más cansado; cierras rompiendo la tarjeta con tus manos. El mismo canal repite el molde («sueldo de por vida con esta condición», 10,9 mil).
  - «I Took The $1,000,000… Big Mistake (Part 2)» (`VJSS-i_Ilos`, 13 subs, r 96, 73 s): la parte 2 abre con **la decisión ya tomada** y una **barra de días fija arriba** (DAY 1 → DAY 9); sello «FIRED» que cae sobre «THE BIG PLAN»; giro: el dinero te hace oír lo que piensan los demás (bocadillo de pensamiento contra el de voz).
  - «La Torre Eiffel iba a ser desmontada. ¿Qué harías? (Parte 1)» (`aX8Gn8CFA3c`, 23 subs, r 60, 32 s): tarjetas A/B desde el s 1 y **«Comenta A o B · respuesta en la parte 2»** fijo abajo; el dato que aprieta (permiso por solo 20 años) en un círculo. Solo tipografía: tomamos la promesa, no la imagen.
  - «He Begged for Everyone's Snow» (`XO-LtSSjfRY`, Vault Stake, 13 subs, **18,4 mil, r 1.414**, 50 s; **Gemini, calidad 8**): hace lo contrario que todos; a los 10 s se gasta sus ahorros en un descampado; wow en el s 36: cobra 50 $ a los camiones por tirar la nieve y luego 20 $ la entrada a los mismos que se reían. 18 cortes (2,7 s por plano), escenario 3D nevado con letreros físicos, caja registradora en cada hito de dinero.
  - **Dónde cortan / vuelta a la parte 2:** sin dato nuevo (ninguna parte 2 con edad suficiente y la de LoreLab no enseña la parte 1).
- **Explicar dinero y que se guarde (4):**
  - «How Movie Theaters Actually Make Money» (`ex35vmTFah0`, 7 subs, r 245, 38 s): te corrige («¿crees que ganan con la entrada?»); el estudio se lleva más del 60 % y el cine gana con **las palomitas: mismo maíz, 0,50 $ en casa contra 9 $** (dos objetos con etiqueta frente a frente).
  - «He Buys His Own Pizza and Makes Money Every Time» (`WbVWNNoDjX8`, r 127, 39 s, 3D): la app vende su pizza más barata de lo que le paga; él compra 10 y gana +240 $ con **cifra verde que suma arriba**; remate cenital: la caja vacía. Cierra con «¿habrías parado en diez?».
  - «¿Qué es una burbuja? Explicado con tacos» (`UDxyfypNsiI`, 5 subs, r 368, 49 s): un puesto que gana 10.000 $ al mes y **personas con carteles que pujan** (200 mil → 500 mil → un millón) hasta que nadie paga más. Es concepto explicado (bloqueado en ERRORES), pero se salva porque hay personas y una cifra que sube.
  - «Who Actually Makes Money From LUXURY Brand?» (`CSW0DThkHX0`, r 113, 62 s): el dinero de un bolso de 5.000 $ **cae como moneda de un piso a otro** (fábrica, marca, tienda).
- **Para ALIGN (técnicas, «Por implementar»):** (1) **el plano que se repite cada vez peor** (mismo encuadre, el reloj avanza) como pista de una historia: el coste de la oferta lo paga alguien que quieres; (2) en la parte 2, **abrir con la elección ya hecha** y una barra de días fija; (3) en los básicos de «cómo gana dinero un negocio», **dos objetos con su etiqueta frente a frente** y **la cifra que suma arriba**; (4) el negocio «al revés» (cobrar por lo que otros tiran) es el molde de mayor ratio de la tarde.

### Ronda de tarde 2 ene 2027 (WebSearch, solo lo público; 6 fichas, las 6 de Gemini; 2 más, `uT4b_XiP29E` y `E_zqrceC3TU`, se pasaron de tiempo)
*Fuentes de carruseles: Upgrow, Kiplinger (balance de 2026). Sin carruseles de finanzas concretos con cifras.*
- **Carruseles:** nada nuevo en estructura (otra vez guías que venden plantillas). Se confirma enero como mes de «No Buy» y de recortar gastos (Kiplinger): portada posible «Tu mes sin compras: lo que te ahorras, lámina a lámina».
- **Historias por partes con dilema (4):**
  - «Barbarroja les ofreció dinero y volver a casa. ¿Aceptarías?» (`_j_CvuXIuVY`, Frente Histórico, 8 subs, r 220, 59 s): **la oferta en un papel que tú abres** (el dedo rompe el sello) y, a los 6–9 s, **el coste de decir que no**; monedas que caen sobre la mesa en el s 22. Ritmo lento (4,9 s por plano) y aun así retiene: la tensión la pone el documento.
  - «Todos eran millonarios… y nadie tenía qué comer (Parte 2)» (`ENmEsNkNKRo`, 42 subs, r 54): la parte 2 abre con **una oferta rechazada** (100 millones por un huevo; pide una hora de trabajo) y cierra anunciando la pregunta de la siguiente. Inflación y productividad contadas como fábula con persona que decide.
  - «¿Aceptarías 1 MILLÓN de euros por cada centímetro de altura?» (`3_1WogM2ztI`, 542 subs, **16,9 mil**, 40 s): **dos cifras fijas enfrentadas** (una sube, otra baja) y giro en el s 34: **la salida del contrato ya no está a tu alcance**.
  - «Would You Take $2,027 a Day if People Forgot You?» (`YvUCXBXJhOk`, 1 sub, 52 s): **la cifra con el número del año** en Nochevieja; el coste llega como **notificación del móvil**, una por pago. A/B y «comenta para la parte 2».
  - **Dónde cortan / vuelta a la parte 2:** sin dato nuevo (ninguna parte 1 y 2 del mismo canal con edad).
- **Explicar dinero y que se guarde (2):**
  - «Could You Bankrupt a $10 Gym by Showing Up?» (`RWpqfUPzSRg`, 1 sub, 43 s, calidad 9): te presenta como el cliente ideal que es la pesadilla del negocio; **un tubo que pasa monedas del sofá del que no va a la cinta del que sí** (s 26). RADAR #2. Enero es el mes del gimnasio.
  - «Same Salary, Different Result» (`k3TSwFSCymE`, 1 sub, 52 s): dos personas, mismo sueldo; **la diferencia es solo el orden** (gastar primero o pagarse primero). Mecanismo que ya funcionó aquí (Ana y Pablo 1.209).
- **Para ALIGN (técnicas, «Por implementar»):** (1) **el coste de decir que no, a los 6–9 s** de una historia (la condición y su castigo, juntos); (2) **la salida que se aleja**: el papel para echarse atrás que plano a plano queda más lejos en la mesa (objeto, no panel); (3) el coste que llega **como notificación en el móvil que vibra**; (4) básicos de enero: «¿quién te paga el gimnasio?» y «mismo sueldo, otro orden de sobres».
- **Aviso:** 4 de las 6 son de canales de 1–8 suscriptores con ~1.100–1.800 vistas: puede ser el lote de prueba de YouTube, no éxito (ver 30 dic). No entra nada nuevo en el top 10 del RADAR.
