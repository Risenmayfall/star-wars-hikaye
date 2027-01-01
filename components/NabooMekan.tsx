import { memo } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

// Barışçıl Naboo gezegeni (zümrüt-mavi kıtalar ve yumuşak atmosfer halesi)
function Naboo({ boyut }: { boyut: number }) {
  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 260 260">
      <Defs>
        <RadialGradient id="nb-hale" cx="50%" cy="50%" r="50%">
          <Stop offset="0.72" stopColor="#5ed3ff" stopOpacity="0" />
          <Stop offset="0.88" stopColor="#6ce0d2" stopOpacity="0.34" />
          <Stop offset="1" stopColor="#3fa1e8" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="nb-govde" cx="32%" cy="28%" r="72%">
          <Stop offset="0" stopColor="#6be0b8" />
          <Stop offset="0.42" stopColor="#267b87" />
          <Stop offset="0.78" stopColor="#123854" />
          <Stop offset="1" stopColor="#040b18" />
        </RadialGradient>
      </Defs>
      <Circle cx={130} cy={130} r={126} fill="url(#nb-hale)" />
      <Circle cx={130} cy={130} r={100} fill="url(#nb-govde)" />
      {/* yeşil kıta lekeleri */}
      <Path
        d="M66 96 Q98 76 138 92 Q156 108 134 128 Q106 134 80 120 Z"
        fill="#48a86f"
        opacity={0.48}
      />
      <Path
        d="M110 152 Q148 140 182 158 Q188 184 152 194 Q118 184 110 152 Z"
        fill="#398a63"
        opacity={0.42}
      />
      {/* ince beyaz bulut şeritleri */}
      <Path
        d="M52 114 Q118 98 188 118"
        stroke="#e6f7ff"
        strokeOpacity={0.34}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d="M74 148 Q130 134 196 150"
        stroke="#dff5ff"
        strokeOpacity={0.22}
        strokeWidth={4.5}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

// Ticaret Federasyonu Lucrehulk halka savaş gemisi (üst-yan perspektif)
function FederasyonGemisi({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 220 110">
      <Defs>
        <LinearGradient id="nb-fed-halka" x1="0" y1="0" x2="1" y2="0.3">
          <Stop offset="0" stopColor="#262b38" />
          <Stop offset="0.38" stopColor="#697387" />
          <Stop offset="0.72" stopColor="#3e4554" />
          <Stop offset="1" stopColor="#1c202a" />
        </LinearGradient>
        <RadialGradient id="nb-fed-kure" cx="35%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#8d97ab" />
          <Stop offset="0.55" stopColor="#434b5c" />
          <Stop offset="1" stopColor="#181c26" />
        </RadialGradient>
      </Defs>

      {/* halka gövde (sol önde hangar açıklığı) */}
      <Ellipse cx={110} cy={58} rx={98} ry={34} fill="url(#nb-fed-halka)" stroke="#151821" strokeWidth={1.6} />
      <Ellipse cx={110} cy={56} rx={62} ry={19} fill="#050812" stroke="#2c3342" strokeWidth={1.4} />
      {/* hangar açıklığı */}
      <Rect x={6} y={48} width={38} height={18} rx={3} fill="#050812" />
      <Rect x={14} y={53} width={22} height={8} rx={2} fill="#1b2230" />

      {/* halka üstü panel çizgileri ve kırmızı ikaz ışıkları */}
      <Path
        d="M36 42 Q110 18 184 42 M40 74 Q110 96 180 74"
        stroke="#95a1b8"
        strokeOpacity={0.32}
        strokeWidth={1.2}
        fill="none"
      />
      <Circle cx={42} cy={58} r={2.2} fill="#ff4d5e" />
      <Circle cx={178} cy={58} r={2.2} fill="#ff4d5e" />
      <Circle cx={110} cy={88} r={2} fill="#ff9e4a" opacity={0.85} />

      {/* bağlantı kolları */}
      <Rect x={50} y={52} width={120} height={12} fill="#363d4d" />
      {/* merkez küre (köprü / çekirdek) */}
      <Circle cx={110} cy={54} r={22} fill="url(#nb-fed-kure)" stroke="#161a24" strokeWidth={1.4} />
      <Path d="M94 46 Q110 38 126 46" stroke="#c8d4e8" strokeOpacity={0.45} strokeWidth={1.5} fill="none" />
      <Circle cx={110} cy={58} r={3.5} fill="#252c3b" />
    </Svg>
  );
}

export const NabooGezegeni = memo(Naboo);
export const FederasyonKruvazoru = memo(FederasyonGemisi);
