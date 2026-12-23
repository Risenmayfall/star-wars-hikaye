import { memo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// Namlu ucunun 400x200'lük çizimdeki konumu: lazer buradan çıkar
export const ATAT_NAMLU = { x: 14, y: 110 };

// Gövde, boyun ve kafa: sola bakar (kafa solda)
function Govde({ w }: { w: number }) {
  return (
    <Svg width={w} height={w / 2} viewBox="0 0 400 200">
      <Defs>
        <LinearGradient id="aa-zirh" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#f6f8fb" />
          <Stop offset="0.5" stopColor="#c3ccd8" />
          <Stop offset="1" stopColor="#7a8596" />
        </LinearGradient>
        <LinearGradient id="aa-bas" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#eef2f7" />
          <Stop offset="1" stopColor="#9ba7b8" />
        </LinearGradient>
        <LinearGradient id="aa-boyun" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#5b6577" />
          <Stop offset="0.5" stopColor="#8a95a6" />
          <Stop offset="1" stopColor="#4c5565" />
        </LinearGradient>
      </Defs>

      {/* gövde altı gölge */}
      <Path d="M130 104 Q132 124 156 124 L336 122 Q354 120 356 100 L354 112 Q352 128 336 130 L156 132 Q128 132 128 108 Z" fill="#2c3442" opacity={0.5} />

      {/* ana gövde ve üst zırh */}
      <Path d="M140 34 L338 38 Q355 40 357 58 L355 98 Q353 116 336 118 L156 120 Q134 120 130 102 L128 54 Q128 36 140 34 Z" fill="url(#aa-zirh)" stroke="#566072" strokeWidth={1.4} />
      <Path d="M146 36 L334 40 L330 50 L148 48 Z" fill="#ffffff" opacity={0.55} />
      <Path d="M130 64 L355 66 M129 84 L356 86 M132 104 L355 104" stroke="#4c5666" strokeOpacity={0.35} strokeWidth={1.2} />
      <Path d="M176 50 L174 116 M228 50 L226 118 M282 50 L282 118 M328 50 L330 116" stroke="#4c5666" strokeOpacity={0.3} strokeWidth={1.2} />

      {/* sırt üstü silah */}
      <Rect x={226} y={26} width={52} height={10} rx={3} fill="#7d8899" stroke="#566072" />
      <Rect x={262} y={20} width={30} height={6} rx={2} fill="#3a4352" />

      {/* boyun */}
      <Path d="M132 56 L100 76 L96 112 L134 112 Z" fill="url(#aa-boyun)" stroke="#434c5b" />
      <Path d="M102 82 L132 66 M100 94 L132 80 M98 106 L132 96" stroke="#2f3744" strokeOpacity={0.5} strokeWidth={1.2} />

      {/* kafa */}
      <Path d="M22 98 L48 66 L114 62 L128 92 L126 124 L36 128 Z" fill="url(#aa-bas)" stroke="#566072" strokeWidth={1.4} />
      <Path d="M50 66 L112 62 L110 72 L56 74 Z" fill="#ffffff" opacity={0.55} />
      <Path d="M22 98 L48 66 L56 72 L38 100 L36 128 L30 126 Z" fill="#7a8596" opacity={0.45} />

      {/* pencereler */}
      <Path d="M46 80 L62 72 L67 79 L51 88 Z" fill="#1c222b" stroke="#ff7a5a" strokeOpacity={0.7} />
      <Path d="M72 70 L90 68 L92 76 L74 79 Z" fill="#1c222b" stroke="#ff7a5a" strokeOpacity={0.7} />
      <Circle cx={56} cy={80} r={2.6} fill="#ff6a4a" />
      <Circle cx={82} cy={73} r={2.4} fill="#ff6a4a" />

      {/* çene topları */}
      <Rect x={40} y={106} width={26} height={22} rx={3} fill="#4c5666" />
      <Rect x={14} y={107} width={30} height={7} rx={2} fill="#2b323d" />
      <Rect x={20} y={118} width={26} height={6} rx={2} fill="#2b323d" />
      <Rect x={12} y={106} width={5} height={9} rx={1.5} fill="#171b22" />
    </Svg>
  );
}

// Tek bir bacak (70x150): kalça üst ortada, ayak altta. Animasyon kalçadan döndürür.
function Bacak({ w, h, koyu }: { w: number; h: number; koyu: boolean }) {
  const id = koyu ? 'aa-bk' : 'aa-bn';
  const [a, b, c] = koyu ? ['#7d8898', '#4f5a6b', '#2f3744'] : ['#e9eef4', '#b3bdcb', '#6f7a8b'];
  return (
    <Svg width={w} height={h} viewBox="0 0 70 150">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={a} />
          <Stop offset="0.55" stopColor={b} />
          <Stop offset="1" stopColor={c} />
        </LinearGradient>
      </Defs>
      <Path
        d="M18 0 L48 0 L64 62 L52 120 L60 124 L66 150 L6 150 L10 124 L24 120 L36 66 Z"
        fill={`url(#${id})`} stroke="#4a5262" strokeWidth={1.2} strokeLinejoin="round"
      />
      <Rect x={13} y={0} width={40} height={14} rx={4} fill={b} stroke="#4a5262" />
      <Circle cx={51} cy={64} r={9} fill="#dfe5ee" stroke="#4a5262" />
      <Path d="M30 20 L44 62 M44 78 L38 116" stroke="#2f3744" strokeOpacity={0.35} strokeWidth={1.2} />
      <Rect x={6} y={140} width={60} height={10} rx={2} fill="#3a4352" opacity={0.55} />
    </Svg>
  );
}

export const AtAtGovde = memo(Govde);
export const AtAtBacak = memo(Bacak);