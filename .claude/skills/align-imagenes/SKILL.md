---
name: align-imagenes
description: Piezas dibujadas de los vídeos de ALIGN (personajes recortados con varias poses, fotos y texturas). Las dibuja ChatGPT en su nube cada noche a las 22:30, sin nadie delante, a partir de la cola investigacion/ESCENAS.md. Úsala para pedir piezas, revisarlas o repetirlas.
---

# Piezas dibujadas

El sitio donde pasa la historia es 3D y se hace con código (`videos/KIT.md`, «Escenario»). ChatGPT dibuja solo lo que el 3D no hace bien.

- **Quién dibuja:** la tarea «ALIGN · Dibujo diario» de ChatGPT (chatgpt.com/scheduled), cada día a las 22:30, con las instrucciones de `CHATGPT.md`, en esta
  misma carpeta. Usa el plan de ChatGPT del grupo; no necesita el Mac ni a Andrés. Un vídeo por noche.
- **Pedir:** fila `Pendiente` en `investigacion/ESCENAS.md` y encargo en `videos/public/img/<ID>/piezas.md` (modelo: `W01-02`). **De 3 a 7 piezas** por vídeo:
  si una serie ya tiene un personaje, se reutiliza y se piden solo las poses nuevas.
- **Los personajes llegan sobre verde**, en `<nombre>-verde.jpg`; `usarImagenes` los recorta solo.
- **Revisar:** Investigación, a las 03:00 (su «Paso 0»), y Producción antes de montar. Lo que falle pasa a `Repetir`, con el motivo, y ChatGPT lo rehace esa noche.
- **Con prisa y en el Mac:** `codex exec` con la referencia hace lo mismo (unos 60 s por imagen, 3 a la vez).
- Si dos noches seguidas no dibuja habiendo cola, el Parte del manager avisa a Andrés por correo.
