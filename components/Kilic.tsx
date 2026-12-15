import Svg, { Circle, Defs, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

type BicakProps = { L: number; BH: number; renk: string; acik: string; kimlik: string; sade?: boolean };

// Kılıcın ışın kısmı: dıştan içe 4 katman (hale, parıltı, iç ışık, beyaz çekirdek)
export function Bicak({ L, BH, renk, acik, kimlik, sade }: BicakProps) {
  const u = (ad: string) => `url(#${ad}-${kimlik})`;
  return (
    <Svg width={L} height={BH}>
      <Defs>
        <LinearGradient id={`dis-${kimlik}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={renk} stopOpacity="0" />
          <Stop offset="0.5" stopColor={renk} stopOpacity="0.5" />
          <Stop offset="1" stopColor={renk} stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id={`orta-${kimlik}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={renk} stopOpacity="0.3" />
          <Stop offset="0.5" stopColor={renk} stopOpacity="0.95" />
          <Stop offset="1" stopColor={renk} stopOpacity="0.3" />
        </LinearGradient>
        <LinearGradient id={`ic-${kimlik}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={acik} stopOpacity="0.5" />
          <Stop offset="0.5" stopColor={acik} stopOpacity="1" />
          <Stop offset="1" stopColor={acik} stopOpacity="0.5" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={L} height={BH} rx={BH / 2} fill={u('dis')} />
      <Rect x={0} y={BH * 0.25} width={L} height={BH * 0.5} rx={BH * 0.25} fill={u('orta')} />
      {!sade && (
        <>
          <Rect x={0} y={BH * 0.39} width={L} height={BH * 0.22} rx={BH * 0.11} fill={u('ic')} />
          <Rect x={0} y={BH * 0.455} width={L} height={BH * 0.09} rx={BH * 0.045} fill="#ffffff" opacity={0.95} />
        </>
      )}
    </Svg>
  );
}

type SapProps = { HL: number; HH: number; renk: string; koyu: boolean; kimlik: string };

// Kabza: 160x40'lık bir çizim, istenen boyuta ölçeklenir. Sağ ucu bıçağın çıktığı yerdir.
export function Sap({ HL, HH, renk, koyu, kimlik }: SapProps) {
  const m = koyu
    ? ['#2b2f38', '#7b8494', '#4a505d', '#1c1f26', '#0b0c10']
    : ['#5a6272', '#eef1f7', '#9aa3b4', '#4a5160', '#1d2027'];
  const u = (ad: string) => `url(#${ad}-${kimlik})`;

  return (
    <Svg width={HL} height={HH} viewBox="0 0 160 40">
      <Defs>
        <LinearGradient id={`metal-${kimlik}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={m[0]} />
          <Stop offset="0.3" stopColor={m[1]} />
          <Stop offset="0.55" stopColor={m[2]} />
          <Stop offset="0.8" stopColor={m[3]} />
          <Stop offset="1" stopColor={m[4]} />
        </LinearGradient>
        <LinearGradient id={`tutus-${kimlik}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#16181d" />
          <Stop offset="0.5" stopColor="#2c3038" />
          <Stop offset="1" stopColor="#0f1115" />
        </LinearGradient>
        <RadialGradient id={`emisyon-${kimlik}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={renk} stopOpacity="0.9" />
          <Stop offset="1" stopColor={renk} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* kabza dibi */}
      <Rect x={0} y={9} width={17} height={22} rx={5} fill={u('metal')} />
      <Rect x={17} y={8} width={3} height={24} rx={1} fill={m[3]} />

      {/* tutuş bölümü: lastik gövde, çentikler ve parlak şerit */}
      <Rect x={20} y={12} width={80} height={16} rx={2} fill={u('tutus')} />
      {Array.from({ length: 9 }, (_, i) => (
        <Rect key={i} x={25 + i * 8.5} y={12} width={2.2} height={16} fill="rgba(255,255,255,0.10)" />
      ))}
      <Rect x={20} y={13} width={80} height={1.6} fill="rgba(255,255,255,0.22)" />
      <Rect x={56} y={9.5} width={5} height={21} rx={1.5} fill={u('metal')} />

      {/* aktivasyon düğmesi */}
      <Rect x={34} y={7} width={13} height={5} rx={2} fill={m[3]} />
      <Circle cx={40.5} cy={9.5} r={1.8} fill={renk} />

      {/* orta gövde */}
      <Rect x={100} y={9} width={24} height={22} rx={3} fill={u('metal')} />
      <Rect x={108} y={9} width={1.6} height={22} fill={m[4]} />
      <Rect x={116} y={9} width={1.6} height={22} fill={m[4]} />

      {/* ışın çıkış başlığı */}
      <Path d="M124 10 L146 7 L160 5.5 L160 34.5 L146 33 L124 30 Z" fill={u('metal')} />
      <Rect x={132} y={12} width={10} height={2.2} fill={m[4]} />
      <Rect x={132} y={25.8} width={10} height={2.2} fill={m[4]} />
      <Rect x={152} y={5} width={8} height={30} rx={2} fill={m[3]} />

      {/* çıkış noktasındaki ışık */}
      <Circle cx={160} cy={20} r={12} fill={u('emisyon')} />
    </Svg>
  );
}