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

// Detaylı Naboo Theed sarayı plazma reaktör koridoru
function NabooKoridor({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 460 360" preserveAspectRatio="none">
      <Defs>
        <RadialGradient id="kd-derin-isik" cx="50%" cy="42%" r="58%">
          <Stop offset="0" stopColor="#702236" stopOpacity="0.62" />
          <Stop offset="0.45" stopColor="#261830" stopOpacity="0.48" />
          <Stop offset="1" stopColor="#070810" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="kd-halka-isik" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ff667a" stopOpacity="0.22" />
          <Stop offset="0.68" stopColor="#4c1b30" stopOpacity="0.14" />
          <Stop offset="1" stopColor="#070810" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="kd-zemin" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#32394f" />
          <Stop offset="0.28" stopColor="#171c2b" />
          <Stop offset="1" stopColor="#06080f" />
        </LinearGradient>
        <LinearGradient id="kd-kolon" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#0b0d14" />
          <Stop offset="0.45" stopColor="#283047" />
          <Stop offset="1" stopColor="#0c0f18" />
        </LinearGradient>
      </Defs>

      {/* derin atmosfer ve dairesel plazma açıklığı */}
      <Rect x={0} y={0} width={460} height={360} fill="url(#kd-derin-isik)" />
      <Circle cx={230} cy={168} r={148} fill="url(#kd-halka-isik)" />
      <Circle cx={230} cy={168} r={118} fill="none" stroke="#3c263b" strokeWidth={8} opacity={0.7} />
      <Circle cx={230} cy={168} r={86} fill="none" stroke="#ff5e78" strokeOpacity={0.22} strokeWidth={2.5} />

      {/* kemerli yan destek kolonları */}
      {[46, 128, 332, 414].map((x) => (
        <Rect key={x} x={x} y={0} width={18} height={282} fill="url(#kd-kolon)" stroke="#3a4563" strokeWidth={0.9} />
      ))}
      {/* üst plazma köprü kirişi */}
      <Rect x={0} y={18} width={460} height={14} fill="#121624" stroke="#3e4b6b" strokeWidth={1} />
      {[84, 168, 252, 336, 410].map((x) => (
        <Rect key={x} x={x} y={22} width={28} height={4} rx={2} fill="#ff7388" opacity={0.42} />
      ))}

      {/* parlak duvar ışık şeritleri */}
      {[20, 434].map((x) => (
        <Rect key={x} x={x} y={36} width={6} height={238} rx={3} fill="#ff6e85" opacity={0.34} />
      ))}

      {/* perspektif çelik yürüme platformu */}
      <Path d="M0 278 L460 278 L460 360 L0 360 Z" fill="url(#kd-zemin)" />
      <Line x1={0} y1={278} x2={460} y2={278} stroke="#9fb5de" strokeOpacity={0.58} strokeWidth={2.4} />
      <Line x1={0} y1={302} x2={460} y2={302} stroke="#0a0e17" strokeWidth={2.2} />
      <Line x1={0} y1={332} x2={460} y2={332} stroke="#0a0e17" strokeWidth={2.6} />
      {[80, 160, 240, 320, 400].map((x) => (
        <Line key={x} x1={x} y1={278} x2={x + (x - 230) * 0.2} y2={360} stroke="#0d121d" strokeWidth={2} />
      ))}
      {/* zeminde hafif kırmızı yansıma */}
      <Ellipse cx={230} cy={286} rx={165} ry={10} fill="#ff3b5c" opacity={0.14} />
    </Svg>
  );
}

// Çok katmanlı kırmızı lazer enerji kapısı + üst/alt yayıcı başlıkları
function EnerjiKapisi({ h }: { h: number }) {
  return (
    <Svg width={44} height={h} viewBox="0 0 44 290" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="kd-kapi-alan" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#ff1f3d" stopOpacity="0" />
          <Stop offset="0.32" stopColor="#ff3b5c" stopOpacity="0.36" />
          <Stop offset="0.5" stopColor="#ffb3c1" stopOpacity="0.78" />
          <Stop offset="0.68" stopColor="#ff3b5c" stopOpacity="0.36" />
          <Stop offset="1" stopColor="#ff1f3d" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={10} width={44} height={270} fill="url(#kd-kapi-alan)" />
      <Rect x={20} y={10} width={4} height={270} fill="#fff0f3" opacity={0.92} />
      {/* yatay enerji çizgileri */}
      {[56, 112, 168, 224].map((y) => (
        <Line key={y} x1={6} y1={y} x2={38} y2={y} stroke="#ffd1da" strokeOpacity={0.35} strokeWidth={1.5} />
      ))}
      {/* üst ve alt metal yayıcı başlıklar */}
      <Rect x={10} y={0} width={24} height={14} rx={3} fill="#252c3e" stroke="#6d7c9c" strokeWidth={1.1} />
      <Rect x={10} y={276} width={24} height={14} rx={3} fill="#252c3e" stroke="#6d7c9c" strokeWidth={1.1} />
    </Svg>
  );
}

export const NabooEnerjiKoridoru = memo(NabooKoridor);
export const EnerjiKapisiDuvari = memo(EnerjiKapisi);
