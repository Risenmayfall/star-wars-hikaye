import { memo } from 'react';
import Svg, { Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

// Kraliçe Amidala'nın parlak krom J-type 327 Nubian Kraliyet Gemisi (sağa doğru uçar)
function NubianGemisi({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 180 76">
      <Defs>
        <LinearGradient id="nb-krom" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#ffffff" />
          <Stop offset="0.32" stopColor="#d4e0f2" />
          <Stop offset="0.58" stopColor="#6a7891" />
          <Stop offset="0.82" stopColor="#c2d0e6" />
          <Stop offset="1" stopColor="#3c4659" />
        </LinearGradient>
        <RadialGradient id="nb-itici" cx="85%" cy="50%" r="55%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <Stop offset="0.4" stopColor="#72d8ff" stopOpacity="0.85" />
          <Stop offset="1" stopColor="#2a7fff" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* iki mavi iyon motor parıltısı */}
      <Ellipse cx={26} cy={22} rx={22} ry={6.5} fill="url(#nb-itici)" />
      <Ellipse cx={26} cy={54} rx={22} ry={6.5} fill="url(#nb-itici)" />

      {/* üst ve alt zarif motor kanatları */}
      <Path d="M24 20 L86 24 L112 34 L42 29 Z" fill="url(#nb-krom)" stroke="#293140" strokeWidth={0.9} />
      <Path d="M24 56 L86 52 L112 42 L42 47 Z" fill="url(#nb-krom)" stroke="#293140" strokeWidth={0.9} />

      {/* ince parlak krom gövde */}
      <Path
        d="M36 38 C56 28 118 28 176 38 C118 48 56 48 36 38 Z"
        fill="url(#nb-krom)"
        stroke="#2a3342"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* üst parlama şeridi */}
      <Path d="M58 34 C96 31 136 32 162 37" stroke="#ffffff" strokeWidth={1.6} opacity={0.9} fill="none" strokeLinecap="round" />
      {/* kokpit penceresi */}
      <Path d="M116 35 Q132 34 140 38 Q132 41 116 40 Z" fill="#182233" opacity={0.8} />
    </Svg>
  );
}

export const KraliyetGemisi = memo(NubianGemisi);
