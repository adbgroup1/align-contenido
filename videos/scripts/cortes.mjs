// Dónde cortar una grabación de una tirada: en el silencio REAL del audio, no donde dicen los tiempos de ElevenLabs.
// (29 dic: sus tiempos llegan hasta 0,12 s tarde y la primera sílaba de una escena se quedaba al final de la anterior.)

/** Niveles en dB cada 5 ms, sobre ventanas de 10 ms, de un PCM s16 mono */
export const niveles = (pcm, hz) => {
  const paso = Math.round(hz * 0.005), out = [];
  for (let i = 0; i + paso * 2 <= pcm.length; i += paso) {
    let s = 0;
    for (let j = i; j < i + paso * 2; j++) s += pcm[j] * pcm[j];
    out.push(10 * Math.log10(s / (paso * 2) / 32768 ** 2 + 1e-10));
  }
  return out;
};

/** PCM y frecuencia de un WAV s16 mono */
export const leerWav = (b) => {
  const d = b.indexOf("data");
  const n = Math.min(b.readUInt32LE(d + 4), b.length - d - 8) >> 1;
  const pcm = new Int16Array(n);
  for (let i = 0; i < n; i++) pcm[i] = b.readInt16LE(d + 8 + i * 2);
  return { pcm, hz: b.readUInt32LE(24) };
};

/**
 * Segundo en el que cortar entre dos frases. `antes` = fin de la última palabra; `despues` = inicio de la siguiente.
 * `suena`: la siguiente abre con risa o suspiro, así que se corta en el primer silencio y no en el último.
 * Devuelve { corte, silencio }: `silencio` = segundos callados alrededor (menos de 0,05 = las frases van pegadas).
 */
export const buscarCorte = (db, antes, despues, suena = false) => {
  const a = Math.max(0, Math.floor((antes - 0.15) / 0.005)), b = Math.min(db.length - 1, Math.ceil((despues + 0.06) / 0.005));
  const zona = db.slice(a, b + 1);
  const orden = [...db].sort((x, y) => x - y);
  const habla = orden[Math.floor(orden.length * 0.8)];
  const umbral = Math.max(Math.min(...zona) + 6, habla - 32);
  const tramos = [];
  let ini = null;
  zona.forEach((v, i) => {
    if (v <= umbral && ini === null) ini = i;
    if ((v > umbral || i === zona.length - 1) && ini !== null) {
      tramos.push([a + ini, a + (v > umbral ? i : i + 1)]);
      ini = null;
    }
  });
  const largo = (t) => (t[1] - t[0]) * 0.005;
  const buenos = tramos.filter((t) => largo(t) >= 0.05);
  const t = (suena ? buenos[0] : null) ?? [...tramos].sort((x, y) => largo(y) - largo(x))[0];
  const L = largo(t), fin = t[1] * 0.005, com = t[0] * 0.005;
  return { corte: suena ? com + Math.min(0.12, L / 2) : fin - Math.min(0.06, L / 2), silencio: L };
};
