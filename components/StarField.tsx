import { memo, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

// Sabit tohumlu rastgelelik: sunucu ve tarayıcı aynı yıldızları çizer
function rastgele(tohum: number) {
  let s = tohum;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function StarField() {
  const yildizlar = useMemo(() => {
    const r = rastgele(42);
    return Array.from({ length: 160 }, (_, i) => ({
      id: i,
      x: r() * 1000,
      y: r() * 1000,
      r: 0.5 + r() * 1.4,
      o: 0.25 + r() * 0.75,
    }));
  }, []);

  return (
    <Svg
      style={StyleSheet.absoluteFill}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      pointerEvents="none"
    >
      <Defs>
        <RadialGradient id="nebula-mavi" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#7aa2c8" stopOpacity="0.22" />
          <Stop offset="1" stopColor="#7aa2c8" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="nebula-turuncu" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ff7a3d" stopOpacity="0.18" />
          <Stop offset="1" stopColor="#ff7a3d" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={220} cy={280} rx={520} ry={360} fill="url(#nebula-mavi)" />
      <Ellipse cx={820} cy={760} rx={480} ry={330} fill="url(#nebula-turuncu)" />
      {yildizlar.map((y) => (
        <Circle key={y.id} cx={y.x} cy={y.y} r={y.r} fill="#ffffff" fillOpacity={y.o} />
      ))}
    </Svg>
  );
}

export default memo(StarField);