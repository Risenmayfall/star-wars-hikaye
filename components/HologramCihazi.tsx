import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

type Props = { w: number; h: number };

// Cihaz 120x90'lık bir çizimdir; ışık merceği üstte, y=18 civarındadır (animasyon bu noktadan ışık çıkarır)
function HologramCihazi({ w, h }: Props) {
  return (
    <Svg width={w} height={h} viewBox="0 0 120 90">
      <Defs>
        {/* silindir görünümü: solda koyu, ortada ışık yansıması, sağda koyu */}
        <LinearGradient id="silindir" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#12151b" />
          <Stop offset="0.16" stopColor="#363d4b" />
          <Stop offset="0.36" stopColor="#8b95a6" />
          <Stop offset="0.5" stopColor="#5a6374" />
          <Stop offset="0.78" stopColor="#272d38" />
          <Stop offset="1" stopColor="#0e1015" />
        </LinearGradient>
        <LinearGradient id="halka" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#2a303b" />
          <Stop offset="0.3" stopColor="#c3ccd9" />
          <Stop offset="0.55" stopColor="#7b8697" />
          <Stop offset="1" stopColor="#1c2029" />
        </LinearGradient>
        <LinearGradient id="golge" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#000000" stopOpacity="0" />
          <Stop offset="1" stopColor="#000000" stopOpacity="0.5" />
        </LinearGradient>
        <RadialGradient id="zemin" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#6fd8ff" stopOpacity="0.55" />
          <Stop offset="1" stopColor="#6fd8ff" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="mercek" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <Stop offset="0.35" stopColor="#8fe6ff" stopOpacity="0.95" />
          <Stop offset="1" stopColor="#2aa8dd" stopOpacity="0.55" />
        </RadialGradient>
      </Defs>

      {/* zemine yayılan ışık ve temas gölgesi */}
      <Ellipse cx={60} cy={85} rx={46} ry={5} fill="url(#zemin)" />
      <Ellipse cx={60} cy={85.5} rx={38} ry={3} fill="#000000" opacity={0.45} />

      {/* taban plakası */}
      <Rect x={14} y={76} width={92} height={9} rx={4} fill="url(#silindir)" stroke="#07080c" strokeWidth={0.8} />
      <Rect x={16} y={76.6} width={88} height={0.9} fill="#ffffff" opacity={0.18} />
      <Rect x={22} y={80.8} width={76} height={1.6} rx={0.8} fill="#6fd8ff" opacity={0.2} />
      <Rect x={26} y={81.1} width={68} height={0.9} rx={0.45} fill="#9fe9ff" opacity={0.95} />

      {/* yan tutamaklar */}
      <Rect x={16} y={56} width={7} height={13} rx={2.5} fill="url(#silindir)" stroke="#07080c" strokeWidth={0.7} />
      <Rect x={97} y={56} width={7} height={13} rx={2.5} fill="url(#silindir)" stroke="#07080c" strokeWidth={0.7} />

      {/* ana gövde */}
      <Rect x={22} y={46} width={76} height={32} rx={4} fill="url(#silindir)" stroke="#07080c" strokeWidth={0.9} />
      <Rect x={22} y={46} width={76} height={32} rx={4} fill="url(#golge)" />
      <Rect x={24} y={46.8} width={72} height={0.9} fill="#ffffff" opacity={0.22} />

      {/* panel ek yerleri */}
      <Rect x={22} y={55.4} width={76} height={1} fill="#07080c" opacity={0.75} />
      <Rect x={22} y={56.4} width={76} height={0.6} fill="#ffffff" opacity={0.1} />
      <Rect x={22} y={69.4} width={76} height={1} fill="#07080c" opacity={0.75} />
      <Rect x={22} y={70.4} width={76} height={0.6} fill="#ffffff" opacity={0.1} />

      {/* sol: havalandırma yarıkları */}
      <Rect x={29} y={58} width={22} height={9} rx={1.5} fill="#0c0f15" stroke="#07080c" strokeWidth={0.6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rect key={i} x={31.4 + i * 3.8} y={59.6} width={1.6} height={5.8} rx={0.6} fill="#2b323f" />
      ))}

      {/* sağ: güç göstergesi */}
      <Rect x={68} y={58} width={23} height={9} rx={1.5} fill="#0a1017" stroke="#07080c" strokeWidth={0.6} />
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={70.6 + i * 4.8} y={60.6} width={3.4} height={3.8} rx={0.7} fill="#7fe3ff" opacity={i === 3 ? 0.28 : 0.95} />
      ))}
      <Circle cx={61} cy={62.5} r={1.2} fill="#ffb454" />

      {/* vidalar */}
      {[[26.5, 50], [93.5, 50], [26.5, 74], [93.5, 74]].map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={1.1} fill="#151921" stroke="#6b7586" strokeWidth={0.35} />
      ))}

      {/* boyun halkası */}
      <Rect x={33} y={38} width={54} height={9} rx={2.5} fill="url(#silindir)" stroke="#07080c" strokeWidth={0.8} />
      <Rect x={38} y={41.3} width={44} height={1.1} rx={0.55} fill="#6fd8ff" opacity={0.25} />
      <Rect x={40} y={41.55} width={40} height={0.6} rx={0.3} fill="#a6ecff" opacity={0.95} />

      {/* yayıcı başlığı: yukarı doğru genişleyen kap */}
      <Path d="M38 38 L82 38 L91 22 L29 22 Z" fill="url(#silindir)" stroke="#07080c" strokeWidth={0.9} />
      <Path d="M38 38 L82 38 L91 22 L29 22 Z" fill="url(#golge)" opacity={0.7} />
      <Path d="M44 36 L47 24 M60 36 L60 24 M76 36 L73 24" stroke="#07080c" strokeOpacity={0.35} strokeWidth={0.7} />

      {/* üst halka, iç kuyu ve mercek */}
      <Ellipse cx={60} cy={21.5} rx={31} ry={8} fill="url(#halka)" stroke="#07080c" strokeWidth={0.9} />
      <Ellipse cx={60} cy={20.6} rx={26.5} ry={6.6} fill="#06080c" />
      <Ellipse cx={60} cy={20.6} rx={26.5} ry={6.6} fill="none" stroke="#6fd8ff" strokeOpacity={0.35} strokeWidth={0.7} />
      <Ellipse cx={60} cy={19.4} rx={19} ry={5} fill="#0b1520" stroke="#2b3340" strokeWidth={0.8} />
      <Ellipse cx={60} cy={18.6} rx={15} ry={3.8} fill="url(#mercek)" />
      <Ellipse cx={60} cy={18.2} rx={6.5} ry={1.6} fill="#ffffff" opacity={0.95} />

      {/* halka üzerindeki küçük çentikler */}
      {[-24, -16, 16, 24].map((dx, i) => (
        <Rect key={i} x={60 + dx - 0.7} y={19.6} width={1.4} height={1.8} fill="#07080c" opacity={0.6} />
      ))}
    </Svg>
  );
}

export default memo(HologramCihazi);