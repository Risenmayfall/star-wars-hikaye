import { memo } from 'react';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { rnd } from './animasyonYardimcilari';

// İkonik dev yuvarlak taht odası penceresi (dışarıda Endor ve yıldızlar)
function Pencere({ boyut }: { boyut: number }) {
  const c = 150;
  const r = 132;
  const yildizlar = Array.from({ length: 34 }, (_, i) => ({
    x: c + (rnd(i, 11) - 0.5) * r * 1.9,
    y: c + (rnd(i, 12) - 0.5) * r * 1.9,
    r: 0.7 + rnd(i, 13) * 1.3,
    o: 0.35 + rnd(i, 14) * 0.6,
  }));
  const isinlar = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 300 300">
      <Defs>
        <ClipPath id="imp-pencere-kes">
          <Circle cx={c} cy={c} r={r} />
        </ClipPath>
        <RadialGradient id="imp-uzay" cx="50%" cy="45%" r="60%">
          <Stop offset="0" stopColor="#1b2644" />
          <Stop offset="0.65" stopColor="#090e1c" />
          <Stop offset="1" stopColor="#03050a" />
        </RadialGradient>
        <RadialGradient id="imp-endor-govde" cx="35%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#5e8c68" />
          <Stop offset="0.45" stopColor="#264734" />
          <Stop offset="1" stopColor="#07100c" />
        </RadialGradient>
        <RadialGradient id="imp-endor-hale" cx="50%" cy="50%" r="50%">
          <Stop offset="0.78" stopColor="#72d8c9" stopOpacity="0" />
          <Stop offset="0.93" stopColor="#72d8c9" stopOpacity="0.32" />
          <Stop offset="1" stopColor="#72d8c9" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* pencere dış gölgesi ve soğuk çelik çerçeve */}
      <Circle cx={c} cy={c} r={r + 14} fill="#05070d" />
      <Circle cx={c} cy={c} r={r + 8} fill="#141926" stroke="#323b52" strokeWidth={2.5} />

      {/* pencere içi: uzay, yıldızlar ve Endor ayı */}
      <Circle cx={c} cy={c} r={r} fill="url(#imp-uzay)" />
      {yildizlar.map((y, i) => (
        <Circle
          key={i}
          cx={y.x}
          cy={y.y}
          r={y.r}
          fill="#e6eeff"
          opacity={y.o}
          clipPath="url(#imp-pencere-kes)"
        />
      ))}

      {/* Endor orman ayı silueti (sol alt kenarda) */}
      <Circle cx={88} cy={226} r={96} fill="url(#imp-endor-hale)" clipPath="url(#imp-pencere-kes)" />
      <Circle cx={88} cy={226} r={80} fill="url(#imp-endor-govde)" clipPath="url(#imp-pencere-kes)" />
      <Path
        d="M28 192 Q68 178 108 190 Q86 206 44 210 Z"
        fill="#9bd6c5"
        opacity={0.14}
        clipPath="url(#imp-pencere-kes)"
      />

      {/* örümcek-ağlı pencere demirleri */}
      {isinlar.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <Line
            key={deg}
            x1={c}
            y1={c}
            x2={c + Math.cos(rad) * r}
            y2={c + Math.sin(rad) * r}
            stroke="#0d111a"
            strokeWidth={deg % 90 === 0 ? 4.5 : 2.6}
          />
        );
      })}
      <Circle cx={c} cy={c} r={42} fill="none" stroke="#0d111a" strokeWidth={3.2} />
      <Circle cx={c} cy={c} r={86} fill="none" stroke="#0d111a" strokeWidth={3.6} />
      <Circle cx={c} cy={c} r={r} fill="none" stroke="#3a455e" strokeWidth={3} />
    </Svg>
  );
}

// Merdivenli platform ve İmparator'un yüksek sırtlı tahtı
function TahtPlatform({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 260 180">
      <Defs>
        <LinearGradient id="imp-taht" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#080a0f" />
          <Stop offset="0.5" stopColor="#1e2433" />
          <Stop offset="1" stopColor="#06080d" />
        </LinearGradient>
        <LinearGradient id="imp-zemin" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#192030" />
          <Stop offset="1" stopColor="#07090f" />
        </LinearGradient>
      </Defs>

      {/* yüksek sırtlı siyah taht */}
      <Path
        d="M96 118 L102 18 L130 6 L158 18 L164 118 Z"
        fill="url(#imp-taht)"
        stroke="#39445e"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <Path d="M108 112 L112 28 L130 19 L148 28 L152 112" fill="none" stroke="#0a0c12" strokeWidth={2.5} />
      <Path d="M90 88 L170 88 L166 118 L94 118 Z" fill="#10141f" stroke="#2c354a" strokeWidth={1.2} />

      {/* dairesel basamaklar */}
      <Path d="M52 128 L208 128 L226 146 L34 146 Z" fill="url(#imp-zemin)" stroke="#2e3b59" strokeWidth={1} />
      <Line x1={52} y1={128} x2={208} y2={128} stroke="#698dff" strokeOpacity={0.45} strokeWidth={1.8} />
      <Path d="M24 146 L236 146 L254 176 L6 176 Z" fill="#0b0f18" stroke="#212c45" strokeWidth={1} />
      <Line x1={24} y1={146} x2={236} y2={146} stroke="#5073cc" strokeOpacity={0.35} strokeWidth={1.6} />

      {/* yan zemin şerit ışıkları */}
      <Rect x={14} y={134} width={22} height={4} rx={1.5} fill="#5e87ff" opacity={0.35} />
      <Rect x={224} y={134} width={22} height={4} rx={1.5} fill="#5e87ff" opacity={0.35} />
    </Svg>
  );
}

// Kısa, keskin Güç yıldırımı dalları
function Yildirim({ w, h, id }: { w: number; h: number; id: string }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 180 120">
      <Path
        d="M90 48 L66 36 L52 46 L28 28 L12 34 M66 36 L58 20 L40 12 M52 46 L42 62 L24 68"
        stroke="#88aaff"
        strokeWidth={4.5}
        strokeOpacity={0.35}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M90 48 L66 36 L52 46 L28 28 L12 34 M66 36 L58 20 L40 12 M52 46 L42 62 L24 68"
        stroke={id === 'sol' ? '#e8f0ff' : '#d8e4ff'}
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M90 48 L118 38 L132 48 L156 30 L172 38 M118 38 L128 20 L146 14 M132 48 L146 66 L166 72"
        stroke="#88aaff"
        strokeWidth={4.5}
        strokeOpacity={0.35}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M90 48 L118 38 L132 48 L156 30 L172 38 M118 38 L128 20 L146 14 M132 48 L146 66 L166 72"
        stroke="#e8f0ff"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Ellipse cx={90} cy={48} rx={12} ry={8} fill="#b8ccff" opacity={0.25} />
    </Svg>
  );
}

export const TahtOdasiPenceresi = memo(Pencere);
export const TahtPlatformu = memo(TahtPlatform);
export const GucYildirimi = memo(Yildirim);
