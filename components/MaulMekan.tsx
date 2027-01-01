import { memo } from 'react';
import Svg, { Defs, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// Naboo sarayı plazma reaktör koridoru
function NabooKoridor({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 420 340" preserveAspectRatio="none">
      <Defs>
        <RadialGradient id="kd-portal" cx="50%" cy="46%" r="55%">
          <Stop offset="0" stopColor="#4c1b2a" stopOpacity="0.55" />
          <Stop offset="0.55" stopColor="#1b1426" stopOpacity="0.4" />
          <Stop offset="1" stopColor="#07080f" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="kd-zemin" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#262838" />
          <Stop offset="1" stopColor="#090b12" />
        </LinearGradient>
      </Defs>

      {/* derin arka kemerler ve yumuşak kırmızı-mor ışık */}
      <Rect x={0} y={0} width={420} height={340} fill="url(#kd-portal)" />
      {[84, 158, 262, 336].map((x) => (
        <Rect key={x} x={x} y={0} width={12} height={268} fill="#141724" stroke="#2c324a" strokeWidth={1} />
      ))}

      {/* parlak yan duvar şeritleri */}
      {[12, 398].map((x) => (
        <Rect key={x} x={x} y={24} width={6} height={236} rx={3} fill="#ff667a" opacity={0.28} />
      ))}

      {/* yürüme platformu tabanı */}
      <Path d="M0 264 L420 264 L420 340 L0 340 Z" fill="url(#kd-zemin)" />
      <Rect x={0} y={264} width={420} height={3} fill="#9aa8c7" opacity={0.45} />
      <Path d="M0 294 L420 294" stroke="#0b0d14" strokeWidth={2.5} />
    </Svg>
  );
}

// Kırmızı lazer enerji kapısı (Qui-Gon, Obi-Wan ve Maul'u ayıran duvar)
function EnerjiKapisi({ h }: { h: number }) {
  return (
    <Svg width={28} height={h} viewBox="0 0 28 280" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="kd-kapi" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#ff1f3d" stopOpacity="0" />
          <Stop offset="0.5" stopColor="#ff4d66" stopOpacity="0.62" />
          <Stop offset="1" stopColor="#ff1f3d" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={28} height={280} fill="url(#kd-kapi)" />
      <Rect x={12} y={0} width={4} height={280} fill="#ffccd4" opacity={0.85} />
    </Svg>
  );
}

export const NabooEnerjiKoridoru = memo(NabooKoridor);
export const EnerjiKapisiDuvari = memo(EnerjiKapisi);
