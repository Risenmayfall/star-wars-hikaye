import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// Yandan görünüş, burun solda (360x140). Dagobah'ta çamurlu ve karanlık; arkadan gelen ışıkla kenarları parlar.
function XWingYan({ w }: { w: number }) {
  return (
    <Svg width={w} height={(w * 140) / 360} viewBox="0 0 360 140">
      <Defs>
        <LinearGradient id="xy-govde" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#8d9892" />
          <Stop offset="0.5" stopColor="#4a544f" />
          <Stop offset="1" stopColor="#1b211e" />
        </LinearGradient>
        <LinearGradient id="xy-motor" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#9aa59f" />
          <Stop offset="0.5" stopColor="#4d5853" />
          <Stop offset="1" stopColor="#1c2320" />
        </LinearGradient>
        <LinearGradient id="xy-kanopi" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#35505c" />
          <Stop offset="1" stopColor="#0a1217" />
        </LinearGradient>
      </Defs>

      {/* uzak kanat, motor ve top */}
      <Rect x={62} y={115} width={128} height={3} fill="#3c4641" />
      <Path d="M186 84 L322 108 L322 114 L190 92 Z" fill="#3a443f" />
      <Rect x={176} y={100} width={156} height={18} rx={8} fill="url(#xy-motor)" stroke="#161c19" strokeWidth={1} />
      <Ellipse cx={331} cy={109} rx={5} ry={9} fill="#101513" stroke="#27302c" />

      {/* gövde */}
      <Path d="M6 74 L58 64 L120 58 L220 56 L300 62 L318 74 L302 88 L220 90 L120 88 L56 84 Z" fill="url(#xy-govde)" stroke="#161c19" strokeWidth={1.2} />
      <Rect x={118} y={68} width={94} height={4} fill="#a8392c" opacity={0.8} />
      <Path d="M96 76 L292 76 M150 58 L150 88 M210 57 L210 90" stroke="#0e1311" strokeOpacity={0.45} strokeWidth={1.2} />

      {/* kokpit */}
      <Path d="M84 60 C98 40 140 38 164 56 Z" fill="url(#xy-kanopi)" stroke="#161c19" strokeWidth={1} />
      <Path d="M96 54 C108 44 132 43 150 52" stroke="#9fd2e0" strokeOpacity={0.5} strokeWidth={1.4} fill="none" strokeLinecap="round" />

      {/* astromech droid */}
      <Rect x={234} y={56} width={30} height={10} fill="#5e6a74" stroke="#161c19" />
      <Path d="M236 58 C236 40 262 40 262 58 Z" fill="#8a96a0" stroke="#161c19" />
      <Circle cx={249} cy={50} r={3} fill="#6fb7ff" />

      {/* yakın kanat, motor ve top */}
      <Rect x={60} y={29} width={130} height={3} fill="#5d6863" />
      <Path d="M186 62 L322 34 L322 40 L190 70 Z" fill="#59635e" stroke="#161c19" strokeWidth={1} />
      <Rect x={176} y={26} width={156} height={18} rx={8} fill="url(#xy-motor)" stroke="#161c19" strokeWidth={1.1} />
      <Ellipse cx={331} cy={35} rx={5} ry={9} fill="#101513" stroke="#27302c" />

      {/* çamur lekeleri */}
      <Path d="M20 84 L300 90 L300 96 L20 88 Z" fill="#241a10" opacity={0.35} />
      <Path d="M182 108 L330 112 L330 118 L182 114 Z" fill="#241a10" opacity={0.4} />

      {/* arkadan gelen ışık: üst kenarlarda parlak çizgi */}
      <Path d="M58 64 L120 58 L220 56 L300 62" stroke="#c4f2e1" strokeOpacity={0.55} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <Path d="M186 26 L330 26" stroke="#c4f2e1" strokeOpacity={0.5} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Path d="M186 62 L322 34" stroke="#c4f2e1" strokeOpacity={0.3} strokeWidth={1.2} fill="none" />
    </Svg>
  );
}

export default memo(XWingYan);