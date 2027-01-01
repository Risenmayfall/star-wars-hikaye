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

// Galaktik Senato iç kubbesi: kıvrımlı localar ve tepeden inen yumuşak ışık
function SenatoKubbesi({ w, h }: { w: number; h: number }) {
  const katlar = [0.24, 0.34, 0.44, 0.54, 0.64, 0.74];
  return (
    <Svg width={w} height={h} viewBox="0 0 360 360">
      <Defs>
        <RadialGradient id="sn-kubbe" cx="50%" cy="22%" r="72%">
          <Stop offset="0" stopColor="#354670" />
          <Stop offset="0.45" stopColor="#171f38" />
          <Stop offset="1" stopColor="#070a14" />
        </RadialGradient>
        <LinearGradient id="sn-isik" x1="0.5" y1="0" x2="0.5" y2="1">
          <Stop offset="0" stopColor="#a6c8ff" stopOpacity="0.28" />
          <Stop offset="0.65" stopColor="#6ea0ff" stopOpacity="0.08" />
          <Stop offset="1" stopColor="#6ea0ff" stopOpacity="0" />
        </LinearGradient>
      </Defs>

      {/* kubbe arka planı */}
      <Circle cx={180} cy={180} r={170} fill="url(#sn-kubbe)" stroke="#2e3b5c" strokeWidth={2} />

      {/* tepeden kürsüye inen yumuşak ışık sütunu */}
      <Path d="M132 18 L228 18 L266 320 L94 320 Z" fill="url(#sn-isik)" />

      {/* kıvrımlı loca sıraları */}
      {katlar.map((k, row) => {
        const y = k * 360;
        const rx = 112 + Math.sin(k * Math.PI) * 52;
        return (
          <Path
            key={row}
            d={`M${180 - rx} ${y} Q180 ${y + 38} ${180 + rx} ${y}`}
            stroke="#465882"
            strokeOpacity={0.38}
            strokeWidth={6}
            fill="none"
          />
        );
      })}
      {/* loca ışıkları */}
      {katlar.map((k, row) =>
        [0.18, 0.34, 0.5, 0.66, 0.82].map((f, col) => {
          const rx = 104 + Math.sin(k * Math.PI) * 48;
          const x = 180 - rx + rx * 2 * f;
          const y = k * 360 + Math.sin(f * Math.PI) * 20;
          return (
            <Rect
              key={`${row}-${col}`}
              x={x - 10}
              y={y - 4}
              width={20}
              height={7}
              rx={3}
              fill={(row + col) % 3 === 0 ? '#ffd88a' : '#85b5ff'}
              opacity={(row + col) % 2 === 0 ? 0.42 : 0.24}
            />
          );
        })
      )}
    </Svg>
  );
}

// Merkezdeki Yüksek Şansölye kürsüsü
function Kursu({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 110 150">
      <Defs>
        <LinearGradient id="sn-kursu-govde" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#1b2236" />
          <Stop offset="0.5" stopColor="#4f6085" />
          <Stop offset="1" stopColor="#151b2b" />
        </LinearGradient>
      </Defs>
      {/* alt ince gövde sütunu */}
      <Path d="M46 66 L64 66 L72 146 L38 146 Z" fill="url(#sn-kursu-govde)" stroke="#0d111a" strokeWidth={1.2} />
      {/* ana yüzer platform */}
      <Ellipse cx={55} cy={62} rx={42} ry={16} fill="#252f47" stroke="#7aa8ff" strokeWidth={1.6} />
      <Ellipse cx={55} cy={58} rx={36} ry={12} fill="#121828" />
      <Ellipse cx={55} cy={66} rx={44} ry={10} fill="none" stroke="#99d2ff" strokeOpacity={0.45} strokeWidth={2} />
      {/* kürsüde minik siluet */}
      <Rect x={51} y={40} width={8} height={18} rx={3} fill="#d9e4ff" opacity={0.78} />
    </Svg>
  );
}

// Hareket eden Naboo Senato podu
function SenatoPodu({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 90 48">
      <Defs>
        <RadialGradient id="sn-pod-alt" cx="50%" cy="65%" r="55%">
          <Stop offset="0" stopColor="#fff2c2" stopOpacity="0.85" />
          <Stop offset="0.45" stopColor="#ffb84d" stopOpacity="0.45" />
          <Stop offset="1" stopColor="#ff8800" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={45} cy={38} rx={30} ry={9} fill="url(#sn-pod-alt)" />
      <Path
        d="M8 22 Q45 4 82 22 L74 34 Q45 42 16 34 Z"
        fill="#2b354f"
        stroke="#ffd47a"
        strokeWidth={1.5}
      />
      <Ellipse cx={45} cy={22} rx={30} ry={9} fill="#121826" />
      {/* Padmé silueti */}
      <Rect x={41} y={10} width={8} height={13} rx={3} fill="#ffcf7a" opacity={0.9} />
    </Svg>
  );
}

export const SenatoKubbesiMekan = memo(SenatoKubbesi);
export const SenatoKursu = memo(Kursu);
export const NabooSenatoPodu = memo(SenatoPodu);
