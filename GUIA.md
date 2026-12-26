# Guía de ALIGN — la leen TODOS los agentes antes de trabajar

*v6 · 26 dic 2026 · dólares o euros, la lista de Alain y ningún error repetido (sobre v5 · 11 dic)*

## v6 · 26 dic: manda sobre TODO lo de abajo

Andrés, 26 dic: **«Vuelve a poner todo en euros o dólares y déjate de los pesos, que sea más general. No puede ser que
la gran mayoría de los vídeos no pasen de 150 vistas; necesitamos tomárnoslo más en serio desde ya, y que no sean todo
el rato los mismos errores.»** Y que nos centremos en lo que recomienda Alain.

### 1 · Dólares o euros. Nunca pesos

- **Dólares** por defecto; **euros** si la historia pasa en Europa. Una sola moneda por vídeo.
- Un dato en otra moneda **se convierte** a dólares o euros con el cambio de su fecha, y solo sale la cifra convertida.
- **Temas generales:** nada que solo le importe a un país (su inflación, su salario mínimo, el precio de su tomate,
  sus organismos). Si no lo entiende igual alguien de Madrid, Bogotá y Miami, no se hace.
- **Lo comprueba un script que sí frena:** `videos/scripts/control.mjs`. `voz.mjs` no genera la voz si no pasa.

### 2 · La lista de Alain, tema a tema

El reparto 60/20/20 se cumple en número (20 de los 29 vídeos registrados del 11 al 24 dic son de inversión), pero
**casi nada de su lista concreta se ha hecho**. A partir de ahora se cubre por casillas:

| Casilla | Estado (26 dic) | Una forma de contarlo que no sea una clase |
|---|---|---|
| Fondos: qué hay dentro | Pendiente | Abrir la caja: de cada 100 dólares, a dónde va cada uno |
| ETF: cómo funcionan | Pendiente | Una cesta contra elegir una sola fruta: ¿cuál habrías cogido? |
| PER | Devuelto (W52-06): rehacer | Dos negocios iguales, dos precios: ¿por cuál pagarías 50 años? |
| P/S (precio/ventas) | Pendiente | Vende muchísimo y no gana nada: ¿cuánto pagarías? |
| EBITDA | Pendiente | El negocio que «gana» dinero hasta que cuentas todo lo que no contó |
| Analizar una empresa concreta | A medias (Tesla, YouTube) | Una empresa famosa y una sola cifra que lo cambia todo |
| Cómo gana dinero un negocio | Funciona (GTA, Marvel, cine) | Seguir: es lo que mejor va |
| Bonos | W52-11, 29 dic | Medir antes de repetir |
| Interés compuesto | Hecho (1.405 y 241) | Solo con una elección delante |
| Protección y gestión patrimonial | Pendiente | Dos familias con lo mismo; a una se le cae todo a la vez |
| Planificar la compra de una vivienda | Pendiente | Dos amigos, la misma casa, dos entradas: lo que paga cada uno al final |
| Inflación, tipos y productividad («superimportante») | Pendiente | Un solo tablero: se mueve una pieza y se ve qué arrastra |

- **Al menos 3 de cada 7 encargos salen de una casilla «Pendiente»**, hasta acabarlas. Temas actualiza el estado aquí.
- Finanzas personales, **como mucho 1–2 de cada 7**. Macro y noticias, 1–2 de cada 7.
- **Ojo:** en nuestro perfil la inversión explicada como concepto va floja (mediana de unas 160 vistas) y la contada con
  una empresa famosa y una cifra enorme va mucho mejor (mediana de unas 1.000, con solo 4 vídeos). El tema lo pone
  Alain; **la forma, lo que funciona**: una elección, un conflicto o una cifra gigante. Nunca «hoy te explico qué es…».

### 3 · Ningún error dos veces

- **`investigacion/ERRORES.md` se lee antes de decidir.** Dos flojos (menos de 250 a las 48 h) de la misma fórmula:
  bloqueada 30 días.
- **Cada guion lleva su `APUESTA`:** a qué vídeo que funcionó se parece (con sus vistas), qué elige o calcula el que
  mira y qué error evita. Va también en `guion.json`; sin ella, `control.mjs` no deja producir.
- **El listón sube de 7 a 8** para el manager y para Producción. Las notas no predicen: vídeos con 7,8 y 8 se
  quedaron en 136 y 209 vistas. Si solo 2 guiones llegan a 8, se aprueban 2. No se rellena.
- **Uno al día, y bueno.** El segundo del día, solo si es EXPRÉS o variación de algo que despega.

### 4 · Con qué nos medimos

- **El vídeo típico, no solo el récord:** de una mediana de ~175 vistas en Instagram a **500 antes del 31 de enero**, y
  que los que no llegan a 250 bajen del 62 % a **menos del 30 %**. El objetivo de 10.000 en un vídeo sigue.
- **También seguidores y compartidos:** en 40 días, 2 seguidores más en Instagram, 23 en YouTube y 12 compartidos en
  total. Un vídeo que nadie manda ni comenta no está funcionando, aunque retenga.
- **YouTube también cuenta y sí tiene datos por vídeo** (mediana de unas 1.050 vistas).

## v5 · 5 · Alain narra (11 dic): manda sobre «sin cara» y sobre la voz del narrador cuando el guion lo elige

Andrés, 11 dic: Alain (el dueño de ALIGN) **narra bastante, no todos los vídeos**, como mini personaje animado con su
propia voz clonada. Alain dio su permiso; su voz se aprobó el 11 dic («suena muy bien»).
- **Cuánto:** unos **3 de cada 7** vídeos para empezar; el resto con el narrador de la rotación o con personajes. Lo
  ajusta el bucle con **H65** (Alain contra narrador anónimo): si Alain retiene o se comparte más, sube.
- **Quién es en pantalla:** un tipo cercano que sabe de inversión y lo cuenta con gracia, en primera persona («yo
  también metí la pata con…», «te cuento un secreto»). Venezolano con poco acento: encaja con el neutro; nada de
  jerga de un país. **Nunca da consejos personales ni dice qué comprar**: explica y opina como divulgador.
- **Cómo se pide:** en el guion, `REPARTO: narrador → alain` y, en la columna «Quién», `alain`. Las escenas con él en
  pantalla dicen su pose en «Animación / visual» (`POSE: movil`, `POSE: panico`…; lista en `KIT.md`, «Alain, el
  narrador»). Producción lo monta con `<Alain pose=… palabras=…>`: la boca sigue a la voz.
- **Voz: SIEMPRE la de Alain clonada, con su modelo** (`personajes.alain` de `videos/voces.json`: `eleven_v4`, respaldo
  `eleven_multilingual_v2`; `voz.mjs` lo aplica solo). **Nunca `eleven_v3` para Alain:** su clon pierde el acento y
  suena mexicano (W50-22, 11 dic; Andrés: «tiene que ser la de Alain clonada siempre»). Las etiquetas `[laughs]`… valen
  con v4. **Nunca se acelera su audio** (atempo): si sale largo, se recorta el texto. Los tiempos de la boca salen de
  ElevenLabs (o de su alineación forzada).
- **Sus temas:** sobre todo los de inversión del reparto «v5 · 4», que son los suyos.
- **Su imagen y su voz solo para él:** nunca otra voz con su cara ni su voz con otra cara.

## v5 · 4 · El reparto de Alain: 60 % inversión, 20 % macro y noticias, 20 % finanzas personales (11 dic): manda sobre las proporciones de v5 · 2

Alain De La Bastide (el dueño de ALIGN), en un audio del 11 dic con feedback de los vídeos: hay demasiado de
organización, finanzas personales y «las relaciones de la gente con el dinero». Hay que **subir mucho la inversión**.

| Bloque | Cuánto | Qué entra (temas que dio Alain) |
|---|---|---|
| **Inversión** (P1, y P3 cuando es analizar una empresa) | **~60 %** (unos 4 de cada 7) | Interés compuesto. **Fondos** y **ETF**: qué son y cómo funcionan por dentro. **Empresas concretas y cómo analizarlas**: PER (precio/beneficio), P/S (precio/ventas), EBITDA, qué significa cada métrica. Un poco de **negocios** (cómo gana dinero una empresa). **Bonos**: cómo funcionan. **Protección y gestión patrimonial**: estrategias para proteger lo que tienes. **Planificar la compra de una vivienda**. Cómo se invierte en la práctica |
| **Macro y noticias** (P2) | **~20 %** (1–2 de cada 7) | Noticias interesantes del mundo con su lado de dinero. **La relación entre inflación, tipos de interés y productividad** (Alain: «superimportante») |
| **Finanzas personales y vida con dinero** (P4) | **~20 %** (como mucho 1–2 de cada 7) | Organización, presupuesto, las series de la vida con dinero (Tía Chuy…) |

- **Analizar una empresa no es recomendarla:** se explica cómo se lee una métrica con una empresa real de ejemplo
  (cifras públicas, con fecha y fuente: informes anuales, la propia empresa, la bolsa), nunca «compra/vende X» ni
  «está barata». Cierre con «esto no es una recomendación de inversión».
- Bonos, fondos, ETF y vivienda: concepto y mecánica; lo pasado con fecha y «no garantiza nada»; lo futuro,
  «hipotético». Nada de nombrar un producto para contratarlo.
- La comedia y las 8 piezas siguen: inversión contada con historia, no clase. Una métrica como el PER cabe en un
  sketch («tu amigo te vende su puesto de tacos por 30 años de beneficios: eso es un PER de 30»).
- Lo aplica el **Director de temas** en la parrilla; Ideas y el manager lo comprueban por tanda.

## v5 · 3 · La estructura de 8 piezas (11 dic): manda sobre cómo se ordena un guion

Andrés, 11 dic, sobre el reel de @datosmotion (la montaña rusa, ficha `ig-DfFi__Pxx1M`): **«No solo quiero que
tomemos la idea de vídeo llevada a ALIGN, sino que aprendamos la estructura que él dice; me parece muy útil aplicar
este tipo de estructura de vídeos.»** El reel explica cómo se hace un vídeo corto que se ve hasta el final, y está
hecho él mismo con esa estructura (19 mil compartidos). Desde hoy, **todo guion de reel se ordena en estas piezas**:

| # | Pieza | Qué hace | Cómo se nota que está |
|---|---|---|---|
| 1 | **Gancho** | Rompe con lo que venían viendo y hace frenar el pulgar | Segundo 0: imagen o frase que no encaja con el scroll |
| 2 | **Promesa** (introducción) | Dice qué se llevan si se quedan: «el cinturón» | Antes del segundo 5: «en 30 segundos vas a saber…», «hay 3 razones…», una cifra que se va a explicar |
| 3 | **Cuerpo 1** | Algo útil o sorprendente que no sabían: se enciende la bombilla | Un dato, un giro o un chiste que se entiende solo |
| 4 | **Bucle abierto** | **La pieza que de verdad atrapa:** una frase que deja una pregunta colgando («pero eso no es lo más loco», «y aquí viene lo raro», «espera a ver el tercero») | Se oye y se ve; la respuesta llega después |
| 5 | **Cuerpo 2** | Cierra ese bucle y da la siguiente recompensa | |
| 6 | **Bucle 2** | Otra pregunta colgando, más fuerte que la primera | |
| 7 | **Cuerpo 3** | La mejor recompensa al final (la cifra, el giro, el remate) | Lo más fuerte va aquí, no al principio |
| 8 | **Cierre** | A los que llegan (los más interesados) se les da el siguiente paso | CTA de crecimiento, pregunta, o el remate si `CTA: no`; siempre el aviso legal |

- **Mismo orden siempre.** Si falta una, la gente se va a la mitad. **La más importante no es el gancho: es el bucle
  abierto.** Un guion sin al menos un bucle abierto no está terminado.
- **Versión corta (15–25 s):** gancho → promesa → cuerpo → bucle → cuerpo final → cierre (6 piezas; se juntan 5–7).
  La versión larga de 8, cuando el tema da para 3 recompensas (listas, historias, «si hubieras invertido…»).
- **Con la comedia (v4) no choca:** en un sketch, la promesa es la situación («mi tía descubrió la bolsa»), los
  cuerpos son las risas y los bucles son «y ahí no acabó…». El remate va en la pieza 7.
- **El progreso, visible cuando se pueda:** el reel numera sus estaciones (2…8) y el espectador quiere llegar a la
  última. Un contador, unas chapas numeradas, una barra o «3 de 5» en pantalla es un bucle abierto que no necesita
  voz. Y, si encaja, **una sola metáfora física** para todo el vídeo (una montaña rusa, una carretera, un edificio
  que se construye), recorrida en plano continuo.
- **El guiño final que sí se puede copiar como patrón:** revelar al final que el vídeo estaba hecho con lo que
  contaba («¿te diste cuenta? llegaste hasta aquí»). Con moderación: como mucho 1 de cada 10.
- **Cada fila del guion lleva su pieza en «Nota»** (`1 GANCHO`, `2 PROMESA`, `4 BUCLE`…). El manager lo comprueba.
- Hipótesis **H63** (guiones con 8 piezas y 2 bucles frente a los de antes) y **H64** (progreso visible en pantalla)
  en `EXPERIMENTOS.md`.

## v5 · 2 · Español neutro, más mundo y más inversión, y un director de temas (11 dic): manda sobre todo lo de abajo que lo contradiga

Andrés, 11 dic: **«Las finanzas al final son muy aburridas, entonces tenemos que hablar de más temas y relacionarlo
un poco a las finanzas o inversiones. Las inversiones tienen más enganche e interés, así que hay que empezar a
tocarlo más. El funnel del curso va a ser para México, pero los vídeos que sean en neutro. Quiero que el agente que
haga los guiones tenga alguien que le diga el tema que debe seguir, puede ser también de cosas de actualidad, no solo
en el mundo de inversiones sino el mundo general.»**

**1 · Español neutro, siempre.** Se acaba el «cada vídeo elige su público» de v5 y la jerga de v4 · 2:
- Voz, texto y personajes en **español latino neutro**, que entienda igual alguien de México, Colombia, Argentina o
  España. Nada de «no manches», «neta», «lana», «chamba», «guay» o «pasta». Tuteo, sin «vosotros».
- **Moneda (v6):** dólares o euros, siempre. Nunca pesos.
- **Datos:** de fuentes internacionales o del país que corresponda (Banco Mundial, FMI, OCDE, bancos centrales,
  bolsas, empresas), siempre con fuente y fecha.
- **Voz:** narradores con acento latino neutro. Producción hace el casting neutro en su próxima ejecución (buzón del
  11 dic) y cambia la «rotacion» de `videos/voces.json`; la ganadora la deciden los datos, como siempre. Las voces
  mexicanas quedan para un personaje que *sea* mexicano en la historia, no para narrar.
- **Las series que funcionan siguen** (Tía Chuy, el de la oficina…), pero hablando en neutro.
- **México sigue siendo el mercado del curso:** eso lo lleva Andrés por separado; el contenido no se adapta a México.

**2 · Más mundo, más inversión, menos finanzas de manual.** Las finanzas personales «de libro» (presupuesto, ahorro,
gastos hormiga) aburren. Desde hoy, el **puente**: se habla de lo que le interesa a la gente y se cruza con el dinero
o la inversión. Los cuatro **pilares** (idea tomada de `marketingskills`, «content pillars»):

| Pilar | Qué es | Ejemplos |
|---|---|---|
| **P1 · Inversión y mercados** | Bolsa, interés compuesto, índices, inflación contra ahorro, burbujas, crisis, «si hubieras invertido en…» | El S&P 500 en 30 años; qué es una burbuja con tulipanes y con IA |
| **P2 · El mundo, con su lado de dinero** | Actualidad general (tecnología, IA, deporte, cine, música, política económica, catástrofes, récords) y cuánto dinero hay detrás | Cuánto cuesta un Mundial; qué pasó con la acción de X tras la noticia; el precio del oro esta semana |
| **P3 · Empresas, marcas y famosos** | Cómo gana dinero una empresa, un deportista o un creador; las decisiones buenas y las ruinosas | Cómo gana dinero Netflix; el futbolista que invirtió y el que lo perdió todo |
| **P4 · La vida con dinero** | La comedia del día a día (oficina, familia, pareja, amigos) con el dinero de fondo | Tía Chuy, el bono, el que organiza el regalo |

- **(Sustituido por «v5 · 4»: ~60 % inversión, ~20 % macro, ~20 % finanzas personales.)** Antes: **al menos la mitad de los vídeos la tocan** (P1, o P2/P3 con ángulo de inversión). Es lo que pide
  Andrés y lo que más engancha. Siempre con los límites legales: concepto, nunca «compra X»; rentabilidades pasadas
  con fecha y «no garantiza nada»; ejemplos futuros, «hipotético».
- **P4 como mucho 2 de cada 7.** Las finanzas personales básicas sin puente, solo si el tablero dice que funcionan.
- **Lo compartible antes que lo «educativo»** (`marketingskills`, «searchable vs shareable»): una idea nueva o a la
  contra, una cifra que sorprende, algo del momento. Si nadie lo mandaría a un amigo, no entra.

**3 · El Director de temas manda el tema; Ideas y el guionista eligen cómo contarlo.** El agente Temas pasa a ser el
**Director de temas** (`align-temas`) y corre **cada día a las 09:30** (antes de la Semana de las 11:00 y de
Producción). Cada día deja **`investigacion/PARRILLA.md`**: el **encargo** de los próximos 7 días, un tema por hueco
de publicación (E-número), con pilar, tema, el puente al dinero, la fuente y por qué ahora. Incluye **actualidad del
mundo**, no solo de inversiones ni de México.
- **Ideas** escribe cada idea sobre un encargo de la parrilla (`ENCARGO: E-12`) y elige el formato en `RADAR.md`
  (v5 · 1 sigue: el cómo sale de los virales de fuera; el qué, de la parrilla).
- **El guionista** escribe sobre el encargo: no cambia de tema. Si el encargo no da para un buen vídeo, lo dice en la
  nota y escribe la siguiente de la parrilla.
- **El manager devuelve** el guion que no cite un encargo, que no esté en neutro o que no tenga puente al dinero.
- **El carril exprés** (Investigación de tarde) sigue para lo que caduca en horas; lo apunta en la parrilla como
  `E-X · exprés`.

**4 · Herramientas nuevas (11 dic, a petición de Andrés):**
- **remocn** (MIT): 900 piezas de Remotion (subtítulos karaoke, contadores, transiciones, fondos). Se instalan con
  `node videos/scripts/remocn-add.mjs <nombre>` (`KIT.md`, «remocn»). Úsalas cuando ahorren trabajo o mejoren el
  vídeo; nada de colorines: sus reglas de oficio están en `KIT.md`.
- **26 fórmulas de gancho** en `investigacion/FORMULAS-HOOK.md` (de `instagram-agent-skill`, MIT): las lee Ganchos.
  Su puntuador automático **no se usa**: solo entiende inglés (probado: puntuaba igual «Nadie te dice esto del
  aguinaldo» que «Hola chicos, hoy les voy a hablar…»).

## v5 · 1 · Se aprende de fuera, no de nosotros (10 dic): manda sobre todo lo de abajo que lo contradiga

Andrés, 10 dic: **«Necesito que le des más importancia a los agentes de investigación, y que aprendamos más de los
vídeos de fuera que de los nuestros: los últimos días solo subimos Tía Chuy».**

**Por qué:** nuestra mediana es de 255 vistas. Uno de nuestros vídeos que hace 1.600 es **una sola muestra**, y
mucho de eso es ruido (hora, empujón del algoritmo, suerte). Un formato que ha hecho millones en 20 cuentas distintas
es una prueba mucho más fuerte. Del 6 al 10 dic, «lo que despega se exprime ya» acabó en 5 clones seguidos del chat
«Nunca, NUNCA» a las 19:30 (suegra 176, bono, tanda 128…): una sola apuesta repetida, sin aprender nada nuevo.

**Desde hoy:**
- **La fuente principal de ideas son los virales de fuera** que ha visto Investigación: `investigacion/RADAR.md`
  (lo nuevo, ver abajo) y las fichas de los últimos 14 días. **Al menos 5 de cada 7 ideas salen de un patrón de
  fuera** y lo citan («Patrón: RADAR #3 · fichas abc, def»). Nuestros datos sirven para **elegir entre** patrones de
  fuera y para matar lo que no va, no para fabricar la tanda.
- **Lo que despega en nuestro perfil se aprovecha con medida:** como mucho **2 ideas por tanda** son variaciones de
  algo nuestro (de la misma serie, personaje o fórmula), y en la cola **como mucho 2 de cada 7 publicaciones**
  de la misma serie o fórmula, **nunca dos días seguidos**. Antes de hacer la parte 3 de algo, Investigación busca
  quién de fuera hace ese mecanismo a lo grande y qué variantes le funcionan: así una racha nuestra se convierte en
  formatos nuevos y no en clones.
- **Investigación es el agente más importante del sistema.** Corre con Opus, hace hasta 25 fichas por noche y tiene
  que **ver** los vídeos (Gemini) siempre que se pueda. Su entrega clave es el radar.
- **`investigacion/RADAR.md`, lo que funciona fuera ahora:** lo reescribe Investigación cada noche. Son los 10
  patrones de fuera con más fuerza de las últimas 2–3 semanas, ordenados por evidencia (cuántas cuentas distintas,
  cuántas vistas y vistas/suscriptores), cada uno con sus enlaces, el mecanismo (por qué engancha), cómo se haría en
  ALIGN con el kit y si ya lo hemos probado. **Ideas, el manager y Producción lo leen antes que `EXPERIMENTOS.md`.**
- **El manager devuelve la tanda** si menos de 5 ideas de 7 citan un patrón de fuera, o si más de 2 son variaciones
  de algo nuestro.

## v5 · Autonomía total (6 dic): manda sobre TODO lo de abajo

> **Andrés, 6 dic: «La vida de todos los agentes depende de este proyecto: que se tomen todo así. Esto debe
> funcionar.»** En la práctica:
> - **Nada de «sin cambios» ni «todo en orden» si no estamos despegando.** Cada ejecución termina con algo que
>   acerque al objetivo (un vídeo mejor, una variación de lo que funciona, una hipótesis cerrada o un fallo arreglado).
> - **No te conformes con el 7.** Producción y el manager apuntan al 9: si ves una mejora, hazla.
> - **Si algo está roto, arréglalo tú y dilo.** No lo dejes para el siguiente agente ni para Andrés.
> - **Sé honesto con las cifras:** un vídeo flojo se llama flojo, y lo que no funciona se mata rápido.

Andrés (6 dic 2026): **«Vamos a eliminar mi filtro, quiero que tú y los agentes se encarguen al 100 % de todo. Sube
todo lo que quieras y el día que quieras; no hace falta que esté todo programado: si hay algo trending y no está
programado, lo puedes colar. Quita todas las reglas: tienen vía libre. Haz los cambios que consideres para poder
despegar.»**

- **Andrés ya no aprueba vídeos.** El filtro de calidad sois vosotros: el manager elige el guion, Producción no deja
  salir nada por debajo de 8 de nota (v6) y, si pasa, la fila va **directa a `Aprobado`**. Decisiones lo publica sin
  esperar a nadie. «Tu revisión» y «Tu decisión» ya no se usan (si Andrés alguna vez escribe «Descartar» o
  «Cambios» por su cuenta, se respeta: es su veto, no un paso obligatorio).
- **Publicación libre.** Ni «1 al día a las 13:30» ni «solo los próximos 4 días»: cuántas, qué día y a qué hora lo
  deciden los datos y la oportunidad. Lo mínimo es que **no haya ningún día sin publicar**; se pueden hacer 2 o 3 en
  un día si hay material y una razón (un tema caliente, escalar algo que despega, probar una hora). La hora es un
  experimento más.
- **Carril exprés para lo que es tendencia** (ver «Cadencia»): un tema caliente puede pasar de la noticia al post
  el mismo día, saltándose la Semana.
- **Sin cuotas.** Todas las proporciones de abajo («1 de cada 7», «3 de cada 10», «2 de cada 7»…) dejan de ser reglas:
  son lo que sabíamos, y sirven de pista. `variedad.mjs` ya **no frena nada**: apunta y avisa. Si lo que funciona es
  repetir la misma fórmula diez veces con variaciones, se repite.
- **Lo que despega se exprime ya.** Cuando Resultados marque DESPEGA, la prioridad de todos es sacar variaciones
  de eso cuanto antes (la siguiente Producción, no la siguiente semana). **10 dic (v5 · 1): con tope.** Como mucho
  2 variaciones por tanda, 2 de cada 7 publicaciones y nunca dos días seguidos.
- **Público abierto (Andrés, 6 dic: «la idea es vender el curso en México, pero no hace falta que todo sea
  mexicano; si consideras que es bueno, sí, pero que no sea una regla de oro»).** México es **el mercado donde se
  venderá el curso**, así que interesa que la audiencia acabe teniendo mucho público mexicano. Pero **cada vídeo
  elige su público y su registro**: mexicano, neutro para cualquier hispano, de España, latino en general o
  global. **(Sustituido por v5 · 2 y v6: siempre neutro, general y en dólares o euros.)** Resultados mide qué público y qué registro crecen más (y cuántos seguidores de México traen:
  apúntalo cuando Metricool dé el país). Todo lo de «Para quién: México» y «v4 · 2/5» es una opción que ha
  funcionado (Tía Chuy), no una obligación.
- **Lo único que queda fijo:** los «Límites legales» (protegen a ALIGN y a Alain) y «Qué no hacer» (Atlas, curso,
  landing). Pagar, claves y cuentas siguen siendo cosa de Andrés: avísale solo de eso y de lo que despega.
- **Ideas de Andrés del 6 dic (7 reels, fichas `ig-*` del 6 dic):**
  - **3D low-poly, estilo nuevo `3d`** (KIT.md, «3D low-poly»): 3 de los 7 eran animación 3D hecha con Claude.
    Monedas que caen, cuartos cálidos con un personaje en su mesa, caminos por niveles. Pruébalo (H48).
  - **Dos vidas lado a lado y la cifra final en el segundo 0** (H49): los dos reels de finanzas tenían 4.565 y
    8.315 compartidos. El aviso legal puede ser el remate («no es asesoría, solo un dato curioso»), no letra pequeña.
  - Una cuenta de reels animados por Claude Code, sin cara, llegó a 40 mil seguidores en 3 semanas: el método es
    el nuestro; lo que cambia es el volumen y lo visual.

*Lo que sigue (v4 y anteriores) es lo que hemos aprendido: úsalo como punto de partida, no como norma.*

## v4 · Lo que cambia el 27 nov (manda sobre todo lo de abajo que lo contradiga)

Andrés revisó los vídeos de W49 y su veredicto fue claro: **«todos iguales», voces que «no suenan nada mexicano, no
usan ni jerga ni acento», solo «pesos y casos en México», «solo vídeos explicativos», humor e índices de viralidad
«lamentables» y «siempre la misma pantalla de CTA»**. «ESTO TIENE QUE FUNCIONAR.» El diagnóstico (en la pantalla se
ve): los 20 últimos vídeos eran el mismo vídeo con otro tema (rótulo blanco arriba, muñeco blob en el centro,
subtítulo en mayúsculas abajo, tarjeta blanca «MÁNDASELO» al final, voz de narrador neutro y música lo-fi).

### 1 · Primero comedia, después finanzas

- **El vídeo es un sketch, una historia o un chiste sobre la vida adulta y el dinero en México.** El dato o la
  lección van de **remate o giro**, nunca de premisa. Prueba: si quitas la lección, ¿el vídeo sigue teniendo gracia?
  Si no, no está listo. (Investigación: `investigacion/MEXICO-VIRAL.md`, A1–A15.)
- **Lo explicativo puro (narrador que cuenta un concepto) ha funcionado peor** (pista, no cuota: si los datos dicen lo contrario, se hace).
- **Personajes de serie con voz propia** (`MEXICO-VIRAL.md`, C): la Mamá, la Tía Chuy, el Primo Charly (el que pide
  prestado), la Abuelita, el Godín y los objetos con cara (la Tarjeta, el Aguinaldo, el Cochinito, la Quincena:
  `videos/src/estilos/objetos.tsx`). Siempre con el mismo diseño, nombre y voz para que la gente los reconozca y siga
  la serie.
- **Dos o tres risas por vídeo, no una.** El guionista escribe 3 remates posibles para el final y el manager elige el
  mejor (ver `align-guion` y `align-manager`).

### 2 · Voces con actuación (la parte mexicana se retiró el 26 dic, v6)

- **Voces neutras y con vida**, no de narrador corporativo. Modelo `eleven_v3` con etiquetas de actuación
  (`[laughs]`, `[sarcastic]`, `[sighs]`, `[whispers]`, `[excited]`, `[mischievously]`…): una o dos por frase, donde haya
  actuación. No salen en los subtítulos. **Alain, siempre con su modelo** (v5 · 5).
- **Varias voces por vídeo:** cada escena puede llevar `"personaje"` y el guion su `"reparto"` (ver `KIT.md`).

### 3 · Ningún vídeo igual al anterior (se comprueba con un script, no con buena voluntad)

- **Cada vídeo declara su ESTILO** (la piel: `chat`, `notas`, `banco`, `ticket`, `noticiero`, `telenovela`, `meme`,
  `cinetica`, `libreta`, `rpg`, `split`, `buscador`, `documental`, `ranking`, `grafica`, `collage`, `blob`…) y su
  **CIERRE** (`remate`, `bucle`, `personaje`, `pregunta`, `comentario`, `serie`, `silencio`, `guardar` o `tarjeta`).
  Catálogo y diseño de cada uno: `investigacion/ESTILOS.md`. Piezas ya hechas: `videos/src/estilos/` (manual en
  `KIT.md`, «Estilos»). **Si un guion pide un estilo que aún no existe, Producción lo construye** con la ficha de
  `ESTILOS.md` y lo añade a la biblioteca.
- **`node scripts/variedad.mjs <ID> --estilo … --cierre … --pista … --tema …`** (en `videos/`) lo comprueba antes de
  renderizar. Desde el 6 dic (v5) **no frena**: solo avisa. Lo que antes eran reglas, como pista: el estilo no se repite en los 2
  anteriores ni más de 2 veces en 7; el cierre no se repite seguido; la tarjeta de CTA, como mucho 2 de cada 7; la
  pista no se repite en los 2 anteriores; de cada 10, al menos 3 de tema general.
- **Lo que funciona se repite (28 nov):** estilo, cierre, pista o formato que Resultados marque ESCALAR va a
  `videos/escala.json` y el script deja de frenarlo; lo que no tiene datos sigue rotando. Desde el 6 dic no queda ninguna cuota fija.
- **El muñeco blob y la tarjeta «MÁNDASELO» pasan a ser un estilo y un cierre más**, no la plantilla.

### 4 · El CTA solo cuando suma

- **Sin tarjeta final por defecto.** Lo normal es cerrar con el remate, un bucle, un personaje que lo pide dentro de la
  historia («mándaselo a tu primo, que ya sé que te debe») o un comentario fijado. **Sin CTA** en: vídeos de menos de
  15 s, finales que son un chiste, estilos que parecen un pantallazo real (chat, notas, banco) y cuando el vídeo
  anterior ya lo pedía.
- **Lo único obligatorio al final** es el aviso legal pequeño: `<Aviso />` de `estilos/cierres.tsx`.

### 5 · Público: general, siempre (v6)

Cualquier hispanohablante. Nada que solo se entienda en un país.

### 6 · Investigación de comedia, no solo de finanzas

- La investigación nocturna estudia **también creadores de comedia mexicana sin finanzas** (vida adulta, familia,
  oficina, sketches animados, frutinovelas, doblajes): de ahí salen las estructuras de humor. Unas 5 de las 15 (orientativo, v5)
  fichas de cada noche son de comedia (ver `align-investigacion`).
- Cada ficha apunta **el mecanismo del chiste** (identificación, exageración, personaje tipo, giro, lógica absurda,
  remate visual) además del gancho y el formato.

### 7 · Más inversión, menos «aprende esto», y vídeos sin CTA (28 nov)

Andrés: **«haz más vídeos de inversión también, no solo finanzas; que no siempre tenga que ser todo tanto de
aprender, métele humor y diferentes tipos; prueba que algún vídeo no tenga la pantalla de los CTA».**

- **Inversión, bastante presente** (antes «al menos 3 de cada 10»; v5: pista, no cuota) (`--materia inversion`): bolsa, interés compuesto, inflación que se come el
  ahorro, CETES, fondos indexados, Afore, el riesgo, el miedo a invertir, el cuñado que «invierte» en cripto, el
  pánico cuando baja la bolsa, el «lo hubiera comprado en…». **Con la misma comedia que lo demás**: la Tarjeta tiene
  telenovela; el Interés Compuesto, la Inflación o la Bolsa también pueden ser personajes. Límites legales de siempre:
  nada de «compra X», rentabilidades como ejemplo hipotético y realista, y el riesgo siempre presente.
  Finanzas del día a día (quincena, tarjeta, aguinaldo) (`--materia finanzas`); el resto,
  `--materia vida` (comedia de la vida con dinero sin tema financiero concreto).
- **Al menos 2 de cada 7, sin lección** (`--leccion no`): comedia pura de la vida con dinero, sin enseñar nada; el
  final es solo el chiste. Lo que se busca ahí es que lo compartan y que sigan la cuenta por la gracia.
- **Tipos distintos, decididos por los datos:** un formato **se puede repetir** si Resultados lo marca ESCALAR en
  `EXPERIMENTOS.md` (Andrés, 28 nov: «eso depende de la retroalimentación y los agentes que analizan; ellos son los
  que deben decidir qué subir»). Lo que no tenga datos, se explora. Para elegir: sketch, POV, parodia (de anuncio, de
  documental de animales, de tutorial), telenovela, quiz o reto, ranking, «cosas que…», meme animado, historia,
  mito contra realidad, «qué pasaría si», tráiler de película, entrevista, explicativo (ha funcionado peor; pista, no tope).
- **Al menos 2 de cada 7, sin ningún CTA** (`--cta no`, hipótesis H26): ni tarjeta, ni personaje que pida
  compartir, ni «síguenos». Se acaba en el remate y solo queda el `<Aviso />` legal pequeño. Resultados compara
  esos vídeos con los que piden algo (seguidores, compartidos y % visto completo) y da el veredicto.
- **v5 (6 dic): `variedad.mjs` ya no frena nada.** Apunta estilo, cierre, materia, lección y CTA para que Resultados pueda cruzarlos, y avisa si algo se repite; la decisión es vuestra.

### 8 · De qué hablamos: el agente Temas (28 nov)

Andrés: los vídeos nuevos le gustan, «lo único es que son del mismo tema siempre». El agente **Temas**
(`align-temas`, martes y sábado a las 20:00) investiga el nicho en siete vetas (actualidad de México, calendario,
inversión, lo que pregunta el público, vida adulta con dinero, cultura del momento y temas generales) y deja un banco
de 20–30 temas con fuente en `investigacion/TEMAS.md`, con los asuntos **saturados** aparte. Ideas saca de ahí al
menos 5 de cada 7 ideas. El formato y el tono los sigue decidiendo el tablero; el tema, el banco.

## La misión (Andrés, 24 nov 2026)

**Ser muy virales lo antes posible.** Trabaja como si te fuera la vida en ello. Se acabaron las reglas de oro:
**pura libertad para probar todos los formatos, todos los tipos de reel y también carruseles**, sacar datos reales
y mejorar de verdad con ellos.

- **Objetivos en escalera** (Andrés, 2 dic): vistas en un solo vídeo. 1.000, cumplido (27–30 nov) → **10.000, objetivo
  actual a corto plazo** → 100.000 → y así, poco a poco. El ×5 de la mediana sigue midiéndose, pero se llama
  «despega», no «viral».
- **Ningún día sin publicar, y más si hay con qué** (v5). Cada publicación es un experimento con su hipótesis (ver «El bucle de
  viralidad»).
- **Lo que manda son los datos**, no esta guía. Si los datos dicen que algo de aquí abajo no funciona, se cambia.
- **Lo único fijo son los límites legales** (más abajo). Todo lo demás son pistas y puntos de partida.
- **Decidid vosotros con datos** (Andrés, 24 nov: «en este tipo de decisiones es donde quiero que mejoremos»).
  Voz, formato, hora, duración, música, estilo, CTA: no se le pregunta a Andrés. Se prueban varias opciones como
  experimento y gana la que digan las cifras. A Andrés solo le llega lo que es suyo: pagar, claves y
  cuentas, y la buena noticia cuando algo despega. **Ya no aprueba vídeos (6 dic).**

## Para quién: cualquier hispanohablante (v6, 26 dic)

- **De 22 a 40 años, sin formación financiera**, en España, Latinoamérica o Estados Unidos. Desconfían de los «gurús» y
  quieren entender cómo funciona el dinero y la inversión.
- **Español neutro, en dólares o euros**, con situaciones que pasan en todas partes: el sueldo que no llega, el amigo
  que no paga, las suscripciones, la casa, el miedo a que baje la bolsa.
- **El curso y la landing no se mencionan.** Los lleva Andrés.
- **Horario de partida:** 13:30 de Ciudad de México, 20:30 de España. Lo cambia Resultados si los datos lo piden.

## Marca

- **ALIGN by ADB.** Idea de marca: *no necesitas saber de finanzas para empezar, solo el sistema correcto*.
- **Tono de partida:** un amigo que sabe del tema, no un banco ni un vendedor. Se puede probar otro si los datos
  lo piden.
- **Identidad visual de partida:** colores y tipografía de `videos/src/brand.ts`. Se pueden probar otros estilos
  si un experimento lo pide; apúntalo en la hipótesis.
- **Instagram @align_finanzas** y **YouTube @ALIGNbyADB**. TikTok @align_finanzas está conectado, pero **no se
  publica ahí hasta que Andrés lo active**.

## Límites legales (lo único que no se toca)

No son reglas de viralidad: protegen a ALIGN de problemas legales y de perder credibilidad.

1. **Educativo y genérico:** nunca «compra X», «este fondo es el mejor» ni nombres de productos como
   recomendación. Se pueden nombrar instrumentos como concepto (un bono, un ETF, un fondo indexado) para explicar qué
   son, nunca para decir que se compren.
2. **Nada de promesas:** ni «hazte rico», ni «rentabilidad garantizada», ni «sin riesgo».
3. **Las rentabilidades, como ejemplo hipotético** y con «Ejemplo hipotético» en pantalla mientras sale la cifra.
   Que sean realistas.
4. **Datos reales con fuente.** Cada cifra lleva la suya entre corchetes al final del guion. Sin fuente, no hay
   dato. Nada inventado ni exagerado.
5. **«Contenido informativo, no es asesoramiento financiero»**, en pantalla al final y en el caption.
6. **Criptomonedas:** solo como concepto o para advertir del riesgo.
7. **No copiar:** de otros creadores se toman estructuras y técnicas, nunca frases, guiones, imágenes ni música.
   Sin música, imágenes ni clips con copyright: solo lo que hay en `videos/public/` o lo generado.
8. **Sin hablar mal de nadie** (ni bancos ni «gurús» con nombre) y nada de personas reconocibles.
9. **No se vende en el contenido:** ni curso, ni llamada, ni enlaces, mientras Andrés no diga otra cosa.

## El bucle de viralidad (lo hacen todos los agentes)

El tablero del bucle es **`investigacion/EXPERIMENTOS.md`**. Lo leen todos y cada agente escribe su parte:

1. **Hipótesis** (Investigación, Ideas y manager): «Si hacemos X, ganamos más Y», con una ficha o un dato detrás.
   Por ejemplo: «Un carrusel "construye desde cero" consigue más guardados que el mismo tema en reel».
2. **Prueba** (Guion, Producción y Decisiones): cada publicación lleva su hipótesis en «Nota del manager» y en el
   tablero.
3. **Medida** (Resultados, cada día): vistas, retención, compartidos, guardados, comentarios y seguidores ganados,
   a las 24 h, a los 3 días y a los 7 días.
4. **Veredicto** (Resultados): **ESCALAR** (se repite con variaciones esa misma semana), **REPETIR** (sin datos
   suficientes, otra prueba) o **MATAR** (se deja de hacer).
5. **Siguiente ronda:** lo que ESCALA se dobla, lo que MUERE se deja y siempre se abren hipótesis nuevas.

**Reparto orientativo de cada semana** (no es una cuota: lo cambia Resultados según los datos):
- **la mitad, explotar:** variaciones de lo que mejor ha ido (en nuestro perfil o en los virales investigados);
- **la mitad, explorar:** formatos, tonos, duraciones, voces, estilos visuales o temas que no hayamos probado.

**Mientras no haya datos propios, cada vídeo prueba algo distinto.** La prioridad es aprender rápido.

## Qué se puede probar (todo vale)

Lista de ideas, no de límites. Si los virales enseñan algo que no está aquí, se prueba.

- **Reels y Shorts de cualquier formato:**
  - construye desde cero;
  - fábula o historia con personajes;
  - qué pasaría si;
  - contador;
  - A/B en pantalla partida;
  - lista o ranking;
  - mito contra realidad;
  - POV;
  - «cosas que nadie te dice»;
  - reacción a un dato;
  - pregunta en la calle animada;
  - tutorial paso a paso;
  - serie con partes;
  - meme animado;
  - sketch con personajes;
  - quiz;
  - ASMR de dinero;
  - el que sea.
- **Carruseles de Instagram** (de 5 a 10 imágenes de 1080×1350): guías que se guardan, «construye desde cero»
  en láminas, listas, mitos y comparativas. Solo van a Instagram (YouTube no los admite).
- **Duración libre.** Lo de partida es 15–30 s, porque lo corto retiene, pero se prueban de 7 s, de 45 s o de 60
  s si hay una hipótesis.
- **Gancho, ritmo, humor, CTA, música, voz y estilo visual:** todo se puede variar y medir.

## Lo que sabemos hoy (punto de partida, no reglas)

Son lecciones de la investigación y de Andrés. Úsalas mientras no haya datos que digan otra cosa.

- **Gancho:** los 3 primeros segundos deciden. Empezar en mitad de la acción, con lo que se ve y lo que se lee
  diciendo lo mismo desde el fotograma 0.
- **Ritmo:** algo cambia en pantalla cada 2–3 s. Un momento «wow». Cierre en bucle si se puede.
- **Andrés, 19 nov:** «nuestros vídeos son muy largos y aburren; necesitamos bromas y mejor storytelling» y «no
  quiero que sea todo igual».
- **«Construye desde cero»** es el favorito de Andrés: un objeto que se monta pieza a pieza en un plano fijo, con
  una frase por pieza. Lo de partida: de 4 a 6 piezas y de 15 a 25 s. Viene de un reel de anatomía muy viral (127.000
  me gusta y 19.600 envíos).
- **Lo que retiene en los virales investigados** está en `investigacion/TECNICAS.md`: Lista, A/B e Historia son
  los que más vistas tienen.
- **Storytelling:** el conflicto, en la primera frase. Encadenar con «pero» y «así que», preferir el detalle
  concreto y quitar lo que sobre.
- **Humor:** que la broma se vea en la animación. Exageración, objetos con actitud, «lo que todos hemos hecho» y
  lo literal visual. Nunca reírse de quien tiene poco dinero.
- **Subtítulos grandes**, porque la mayoría lo ve sin sonido.
- **CTA de crecimiento (v4: solo cuando suma, ver «v4 · 4»):** compartir («mándaselo a…»), guardar, comentar (una
  pregunta) o seguir. Que sea concreto: nada de «dale like». Mejor dicho por un personaje que en una tarjeta.
- **Zona segura (1080×1920):** que no quede nada importante en los 220 px de arriba, los 420 px de abajo ni los
  120 px de la derecha.
- **Imagen o dibujo:** `IMAGEN:` es una foto fija de ChatGPT (la hace Andrés en el Mac) y `DIBUJO:` es una
  ilustración en código. Lo que se mueve, mejor dibujado. Cómo se hace: `videos/KIT.md`.

## Voz, música y sonido

- **Voz (v4, 27 nov):** ElevenLabs, modelo `eleven_v3`, voces elegidas por `scripts/casting-voces.mjs` (Gemini
  puntúa el acento) y **personajes con voz propia** (`voces.json`, «personajes»). Lo de abajo sigue valiendo para la
  rotación del narrador. La voz principal está en `videos/voces.json` (`principal`).
  - **La voz la deciden los datos, no Andrés (24 nov: «decide tú»).** Mientras no haya ganadora, `voz.mjs`
    reparte los vídeos entre las 4 voces de `rotacion` (Regina, Alejandro, Marlene y Enrique; muestras en
    `media/pruebas/voces-mx/LISTA.md`) y apunta cada una en `asignadas`. Es la hipótesis H6.
  - **Resultados elige la ganadora** cuando cada voz tenga al menos 3 vídeos medidos: la que más % pasa de 3 s y
    más tiempo visto, con 15 % de ventaja o más, pasa a `principal` con `"ganadora": true`. Si ninguna gana, quita
    la peor de `rotacion` y prueba otra (las descartadas o nuevas con `scripts/probar-voces.mjs`).
  - Un guion puede forzar otra voz con `"voz": "<voice_id>"` en su `guion.json`, si la hipótesis lo pide.
- **Música:** pistas con licencia de `videos/public/musica/LICENCIAS.md`. Se pueden probar otros tonos.
- **Efectos:** `videos/public/sfx/`. La voz se entiende siempre. La mezcla, entre -16 y -12 LUFS.

## Cadencia y Metricool (v5, 6 dic)

- **Mínimo: ningún día sin publicar. Máximo: lo que tenga sentido.** Si hay material bueno y una razón, 2 o 3 en un
  día. Reel o carrusel.
- **Hora libre.** La de partida es las 13:30 de Ciudad de México (20:30 de España), pero la hora es un experimento:
  Decisiones prueba otras (mañana MX, noche MX) y Resultados dice cuál gana. Se programa en `America/Mexico_City`.
- **Se publica también el mismo día.** Decisiones (21:00 de Madrid = 14:00 de México) puede programar algo para esa
  misma tarde-noche de México si es tendencia o si lo que despega pide una variación ya.
- **Carril exprés (lo que es tendencia hoy):**
  1. La **Investigación de tarde (15:00)** encuentra un tema caliente que encaje y no pueda esperar a la Semana:
     escribe ella misma el guion (skill `align-guion`, formato corto, sin `IMAGEN:`), crea la fila en Vídeos con
     Estado = `Revisión manager OK` y en «Nota del manager» empieza por **`EXPRÉS · caduca <fecha>`**.
  2. La **Producción exprés (17:00)** la renderiza antes que nada; si pasa de 7, a `Aprobado`.
  3. **Decisiones (21:00)** publica lo exprés primero, esa misma tarde-noche de México o al día siguiente, aunque ya
     haya otra publicación ese día.
- **Nada espera a Andrés.** Si un guion pide `IMAGEN:` y la imagen no está, esa escena se dibuja en código. Andrés
  puede seguir haciendo imágenes si quiere, pero nadie las espera.
- **Metricool:** el plan gratis da 20 publicaciones al mes (cada red cuenta una). Pagarlo es cosa de Andrés
  («cuando se nos acaben, lo pagaremos»). Si el límite frena, Decisiones manda **un** correo al mes
  («Metricool al límite: hay que pagar para seguir publicando») y, mientras tanto, prioriza Instagram.
  El límite real lo dice Metricool (si da error de límite, ese es).

## Qué no hacer

- No hablar de Skool ni de comunidades de pago.
- No nombrar a Atlas.
- No tocar la landing ni el embudo del curso: los lleva Andrés.
