import { memo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

const RIM = '#ffb070';

function Rim({ d, o = 0.6, k = 1.2 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke={RIM} strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}
function Dikis({ d, o = 0.5, k = 1 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke="#000000" strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Luke: siyah kıyafet, sola bakar. Kılıç tutan kol ayrı bir parçadır, omuz noktası (72, 82). (110x260)
function Luke({ w, h }: { w: number; h: number }) {
  const g = 'url(#jl-luke)';
  return (
    <Svg width={w} height={h} viewBox="0 0 110 260">
      <Defs>
        <LinearGradient id="jl-luke" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#050607" />
          <Stop offset="0.6" stopColor="#12161c" />
          <Stop offset="1" stopColor="#3b2f28" />
        </LinearGradient>
      </Defs>

      {/* pelerin */}
      <Path d="M66 74 C90 100 96 160 90 218 L68 150 Z" fill="#040506" />
      <Dikis d="M74 90 C82 120 84 160 80 196" o={0.5} />

      {/* bacaklar ve botlar */}
      <Path d="M40 148 L36 246 L54 246 L58 156 Z M58 156 L64 246 L82 246 L76 148 Z" fill={g} />
      <Path d="M32 240 L55 240 L56 257 L24 257 Q26 246 32 240 Z M60 240 L83 240 L84 257 L52 257 Q54 246 60 240 Z" fill="#030304" />
      <Dikis d="M46 160 L45 238 M70 160 L72 238" o={0.4} />

      {/* gövde ve kemer */}
      <Path d="M38 76 C34 96 36 132 40 150 L78 150 C84 132 84 96 80 76 C70 68 48 68 38 76 Z" fill={g} />
      <Path d="M58 72 L56 150" stroke="#000000" strokeOpacity={0.5} strokeWidth={1.4} />
      <Rect x={38} y={142} width={42} height={9} rx={1.5} fill="#030304" />
      <Rect x={53} y={143.5} width={9} height={6} rx={1.5} fill="none" stroke="#7a6a55" strokeOpacity={0.7} strokeWidth={0.8} />

      {/* aşağıdaki kol */}
      <Path d="M40 80 C32 104 30 132 32 156 L43 158 C43 134 46 106 51 88 Z" fill={g} />
      <Circle cx={37} cy={162} r={6} fill="#030304" />

      {/* boyun ve baş: profil, sola bakar */}
      <Path d="M52 56 L52 70 L66 70 L66 56 Z" fill="#030304" />
      <Path d="M46 36 C46 16 72 12 76 32 C78 46 70 58 60 58 C52 56 46 48 46 36 Z" fill={g} />
      <Path d="M44 34 C42 10 78 8 76 32 C70 22 54 20 44 34 Z" fill="#030304" />
      <Path d="M47 38 L43 42 L48 44" stroke="#6b5a4a" strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <Circle cx={53} cy={34} r={1.3} fill="#7a6a58" />

      {/* kenar ışığı */}
      <Rim d="M76 32 C78 46 70 58 60 58" o={0.65} />
      <Rim d="M80 76 C84 96 84 132 78 150" />
      <Rim d="M76 150 L83 246" o={0.5} />
      <Rim d="M66 74 C90 100 96 160 90 218" o={0.45} />
      <Rim d="M44 34 C42 10 78 8 76 32" o={0.3} />
    </Svg>
  );
}

// Luke'un kılıç tutan kolu: sağ uç omuz, sol uç kabza (80x24). Kabza ucundan bıçak çıkar.
function LukeKol({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 24) / 80} viewBox="0 0 80 24">
      <Defs>
        <LinearGradient id="jl-kol" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#222831" />
          <Stop offset="1" stopColor="#06070a" />
        </LinearGradient>
        <LinearGradient id="jl-kabza" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#dfe5ee" />
          <Stop offset="0.5" stopColor="#8d97a6" />
          <Stop offset="1" stopColor="#3a414d" />
        </LinearGradient>
      </Defs>
      <Path d="M80 5 L30 3 L28 21 L80 19 Z" fill="url(#jl-kol)" />
      <Path d="M80 5 L30 3" stroke={RIM} strokeOpacity={0.5} strokeWidth={1.2} fill="none" />
      <Circle cx={22} cy={12} r={7.5} fill="#040507" />
      <Rect x={0} y={7.5} width={17} height={9} rx={1.5} fill="url(#jl-kabza)" stroke="#20252d" strokeWidth={0.6} />
      <Rect x={0} y={6.5} width={3} height={11} rx={1} fill="#6b7480" />
      <Rect x={6} y={7.5} width={1.3} height={9} fill="#20252d" />
      <Rect x={10} y={7.5} width={1.3} height={9} fill="#20252d" />
    </Svg>
  );
}

// Jabba'nın gardiyanı: kapüşonlu pelerin ve mızrak, sağa bakar (100x260)
function Gardiyan({ w, h }: { w: number; h: number }) {
  const g = 'url(#jg-pel)';
  return (
    <Svg width={w} height={h} viewBox="0 0 100 260">
      <Defs>
        <LinearGradient id="jg-pel" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#0a0706" />
          <Stop offset="0.6" stopColor="#2a1d16" />
          <Stop offset="1" stopColor="#6a4a34" />
        </LinearGradient>
      </Defs>
      {/* mızrak */}
      <Path d="M82 26 L84 254" stroke="#0a0706" strokeWidth={3.4} strokeLinecap="round" />
      <Path d="M82 26 L76 2 M82 26 L88 4 M82 26 L82 -2" stroke="#0a0706" strokeWidth={2.4} strokeLinecap="round" fill="none" />
      {/* pelerin */}
      <Path d="M36 72 C26 112 22 190 16 252 L80 252 C76 190 72 112 64 72 Z" fill={g} />
      <Dikis d="M50 80 C48 140 46 200 44 252 M34 110 C30 160 26 210 24 250 M66 110 C68 160 72 210 74 250" o={0.45} />
      <Path d="M30 252 L48 252 L48 258 L28 258 Z M52 252 L72 252 L74 258 L52 258 Z" fill="#050303" />
      {/* kol */}
      <Path d="M62 88 C74 94 80 108 80 124 L72 126 C72 112 68 102 60 98 Z" fill={g} />
      <Circle cx={80} cy={126} r={5} fill="#0a0706" />
      {/* kapüşon ve baş */}
      <Path d="M34 56 C32 26 70 22 68 56 C66 70 38 72 34 56 Z" fill={g} />
      <Path d="M44 40 C48 34 62 34 64 42 C64 54 52 58 46 54 C42 50 42 44 44 40 Z" fill="#040303" />
      <Circle cx={58} cy={44} r={1.4} fill="#c9a070" />
      <Rim d="M68 56 C70 36 62 24 52 24" o={0.55} />
      <Rim d="M64 72 C72 112 76 190 80 252" o={0.55} />
      <Rim d="M84 26 L86 254" o={0.45} />
    </Svg>
  );
}

export const LukeJedi = memo(Luke);
export const LukeKolu = memo(LukeKol);
export const GardiyanSilueti = memo(Gardiyan);