import { memo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// 120x300'lük çizim: çerçeve opak, ortadaki pencere yarı saydam buzdur.
// Han'ın silueti pencerenin arkasına konur (pencere: x 16..104, y 18..282).
function KarbonitBlok({ w, h }: { w: number; h: number }) {
  const yanlar = [34, 80, 126, 172, 218, 264];
  return (
    <Svg width={w} height={h} viewBox="0 0 120 300">
      <Defs>
        <LinearGradient id="kb-metal" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#a9bccd" />
          <Stop offset="0.5" stopColor="#52667a" />
          <Stop offset="1" stopColor="#1b2733" />
        </LinearGradient>
        <LinearGradient id="kb-buz" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#e8f8ff" stopOpacity="0.62" />
          <Stop offset="0.5" stopColor="#9bd0ee" stopOpacity="0.4" />
          <Stop offset="1" stopColor="#5a98c4" stopOpacity="0.5" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={120} height={300} rx={8} fill="url(#kb-metal)" stroke="#0b121a" strokeWidth={1.5} />
      <Rect x={5} y={5} width={110} height={290} rx={5} fill="none" stroke="#d4e6f4" strokeOpacity={0.35} strokeWidth={1.2} />
      {yanlar.map((y) => (
        <Rect key={`s${y}`} x={0} y={y} width={12} height={10} fill="#22313f" stroke="#0b121a" strokeWidth={0.6} />
      ))}
      {yanlar.map((y) => (
        <Rect key={`r${y}`} x={108} y={y} width={12} height={10} fill="#22313f" stroke="#0b121a" strokeWidth={0.6} />
      ))}
      <Rect x={16} y={18} width={88} height={264} rx={3} fill="url(#kb-buz)" stroke="#f0fbff" strokeOpacity={0.75} strokeWidth={1.4} />
      <Path
        d="M22 40 L60 70 L98 44 M22 150 L50 120 L98 160 M30 250 L70 214 L98 256 M60 70 L58 120"
        stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} fill="none" strokeLinejoin="round"
      />
      <Path d="M20 22 L44 22 L20 54 Z" fill="#ffffff" opacity={0.3} />
      <Path d="M100 278 L80 278 L100 252 Z" fill="#ffffff" opacity={0.22} />
      {[[8, 8], [112, 8], [8, 292], [112, 292]].map(([cx, cy]) => (
        <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.4} fill="#0b121a" stroke="#c4d6e6" strokeWidth={0.6} />
      ))}
    </Svg>
  );
}

export default memo(KarbonitBlok);