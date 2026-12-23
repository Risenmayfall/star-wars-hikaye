import { memo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

const RIM = '#b9f0dc';

// Yoda çiziminde omuz ve kol bağlantı noktaları (oran olarak): animasyon kolu buraya takar
export const YODA_OMUZ = { x: 110 / 160, y: 76 / 200 };
export const YODA_KOL = { vw: 70, vh: 40, px: 4, py: 20, uzunluk: 64 };

function Rim({ d, o = 0.5, k = 1.4 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke={RIM} strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

// Luke: omuzları düşmüş, başı eğik; arkadan ışık alan siluet (120x260, sağa bakar)
function Luke({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 120 260">
      <Defs>
        <LinearGradient id="dk-luke" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#33423b" />
          <Stop offset="0.6" stopColor="#141c18" />
          <Stop offset="1" stopColor="#060908" />
        </LinearGradient>
      </Defs>
      <Path d="M30 246 L56 246 L58 258 L26 258 Z M64 246 L90 246 L94 258 L62 258 Z" fill="#050807" />
      <Path d="M36 154 L34 252 L54 252 L60 160 Z M60 160 L66 252 L86 252 L86 154 Z" fill="url(#dk-luke)" />
      <Path d="M34 70 C28 86 28 124 32 156 L88 156 C92 124 92 86 84 70 C76 62 42 62 34 70 Z" fill="url(#dk-luke)" />
      <Path d="M34 72 C22 100 20 134 24 164 L36 166 C38 136 42 104 48 80 Z" fill="url(#dk-luke)" />
      <Path d="M84 72 C96 100 98 134 94 164 L82 164 C82 134 78 104 72 80 Z" fill="url(#dk-luke)" />
      <Circle cx={30} cy={170} r={6} fill="#0d1311" />
      <Circle cx={88} cy={170} r={6} fill="#0d1311" />
      <Path d="M56 54 L56 68 L74 68 L72 54 Z" fill="#0d1311" />
      <Path d="M46 36 C46 18 78 14 80 34 C82 48 74 58 62 58 C52 58 46 48 46 36 Z" fill="url(#dk-luke)" />
      <Path d="M46 34 C48 14 80 12 80 32 C70 22 56 24 46 34 Z" fill="#050807" />
      <Path d="M32 150 L88 150" stroke="#050807" strokeWidth={4} />
      {/* arkadan gelen ışık: sağ kenarlarda ince çizgi */}
      <Rim d="M80 34 C82 48 74 58 62 58" o={0.45} />
      <Rim d="M84 70 C92 86 92 124 88 156" />
      <Rim d="M84 72 C96 100 98 134 94 164" o={0.4} />
      <Rim d="M86 154 L86 252" o={0.35} />
      <Rim d="M46 34 C48 14 80 12 80 32" o={0.35} />
    </Svg>
  );
}

// Yoda: büyük kulaklar, cüppe ve baston; serbest kolu ayrı bir parçadır (160x200, öne bakar)
function YodaGovde({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 160 200">
      <Defs>
        <LinearGradient id="dk-yoda" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#34453c" />
          <Stop offset="0.5" stopColor="#16201b" />
          <Stop offset="1" stopColor="#060908" />
        </LinearGradient>
      </Defs>
      {/* baston */}
      <Path d="M64 104 C56 108 56 120 62 126 L56 198" stroke="#120f0b" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {/* cüppe */}
      <Path d="M78 72 C66 90 56 130 48 196 L140 196 C134 130 122 92 110 72 C104 80 84 80 78 72 Z" fill="url(#dk-yoda)" />
      <Path d="M72 112 C68 142 64 172 60 196 M94 100 C94 140 96 170 98 196 M114 110 C120 142 126 172 130 196" stroke="#050807" strokeOpacity={0.45} strokeWidth={2} fill="none" />
      {/* bastonlu kol */}
      <Path d="M78 76 C66 84 60 104 60 124 L70 126 C72 108 78 96 84 90 Z" fill="url(#dk-yoda)" />
      <Circle cx={65} cy={127} r={4.5} fill="#0d1311" />
      {/* kulaklar */}
      <Path d="M74 44 C56 40 38 36 22 24 C30 44 50 58 74 58 Z" fill="url(#dk-yoda)" />
      <Path d="M114 44 C132 40 150 36 158 24 C152 44 134 58 114 58 Z" fill="url(#dk-yoda)" />
      {/* baş */}
      <Path d="M72 46 C72 26 116 26 116 46 C116 62 104 74 94 76 C84 74 72 62 72 46 Z" fill="url(#dk-yoda)" />
      <Path d="M88 30 Q91 21 95 30 M96 30 Q100 22 103 31" stroke="#0d1311" strokeWidth={1.6} fill="none" />
      {/* arkadan gelen ışık */}
      <Rim d="M116 46 C116 62 104 74 94 76" o={0.5} />
      <Rim d="M114 44 C132 40 150 36 158 24" o={0.45} />
      <Rim d="M110 72 C122 92 134 130 140 196" o={0.35} />
      <Rim d="M72 44 Q94 36 116 44" o={0.28} k={1.1} />
    </Svg>
  );
}

// Yoda'nın serbest kolu: omuzdan sağa uzanır, ucunda üç parmaklı el (70x40, pivot sol uçta)
function YodaKol({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 40) / 70} viewBox="0 0 70 40">
      <Defs>
        <LinearGradient id="dk-yoda-kol" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#16201b" />
          <Stop offset="1" stopColor="#34453c" />
        </LinearGradient>
      </Defs>
      <Path d="M4 12 C22 8 40 10 52 16 L52 26 C40 30 22 32 4 28 Z" fill="url(#dk-yoda-kol)" />
      <Circle cx={55} cy={21} r={5} fill="#0d1311" />
      <Path d="M58 18 L68 13 M59 21 L70 21 M58 24 L68 29" stroke="#0d1311" strokeWidth={2.6} strokeLinecap="round" />
      <Rim d="M4 12 C22 8 40 10 52 16" o={0.5} />
      <Rim d="M58 18 L68 13" o={0.5} k={1.1} />
    </Svg>
  );
}

export const LukeSilueti = memo(Luke);
export const YodaSilueti = memo(YodaGovde);
export const YodaKolu = memo(YodaKol);