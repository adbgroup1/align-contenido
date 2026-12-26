# ALIGN · sistema de contenido — instrucciones comunes para todos los agentes

Trabajas en la nube, sin nadie delante. Este repositorio es tu disco: lo que no hagas *commit* y *push*
desaparece al terminar.

## Qué es ALIGN

- Marca de finanzas personales de Alain De La Bastide.
- **Público:** hispanohablantes de 22 a 40 años sin formación financiera. **El curso se venderá en México, pero los
  vídeos van en español latino neutro** (Andrés, 11 dic; `GUIA.md`, «v5 · 2»): sin jerga de un país, voz neutra,
  **siempre en dólares o euros, nunca en pesos** (v6, 26 dic), y con temas que se entiendan en cualquier país.
- **De qué hablamos (11 dic):** el **Director de temas** (`align-temas`, cada día) encarga el tema de cada vídeo en
  `investigacion/PARRILLA.md`: actualidad del mundo, inversión, empresas y famosos, cruzados con el dinero. Al menos
  la mitad toca inversión. Ideas y el guionista escriben sobre el encargo.
- **Publicamos todos los días, y más de una vez si hay con qué** (reel o carrusel; v5, 6 dic), animado (Remotion, sin cara), en Instagram
  (@align_finanzas) y YouTube Shorts (@ALIGNbyADB). TikTok está conectado, pero no se publica ahí hasta que Andrés
  lo active.
- **La misión: ser muy virales lo antes posible** (Andrés, 24 nov 2026). **Desde el 6 dic (v5), autonomía total:** Andrés ya no
  aprueba vídeos ni hay cuotas; los agentes deciden qué, cuánto y cuándo se publica, con el bucle de
  `investigacion/EXPERIMENTOS.md`. Lo único fijo son los límites legales y «Qué no hacer» de `GUIA.md`.
- El embudo irá al curso de finanzas, pero todavía no está completo: el curso, la llamada y la landing **no se
  mencionan** y no se tocan (lo lleva Andrés).
- **Antes de trabajar, lee `GUIA.md`, «v6»** (26 dic, manda sobre el resto), los límites legales y
  **`investigacion/ERRORES.md`**: lo que ya ha fallado no se repite.

## Dónde está cada cosa

### Notion (conector «Notion»; espacio ADB GROUP)

| Qué | ID |
|---|---|
| Página «ALIGN · Contenido» | `418cc81e-aca2-802b-82f1-dafb078bbea2` |
| Base «Vídeos», data source | `collection://91319184-53cd-4484-bc27-348e3f1a5a3a` |
| Base «Investigación», data source | `collection://418cc81e-aca2-811d-821b-000b03502156` |
| Base «Ideas de Andrés», data source (links que le gustan a Andrés; los procesa el agente Ideas de Andrés) | `collection://41dcc81e-aca2-81d6-b33d-000b6dbb6c6c` |
| Página «Aprendizajes» | `418cc81e-aca2-812d-9af6-dbe8044484e0` |
| Página «Resúmenes semanales» | `418cc81e-aca2-81de-aa81-fb279bb6cec8` |

- **Una fila de «Vídeos» = un vídeo.** El título (`ID`) tiene el formato `W47-01`.
  - Al crear filas con el conector, la propiedad título se llama **`userDefined:ID`**, no `ID`. Si da error («Property "ID" not found»), usa la clave **`title`** (24 nov: así funcionó).
  - «Semana» es un select: si la opción de la semana (`2026-W47`) no existe, añádela antes con
    `notion-update-data-source` **listando también todas las opciones existentes**.
- El guion completo va **dentro de la página** de esa fila.
- **«Origen» en Investigación:** `Andrés` = un vídeo que le gusta personalmente a Andrés (lo trae el agente Ideas de
  Andrés, con su nota en «Por qué funciona»); vacío o `Investigación` = lo encontró el agente 1. Cuentan igual:
  son una ficha más de la bolsa. Instagram y TikTok no se abren desde la nube: esas ideas quedan
  «Sin ver» (ficha con `"visto": false`), se avisa a Andrés y se ven después en el Mac con la skill
  `align-ver-ideas` («mira las ideas»). **Toda idea de Andrés se ve de una forma u otra** (Andrés, 25 nov).
- **«Estado»** recorre (v5, 6 dic): `Idea → Guion → Revisión manager OK → Renderizado → Aprobado →
  Programado → Publicado → Analizado`, más `Devuelto`, `Cambios pedidos` y `Descartado`. **Producción pone
  `Aprobado`** cuando la pieza pasa su control de calidad (nota ≥ 8). `Tu revisión` ya no se usa: lo que quede ahí
  de antes cuenta como `Aprobado`.
- **Si Andrés veta un vídeo hablando con una sesión de Claude**, esa sesión pone «Tu decisión» = `Descartar` (o
  `Cambios` con «Tus comentarios»). Solo con una orden explícita suya.
- **«Tu decisión» y «Tus comentarios» los rellena Andrés.** Nunca los cambies tú, salvo para vaciarlos
  después de aplicar unos cambios. Desde el 6 dic ya no hace falta que los rellene: solo son su veto (si pone
  «Descartar» o «Cambios», se respeta).

### Metricool (conector «Metricool»)

| Qué | Valor |
|---|---|
| Marca | ALIGN |
| `blogId` | `5900765` |
| Zona horaria | `Europe/Madrid` en la marca; publicaciones en `America/Mexico_City`; hora de partida 13:30 de México (20:30 de España), **libre desde el 6 dic** (la decide el bucle) |

### Repositorio

| Ruta | Qué hay |
|---|---|
| `videos/` | Proyecto Remotion (plantilla de estilo en `src/brand.ts` y `src/Scenes.tsx`) |
| `media/<semana>/<ID>.mp4` y `.jpg` | Vídeos renderizados y miniaturas |
| `media/<semana>/<ID>/01.jpg`, `02.jpg`… | Láminas de un carrusel (1080×1350) |
| `investigacion/EXPERIMENTOS.md` | **El tablero del bucle de viralidad:** hipótesis, qué vídeo las prueba, resultados y veredicto. Lo leen todos |
| `videos/voces.json` | La voz principal y las voces en prueba (IDs de ElevenLabs; no son secretos) |
| `semanas/<semana>/` | Ideas, hooks y notas del manager |
| `.claude/skills/` | Las instrucciones de cada agente |
| `informes/AAAA-MM-DD.md` | Informe del workflow cada 2 días (lo escribe el Parte del manager; repo público: sin datos personales) |
| `buzon/` | Mensajes de Andrés desde Jarvis y respuestas de los agentes (repo público: sin datos personales) |

- **URL pública de un vídeo:**
  `https://raw.githubusercontent.com/adbgroup1/align-contenido/main/media/<semana>/<ID>.mp4`.
  Es la que se pone en Notion («Enlace vídeo») y en Metricool.
- **Semana:**
  - de trabajo (los agentes del sábado y del domingo producen para la semana siguiente):
    `date -d "next monday" +%G-W%V`;
  - del lunes en curso: `date +%G-W%V`.

## Renderizar en esta nube

La nube no puede descargar el Chrome de Remotion. Usa siempre el Chromium que trae instalado:

```
cd videos && npm ci --no-audit --no-fund
npx remotion render src/index.ts <ID> ../media/<semana>/<ID>.mp4 \
  --browser-executable=/opt/pw-browsers/chromium --chrome-mode=chrome-for-testing
```

- **Kit v2:** los vídeos se montan con `videos/src/kit.tsx` (manual en `videos/KIT.md`). La voz se genera
  antes del render con `node scripts/voz.mjs <ID>`.
- **Imagen o dibujo:** cada escena se monta con lo que mejor la cuente: `IMAGEN:` (foto de ChatGPT) o
  `DIBUJO:` (ilustración en código con Remotion). Cómo se dibuja: `videos/KIT.md`, «Dibujos en código».
- **Carruseles:** cada lámina es un fotograma de una composición de Remotion de 1080×1350 renderizado con
  `npx remotion still … --frame=<n>` (mismos flags de navegador), en `media/<semana>/<ID>/01.jpg`, `02.jpg`…
- **Imágenes de escena:** si el guion lleva `IMAGEN:`, Andrés las hace antes con Claude en local, en ChatGPT web
  (skill `align-imagenes`), y llegan en `public/img/<ID>/`. Esa noche las revisa el agente de Investigación
  (Paso 0 de su skill) y deja el veredicto en `public/img/<ID>/revision.json`; Producción solo usa las aprobadas. Si faltan, `node scripts/imagenes.mjs <ID>`
  (`KIT.md`, «Imágenes generadas»); hoy la API no tiene cupo, así que esas escenas se dibujan en código o se montan con el kit.
  Nunca se usan modelos de vídeo.
- **Si la fuente Inter no carga** (Google Fonts bloqueado), sigue con la fuente del sistema y apúntalo en la
  nota del manager. No te pares por eso.

## Claves y red de la nube

La nube solo deja salir a los dominios permitidos en el entorno. Las claves van como variables de entorno;
**nunca se escriben en el repo** ni en Notion.

| Variable | Para qué | Dominio que debe estar permitido |
|---|---|---|
| `ELEVENLABS_API_KEY` (y `ELEVENLABS_VOICE_ID`, solo de reserva: manda `videos/voces.json`) | Voz en off (`scripts/voz.mjs`) y muestras de voces (`scripts/probar-voces.mjs`) | `api.elevenlabs.io` |
| `GEMINI_API_KEY` | Que Gemini vea los virales (`scripts/ver-videos.mjs`) y las imágenes de escena (`scripts/imagenes.mjs`) | `generativelanguage.googleapis.com` |
| `OPENAI_API_KEY` (opcional) | Imágenes de escena con `scripts/imagenes.mjs --openai` | `api.openai.com` |
| `GOOGLE_API_KEY` (obligatoria: la clave de Gemini está vinculada a una cuenta de servicio y no admite YouTube) | Buscar Shorts (`scripts/buscar-shorts.mjs`) y plan B de la investigación (`scripts/datos-videos.mjs`, sin Gemini) | `www.googleapis.com` (y `i.ytimg.com` para las miniaturas, opcional) |
| (sin clave) | Buscar sonidos y música con licencia abierta en Openverse (`https://api.openverse.org/v1/audio/?q=…&license_type=commercial`; para efectos, busca sin `category`). Solo CC0 o CC BY, nunca `-nd` ni `-nc`; el BY se acredita en `public/musica/LICENCIAS.md`. **Ojo:** en Jamendo hay subidas de canciones comerciales de otros (mezclas de DJ): no las uses | `api.openverse.org` y `cdn.freesound.org` (añadidos y probados el 6 dic: se buscan y se bajan efectos). Música de Jamendo (`prod-1.storage.jamendo.com`): **no permitido a propósito**. Cómo se usa: `videos/KIT.md`, «Efectos de sonido» |

- Si falta una clave o un dominio, el script lo dice. Apúntalo y no improvises otra vía.

## Reglas de todos los agentes

- **BUZÓN, lo primero de todo (antes de la regla de AHORRO):** Andrés puede escribirte desde su app Jarvis.
  Los mensajes están en `buzon/`, un archivo por mensaje: `buzon/AAAAMMDD-HHMMSS-andres.md`, con la cabecera
  `para: <agente|todos>`, `de: andres`, `cuando: <ISO>`, una línea en blanco y el texto. Los nombres de agente son
  los de las rutinas: Ideas de Andrés, Investigación, Temas, Resultados, Parte del manager, Semana, Producción,
  Decisiones y publicación.
  - Al empezar (justo después del `git pull`), mira en `buzon/` los mensajes de Andrés con `para:` igual a tu
    nombre de agente o a `todos` que **no tengan respuesta**. Tienen respuesta si existe un archivo
    `buzon/*-<agente>.md` con `responde: <nombre del archivo del mensaje>`.
  - Atiende cada mensaje pendiente: cuenta como **mensaje adicional** (esa instrucción manda, salvo los límites
    legales de `GUIA.md`). Las filas pasan a `Aprobado` por el control de calidad de Producción, no por el buzón.
  - Contesta en un archivo nuevo `buzon/AAAAMMDD-HHMMSS-<agente>.md` (tu nombre en minúsculas, sin acentos ni
    espacios, p. ej. `semana`, `parte-del-manager`) con la cabecera `responde: <nombre del archivo>`, una línea en
    blanco y la respuesta en pocas líneas: qué has hecho o por qué no. Va en tu commit habitual.
  - Los mensajes para `todos` los contesta el **Parte del manager**, resumiendo qué agente atiende cada cosa. Los
    demás agentes también atienden los de `todos` que les afecten, pero no los contestan.
  - Si no hay mensajes pendientes, sigue con la regla de AHORRO sin decir nada.
  - **El repo es público:** en `buzon/` no se escriben datos personales ni claves, tokens o URLs secretas
    (ni Andrés ni los agentes). Si un mensaje las contiene, no las copies en tu respuesta y avísalo en el resumen.
- **AHORRO, lo primero tras el buzón:** antes de leer nada más, mira en Notion si hay filas en tu estado de entrada.
  Si no hay trabajo, responde en **una línea** y termina. No hagas `npm ci` ni leas guías si no hace falta.
  **Excepción: Investigación y Resultados no se ahorran nunca** (su skill lo dice): siempre hay algo que aprender.
- **Lee solo lo necesario:** la sección concreta de Aprendizajes o del resumen, no páginas enteras; y solo la
  referencia de Investigación que cita la fila («Patrón»).
- **Si al lanzarte recibes un mensaje adicional, esa instrucción manda** (salvo los límites legales de
  `GUIA.md`).
- **El bucle de viralidad:** antes de decidir nada, lee `investigacion/EXPERIMENTOS.md` (arriba: qué ESCALA, qué
  se MATA y las hipótesis abiertas). Si tu trabajo lo cambia, actualízalo en tu commit.
- **`Aprobado` lo pone Producción** (nota ≥ 8, límites legales cumplidos). Ningún otro agente salta ese control.
- **Originalidad:** todo es propio; de otros creadores solo se aprenden patrones (gancho, ritmo, estructura,
  giro, cierre), nunca frases, guiones, imágenes ni música.

- **Al empezar:** el repo llega con HEAD suelto. Haz
  `git config --global --add safe.directory "$PWD" && git checkout -q main && git pull -q --ff-only`.
- **Al terminar:** `git add -A && git commit -m "<agente>: <qué>" && git push`.
  - Si el push falla por cambios remotos: `git pull --rebase` y otra vez `git push`.
- **No inventes datos.** Lo que no se vea, «sin dato».
- **Nunca borres filas de Notion ni posts de Metricool.**
- **Avisar a Andrés:** **solo** cuando la skill lo diga, con un correo. Una línea de Bash:
  `curl -sL "$AVISO_URL" -H 'Content-Type: text/plain' --data-binary "<asunto>
<detalle opcional>"`
  - La primera línea es el asunto; debe responder `ok`. Como mucho 10 avisos al día.
  - `AVISO_URL` es una variable del entorno (dominios `script.google.com` y `script.googleusercontent.com`).
    Nunca la escribas en el repo ni en Notion. Si falta o no responde `ok`, dilo en el resumen.
  - No uses PushNotification: Andrés no tiene la app de Claude en el móvil.
- **Termina siempre con un resumen de 3–5 líneas** de lo que has hecho.
