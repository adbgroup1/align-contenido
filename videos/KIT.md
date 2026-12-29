# Kit de animación v2 — manual de piezas

*Todo vídeo nuevo se monta con `src/kit.tsx`. Ejemplo completo: `src/videos/W47-02-v2.tsx`.*

*Serie del Tribunal de los Gastos: `Sala`, `Buho` (Fiscal Búho) y `Mazo` se exportan desde `src/videos/W49-04.tsx` (los usa W49-30).*

## Cómo funciona un vídeo

1. **La voz manda.** Hay un archivo de audio por cada escena y la escena dura lo que dura su frase, más
   una pausa mínima que `voz.mjs` apunta en `voz.json` («aire»). Si una escena necesita más tiempo (wow, CTA, cierre), se añade en `EXTRA_<ID>`.
2. **Los subtítulos salen solos** de los tiempos de cada palabra: de 3 en 3, en mayúsculas, y la palabra
   que suena en dorado.
3. **La música** suena baja todo el vídeo y baja más cuando habla la voz (atenuación automática).
4. **Cada escena** entra con zoom, desenfoque, destello y whoosh, y la cámara empuja despacio.

## Archivos

| Ruta | Qué es |
|---|---|
| `public/voz/<ID>/guion.json` | Frases de la voz, una por escena (lo escribe producción) |
| `public/voz/<ID>/voz.json` y `*.mp3` | Audio y tiempos por palabra (lo genera `scripts/voz.mjs`) |
| `public/musica/` | Pistas de fondo. Licencias en `LICENCIAS.md` |
| `public/sfx/` | Efectos de sonido sintetizados (`scripts/sfx.mjs`) |

### `guion.json`

```json
{ "escenas": [
  { "id": "hook", "texto": "Mismos cien euros al mes. Diez años de diferencia." },
  { "id": "wow",  "texto": "Lucía llega a casi doscientos mil euros." }
] }
```

- El `id` de cada escena es el que usa `ESCENAS` en el `.tsx`.
- **Los números van en letra.**
- Frases cortas, de 1 a 3 segundos. Una idea por escena.

### Comandos

Después de renderizar, **siempre** `bash scripts/reparar-fotogramas.sh <ID> ../media/<semana>/<ID>.mp4`: en la nube
Chromium a veces saca fotogramas «en mosaico» (sobre todo si hay otro render o `still` a la vez: renderiza de uno en
uno) y algunas voces dejan el vídeo a -18/-20 LUFS. El script rehace esos fotogramas y normaliza el audio a -14 LUFS.
**Ojo (26 nov):** el fallo también puede borrar **un solo elemento** unos fotogramas sueltos (en W49-20 parpadeaba una caja con
`drop-shadow`), y eso el script no lo detecta. Mira una tira de fotogramas seguidos de cada escena; si algo parpadea,
renderiza ese tramo con `--frames=<a>-<b> --concurrency=1` y sustituye esos fotogramas (o el vídeo entero con `--concurrency=2`).
Efectos extra propios (trompetas, bombo, sirena, cumbia, pitido, rebobinado, acorde, claxon; grillos para el silencio incómodo, W50-06): `bash scripts/sfx-extra.sh`
→ `public/sfx/extra/`. La clave de ElevenLabs no tiene permiso de efectos de sonido (26 nov).

```
node scripts/voz.mjs <ID>          # voz definitiva (ElevenLabs; ELEVENLABS_API_KEY y ELEVENLABS_VOICE_ID)
node scripts/voz.mjs <ID> --say    # voz provisional de macOS, solo para probar en local
node scripts/sfx.mjs               # regenera los efectos (no hace falta: ya están en el repo)
```

## Piezas

| Pieza | Para qué |
|---|---|
| `Montaje` | Monta el vídeo entero: escenas, voz, subtítulos y música. Recibe `videoId`, `voz`, `escenas`, `pista` y `extra` |
| `Escena` | Envoltorio de cada escena: fondo vivo, cámara, entrada con zoom y desenfoque, y whoosh. `fondo` = `noche`, `azul` o `claro`; `sacudidas=[s]` hace temblar la cámara en ese segundo; `sinEntrada` para el hook; `sonidoEntrada` = `whoosh`, `impacto`, `swoosh` o `null` |
| `Zona` | Caja de contenido que respeta la zona segura y deja sitio a los subtítulos |
| `Palabras` | Texto que entra palabra a palabra con muelle y desenfoque. `**así**` resalta en color; `marcador` pinta un rotulador detrás |
| `Cifra` | Contador grande con brillo, golpe al llegar y ticks de sonido |
| `Cristal` | Tarjeta de cristal con borde de color que entra desde la izquierda, la derecha, abajo o con zoom |
| `Pildora` | Etiqueta (p. ej., «Ejemplo hipotético · 6 % anual») |
| `CtaCrecer` | Escena de CTA de crecimiento (`GUIA.md`): `tipo` = `compartir`, `guardar`, `comentar` o `seguir`; `boton` = texto grande («MÁNDASELO», «GUÁRDALO», «¿12 o 14?»); `linea` = frase debajo. Añade sola «Síguenos para más». Ponla en la escena `cta` con `subtitulosClaros: true` |
| `Chispas` | Explosión de partículas en el momento wow (`en` = segundo) |
| `Sfx` | Efecto de sonido en un segundo concreto |
| `Subtitulos` | Ya lo pone `Montaje`; `subtitulos: false` en una escena lo quita (p. ej., en el cierre con marca) |

## Efectos de sonido

| Archivo | Cuándo | Volumen |
|---|---|---|
| `whoosh` | Cambio de escena (automático) | 0,28 |
| `impacto` | Hook y revelaciones fuertes | 0,5 |
| `pop` | Aparece un elemento, una tarjeta o un sello | 0,4 |
| `tick` | Contadores (automático en `Cifra`) | 0,12 |
| `riser` | 1,5 s antes del wow | 0,35 |
| `ding` | La cifra final, el wow | 0,4 |
| `click` | El botón del CTA | 0,4 |
| `swoosh` | Entrada rápida de un texto | 0,25 |

**Como mucho 1 efecto por segundo**, aparte de los ticks: si suena todo, no destaca nada.

**Efectos nuevos, reales (6 dic):** los 8 de arriba están sintetizados en código. Cuando un guion pida un sonido
con carácter (caja registradora, moneda, abucheo, risas grabadas, platillo de chiste, puerta, móvil vibrando…),
búscalo en Openverse y bájalo de Freesound. Los dos dominios ya están permitidos en la nube; probado el 6 dic.
1. `curl -s 'https://api.openverse.org/v1/audio/?q=cash+register&license=cc0&page_size=5'`: solo `cc0`. CC BY
   solo si de verdad no hay otro, y entonces apúntalo en `public/musica/LICENCIAS.md`.
2. `curl -sL -o public/sfx/<nombre>.mp3 "<url>"`: las `url` son de `cdn.freesound.org` (MP3 de 128 kbps).
3. Apunta en `public/sfx/FUENTES.md` el nombre, el título, el autor, la licencia y el enlace (`foreign_landing_url`).
4. Recórtalo con ffmpeg si sobra silencio y úsalo con `<Audio>` como los demás. Nada de canciones: la música
   sigue siendo la de `public/musica/` (Jamendo tiene subidas de canciones comerciales de otros y no está permitido).

## Reglas visuales

- Fondo siempre vivo (`Escena` ya lo pone), nunca un color plano.
- **Cada escena tiene movimiento propio:** algo crece, cuenta, entra o cambia. Un texto quieto no es una
  escena.
- El texto de pantalla resume; los subtítulos cuentan. No repitas la frase entera en los dos sitios
  cuando haya un gráfico: deja el gráfico y una etiqueta corta.
- Colores solo de `brand.ts`. Lucía/Marcos u opciones A/B: `accent` frente a `gold`.
- El contenido cabe entre y=250 e y=1260; los subtítulos van encima de y=1440.

## Dibujos en código (método «dibujo + kit»)

*Pista de la `GUIA.md`, «Humor, personajes y cierre». Va en las escenas `DIBUJO:` del guion y
en las `IMAGEN:` que Producción decida dibujar.*

- **Qué es:** ilustración plana en SVG dentro del propio `.tsx`, animada con `useSpring`, `interpolate` y
  `ease`. No hace falta red, ni clave, ni que Andrés haga nada: sale entera en la nube.
- **Estilo ALIGN:** formas redondeadas y simples, 2 o 3 colores de `brand.ts` por dibujo y un color de acento,
  sombras suaves en lugar de contornos negros, y fondo `Fondo` del kit.
- **Siempre con movimiento:** algo entra con muelle, algo cambia de estado (se llena, crece, se vacía) y hay
  un gesto pequeño en bucle (respirar, parpadear, balancearse). Un dibujo quieto es peor que una foto.
- **Personajes:** cabeza y cuerpo con formas básicas, ojos que parpadean, boca que cambia con la emoción
  (contento, sorprendido, preocupado). Nunca personas reconocibles ni marcas.
- **Personajes ya hechos:** usa `Personaje`, `Escenario`, `Bocadillo` y `Rotulo` de `kit.tsx` (sección
  «Personajes y escenarios», más abajo) antes de dibujar uno nuevo.
- **Reutiliza:** si un dibujo sirve para otros vídeos (un personaje, una hucha, una cartera), muévelo a
  `src/dibujos.tsx`, con sus props (color, estado, emoción), y apúntalo en la tabla de «Piezas».
- **Míralo antes de dar el vídeo por bueno:** saca un `remotion still` de cada escena dibujada. Si parece
  casero o de presentación de clase, simplifícalo o cambia la escena a cifras y texto del kit.

## Imágenes generadas (método «imágenes + kit»)

*Probado el 15 nov 2026 con «El colchón». Ejemplo completo: `src/videos/EJ-colchon.tsx`.*

Para escenas que piden un objeto o una situación concreta (una hucha, una casa bajo la lluvia, una
planta que brota) se genera **una imagen fija por escena** y el kit le da el movimiento: zoom lento,
partículas, texto cinético, voz, subtítulos y música. **No se usan modelos de vídeo**: son caros, lentos y
no caben en la nube.

### Cuándo usarlo

- Úsalo cuando la escena gana con un objeto real y reconocible, con textura y ambiente, y no tiene que
  cambiar mucho. Si tiene que moverse o transformarse (un tarro que se llena), suele quedar mejor dibujado
  en código (ver «Dibujos en código»).
- Para cifras, comparaciones y gráficos, el kit sin imágenes sigue siendo mejor (`Cifra`, `Cristal`, barras,
  curvas).
- Lo normal es mezclar las dos cosas: 2–4 escenas con imagen y el resto con piezas del kit. El CTA va siempre
  sin imagen (`fondo="claro"`).

### Paso a paso

1. **Encargos:** en `public/img/<ID>/imagenes.json` (formato en la cabecera de `scripts/imagenes.mjs`).
   - **`estilo`:** el mismo bloque para todo el vídeo. Base de ALIGN: «Clean minimal 3D render, soft
     studio lighting, deep navy blue background (#0F172A), cobalt blue (#1D4ED8) and pale periwinkle
     (#C7D7FE) accents, subtle glossy materials, shallow depth of field.»
   - **Un `prompt` por imagen, en inglés:** describe el objeto y lo que pasa, no la composición. El script
     añade solo la regla de composición (objeto en la franja central, arriba y abajo libres) y el «sin texto».
   - **Mismo objeto en varias escenas:** pon `"ref": "<id de la primera>"` y escribe «the same jar…».
2. **Generar:** `node scripts/imagenes.mjs <ID>`.
   - Por defecto usa Gemini (`GEMINI_API_KEY`, ya está en la nube); con `--openai` usa OpenAI.
   - Con `--plan`, revisa los encargos sin gastar nada.
   - Las imágenes que ya existen no se rehacen: para repetir una, `--solo <id> --forzar`.
   - Salen un `.png` (referencia, no se sube) y un `.jpg` de ~200 KB, que es el que usa el vídeo.
3. **Revisarlas antes de montar.** Mira cada `.jpg`. La revisión oficial es el «Paso 0» de
   `align-investigacion`, que deja el veredicto en `revision.json`.
   - **Rehaz la imagen (como mucho 2 veces) si:**
     - sale texto o algún logo;
     - el objeto cambia entre escenas;
     - está fuera de la franja central;
     - tiene manos o caras raras.
4. **Montar:** en cada escena, `<Foto src="img/<ID>/<id>.jpg" />` es el **primer hijo** de `<Escena>`, y
   después va el texto en una `Zona` con `top={250} bottom={1050} justify="flex-start"`.
5. Voz, música, render y control de calidad: igual que cualquier vídeo del kit.

### Piezas

| Pieza | Para qué |
|---|---|
| `Foto` | Imagen a pantalla completa con zoom lento y oscurecido arriba (texto) y abajo (subtítulos). `zoom=[inicio, fin]`, `subir` = px que sube durante la escena, `sombra` = 0–1 |
| `Lluvia` | Gotas animadas por encima de una `Foto` (imprevistos, problemas, «tormenta») |

### Reglas de imagen

- **Una idea por imagen.** Fondo oscuro y limpio; nada de escenas recargadas.
- **Movimiento siempre:** alterna acercar (`zoom=[1, 1.15]`) y alejar (`[1.15, 1]`) entre escenas
  seguidas. Añade una partícula o un `Sfx` donde pase algo.
- **Nada de personas reconocibles, marcas, billetes reales ni logotipos.** Monedas genéricas, sí.
- **Las cifras nunca van dentro de la imagen:** van en `Cifra` o en `Palabras`, para poder comprobarlas.

### Sin API (a mano, desde ChatGPT web)

**Es el método actual (16 nov 2026):** lo hace Claude en local con Andrés delante; pasos en la skill
`align-imagenes`. Andrés o Claude en local pueden generarlas en chatgpt.com, en **un solo chat** (así el
tarro sale igual en todas), con los mismos textos de `imagenes.json`.
- Guárdalas como `public/img/<ID>/<id>.png` y conviértelas a `.jpg` con
  `ffmpeg -i x.png -q:v 3 x.jpg` (en Mac: `sips -s format jpeg x.png --out x.jpg`).
- El script verá que ya existen y no las rehará.

## Estilos: que ningún vídeo se parezca al anterior

Un **estilo** es la piel entera del vídeo: fondo, tipografía, subtítulos, sonido y forma de cerrar. Están en
`src/estilos/` (se importan desde `"../estilos"`). Catálogo y fichas de diseño de todos, también los que faltan:
`investigacion/ESTILOS.md`. **Si un guion pide un estilo que no está, se construye** siguiendo su ficha y se añade aquí.

| Estilo | Pieza | Para qué | Subtítulos | Ejemplo |
|---|---|---|---|---|
| `chat` | `Chat` (mensajes con `en`, tipo texto/audio/sticker/borrado/foto, `borraEn` (se borra en vivo y el ✓✓ azul brilla), reacciones, «escribiendo…») | familia, primo, tanda, oficina | `ninguno` (narrador: `caja` arriba, `subY≈1430`) | W49-25 |
| `banco` | `AppBanco` (saldo animado, movimientos, notificaciones) | a dónde se fue el sueldo, cargos pequeños, compras a plazos | `caja` | W49-27 |
| `noticiero` | `Noticiero` (EN VIVO, rótulo, cintillo; `children` en el centro) | lo cotidiano como noticia nacional | `ninguno` o `limpio` | W49-29 |
| `telenovela` | `MarcoTelenovela`, `TituloCapitulo`, `ZoomDrama` + objetos con cara | drama exagerado, series por capítulos | `limpio` | W49-26 |
| `cinetica` | `Cinetica` (palabra a palabra, fondos planos, `resalta`) | rants, listas rápidas, «matemáticas de fin de mes» | `ninguno` (ya es el texto) | W49-28 |
| `meme` | `Meme` (franja blanca con texto + reacción debajo) | «yo cuando…», reacciones | `ninguno` | — |
| `notas` | `Notas` (se escribe sola, casillas, tachones) | listas, planes, presupuestos | `ninguno` | — |
| `libreta` | `HojaLibreta`, `Manuscrito`, `Trazo`, `CirculoMano`; variante pizarrón: `Pizarron` (pizarrón verde con marco, restos de borrado y bandeja; `x`,`y`,`w`,`h`, lo de dentro con color `GIS`) | cuentas a mano, «te lo explico como a mi abuelita», rayitas de un juicio | `limpio` (`subY≈470`: `subY` es la distancia desde abajo) | W50-01 |
| `rpg` | `FondoRPG` (noche pixel, pasto en `sueloY`), `Sprite` (matriz de caracteres + paleta; `MASCOTA` normal/rie/mareo/triste con `paletaMascota(color)`, `CALAVERA`, `POCION`, `ESTRELLA`, `DISQUETE`), `BarraPixel`, `NumeroFlotante`, `CajaDialogo` (ES el subtítulo: recibe `voz.palabras` de la escena y el nombre en la pestaña), `Mosaico` (transición), `Sfx8` (moneda, golpe, nivel, menu, gameover, veneno en `sfx/extra/8bit/`), paleta `RPG`, fuentes `FR.pixel` (Press Start 2P, **sin mayúsculas acentuadas ni Ñ**: para «AÑO» o «COMISIÓN» usa `FR.vt`) y `FR.vt` (VT323) | la vida como videojuego, dos jugadores, niveles = años, guardar partida | `ninguno` (la caja de diálogo) | W50-02 |
| `documental` | `CamaraViaje` (mundo más grande que la pantalla, claves de cámara `{t,x,y,z}` con inOutCubic, sin cortes), `PersonaPlana` (cápsula + círculo, dos puntos por ojos; `bigote`, `sombrero`, `lentes`, `cuadros`, `rot` = -90 acostado, brazos en grados), `FormaPlana`, `RotuloCapitulo` (Fraunces), `NotaDoc` (fuente / «Ejemplo hipotético»), `SubtituloDoc` (Nunito en minúscula, discreto) y paleta `DOC` | cuentos y sistemas: «en este pueblo…», adónde va el dinero | `ninguno` en Montaje + `SubtituloDoc` en cada escena | W49-32 |
| `ticket` | `Ticket` (impresora térmica; `cabecera`, `lineas` con `en` local y `tipo` linea/total/grande/sep/nota, `largoExtra` para que el papel siga saliendo, `sale` para arrancarlo, `sello`) y `SelloTicket`; fuentes `FT` (Space Mono, Archivo Black) | pruebas de un juicio, «lo que de verdad cuesta», desgloses | los del vídeo (en W49-30, `karaoke`) | W49-30 |
| `split` | `Mitad` (arriba/abajo, 1080×960, recorta), `Divisor`, `ContadorMitad` (cifra grande con etiqueta y golpe) | A/B con dos personajes, el mismo decorado en las dos mitades | `karaoke` con `subY≈905` (encima de la franja) | W49-33 |
| `grafica` | `RejillaMilimetrada` (papel milimetrado oscuro), `LineaViva` (polilínea que se dibuja sola con estela y punta brillante; `relleno`, `discontinua`), `puntoEn` (dónde va la punta, para subir a alguien encima de la línea), `CifraViva` (JetBrains Mono 800), `Anotacion` (Caveat con flecha: hacen de subtítulos), `PieGrafica` (fuente / «Ejemplo hipotético», fija), `FranjasCine` y `RotuloTrailer` (Anton con zoom lento) para parodias de tráiler; paleta `GRAF`, fuente `FG.mono` | el dato es el vídeo; subidas y desplomes; tráileres | `limpio` (`subY≈440`) o las anotaciones | W49-35 |
| `ranking` | `EstiloRanking` (tabla S/A/B/C/D o la que pases en `filas`; `fichas` con `aparece`, `cae`, `fila` —`null` = se queda en la zona como CTA—, `duda` [filas que parpadean], `cambia` {aFila, en} = se arrepiente, `tapadaHasta` = «?» que tiembla; `zoom` a una fila; `encima` para personajes y cifras), `TarjetaFicha`, `FILAS_TIER`, `GEO_TIER`, fuentes `FRK` (Lilita One, Rubik). Todo en tiempo absoluto: va en `fondoFijo` | tier lists que se discuten («¿en qué tier está tu lana?»), nunca productos ni marcas | `caja` con `subY≈412` | W50-03 |
| `buscador` | `PantallaBuscador` (fondo blanco, barra de estado y pestaña genérica; `oscuro`), `BarraBusqueda` (`pasos` de tecleo con errores: `{en, texto, cps}` o `{en, borrar: n \| "todo"}`; `cps` ≥ 1000 = ya escrito en el fotograma 0; ticks de tecleo), `Sugerencias` (`tecleado` = letras en gris, el resto en negrita; `remate` la resalta; `elegir`), `ResultadoBuscador` (título azul + línea + dibujo a la derecha; `destaca`), `FragmentoDestacado` (respuesta + fuente), `ResultadosBorrosos`, `Lupa`, paleta `BUSCA`. Sin logo ni colores de ningún buscador real | lo que busca México a fin de mes, listas «1, 2, 3» con dato, autocompletado que es el chiste | `caja` (`subY≈430`: el blanco se come el `limpio`) | W50-08 |
| `collage` | `FondoCollage` (kraft con fibras y recortes de periódico), `LetrasRecortadas` (titular de nota de secuestro: fuente, fondo y giro por letra con semilla; `en` negativo = ya visible en el fotograma 0), `Recorte` (borde blanco de tijera + sombra dura; `entrada` caer/deslizar/pegar/ya, `cinta`, `papel`), `Cinta`, `TiraPapel` (ES el subtítulo: tira blanca en Space Grotesk que entra y se pega), `SelloCollage` (sello de goma con `sfx/sello.mp3`), `AvisoRecorte` (aviso legal en recorte de periódico), `useStop` (tiempo a 12 fps + temblor por recorte), `Periodico`, paleta `COLLAGE`, fuentes `FC` (DM Serif, Bebas, Archivo Black, Space Grotesk). Sonidos: `sfx/papel.mp3`, `sfx/sello.mp3` | tipos de personas, «nadie te lo dijo», opiniones con carácter, tono fanzine | `ninguno` (las `TiraPapel`) | W50-11 |
| `objetos-dibujo` | `FondoCocina` (pared crema + mantel de cuadros que oscurece abajo para los subtítulos), `Frutero` (montón de 44 frutas en cuenco con cara; `mitades` tiñe izquierda/derecha, `gafas`, `esfuerzo`), `Fruta` (`tipo` manzana/pera/naranja/limon/uva; `oro`, `podrida`), `Mano` (baja desde arriba con manga de color, `venda` en los «ojos» con nudo, `num`, lo que sostiene va en `children`), `Mosca`. Se exportan desde `src/videos/W53-11.tsx` | elegir a ciegas, una cosa contra el conjunto (acciones sueltas contra el índice) | `caja` con `subY≈430` | W53-11 |
| `blob` | lo de antes (`Personaje`, `Escenario`, `Rotulo`…) | fábulas con personaje | `karaoke` | W49-22 |

**Objetos con cara** (`objetos.tsx`): `Tarjeta`, `Aguinaldo`, `Cochinito` (retirado: no usar en vídeos nuevos), `Quincena`, `MamaMexicana` (chongo, aretes,
delantal que se quita con `delantal` 1→0 y `chancla` en la mano; la Bolsa en W50-05), `Chancla` (suelta, para lanzarla) y `Cara` (ponle cara a lo que
sea). Props: `gesto` (feliz, coqueta, sorpresa, llora, enojo, triste, malvada, neutral) y `habla` (mueve la boca).
**Ya no son personajes de serie** (28 dic): solo Alain se repite. Sirven como piezas para dibujar a alguien nuevo de esa historia, con otro
diseño y sin nombre heredado.

**Cierres** (`cierres.tsx`): `Aviso` (obligatorio, pequeño; `caja` para fondos claros o con lista), `ComentarioFijado`,
`PreguntaFinal`. La tarjeta `CtaCrecer` del kit es un cierre más, no el de siempre.

**Montaje, opciones nuevas:**
- `subtitulos="karaoke" | "caja" | "limpio" | "ninguno"` (y por escena `estiloSub`), `subY` para moverlos;
- `fondoFijo={({ inicios }) => …}` y `capa={…}`: capas continuas por debajo o por encima de las escenas, para los
  estilos de pantalla entera. Ahí el tiempo es el del vídeo entero: usa `en(inicios, "escena", s)` para colocar cosas
  «s segundos después de que empiece a hablar la escena X»;
- `pista={null}` = sin música; `nivelMusica` para subirla o bajarla. `nivelVoz` (por defecto 1) baja la voz si el vídeo pasa de -12 LUFS (W53-14: 0,78).

**Fuentes** (`F` de `comun.tsx`): `inter`, `anton`, `caveat`, `playfair`, `playfairIt`, `roboto`, `marker`, `bangers`.

### Voz con personajes (guion.json)

```json
{
 "modelo": "eleven_v3",
 "reparto": { "narrador": "narrador", "mama": "mama", "primo": "compa" },
 "escenas": [
  { "id": "hook", "texto": "Error número uno: avisar en el grupo que ya te pagaron el bono." },
  { "id": "mama", "personaje": "mama", "texto": "¡Ay, mijo! ¿Entonces ahora sí me pagas lo de la luz?" }
 ]
}
```

- El reparto apunta a roles de `voces.json` → «personajes» (los rellena `scripts/casting-voces.mjs --aplicar`) o a
  un voice_id. Sin voz fija, `voz.mjs` usa una de la rotación distinta de la del narrador.
- Las etiquetas `[…]` solo valen para Alain; a las demás voces se les quitan. Nunca salen en los subtítulos. Si v3 falla, `voz.mjs` repite con v2.
- Prueba local sin gastar créditos: `node scripts/voz.mjs <ID> --say` (voces de macOS de México, una por personaje).

### Control de variedad

`node scripts/variedad.mjs <ID> --estilo … --formato … --cierre … --pista … --tema general` antes de cada
render; `node scripts/variedad.mjs --ver` para ver lo último. Escribe `registro.json` (haz commit). Las reglas están
en la cabecera del script y en `GUIA.md`, «Cómo se decide un vídeo».

## Personajes y escenarios (fábulas e historias)

*Añadido el 19 nov 2026 («los vídeos son todos iguales»). Ejemplos: `src/videos/W48-02.tsx` (fábula) y
`src/videos/W48-03.tsx` (historia).* Todo se dibuja en SVG con los colores de `brand.ts`: no hace falta API
de imágenes. **Nunca personas reconocibles:** los personajes son figuras redondas con ojos, cejas y boca.

| Pieza | Para qué |
|---|---|
| `Personaje` | Figura tipo «judía» con brazos, piernas y cara. Respira y parpadea sola. `x`, `y` = dónde pisan los pies (usa `SUELO_Y`); `escala` (1,6 por defecto ≈ 320 px de ancho); `color`; `expresion` = `feliz`, `neutral`, `sorpresa`, `triste`, `preocupado`, `enfadado` o `pensativo`; `pose` = `quieto`, `saluda`, `brazos-arriba`, `senala`, `piensa`, `abraza` o `encoge`; `mirar` = `izq`, `der` o `frente`; `anda` mueve las piernas y bota (la `x` la animas tú); `salto` = segundo en que da un brinco; `accesorio` = `lazo`, `gorra`, `gafas`, `santa` (gorro navideño), `casco` (de obra), `sombrero` (de palma) o `corbata` (+ `colorAccesorio`); `bigote` = bigote grande; `entra` = `izq`, `der` o `abajo` con `delay`; `semilla` desfasa respiración y parpadeo entre dos personajes |
| `Escenario` | Fondo dibujado a pantalla completa, **primer hijo de `<Escena>`**. `tipo` = `campo` (cielo, sol, nubes que se mueven, colinas; `tarde` 0–1 lo lleva al atardecer), `interior` (pared cálida, ventana, cuadro, lámpara), `tienda` (estantes y mostrador) o `calle` (noche, edificios con ventanas que se encienden). Trae una franja oscura abajo para los subtítulos |
| `SUELO_Y` | 1250: la línea del suelo. Los pies van aquí, por encima de los subtítulos |
| `Bocadillo` | Bocadillo de diálogo (o de pensamiento con `piensa`) que entra con muelle. `x`, `y` = centro arriba; `colaX` mueve la punta hacia el personaje |
| `Rotulo` | Cartel corto arriba (y=250), con `**resaltado**`. Es el texto en pantalla de las fábulas: poco y arriba, el personaje manda |

### Cómo se monta una fábula o una historia

- **El personaje está en pantalla casi todo el vídeo** y cambia de expresión y de pose en cada escena
  (sorpresa en el giro, triste en el problema, feliz en la moraleja). Un nombre y un color fijos de principio a fin.
- **El escenario cambia** cada 2–3 escenas (`interior` → `campo` → `campo` con `tarde`), y algo se mueve en
  cada escena (una polilla que vuela, una cesta que se vacía, un calendario que pasa hojas).
- **Texto en pantalla: solo `Rotulo`** y, si hace falta, la cifra (`Cifra`) en un cartel. Nada de frase palabra
  a palabra en el centro: eso es la plantilla de Explicación.
- Los objetos de la historia (tarro, cesta, móvil, polilla…) se dibujan en el `.tsx` del vídeo. Si uno se
  repite en otro vídeo, súbelo al kit.

## 3D low-poly (estilo `3d`, 6 dic 2026)

Tres de los 7 reels que pasó Andrés el 6 dic eran animación 3D hecha con Claude (habitación 3D cálida con un
personaje en su mesa, carretera low-poly por niveles, 3D con Blender). Se puede hacer **sin Blender y sin
descargar nada**, con `@remotion/three` (Three.js), ya instalado.

- **Piezas** (`src/estilos/tres-d.tsx`, se importan desde `../estilos`):
  - `Escena3D`: lienzo con luz cálida y cámara que gira despacio (`giro`, `distancia`, `altura`);
  - `Suelo`, `Bloque` (caja que cae con rebote desde el frame `desde`) y `PilaMonedas` (`cuantas` monedas que
    caen una a una: sirve para ahorro, interés compuesto o inflación);
  - `PALETA_3D`: colores cálidos (crema, oro, verde, madera).
- **Ejemplo:** composición `EJ-3d` (`src/videos/EJ-3d.tsx`): tres pilas que crecen a distinto ritmo y texto 2D encima.
  Es una prueba: no se publica.
- **Cómo se monta:** el 3D va de fondo y el texto, los subtítulos y los cierres son las piezas 2D de siempre,
  encima. Formas simples (cajas, cilindros, esferas, `flatShading`): low-poly se ve intencionado, no barato.
  Personajes: cuerpo de cápsula y ojos de esfera, o un objeto con cara.
- **Render:** en el Mac, `--gl=angle`. En la nube, la de siempre; si el 3D sale negro, añade `--gl=swangle`.
- **Cuándo:** es un estilo más, como `chat` o `telenovela`. Lo decide el guion y lo mide el tablero (H48).
- **Montaña rusa y plano continuo (14 dic, W51-08):** `Via` (raíles, traviesas y pilares a lo largo de cualquier
  `THREE.CatmullRomCurve3`), `poseEnCurva(curva, u)` (posición y giro de algo que recorre la vía; `u` 0–1 por longitud),
  `Muneco` (cápsula con ojos y brazos; `brazosArriba` para gritar, `mira` para levantar la cabeza), `CamaraLibre`
  (pon tú la cámara cada fotograma: perseguir, plano general, alejarse) y `proyectar(punto, cam)` (píxel de pantalla de
  un punto 3D, para pegar rótulos 2D al mundo: años de las estaciones, globos de diálogo). Para un plano continuo:
  `ThreeCanvas` directo en `capa` de `Montaje`, la vagoneta va por claves (segundo → x de la vía) atadas a las palabras de
  la voz, y la cámara mezcla modos con `suave()`. Alain va en 2D encima (no dentro del 3D). Render ≈ 7 min para 47 s con
  `--concurrency=2`; `reparar-fotogramas.sh` tarda bastante más porque la cámara en movimiento dispara muchos «saltos».

## remocn: piezas listas de Remotion (11 dic 2026)

[remocn](https://github.com/Remocn/remocn) (MIT) tiene unas 900 piezas: subtítulos (karaoke, máquina de escribir,
resaltado…), contadores y cifras que ruedan, transiciones, fondos con shader, gráficas, móviles y chats. **No se pasa
por su web ni su MCP** (la nube no llega a remocn.dev): el script copia el código del repo de GitHub, fijado a un
commit revisado.

```
node scripts/remocn-add.mjs --lista caption        # buscar por nombre
node scripts/remocn-add.mjs number-wheel caption-karaoke   # copia a src/remocn/ con sus dependencias
```

- Las piezas quedan en `src/remocn/components/remocn/<nombre>` y se importan desde ahí. Si el script dice que faltan
  paquetes npm, instálalos con la misma versión de Remotion que el proyecto (`@remotion/xxx@4.0.543`).
- **Cómo se usa cada una:** su página de documentación está en el clon, `/tmp/remocn/content/docs/**/<nombre>.mdx`
  (props, duración en fotogramas, cuándo usarla y cuándo no).
- **Probado (11 dic, `EJ-remocn`):** `number-wheel`, `counter-reveal` y `caption-karaoke` renderizan bien con nuestro
  Remotion y sin red. Ojo:
  - las duraciones de las piezas vienen pensadas a 60 fps: a 30 fps dales más fotogramas (o el prop `speed`), o la
    cifra se corta antes de llegar (en la prueba, `number-wheel` iba por 122.097 de 121.997 a los 3 s);
  - `number-wheel` separa los miles con coma (formato inglés); para cifras en español usa `slot-machine-roll` con
    el texto ya formateado;
  - a los subtítulos dales la fuente (`style={{fontFamily: 'Inter, sans-serif'}}`), o salen con serifa.
- **Reglas de oficio de remocn (las adoptamos):** nada de halos de brillo ni texto con degradado; un solo color de
  acento; la palabra importante se marca con peso o resaltado; nada que aparezca todo en el mismo fotograma; nada de
  `Math.random()` sin semilla.
- **No usar** las piezas que imitan una marca real (`chat-gpt`, `claude-chat`, `claude-code`, `opencode`, `app-store-listing`…)
  como si fueran la app de verdad: para un chat usa nuestro estilo `chat`.
- Para subir de versión: revisar el código nuevo y cambiar `REMOCN_COMMIT` en el script.

## Alain, el narrador (11 dic 2026)

Personaje v2 (caricatura 3D) elegido por Andrés. Componente `Alain` en `src/estilos/alain.tsx`; ejemplo `EJ-alain`.

```tsx
<Alain pose="habla" palabras={escena.palabras} alto={1000} x={-90} />
```

- **Poses (19):** `habla` (con boca al ritmo de la voz), `senala`, `sorpresa`, `piensa`, `celebra`, `encoge` (de una
  hoja, más pequeñas) y, a tamaño completo, `sentado` (en taburete), `caminando` y `presenta` (de perfil/tres cuartos,
  hacia la derecha; `espejo` para la izquierda), `billetes`, `pulgar` (guiño), `movil` (asombro mirando el móvil),
  `idea`, `enfadado`, `triste` (bolsillo vacío), `carcajada`, `salta`, `brazos-cruzados`, `panico` (manos a la cabeza).
  Imágenes en `public/personaje/alain/`, con el personaje del mismo alto y los pies abajo. Falta «corriendo».
- **Más poses:** se piden en el chat de ChatGPT «Generar personaje animado de Alain», una por mensaje, con las mismas
  reglas (lo hace Claude en el Mac; la nube no puede).
- **Boca:** con `palabras` (los tiempos de cada palabra que devuelve `voz.mjs`, en segundos desde el inicio de la
  escena) alterna 4 bocas según las vocales; entre palabras, cerrada. Solo en la pose `habla`; las demás llevan su
  propia cara.
- **Voz:** clonada el 11 dic, `personajes.alain` en `voces.json` (`2MReRxwHryPADP3eO7Va`). Siempre con **su** modelo
  (`eleven_v4`, respaldo `eleven_multilingual_v2`), que `voz.mjs` coge de `voces.json`: con `eleven_v3` el clon suena
  mexicano (W50-22). **Nunca acelerar su audio**: si el vídeo sale largo, se recorta el texto. Se graba de una tirada
  (`"tirada": true`) y `voz.mjs` la corta por escenas; si avisa de «TIRADA FALLIDA», repítelo una vez. **Activa desde el 11 dic** (Andrés la aprobó). Se pide con `REPARTO: narrador → alain` (`GUIA.md`, «Voz, música y sonido»).
- Narra **bastante, no todos** los vídeos (Andrés, 11 dic). Venezolano con poco acento: encaja con el neutro.

## Control obligatorio

`node scripts/voz.mjs <ID>` pasa antes `scripts/control.mjs`: **no genera la voz** si el texto lleva pesos, jerga o
referencias de un solo país, o si falta en `guion.json`:
`"apuesta": { "patron": "W52-13, 1.628 vistas", "eleccion": "qué decide el que mira", "error_evitado": "…" }`.
Antes de renderizar, `node scripts/control.mjs <ID>` revisa también el texto en pantalla del `.tsx`.
