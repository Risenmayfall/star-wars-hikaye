import { memo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

const RIM = '#ffb070';

type Boyut = { w: number; h: number };

function Rim({ d, o = 0.5, k = 1.3 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke={RIM} strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Çizgi boyunca testere dişli kürk kenarı üretir (Chewbacca için)
function kurk(noktalar: [number, number][], genlik: number) {
  let d = `M${noktalar[0][0]} ${noktalar[0][1]}`;
  for (let i = 1; i <= noktalar.length; i += 1) {
    const [x0, y0] = noktalar[i - 1];
    const [x1, y1] = noktalar[i % noktalar.length];
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 6));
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

// Han: yelekli, belinde kılıf; elleri iki yanında (100x260)
function Han({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-han" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#3a2e28" />
          <Stop offset="0.55" stopColor="#15110f" />
          <Stop offset="1" stopColor="#050403" />
        </LinearGradient>
      </Defs>
      <Path d="M34 150 L32 246 L50 246 L52 158 Z M50 158 L56 246 L74 246 L68 150 Z" fill="url(#kk-han)" />
      <Path d="M28 244 L52 244 L54 256 L24 256 Z M54 244 L78 244 L80 256 L52 256 Z" fill="#050403" />
      <Path d="M64 156 L76 154 L78 196 L68 198 Z" fill="#0b0908" />
      <Path d="M30 72 C26 92 28 130 33 154 L69 154 C74 130 76 92 72 72 C62 64 40 64 30 72 Z" fill="url(#kk-han)" />
      <Path d="M51 68 L51 152" stroke="#000000" strokeOpacity={0.5} strokeWidth={1.4} />
      <Path d="M30 74 C20 100 20 134 24 160 L33 160 C33 134 36 102 42 82 Z" fill="url(#kk-han)" />
      <Path d="M72 74 C82 100 82 134 78 160 L69 160 C69 134 66 102 60 82 Z" fill="url(#kk-han)" />
      <Circle cx={28} cy={164} r={6} fill="#0b0908" />
      <Circle cx={74} cy={164} r={6} fill="#0b0908" />
      <Path d="M44 56 L44 70 L58 70 L58 56 Z" fill="#0b0908" />
      <Path d="M38 34 C38 12 64 12 64 34 C64 48 58 58 51 58 C44 58 38 48 38 34 Z" fill="url(#kk-han)" />
      <Path d="M38 32 C38 8 66 8 64 32 C58 22 46 22 38 32 Z" fill="#050403" />
      <Rim d="M64 34 C64 48 58 58 51 58" o={0.5} />
      <Rim d="M72 74 C82 100 82 134 78 160" />
      <Rim d="M69 150 L74 246" o={0.4} />
      <Rim d="M38 32 C38 8 66 8 64 32" o={0.3} />
    </Svg>
  );
}

// Leia: kapüşonlu uzun pelerin, örgülü saç (100x260)
function Leia({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-leia" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#3b2f30" />
          <Stop offset="0.55" stopColor="#171213" />
          <Stop offset="1" stopColor="#050304" />
        </LinearGradient>
      </Defs>
      <Path d="M38 66 C26 92 22 150 16 252 L86 252 C80 150 76 92 64 66 C58 62 44 62 38 66 Z" fill="url(#kk-leia)" />
      <Path d="M50 70 C48 130 46 200 44 252 M30 110 C28 160 24 210 22 250 M72 110 C74 160 78 210 80 250" stroke="#000000" strokeOpacity={0.4} strokeWidth={1.6} fill="none" />
      <Path d="M36 68 C30 78 32 88 40 92 C50 86 52 86 62 92 C70 88 72 78 66 68 C58 74 44 74 36 68 Z" fill="#0b0809" />
      <Path d="M44 50 L44 66 L58 66 L58 50 Z" fill="#0b0809" />
      <Path d="M38 34 C38 14 64 14 64 34 C64 46 58 56 51 56 C44 56 38 46 38 34 Z" fill="url(#kk-leia)" />
      <Path d="M36 32 C34 10 68 8 66 32 C60 20 44 20 36 32 Z" fill="#050304" />
      <Circle cx={33} cy={40} r={8} fill="#050304" />
      <Circle cx={69} cy={40} r={8} fill="#050304" />
      <Path d="M30 46 L36 54 M72 46 L66 54" stroke="#050304" strokeWidth={3} strokeLinecap="round" />
      <Rim d="M64 34 C64 46 58 56 51 56" o={0.5} />
      <Rim d="M64 66 C76 92 80 150 86 252" />
      <Rim d="M66 32 C68 10 34 8 36 32" o={0.3} />
      <Rim d="M75 36 C77 42 74 48 70 48" o={0.4} />
    </Svg>
  );
}

// Chewbacca: kürklü siluet, çapraz fişeklik kayışı (140x300)
function Chewbacca({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 140 300">
      <Defs>
        <LinearGradient id="kk-chew" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#3d2c22" />
          <Stop offset="0.55" stopColor="#170f0b" />
          <Stop offset="1" stopColor="#060403" />
        </LinearGradient>
      </Defs>
      <Path d={CHEW_D} fill="url(#kk-chew)" />
      <Path d="M30 74 L114 170" stroke="#0a0705" strokeWidth={10} strokeLinecap="round" />
      <Path d="M36 80 L110 164" stroke="#5a4636" strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="5 5" />
      <Rim d="M92 30 L90 50 L110 70 L122 120 L124 176" />
      <Rim d="M84 12 L92 30" o={0.4} />
      <Rim d="M104 132 L106 290" o={0.3} />
    </Svg>
  );
}

// Vader: pelerinli, kask ve göğüs paneli (130x300)
function Vader({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 130 300">
      <Defs>
        <LinearGradient id="kk-vader" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#262d3a" />
          <Stop offset="0.5" stopColor="#0c0f14" />
          <Stop offset="1" stopColor="#020304" />
        </LinearGradient>
      </Defs>
      <Path d="M42 58 C28 120 20 220 10 296 L120 296 C110 220 102 120 88 58 Z" fill="#06080b" />
      <Path d="M44 130 L40 292 L62 292 L65 160 L68 292 L90 292 L86 130 Z" fill="url(#kk-vader)" />
      <Path d="M40 56 C34 70 36 100 42 132 L88 132 C94 100 96 70 90 56 C80 48 50 48 40 56 Z" fill="url(#kk-vader)" />
      <Path d="M40 60 C30 90 30 130 34 162 L42 162 C42 130 44 96 50 70 Z" fill="url(#kk-vader)" />
      <Path d="M90 60 C100 90 100 130 96 162 L88 162 C88 130 86 96 80 70 Z" fill="url(#kk-vader)" />
      <Rect x={54} y={76} width={22} height={18} rx={2} fill="#0a0d11" stroke="#1d2530" />
      <Circle cx={59} cy={82} r={1.7} fill="#ff4d4d" />
      <Circle cx={65} cy={82} r={1.7} fill="#4da6ff" />
      <Circle cx={71} cy={82} r={1.7} fill="#58e07a" />
      <Rect x={44} y={128} width={42} height={7} fill="#0a0d11" />
      <Path d="M50 44 C44 22 54 2 65 2 C76 2 86 22 80 44 L76 52 L54 52 Z" fill="url(#kk-vader)" />
      <Path d="M44 26 C52 8 78 8 86 26 L82 30 C74 18 56 18 48 30 Z" fill="#05070a" />
      <Path d="M54 32 L76 32 L74 50 L56 50 Z" fill="#05070a" />
      <Rim d="M80 44 C86 22 76 2 65 2" o={0.5} />
      <Rim d="M90 56 C96 70 94 100 88 132" o={0.4} />
      <Rim d="M88 58 C102 120 110 220 120 296" o={0.3} />
    </Svg>
  );
}

// Stormtrooper: açık renkli zırh, tüfek (100x260)
function Stormtrooper({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="kk-troop" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#a29d95" />
          <Stop offset="0.5" stopColor="#4a4640" />
          <Stop offset="1" stopColor="#141211" />
        </LinearGradient>
      </Defs>
      <Path d="M36 148 L33 248 L49 248 L52 156 Z M50 156 L54 248 L70 248 L66 148 Z" fill="url(#kk-troop)" />
      <Path d="M30 246 L50 246 L52 258 L28 258 Z M52 246 L72 246 L74 258 L50 258 Z" fill="#0d0c0b" />
      <Path d="M32 66 C28 86 30 126 34 150 L68 150 C72 126 74 86 70 66 C60 58 42 58 32 66 Z" fill="url(#kk-troop)" />
      <Rect x={40} y={76} width={22} height={26} rx={3} fill="#0d0c0b" opacity={0.35} />
      <Path d="M32 68 C24 96 24 126 28 150 L36 150 C36 124 38 96 42 78 Z" fill="url(#kk-troop)" />
      <Path d="M70 68 C80 90 82 112 70 124 L62 118 C70 108 66 90 62 78 Z" fill="url(#kk-troop)" />
      <Path d="M28 64 C22 66 22 80 30 84 L36 70 Z M72 64 C78 66 78 80 70 84 L64 70 Z" fill="url(#kk-troop)" />
      <Path d="M30 132 L94 104 L96 110 L34 140 Z" fill="#0d0c0b" />
      <Path d="M36 30 C36 8 64 8 64 30 C64 42 60 52 50 52 C40 52 36 42 36 30 Z" fill="url(#kk-troop)" />
      <Path d="M40 28 Q44 24 49 30 L47 34 Q42 34 40 28 Z M60 28 Q56 24 51 30 L53 34 Q58 34 60 28 Z" fill="#0d0c0b" />
      <Rim d="M64 30 C64 42 60 52 50 52" o={0.7} />
      <Rim d="M70 66 C74 86 72 126 68 150" o={0.6} />
      <Rim d="M66 148 L70 248" o={0.45} />
      <Rim d="M36 30 C36 8 64 8 64 30" o={0.35} />
    </Svg>
  );
}

// Boba Fett: yeşilimsi zırh, T biçimli vizör, jetpack (90x260)
function Boba({ w, h }: Boyut) {
  return (
    <Svg width={w} height={h} viewBox="0 0 90 260">
      <Defs>
        <LinearGradient id="kk-boba" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6b7a68" />
          <Stop offset="0.5" stopColor="#2a3328" />
          <Stop offset="1" stopColor="#0a0d0a" />
        </LinearGradient>
      </Defs>
      <Path d="M30 150 L28 248 L44 248 L46 158 Z M44 158 L48 248 L64 248 L60 150 Z" fill="url(#kk-boba)" />
      <Path d="M24 246 L44 246 L46 258 L22 258 Z M46 246 L66 246 L68 258 L44 258 Z" fill="#070907" />
      <Path d="M26 62 L8 150 L26 156 L34 70 Z" fill="#0a0d0a" />
      <Path d="M62 66 L74 66 L76 126 L62 128 Z" fill="#3a4538" />
      <Path d="M66 126 L72 126 L72 138 L66 138 Z" fill="#161b16" />
      <Path d="M24 64 C20 84 22 128 26 152 L62 152 C68 126 68 84 64 64 C54 56 34 56 24 64 Z" fill="url(#kk-boba)" />
      <Path d="M24 66 C16 94 16 126 20 152 L28 152 C28 124 30 96 36 76 Z" fill="url(#kk-boba)" />
      <Path d="M64 66 C72 90 74 112 62 124 L54 118 C62 108 58 90 54 78 Z" fill="url(#kk-boba)" />
      <Path d="M22 130 L74 108 L76 114 L28 138 Z" fill="#070907" />
      <Path d="M30 28 C30 8 56 8 56 28 L56 46 C56 50 52 52 43 52 C34 52 30 50 30 46 Z" fill="url(#kk-boba)" />
      <Path d="M33 22 L53 22 L53 27 L46 27 L46 40 L40 40 L40 27 L33 27 Z" fill="#05080a" />
      <Path d="M56 18 L60 3" stroke="#2a3328" strokeWidth={2} strokeLinecap="round" />
      <Rim d="M56 28 L56 46 C56 50 52 52 43 52" o={0.55} />
      <Rim d="M64 64 C68 84 68 126 62 152" o={0.5} />
      <Rim d="M62 66 L74 66 L76 126" o={0.4} />
    </Svg>
  );
}

export const HanSilueti = memo(Han);
export const LeiaSilueti = memo(Leia);
export const ChewbaccaSilueti = memo(Chewbacca);
export const VaderSilueti = memo(Vader);
export const StormtrooperSilueti = memo(Stormtrooper);
export const BobaSilueti = memo(Boba);