import { memo, useMemo } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { rnd } from './animasyonYardimcilari';

// Tatooine kanyon kayalıkları (yatay parallax kaydırma için)
function KanyonKatmani({
  genislik,
  yukseklik,
  renkUst,
  renkAlt,
  tohum,
}: {
  genislik: number;
  yukseklik: number;
  renkUst: string;
  renkAlt: string;
  tohum: number;
}) {
  const yol = useMemo(() => {
    const adim = genislik / 10;
    let d = `M0 ${yukseklik}`;
    for (let i = 0; i <= 10; i += 1) {
      const x = i * adim;
      const yuk = yukseklik * (0.38 + rnd(i, tohum) * 0.28);
      d += ` L${x} ${yuk}`;
    }
    return `${d} L${genislik} ${yukseklik} Z`;
  }, [genislik, yukseklik, tohum]);

  const id = `pod-kanyon-${tohum}`;
  return (
    <Svg width={genislik} height={yukseklik}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={renkUst} />
          <Stop offset="1" stopColor={renkAlt} />
        </LinearGradient>
      </Defs>
      <Path d={yol} fill={`url(#${id})`} />
    </Svg>
  );
}

// Çöl ufkundaki sıcak çift güneş
function ColGunesleri({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 220 120">
      <Defs>
        <RadialGradient id="pod-g1" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff7d6" />
          <Stop offset="0.45" stopColor="#ffbe63" stopOpacity="0.85" />
          <Stop offset="1" stopColor="#ff8c3a" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="pod-g2" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffe5b8" />
          <Stop offset="0.45" stopColor="#ff8c47" stopOpacity="0.78" />
          <Stop offset="1" stopColor="#cc4414" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={88} cy={52} r={44} fill="url(#pod-g1)" />
      <Circle cx={88} cy={52} r={16} fill="#fff4d1" />
      <Circle cx={136} cy={70} r={32} fill="url(#pod-g2)" />
      <Circle cx={136} cy={70} r={11} fill="#ffd9a8" />
    </Svg>
  );
}

export const TatooineKanyon = memo(KanyonKatmani);
export const TatooineGunesler = memo(ColGunesleri);
