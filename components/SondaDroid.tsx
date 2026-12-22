import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// 160x160'lık çizim: merceğin merkezi yaklaşık (80, 86)
function SondaDroid({ boyut }: { boyut: number }) {
  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 160 160">
      <Defs>
        <LinearGradient id="sd-govde" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#0d0f14" />
          <Stop offset="0.3" stopColor="#3b414e" />
          <Stop offset="0.55" stopColor="#1d2129" />
          <Stop offset="1" stopColor="#07080b" />
        </LinearGradient>
        <RadialGradient id="sd-itki" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#6fb7ff" stopOpacity="0.8" />
          <Stop offset="1" stopColor="#6fb7ff" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="sd-goz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" />
          <Stop offset="0.3" stopColor="#ff6a5a" />
          <Stop offset="1" stopColor="#7a0b10" />
        </RadialGradient>
      </Defs>

      {/* anten */}
      <Path d="M80 30 L80 6" stroke="#1d2129" strokeWidth={2.4} />
      <Path d="M68 34 L54 12 M92 34 L106 12" stroke="#1d2129" strokeWidth={2} />
      <Ellipse cx={80} cy={5} rx={8} ry={2.6} fill="#2e3440" stroke="#0a0c10" />
      <Circle cx={54} cy={11} r={2.2} fill="#ff4d5e" />
      <Circle cx={106} cy={11} r={2.2} fill="#ff4d5e" />

      {/* bacaklar ve kollar: eklemli ince çubuklar */}
      <Path d="M62 112 L50 130 L42 150 M62 112 L54 134 L58 152" stroke="#0e1015" strokeWidth={3} fill="none" strokeLinejoin="round" />
      <Path d="M98 112 L110 130 L118 150 M98 112 L106 134 L102 152" stroke="#0e1015" strokeWidth={3} fill="none" strokeLinejoin="round" />
      <Circle cx={42} cy={150} r={2.6} fill="#2e3440" />
      <Circle cx={118} cy={150} r={2.6} fill="#2e3440" />
      <Circle cx={50} cy={130} r={2.2} fill="#2e3440" />
      <Circle cx={110} cy={130} r={2.2} fill="#2e3440" />

      {/* itki ışığı */}
      <Ellipse cx={80} cy={126} rx={22} ry={6} fill="url(#sd-itki)" />

      {/* ana gövde */}
      <Path d="M48 56 C48 36 112 36 112 56 L108 112 C106 126 54 126 52 112 Z" fill="url(#sd-govde)" stroke="#0a0c10" strokeWidth={1.2} />
      <Path d="M50 70 Q80 78 110 70 M51 96 Q80 104 109 96" stroke="#8a93a6" strokeOpacity={0.35} strokeWidth={1.2} fill="none" />
      <Rect x={56} y={106} width={48} height={3} fill="#05060a" opacity={0.7} />
      <Path d="M52 58 C66 44 94 44 108 58" stroke="#c9d2e0" strokeOpacity={0.3} strokeWidth={1.2} fill="none" />

      {/* sensör mercekleri */}
      <Circle cx={80} cy={86} r={14} fill="#0a0c10" stroke="#555d6e" strokeWidth={2} />
      <Circle cx={80} cy={86} r={10} fill="url(#sd-goz)" />
      <Circle cx={76} cy={82} r={2.6} fill="#ffffff" opacity={0.9} />
      <Circle cx={63} cy={96} r={3.6} fill="#1d2129" stroke="#555d6e" />
      <Circle cx={97} cy={96} r={3.6} fill="#1d2129" stroke="#555d6e" />
      <Rect x={60} y={64} width={4} height={8} rx={1} fill="#ff4d5e" opacity={0.85} />
      <Rect x={96} y={64} width={4} height={8} rx={1} fill="#ff4d5e" opacity={0.85} />
    </Svg>
  );
}

export default memo(SondaDroid);