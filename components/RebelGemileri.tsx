import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// Motor çıkışları, çizimin kendi koordinatında: animasyon buraya ışık koyar
export const FALCON_MOTOR = { x: 12, y: 90, vw: 200 };
export const XWING_MOTORLAR = { x: 28, ys: [20, 39, 161, 180], vw: 220 };

// Üstten görünüş, burun sağa bakar (200x180)
function Falcon({ w }: { w: number }) {
  const kollar = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return `M${88 + Math.cos(a) * 42} ${90 + Math.sin(a) * 42} L${88 + Math.cos(a) * 76} ${90 + Math.sin(a) * 76}`;
  }).join(' ');
  return (
    <Svg width={w} height={w * 0.9} viewBox="0 0 200 180">
      <Defs>
        <RadialGradient id="mf-disk" cx="38%" cy="30%" r="80%">
          <Stop offset="0" stopColor="#f1f3f6" />
          <Stop offset="0.5" stopColor="#b6bcc6" />
          <Stop offset="1" stopColor="#5b616d" />
        </RadialGradient>
        <LinearGradient id="mf-kol" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#d7dce4" />
          <Stop offset="1" stopColor="#6b7280" />
        </LinearGradient>
      </Defs>

      {/* kokpit tüpü */}
      <Rect x={108} y={126} width={80} height={20} rx={10} fill="url(#mf-kol)" stroke="#3b414d" strokeWidth={1.2} />
      <Path d="M172 130 L188 134 L188 140 L172 143 Z" fill="#1c2733" />

      {/* disk */}
      <Circle cx={88} cy={90} r={78} fill="url(#mf-disk)" stroke="#3b414d" strokeWidth={1.4} />

      {/* ön mandallar */}
      <Path d="M132 50 L198 64 L198 80 L138 86 Z" fill="url(#mf-kol)" stroke="#3b414d" strokeWidth={1.2} />
      <Path d="M138 94 L198 100 L198 116 L132 130 Z" fill="url(#mf-kol)" stroke="#3b414d" strokeWidth={1.2} />

      {/* disk detayları */}
      <Circle cx={88} cy={90} r={62} fill="none" stroke="#3b414d" strokeOpacity={0.45} strokeWidth={1.2} />
      <Circle cx={88} cy={90} r={40} fill="none" stroke="#3b414d" strokeOpacity={0.45} strokeWidth={1.2} />
      <Path d={kollar} stroke="#3b414d" strokeOpacity={0.35} strokeWidth={1} />
      <Circle cx={88} cy={90} r={16} fill="#8b929e" stroke="#3b414d" />
      <Circle cx={60} cy={52} r={9} fill="#6b7280" stroke="#2f3744" />
      <Circle cx={60} cy={128} r={9} fill="#6b7280" stroke="#2f3744" />
      <Ellipse cx={118} cy={90} rx={9} ry={5} fill="#2b3340" />

      {/* arka motor bandı */}
      <Path d="M14 62 Q6 90 14 118" stroke="#7fe3ff" strokeWidth={5} strokeOpacity={0.9} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

// Üstten görünüş, burun sağa bakar (220x200): kanatlar açık, dört motor
function XWingCizim({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 200) / 220} viewBox="0 0 220 200">
      <Defs>
        <LinearGradient id="xw-kanat" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#e7eaef" />
          <Stop offset="1" stopColor="#9aa2ae" />
        </LinearGradient>
        <LinearGradient id="xw-govde" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#f2f4f7" />
          <Stop offset="1" stopColor="#8a929e" />
        </LinearGradient>
      </Defs>

      {/* kanatlar */}
      <Path d="M52 108 L134 108 L120 184 L40 180 Z" fill="#9aa2ae" stroke="#3f4652" strokeWidth={1.2} />
      <Path d="M52 92 L134 92 L120 16 L40 20 Z" fill="url(#xw-kanat)" stroke="#3f4652" strokeWidth={1.2} />
      <Path d="M60 26 L84 24 L92 90 L70 90 Z" fill="#c0392b" opacity={0.8} />
      <Path d="M60 174 L84 176 L92 110 L70 110 Z" fill="#c0392b" opacity={0.65} />

      {/* motorlar ve lazer namluları */}
      {[12, 32, 154, 172].map((y, i) => (
        <Rect key={y} x={i % 2 ? 34 : 26} y={y} width={i % 2 ? 104 : 112} height={i % 2 ? 14 : 16} rx={7} fill="url(#xw-govde)" stroke="#3f4652" strokeWidth={1.1} />
      ))}
      {[19.5, 179.5].map((y) => (
        <Rect key={y} x={138} y={y - 1.6} width={34} height={3.2} rx={1.4} fill="#4a525e" />
      ))}

      {/* gövde ve kokpit */}
      <Path d="M24 91 L150 93 L214 100 L150 107 L24 109 Z" fill="url(#xw-govde)" stroke="#3f4652" strokeWidth={1.2} />
      <Ellipse cx={118} cy={100} rx={24} ry={7} fill="#2a3a4d" stroke="#3f4652" />
      <Ellipse cx={112} cy={98.5} rx={10} ry={2.4} fill="#6f8fb0" opacity={0.75} />
      <Rect x={46} y={96} width={30} height={8} rx={2} fill="#5a626e" />
    </Svg>
  );
}

export const MillenniumFalcon = memo(Falcon);
export const XWing = memo(XWingCizim);