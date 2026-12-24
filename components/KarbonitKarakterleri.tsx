import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

const RIM = '#ffb070';

type Boyut = { w: number; h: number };

// Kenar ışığı: ışık çukurdan geldiği için figürlerin çukura bakan kenarı turuncu parlar
function Rim({ d, o = 0.55, k = 1.2 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke={RIM} strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Koyu dikiş ve panel arası çizgisi
function Dikis({ d, o = 0.55, k = 1 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke="#050403" strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Zırh üzerindeki yumuşak ışık vurgusu
function Vurgu({ d, o = 0.28, k = 1.2 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke="#ffffff" strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Döndürülmüş dikdörtgenin yol tanımı (fişek kayışındaki ceplerde kullanılır)
function kutu(cx: number, cy: number, w: number, h: number, aci: number) {
  const a = (aci * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const p = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(
    ([x, y]) => `${(cx + x * c - y * s).toFixed(1)} ${(cy + x * s + y * c).toFixed(1)}`
  );
  return `M${p.join(' L')} Z`;
}

// Kontur boyunca testere dişli kürk kenarı üretir (Chewbacca için)
function kurk(noktalar: [number, number][], genlik: number) {
  let d = `M${noktalar[0][0]} ${noktalar[0][1]}`;
  for (let i = 1; i <= noktalar.length; i += 1) {
    const [x0, y0] = noktalar[i - 1];
    const [x1, y1] = noktalar[i % noktalar.length];
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5));
    const nx = -(y1 - y0);
    const ny = x1 - x0;
    const len = Math.hypot(nx, ny) || 1;
    for (let k = 1; k <= n; k += 1) {
      const f = k / n;
      const off = k % 2 ? genlik : -genlik * 0.3;
      d += ` L${(x0 + (x1 - x0) * f + (nx / len) * off).toFixed(1)} ${(y0 + (y1 - y0) * f + (ny / len) * off).toFixed(1)}`;
    }
  }
  return `${d} Z`;
}

const CHEW_KONTUR: [number, number][] = [
  [60, 12], [84, 12], [92, 30], [90, 50], [110, 70], [122, 120], [124, 176], [120, 198], [108, 192],
  [104, 132], [102, 196], [106, 290], [112, 298], [84, 298], [84, 232], [70, 232], [70, 298], [42, 298],
  [36, 294], [40, 200], [22, 200], [16, 176], [18, 120], [32, 70], [48, 50], [48, 28],
];
const CHEW_D = kurk(CHEW_KONTUR, 3.2);

// Kürk tutamları: sabit tohumlu, her çalıştırmada aynı
const tutam = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const CHEW_KURK = Array.from({ length: 34 }, (_, i) => {
  const x = 28 + tutam(i, 1) * 88;
  const y = 76 + tutam(i, 2) * 210;
  const e = (tutam(i, 3) - 0.5) * 6;
  return `M${x.toFixed(1)} ${y.toFixed(1)} q${e.toFixed(1)} 6 ${(e / 2).toFixed(1)} ${(10 + tutam(i, 4) * 8).toFixed(1)}`;
}).join(' ');

// Stormtrooper: açık renkli zırh, kask ve tüfek (100x260)
function Stormtrooper({ w, h }: Boyut) {
  const zirh = 'url(#kk-tr)';
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-tr" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#25221f" />
          <Stop offset="0.5" stopColor="#6c6862" />
          <Stop offset="1" stopColor="#c4bfb4" />
        </LinearGradient>
      </Defs>

      {/* bacaklar */}
      <Path d="M36 146 L34 200 L66 200 L66 146 Z" fill="#0a0908" />
      <Path d="M35 152 L33 197 L49 197 L50 152 Z M52 152 L51 197 L67 197 L66 152 Z" fill={zirh} />
      <Path d="M32 195 Q41 190 50 195 L49 207 Q41 211 33 207 Z M51 195 Q59 190 68 195 L67 207 Q59 211 52 207 Z" fill={zirh} />
      <Path d="M34 207 L33 243 L49 243 L48 207 Z M52 207 L51 243 L67 243 L66 207 Z" fill={zirh} />
      <Path d="M30 241 L50 241 L50 257 L24 257 Q24 247 30 241 Z M50 241 L70 241 Q76 247 76 257 L50 257 Z" fill="#2c2926" />
      <Dikis d="M34 228 L48 228 M52 228 L66 228 M41 197 L41 207 M59 197 L59 207" o={0.5} />
      <Vurgu d="M67 152 L67 197 M67 210 L66 243" o={0.3} />

      {/* kemer, kasık plakası ve kılıf */}
      <Path d="M30 138 L70 138 L72 154 L28 154 Z" fill="#0d0c0b" />
      <Path d="M33 140 L67 140 L68 146 L32 146 Z" fill={zirh} />
      <Rect x={47} y={140.5} width={6} height={5.5} fill="#0d0c0b" stroke="#58544d" strokeWidth={0.6} />
      <Path d="M44 154 L56 154 L55 171 L45 171 Z" fill={zirh} />
      <Rect x={26} y={148} width={9} height={22} rx={2} fill="#1b1917" />

      {/* karın bantları */}
      <Path d="M34 116 L66 116 L67 138 L33 138 Z" fill="#0d0c0b" />
      <Rect x={35} y={118} width={30} height={4.6} rx={1.5} fill={zirh} />
      <Rect x={35} y={124.4} width={30} height={4.6} rx={1.5} fill={zirh} />
      <Rect x={35} y={130.8} width={30} height={4.6} rx={1.5} fill={zirh} />

      {/* göğüs */}
      <Path d="M29 70 Q50 60 71 70 L72 112 Q50 120 28 112 Z" fill={zirh} />
      <Dikis d="M50 63 L50 117 M31 82 Q41 90 49 82 M69 82 Q59 90 51 82 M31 100 L47 104 M69 100 L53 104" o={0.5} />
      <Vurgu d="M32 74 Q50 66 68 74" o={0.35} />

      {/* omuz zırhları */}
      <Path d="M17 66 Q25 56 35 66 L33 88 Q25 93 18 85 Z M83 66 Q75 56 65 66 L67 88 Q75 93 82 85 Z" fill={zirh} />
      <Dikis d="M20 72 L33 72 M20 80 L33 80 M80 72 L67 72 M80 80 L67 80" o={0.45} />

      {/* sol kol aşağıda */}
      <Path d="M19 88 L31 88 L30 112 L20 112 Z" fill={zirh} />
      <Path d="M19 111 L31 111 L31 120 L19 120 Z" fill="#14120f" />
      <Path d="M19 121 L31 121 L30 148 L21 148 Z" fill={zirh} />
      <Path d="M20 148 L31 148 L30 160 Q25 165 20 160 Z" fill="#1a1816" />

      {/* tüfek: iki elle çaprazına tutulur */}
      <Path d="M22 154 L88 104 L92 109 L26 160 Z" fill="#121110" stroke="#35312c" strokeWidth={0.8} />
      <Path d="M44 138 L52 132 L55 138 L47 144 Z" fill="#1d1b19" />
      <Path d="M88 104 L94 100 L96 104 L92 109 Z" fill="#0b0a09" />

      {/* sağ kol: tüfeği ortasından tutar */}
      <Path d="M69 88 L81 88 L81 112 L71 112 Z" fill={zirh} />
      <Path d="M70 111 L80 111 L66 134 L56 129 Z" fill={zirh} />
      <Circle cx={57} cy={131} r={5} fill="#1a1816" />

      {/* boyun ve kask */}
      <Path d="M44 52 L56 52 L56 63 L44 63 Z" fill="#0d0c0b" />
      <Dikis d="M44 56 L56 56 M44 59 L56 59" o={0.6} />
      <Path d="M50 5 C34 5 30 19 31 32 C31 45 36 54 40 56 L60 56 C64 54 69 45 69 32 C70 19 66 5 50 5 Z" fill={zirh} />
      <Path d="M32 23 Q50 18 68 23 L68 28 Q50 24 32 28 Z" fill="#14120f" />
      <Path d="M37 26 Q43 22 47 27 L45 37 Q40 39 37 33 Z M63 26 Q57 22 53 27 L55 37 Q60 39 63 33 Z" fill="#050403" />
      <Path d="M48 31 L52 31 L51 42 L49 42 Z" fill="#14120f" />
      <Path d="M43 44 L57 44 L56 53 L44 53 Z" fill="#14120f" />
      <Dikis d="M46 45 L46 52 M50 45 L50 53 M54 45 L54 52 M38 37 L36 45 M62 37 L64 45" o={0.65} />
      <Circle cx={30.5} cy={32} r={3.4} fill="#14120f" />
      <Circle cx={69.5} cy={32} r={3.4} fill="#14120f" />
      <Vurgu d="M40 12 Q50 7 60 12" o={0.4} />

      {/* kenar ışığı */}
      <Rim d="M69 32 C69 45 64 54 60 56" o={0.75} />
      <Rim d="M83 66 L82 85" o={0.7} />
      <Rim d="M71 70 L72 112" o={0.6} />
      <Rim d="M81 88 L81 112" o={0.5} />
      <Rim d="M67 152 L67 197 M67 210 L66 243" o={0.55} />
    </Svg>
  );
}

// Vader: kaskı, göğüs paneli ve uzun pelerini (130x300)
function Vader({ w, h }: Boyut) {
  const g = 'url(#kk-vd)';
  return (
    <Svg width={w} height={h} viewBox="0 0 130 300">
      <Defs>
        <LinearGradient id="kk-vd" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#07090c" />
          <Stop offset="0.6" stopColor="#151b25" />
          <Stop offset="1" stopColor="#3a4658" />
        </LinearGradient>
        <LinearGradient id="kk-vd-p" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#030405" />
          <Stop offset="1" stopColor="#10141b" />
        </LinearGradient>
      </Defs>

      {/* pelerin */}
      <Path d="M40 70 C24 130 18 220 6 298 L124 298 C112 220 106 130 90 70 Z" fill="url(#kk-vd-p)" />
      <Dikis d="M52 90 C46 150 40 230 34 296 M78 90 C84 150 90 230 96 296 M65 100 L65 296" o={0.5} />
      <Rim d="M90 72 C106 130 112 220 124 298" o={0.4} />

      {/* bacaklar ve botlar */}
      <Path d="M46 150 L42 286 L63 286 L65 172 L67 286 L88 286 L84 150 Z" fill={g} />
      <Path d="M44 214 Q53 209 62 214 L61 226 Q53 230 45 226 Z M69 214 Q78 209 87 214 L86 226 Q78 230 70 226 Z" fill={g} />
      <Path d="M40 284 L64 284 L66 299 L32 299 Q32 290 40 284 Z M66 284 L90 284 Q98 290 98 299 L64 299 Z" fill="#050608" />
      <Dikis d="M65 172 L65 284 M44 240 L62 240 M68 240 L86 240" o={0.5} />
      <Vurgu d="M84 150 L88 286" o={0.25} />

      {/* kemer */}
      <Path d="M43 140 L87 140 L88 156 L42 156 Z" fill="#06080b" />
      <Rect x={57} y={142} width={16} height={12} rx={2} fill="#10151c" stroke="#2a3342" />
      <Circle cx={61} cy={148} r={1.3} fill="#ff4d4d" />
      <Circle cx={65} cy={148} r={1.3} fill="#4da6ff" />
      <Circle cx={69} cy={148} r={1.3} fill="#58e07a" />
      <Rect x={45} y={143} width={8} height={10} rx={1.5} fill="#0e1218" />
      <Rect x={77} y={143} width={8} height={10} rx={1.5} fill="#0e1218" />

      {/* gövde ve göğüs paneli */}
      <Path d="M40 74 C34 90 36 126 42 142 L88 142 C94 126 96 90 90 74 C78 66 52 66 40 74 Z" fill={g} />
      <Rect x={53} y={88} width={24} height={26} rx={2} fill="#090c11" stroke="#252e3b" />
      <Circle cx={58} cy={94} r={1.7} fill="#ff4d4d" />
      <Circle cx={65} cy={94} r={1.7} fill="#4da6ff" />
      <Circle cx={72} cy={94} r={1.7} fill="#58e07a" />
      <Rect x={56} y={100} width={18} height={2} fill="#2a3342" />
      <Rect x={56} y={105} width={11} height={2} fill="#2a3342" />
      <Rect x={69} y={105} width={5} height={2} fill="#ff4d4d" opacity={0.7} />
      <Dikis d="M44 84 L52 130 M86 84 L78 130 M52 120 L78 120" o={0.5} />
      <Vurgu d="M44 78 Q65 70 86 78" o={0.3} />

      {/* omuz zırhları ve kollar */}
      <Path d="M31 70 Q40 63 49 70 L47 86 Q39 90 30 83 Z M99 70 Q90 63 81 70 L83 86 Q91 90 100 83 Z" fill={g} />
      <Path d="M32 82 C26 102 26 126 28 150 L41 150 C40 126 41 102 45 86 Z M98 82 C104 102 104 126 102 150 L89 150 C90 126 89 102 85 86 Z" fill={g} />
      <Path d="M27 128 L42 128 L41 150 L28 150 Z M103 128 L88 128 L89 150 L102 150 Z" fill="#0a0d12" />
      <Path d="M28 150 L41 150 L40 164 Q34 168 28 164 Z M102 150 L89 150 L90 164 Q96 168 102 164 Z" fill="#050608" />

      {/* kask */}
      <Path d="M52 60 L78 60 L80 72 L50 72 Z" fill="#05070a" />
      <Dikis d="M52 64 L78 64 M52 68 L78 68" o={0.7} />
      <Path d="M65 2 C46 2 38 18 40 36 C40 44 42 50 46 56 L84 56 C88 50 90 44 90 36 C92 18 84 2 65 2 Z" fill={g} />
      <Path d="M44 50 L38 64 Q65 70 92 64 L86 50 Z" fill="#06080b" />
      <Path d="M43 24 C51 10 79 10 87 24 L84 30 C77 20 53 20 46 30 Z" fill="#05070a" />
      <Path d="M49 30 L62 32 L61 40 L51 38 Z M81 30 L68 32 L69 40 L79 38 Z" fill="#05070a" stroke="#2a3342" strokeWidth={0.7} />
      <Path d="M65 38 L61 50 L69 50 Z" fill="#05070a" />
      <Path d="M57 51 L73 51 L72 58 L58 58 Z" fill="#05070a" />
      <Dikis d="M60 52 L60 58 M63 52 L63 58 M67 52 L67 58 M70 52 L70 58 M48 46 L56 48 M82 46 L74 48" o={0.7} />
      <Vurgu d="M52 12 Q65 4 78 12" o={0.3} />
      <Rim d="M90 36 C92 18 84 2 65 2" o={0.7} />
      <Rim d="M88 50 L90 62" o={0.5} />
      <Rim d="M90 74 C96 90 94 126 88 142" o={0.5} />
      <Rim d="M99 70 L100 83 M103 128 L102 150" o={0.45} />
    </Svg>
  );
}

// Leia: örgü saçlı, uzun pelerinli (100x260)
function Leia({ w, h }: Boyut) {
  const g = 'url(#kk-ly)';
  const orgu = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI * (i / 8);
    return { x: 51 + 18 * Math.cos(a), y: 34 - 22 * Math.sin(a) };
  });
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-ly" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#140f10" />
          <Stop offset="0.6" stopColor="#3a2f2f" />
          <Stop offset="1" stopColor="#7d6558" />
        </LinearGradient>
      </Defs>

      {/* pelerin ve elbise */}
      <Path d="M36 64 C24 100 18 180 10 256 L90 256 C82 180 76 100 64 64 Z" fill="#0c0809" />
      <Path d="M37 72 C31 92 36 116 40 132 C38 172 30 214 24 256 L78 256 C72 214 64 172 62 132 C66 116 70 92 64 72 C57 66 44 66 37 72 Z" fill={g} />
      <Dikis d="M50 140 C49 190 47 230 46 256 M40 150 C37 190 32 226 29 256 M60 150 C62 190 68 226 72 256" o={0.5} />
      <Vurgu d="M62 140 C66 190 72 226 76 256" o={0.2} />

      {/* kemer */}
      <Path d="M39 126 Q50 133 63 126 L63 136 Q50 143 39 136 Z" fill="#0b0708" />
      <Rect x={45} y={128} width={11} height={9} rx={2} fill="none" stroke={RIM} strokeOpacity={0.6} />

      {/* geniş kollar ve eller */}
      <Path d="M35 76 C26 98 22 132 24 170 C26 181 38 183 40 170 C40 140 40 108 44 84 Z" fill={g} />
      <Path d="M65 76 C74 98 78 132 76 170 C74 181 62 183 60 170 C60 140 60 108 56 84 Z" fill={g} />
      <Dikis d="M28 120 C27 140 27 156 28 170 M72 120 C73 140 73 156 72 170" o={0.45} />
      <Circle cx={31} cy={176} r={4.5} fill="#1a1213" />
      <Circle cx={69} cy={176} r={4.5} fill="#1a1213" />

      {/* yaka, boyun ve saç */}
      <Path d="M44 52 L44 68 L57 68 L57 52 Z" fill="#0b0708" />
      <Path d="M36 68 C42 72 46 78 51 92 C56 78 60 72 66 68 C60 70 56 66 51 66 C46 66 42 70 36 68 Z" fill="#0b0708" />
      <Path d="M34 38 C26 52 28 70 34 86" stroke="#0b0708" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M68 38 C76 52 74 70 68 86" stroke="#0b0708" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M38 38 C38 18 64 18 64 38 C64 50 58 59 51 59 C44 59 38 50 38 38 Z" fill={g} />
      <Path d="M35 36 C33 12 69 12 67 36 C64 24 38 24 35 36 Z" fill="#0b0708" />
      {orgu.map((p, i) => (
        <Ellipse key={i} cx={p.x} cy={p.y} rx={4.2} ry={2.8} fill="#1a1213" stroke={RIM} strokeOpacity={0.35} strokeWidth={0.6} />
      ))}

      {/* kenar ışığı */}
      <Rim d="M64 38 C64 50 58 59 51 59" o={0.65} />
      <Rim d="M64 72 C70 92 66 116 62 132 C64 172 72 214 78 256" o={0.55} />
      <Rim d="M65 76 C74 98 78 132 76 170" o={0.5} />
      <Rim d="M64 64 C76 100 82 180 90 256" o={0.3} />
    </Svg>
  );
}

// Chewbacca: kürklü gövde, fişek kayışı ve yüz (140x300)
function Chewbacca({ w, h }: Boyut) {
  const cepler = [0, 1, 2, 3, 4, 5].map((i) => kutu(44 + i * 12.5, 86 + i * 15.6, 8, 11, 51));
  return (
    <Svg width={w} height={h} viewBox="0 0 140 300">
      <Defs>
        <LinearGradient id="kk-chew" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#0b0705" />
          <Stop offset="0.6" stopColor="#24170f" />
          <Stop offset="1" stopColor="#5a3d28" />
        </LinearGradient>
      </Defs>
      <Path d={CHEW_D} fill="url(#kk-chew)" />
      <Path d={CHEW_KURK} stroke="#050302" strokeOpacity={0.5} strokeWidth={1.3} fill="none" strokeLinecap="round" />

      {/* yüz */}
      <Path d="M50 28 C54 18 88 18 90 30 C90 44 84 52 70 54 C56 52 50 44 50 28 Z" fill="#2a1b12" />
      <Ellipse cx={72} cy={40} rx={11} ry={9} fill="#3a271a" />
      <Path d="M52 24 Q68 16 90 24" stroke="#050302" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Ellipse cx={64} cy={30} rx={3.2} ry={2.2} fill="#050302" />
      <Ellipse cx={80} cy={30} rx={3.2} ry={2.2} fill="#050302" />
      <Circle cx={65} cy={29.4} r={0.9} fill={RIM} />
      <Circle cx={81} cy={29.4} r={0.9} fill={RIM} />
      <Path d="M68 36 L76 36 L72 41 Z" fill="#050302" />
      <Path d="M64 46 Q72 51 80 46" stroke="#050302" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Path d="M60 50 L56 64 M66 52 L64 66 M74 52 L76 66 M80 50 L84 64" stroke="#2a1b12" strokeWidth={3.2} strokeLinecap="round" />

      {/* fişek kayışı ve cepleri */}
      <Path d="M30 74 L114 172" stroke="#0a0705" strokeWidth={11} strokeLinecap="round" />
      <Path d="M31 71 L115 169" stroke="#6b5240" strokeOpacity={0.45} strokeWidth={1.2} />
      {cepler.map((d, i) => (
        <Path key={i} d={d} fill="#1c130d" stroke="#6b5240" strokeOpacity={0.5} strokeWidth={0.8} />
      ))}
      <Path d="M36 190 L108 190" stroke="#0a0705" strokeWidth={8} strokeLinecap="round" />
      <Rect x={66} y={185} width={12} height={10} rx={2} fill="#2a1b12" stroke="#6b5240" strokeOpacity={0.5} />

      {/* kenar ışığı */}
      <Rim d="M92 30 L90 50 L110 70 L122 120 L124 176" o={0.65} />
      <Rim d="M84 12 L92 30" o={0.45} />
      <Rim d="M104 132 L106 290" o={0.45} />
      <Rim d="M90 20 C92 30 90 44 80 52" o={0.4} />
    </Svg>
  );
}

// Han Solo: yelek, silah kemeri ve kılıf (100x260)
function Han({ w, h }: Boyut) {
  const g = 'url(#kk-han)';
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-han" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#14100d" />
          <Stop offset="0.6" stopColor="#3a2e26" />
          <Stop offset="1" stopColor="#7d6450" />
        </LinearGradient>
      </Defs>

      {/* bacaklar ve botlar */}
      <Path d="M34 150 L32 246 L49 246 L51 156 Z M51 156 L55 246 L72 246 L67 150 Z" fill={g} />
      <Path d="M29 238 L50 238 L50 257 L24 257 Q24 244 29 238 Z M52 238 L74 238 Q78 246 78 257 L52 257 Z" fill="#0a0806" />
      <Dikis d="M41 160 L40 236 M61 160 L63 236" o={0.4} />

      {/* silah kemeri ve kılıf */}
      <Path d="M62 154 L77 152 L79 198 L65 200 Z" fill="#0a0806" />
      <Path d="M66 198 L76 197 L76 206 L67 207 Z" fill="#1a1410" />
      <Rect x={31} y={146} width={42} height={9} rx={1.5} fill="#0a0806" />
      <Rect x={47} y={147} width={9} height={7} rx={1.5} fill="none" stroke="#9a8060" strokeOpacity={0.7} strokeWidth={0.8} />

      {/* gömlek ve yelek */}
      <Path d="M31 72 C26 96 28 132 32 148 L70 148 C74 132 76 96 71 72 C61 64 41 64 31 72 Z" fill={g} />
      <Path d="M33 74 L48 70 L46 148 L34 148 Z M69 74 L54 70 L56 148 L68 148 Z" fill="#0d0a08" />
      <Dikis d="M48 70 L46 148 M54 70 L56 148" o={0.7} />
      <Path d="M42 66 L51 82 L60 66 Z" fill="#2b2119" />
      <Vurgu d="M36 76 L46 74 M56 74 L66 76" o={0.2} />

      {/* kollar ve eller */}
      <Path d="M30 76 C22 98 20 128 22 150 L32 152 C32 128 36 100 41 82 Z" fill={g} />
      <Path d="M71 76 C79 98 81 128 79 150 L69 152 C69 128 65 100 60 82 Z" fill={g} />
      <Path d="M21 126 L33 128 L32 152 L22 150 Z M80 126 L68 128 L69 152 L79 150 Z" fill="#241b15" />
      <Circle cx={26} cy={158} r={5.5} fill="#0a0806" />
      <Circle cx={76} cy={158} r={5.5} fill="#0a0806" />

      {/* boyun, baş ve saç */}
      <Path d="M45 54 L45 68 L58 68 L58 54 Z" fill="#0a0806" />
      <Path d="M37 32 C37 12 65 12 65 32 C65 46 59 58 51 58 C43 58 37 46 37 32 Z" fill={g} />
      <Path d="M35 30 C33 6 69 4 67 30 C63 19 44 16 35 30 Z" fill="#0a0806" />
      <Path d="M44 14 Q54 6 64 14" stroke="#3a2e26" strokeWidth={1.4} fill="none" />

      {/* kenar ışığı */}
      <Rim d="M65 32 C65 46 59 58 51 58" o={0.65} />
      <Rim d="M71 72 C76 96 74 132 70 148" o={0.6} />
      <Rim d="M71 76 C79 98 81 128 79 150" o={0.5} />
      <Rim d="M67 150 L72 246" o={0.45} />
    </Svg>
  );
}

// Boba Fett: Mandalore zırhı, T vizör ve tüfek (90x260)
function Boba({ w, h }: Boyut) {
  const g = 'url(#kk-bb)';
  return (
    <Svg width={w} height={h} viewBox="0 0 90 260">
      <Defs>
        <LinearGradient id="kk-bb" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#0c100c" />
          <Stop offset="0.55" stopColor="#2e3a2c" />
          <Stop offset="1" stopColor="#7a8c76" />
        </LinearGradient>
      </Defs>

      {/* pelerin ve jetpack */}
      <Path d="M14 60 L4 150 L10 156 L16 150 L22 160 L28 150 L32 72 Z" fill="#14180f" />
      <Path d="M60 64 L72 62 L74 128 L62 130 Z" fill="#3a4538" />
      <Path d="M63 128 L73 128 L72 140 L64 140 Z" fill="#12160f" />

      {/* bacaklar */}
      <Path d="M30 150 L28 248 L44 248 L46 158 Z M44 158 L48 248 L64 248 L60 150 Z" fill={g} />
      <Path d="M26 196 Q35 191 44 196 L43 208 Q35 212 27 208 Z M46 196 Q55 191 63 196 L62 208 Q54 212 47 208 Z" fill="#46543f" />
      <Path d="M24 246 L44 246 L46 258 L22 258 Z M46 246 L66 246 L68 258 L44 258 Z" fill="#070907" />
      <Dikis d="M36 150 L35 196 M54 150 L55 196" o={0.45} />

      {/* silah kemeri ve kasık zırhı */}
      <Path d="M24 138 L66 138 L68 154 L22 154 Z" fill="#0a0d0a" />
      <Rect x={28} y={141} width={7} height={10} rx={1.5} fill="#3a4538" />
      <Rect x={55} y={141} width={7} height={10} rx={1.5} fill="#3a4538" />
      <Path d="M40 154 L50 154 L49 168 L41 168 Z" fill="#46543f" />

      {/* gövde ve göğüs plakaları */}
      <Path d="M24 64 C20 84 22 128 26 150 L62 150 C68 128 68 84 64 64 C54 56 34 56 24 64 Z" fill={g} />
      <Path d="M28 72 L42 70 L42 96 L30 98 Z M46 70 L60 72 L60 98 L48 96 Z" fill="#4a5a46" stroke="#0a0d0a" strokeWidth={0.8} />
      <Dikis d="M33 76 L38 90 M51 76 L55 92 M26 112 L62 112 M26 126 L62 126" o={0.55} />
      <Vurgu d="M30 72 L42 70 M46 70 L58 72" o={0.3} />

      {/* omuz zırhları ve kollar */}
      <Path d="M12 62 Q22 53 33 62 L31 85 Q22 90 12 80 Z" fill="#46543f" stroke="#0a0d0a" strokeWidth={0.8} />
      <Path d="M63 64 Q70 56 78 62 L76 80 Q69 84 62 78 Z" fill="#46543f" stroke="#0a0d0a" strokeWidth={0.8} />
      <Path d="M18 82 L30 84 L28 118 L18 116 Z" fill={g} />
      <Path d="M17 116 L29 118 L28 150 L19 148 Z" fill="#3a4538" />
      <Path d="M62 80 L74 78 L76 110 L66 114 Z" fill={g} />
      <Path d="M66 112 L76 108 L60 132 L50 126 Z" fill="#3a4538" />
      <Circle cx={53} cy={128} r={4.4} fill="#161b16" />
      <Circle cx={22} cy={152} r={5} fill="#161b16" />

      {/* tüfek */}
      <Path d="M14 152 L80 108 L83 113 L18 158 Z" fill="#0f120f" stroke="#2c3a2a" strokeWidth={0.8} />
      <Path d="M80 108 L86 105 L87 109 L83 113 Z" fill="#070907" />

      {/* kask: T biçimli vizör, mesafe ölçer */}
      <Path d="M44 5 C30 5 26 17 27 31 C27 44 31 52 36 54 L52 54 C57 52 61 44 61 31 C62 17 58 5 44 5 Z" fill={g} />
      <Path d="M30 20 L58 20 L58 26 L48 26 L48 44 L40 44 L40 26 L30 26 Z" fill="#05080a" />
      <Path d="M29 12 Q44 6 59 12" fill="none" stroke="#c9d5c2" strokeOpacity={0.35} strokeWidth={1.2} />
      <Path d="M60 18 L64 1" stroke="#2a3328" strokeWidth={2} strokeLinecap="round" />
      <Circle cx={64.5} cy={1.5} r={1.5} fill="#ff5a4a" />
      <Dikis d="M31 36 L38 40 M57 36 L50 40 M36 12 L40 18" o={0.55} />

      {/* kenar ışığı */}
      <Rim d="M61 31 C61 44 57 52 52 54" o={0.65} />
      <Rim d="M64 64 C68 84 68 128 62 150" o={0.55} />
      <Rim d="M63 64 Q70 56 78 62 L76 80" o={0.5} />
      <Rim d="M60 150 L64 248" o={0.45} />
    </Svg>
  );
}

export const HanSilueti = memo(Han);
export const LeiaSilueti = memo(Leia);
export const ChewbaccaSilueti = memo(Chewbacca);
export const VaderSilueti = memo(Vader);
export const StormtrooperSilueti = memo(Stormtrooper);
export const BobaSilueti = memo(Boba);