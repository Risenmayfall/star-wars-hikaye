import { memo } from 'react';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

type Props = { boyut: number; id: string; renkler: [string, string, string] };

// Merkezden dışa doğru sönen yuvarlak ışık: ateş topu, enerji topu ve benzeri için
function Parilti({ boyut, id, renkler }: Props) {
  return (
    <Svg width={boyut} height={boyut}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={renkler[0]} stopOpacity="1" />
          <Stop offset="0.35" stopColor={renkler[1]} stopOpacity="0.6" />
          <Stop offset="1" stopColor={renkler[2]} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={boyut / 2} cy={boyut / 2} r={boyut / 2} fill={`url(#${id})`} />
    </Svg>
  );
}

export default memo(Parilti);