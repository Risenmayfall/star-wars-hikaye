import { useMemo } from 'react';
import { Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

type Props = {
  W: number;
  H: number;
  n: number; // tane sayısı
  b0: number; // en küçük tane yarıçapı
  b1: number; // en büyük tane yarıçapı
  tohum: number;
  deger: Animated.Value; // 0..1 arası döngü
  op: any;
};

// Bir kar katmanı: tek SVG, kendini tekrar eden desen; aşağı doğru kayarak döngü yapar
export default function KarKatman({ W, H, n, b0, b1, tohum, deger, op }: Props) {
  const taneler = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        x: rnd(i, tohum) * W * 1.3,
        y: rnd(i, tohum + 1) * H,
        r: b0 + rnd(i, tohum + 2) * (b1 - b0),
        o: 0.45 + rnd(i, tohum + 3) * 0.5,
      })),
    [n, W, H, b0, b1, tohum]
  );
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left: -W * 0.15, top: 0, width: W * 1.3, height: H * 2, opacity: op,
        transform: [{ translateY: deger.interpolate({ inputRange: [0, 1], outputRange: [-H, 0] }) }],
      }}
    >
      <Svg width={W * 1.3} height={H * 2}>
        {taneler.map((k, i) => (
          <Circle key={`a${i}`} cx={k.x} cy={k.y} r={k.r} fill="#ffffff" fillOpacity={k.o} />
        ))}
        {taneler.map((k, i) => (
          <Circle key={`b${i}`} cx={k.x} cy={k.y + H} r={k.r} fill="#ffffff" fillOpacity={k.o} />
        ))}
      </Svg>
    </Animated.View>
  );
}