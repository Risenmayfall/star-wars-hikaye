import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

const RIM = '#ffb070';

// Elips üzerindeki dişler: merkeze doğru uzanan küçük üçgenler (a0..a1 açı aralığında)
function disYol(cx: number, cy: number, rx: number, ry: number, n: number, boy: number, a0: number, a1: number) {
  let d = '';
  for (let i = 0; i < n; i += 1) {
    const th = a0 + ((a1 - a0) * (i + 0.5)) / n;
    const bx = cx + rx * Math.cos(th);
    const by = cy + ry * Math.sin(th);
    let dx = cx - bx;
    let dy = cy - by;
    const l = Math.hypot(dx, dy) || 1;
    dx /= l;
    dy /= l;
    let tx = -rx * Math.sin(th);
    let ty = ry * Math.cos(th);
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const hw = (((a1 - a0) / n) * (rx + ry)) / 4;
    d += `M${(bx - tx * hw).toFixed(1)} ${(by - ty * hw).toFixed(1)} L${(bx + tx * hw).toFixed(1)} ${(by + ty * hw).toFixed(1)} L${(bx + dx * boy).toFixed(1)} ${(by + dy * boy).toFixed(1)} Z `;
  }
  return d;
}

const HALKALAR: [number, number, number][] = [[0.97, 38, 13], [0.78, 30, 11], [0.58, 22, 9]];
const TUM_DISLER = HALKALAR.map(([k, n, b]) => disYol(250, 80, 205 * k, 56 * k, n, b, 0, Math.PI * 2)).join(' ');
const ON_DISLER = disYol(250, 80, 205, 56, 30, 15, 0, Math.PI);

// Mavna: yandan görünüş, güverte çizgisi y=120. Sağ uç kıç, tahta buradan uzanır (400x240)
function Mavna({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 240) / 400} viewBox="0 0 400 240">
      <Defs>
        <LinearGradient id="jm-govde" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#3a2519" />
          <Stop offset="0.5" stopColor="#130c08" />
          <Stop offset="1" stopColor="#040202" />
        </LinearGradient>
        <LinearGradient id="jm-yelken" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#6b472c" />
          <Stop offset="1" stopColor="#24160d" />
        </LinearGradient>
        <RadialGradient id="jm-itki" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffb070" stopOpacity="0.5" />
          <Stop offset="1" stopColor="#ffb070" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={200} cy={200} rx={150} ry={12} fill="url(#jm-itki)" />
      {/* gövde */}
      <Path d="M8 112 L392 112 L378 172 Q300 196 200 198 Q100 196 22 172 Z" fill="url(#jm-govde)" stroke="#050302" strokeWidth={1.4} />
      <Path d="M24 150 Q200 180 376 150" stroke="#000000" strokeOpacity={0.6} strokeWidth={3} fill="none" />
      <Path d="M60 126 L340 126 M70 138 L330 138" stroke="#000000" strokeOpacity={0.35} strokeWidth={1.2} />
      {/* kıç ve pruva kuleleri */}
      <Path d="M6 112 L2 86 L24 86 L26 112 Z" fill="#0d0705" />
      <Path d="M394 112 L398 86 L376 86 L374 112 Z" fill="#0d0705" />
      {/* güverte */}
      <Rect x={6} y={110} width={388} height={9} fill="#0a0604" />
      <Path d="M6 110 L394 110" stroke={RIM} strokeOpacity={0.5} strokeWidth={1.2} />
      {/* korkuluk */}
      <Path d="M30 90 L184 90" stroke="#0a0604" strokeWidth={3.4} />
      {[30, 84, 138, 184].map((x) => (
        <Rect key={x} x={x - 1.6} y={90} width={3.2} height={20} fill="#0a0604" />
      ))}
      {/* direk ve yelken */}
      <Rect x={60} y={8} width={5} height={104} fill="#0a0604" />
      <Path d="M66 12 L66 104 L180 104 Z" fill="url(#jm-yelken)" stroke="#0a0604" strokeWidth={1} />
      <Path d="M66 12 L180 104" stroke={RIM} strokeOpacity={0.55} strokeWidth={1.2} />
      <Path d="M66 40 L120 104 M66 70 L150 104" stroke="#000000" strokeOpacity={0.35} strokeWidth={1} />
      <Path d="M392 112 L378 172" stroke={RIM} strokeOpacity={0.55} strokeWidth={1.4} fill="none" />
    </Svg>
  );
}

// Sarlacc: arka katman. Kum halka, karanlık ağız ve üç dişli halka (500x160)
function SarlaccArka({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 160) / 500} viewBox="0 0 500 160">
      <Defs>
        <LinearGradient id="sl-kum" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#5a3820" />
          <Stop offset="0.7" stopColor="#8a5a34" />
          <Stop offset="1" stopColor="#d99a60" />
        </LinearGradient>
        <RadialGradient id="sl-agiz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#020101" />
          <Stop offset="0.6" stopColor="#1a0805" />
          <Stop offset="1" stopColor="#3d150b" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={250} cy={80} rx={245} ry={72} fill="url(#sl-kum)" stroke="#2a1608" strokeWidth={1.5} />
      <Ellipse cx={250} cy={80} rx={205} ry={56} fill="url(#sl-agiz)" />
      <Path d={TUM_DISLER} fill="#d8cdb0" stroke="#3b2c18" strokeWidth={0.7} strokeLinejoin="round" />
      <Ellipse cx={250} cy={82} rx={60} ry={17} fill="#020101" />
      <Path d="M12 78 A238 66 0 0 1 488 78" stroke={RIM} strokeOpacity={0.4} strokeWidth={1.4} fill="none" />
    </Svg>
  );
}

// Sarlacc: ön katman. Alt dudak ve öne bakan dişler; düşen karakterler arkasında kalır
function SarlaccOn({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 160) / 500} viewBox="0 0 500 160">
      <Defs>
        <LinearGradient id="sl-on" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#6a4426" />
          <Stop offset="0.7" stopColor="#a06a3a" />
          <Stop offset="1" stopColor="#e8a96a" />
        </LinearGradient>
      </Defs>
      <Path d="M5 80 A245 72 0 0 0 495 80 L455 80 A205 56 0 0 1 45 80 Z" fill="url(#sl-on)" stroke="#2a1608" strokeWidth={1.5} />
      <Path d={ON_DISLER} fill="#e6dcc0" stroke="#3b2c18" strokeWidth={0.7} strokeLinejoin="round" />
      <Path d="M30 112 A230 66 0 0 0 470 112" stroke="#000000" strokeOpacity={0.25} strokeWidth={2} fill="none" />
      <Path d="M420 126 A230 66 0 0 0 478 96" stroke={RIM} strokeOpacity={0.55} strokeWidth={1.6} fill="none" />
    </Svg>
  );
}

// Dokunaç: alt uç çukura bağlıdır (44x170)
function Dokunac({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 44 170">
      <Defs>
        <LinearGradient id="sl-dok" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#1a100a" />
          <Stop offset="1" stopColor="#4a3220" />
        </LinearGradient>
      </Defs>
      <Path d="M20 170 C4 130 34 96 16 56 C10 40 20 24 26 8" stroke="#050302" strokeWidth={14} strokeLinecap="round" fill="none" />
      <Path d="M20 170 C4 130 34 96 16 56 C10 40 20 24 26 8" stroke="url(#sl-dok)" strokeWidth={11} strokeLinecap="round" fill="none" />
      <Path d="M24 168 C8 130 38 96 20 56 C14 40 24 24 30 8" stroke={RIM} strokeOpacity={0.45} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <Circle cx={27} cy={8} r={5.5} fill="#2a1a10" />
      <Path d="M18 140 L24 138 M14 110 L22 108 M20 80 L26 80" stroke="#000000" strokeOpacity={0.5} strokeWidth={1.2} />
    </Svg>
  );
}

export const JabbaMavna = memo(Mavna);
export const SarlaccArkaKatman = memo(SarlaccArka);
export const SarlaccOnKatman = memo(SarlaccOn);
export const SarlaccDokunac = memo(Dokunac);