// Ejemplo: piezas de remocn (MIT) dentro del kit. Se instalan con `node scripts/remocn-add.mjs <nombre>`.
// 6 s, 30 fps, vertical. Solo es una prueba: no se publica.
import {AbsoluteFill, Sequence} from 'remotion';
import type {Caption} from '@remotion/captions';
import {CaptionKaraoke} from '../remocn/components/remocn/caption-karaoke';
import {NumberWheel} from '../remocn/components/remocn/number-wheel';
import {CounterReveal} from '../remocn/components/remocn/counter-reveal';

export const DURACION_EJREMOCN = 180;

const palabras = ['Cien', 'al', 'mes', 'durante', 'treinta', 'años…', 'y', 'mira', 'la', 'cifra'];
const captions: Caption[] = palabras.map((text, i) => ({
  text: (i ? ' ' : '') + text,
  startMs: i * 260,
  endMs: i * 260 + 240,
  timestampMs: i * 260 + 120,
  confidence: 1,
}));

export const EJRemocn: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b0f'}}>
    <Sequence durationInFrames={90}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{position: 'relative', width: '100%', height: 220}}>
          <NumberWheel from={0} to={121997} fontSize={170} color="#ffffff" />
        </div>
        <div style={{color: '#9ca3af', fontSize: 40, marginTop: 40, fontFamily: 'Inter, sans-serif'}}>
          al 7 % hipotético
        </div>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={90} durationInFrames={90}>
      <CounterReveal word="intereses" theme="dark" />
    </Sequence>
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 420}}>
      <CaptionKaraoke captions={captions} fontSize={72} activeColor="#22c55e" style={{fontFamily: 'Inter, sans-serif'}} />
    </AbsoluteFill>
  </AbsoluteFill>
);
