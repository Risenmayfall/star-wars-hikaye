import { memo } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

// 220x96'lık yüksek detaylı Naboo N-1 Yıldız Savaşçısı (sarı-krom, sağa doğru uçar)
function N1Savasci({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 220 96">
      <Defs>
        <LinearGradient id="n1-sari" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#fff08a" />
          <Stop offset="0.38" stopColor="#f0bd24" />
          <Stop offset="0.78" stopColor="#b07c14" />
          <Stop offset="1" stopColor="#5e3e08" />
        </LinearGradient>
        <LinearGradient id="n1-krom" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#6c7a94" />
          <Stop offset="0.35" stopColor="#ffffff" />
          <Stop offset="0.72" stopColor="#c7d6ed" />
          <Stop offset="1" stopColor="#4c5a73" />
        </LinearGradient>
        <RadialGradient id="n1-egzoz" cx="85%" cy="50%" r="55%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <Stop offset="0.4" stopColor="#72e0ff" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#2678ff" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* iki uzun arka motor iğnesi ve mavi iyon parlamaları */}
      <Ellipse cx={42} cy={22} rx={22} ry={6} fill="url(#n1-egzoz)" />
      <Ellipse cx={42} cy={74} rx={22} ry={6} fill="url(#n1-egzoz)" />
      <Path d="M40 22 L112 20 L118 26 L40 24 Z" fill="url(#n1-krom)" stroke="#1b2230" strokeWidth={0.9} />
      <Path d="M40 74 L112 76 L118 70 L40 72 Z" fill="url(#n1-krom)" stroke="#1b2230" strokeWidth={0.9} />

      {/* geniş sarı-krom kanat ve gövde birleşimi */}
      <Path
        d="M84 48 L124 16 L156 18 L142 42 L208 48 L142 54 L156 78 L124 80 Z"
        fill="url(#n1-sari)"
        stroke="#36280d"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* ikiz motor kapsülleri */}
      <Path d="M108 12 L152 14 L172 22 L152 30 L108 28 Z" fill="url(#n1-sari)" stroke="#36280d" strokeWidth={1.1} />
      <Path d="M150 14 L172 22 L150 30" fill="url(#n1-krom)" stroke="#242e40" strokeWidth={0.9} />
      <Path d="M108 68 L152 66 L172 74 L152 82 L108 84 Z" fill="url(#n1-sari)" stroke="#36280d" strokeWidth={1.1} />
      <Path d="M150 66 L172 74 L150 82" fill="url(#n1-krom)" stroke="#242e40" strokeWidth={0.9} />

      {/* uzun ince krom kuyruk ve ana gövde */}
      <Path d="M10 48 L112 41 L112 55 Z" fill="url(#n1-krom)" stroke="#252f42" strokeWidth={0.9} />
      <Path
        d="M96 40 C128 36 178 39 216 48 C178 57 128 60 96 56 Z"
        fill="url(#n1-sari)"
        stroke="#36280d"
        strokeWidth={1.1}
      />
      {/* burun krom kaplaması */}
      <Path d="M168 41 C188 43 206 46 216 48 C206 50 188 53 168 55 Z" fill="url(#n1-krom)" stroke="#252f42" strokeWidth={0.8} />
      <Line x1={122} y1={43} x2={198} y2={47} stroke="#ffffff" strokeOpacity={0.65} strokeWidth={1.3} />

      {/* R2-D2 droid kubbesi */}
      <Circle cx={108} cy={48} r={5.5} fill="#e6eefc" stroke="#1f293d" strokeWidth={0.8} />
      <Rect x={106} y={44.5} width={4} height={2.5} rx={0.6} fill="#2563eb" />

      {/* karanlık cam kokpit ve Anakin kaskı */}
      <Ellipse cx={136} cy={48} rx={15} ry={7} fill="#182233" stroke="#99b3d9" strokeWidth={1.1} />
      <Ellipse cx={133} cy={46} rx={6} ry={2} fill="#cbe4ff" opacity={0.55} />
    </Svg>
  );
}

export const NabooN1Savasci = memo(N1Savasci);
