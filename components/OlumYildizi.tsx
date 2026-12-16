import { memo, useMemo } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

const C = 500;
const R = 480;
// Süper lazer çanağının merkezi (1000x1000'lik çizim içinde); animasyon ışını buradan çıkarır
export const KASE = { x: 230, y: 290 };

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function OlumYildizi({ boyut }: { boyut: number }) {
  // yüzeydeki küçük yapı parçaları
  const parcalar = useMemo(
    () =>
      Array.from({ length: 240 }, (_, i) => {
        const ang = rnd(i, 1) * Math.PI * 2;
        const d = Math.sqrt(rnd(i, 2)) * R * 0.97;
        return {
          x: C + Math.cos(ang) * d, y: C + Math.sin(ang) * d,
          w: 6 + rnd(i, 3) * 30, h: 4 + rnd(i, 4) * 16,
          acik: rnd(i, 5) > 0.55, o: 0.08 + rnd(i, 6) * 0.22,
        };
      }),
    []
  );

  // enlem çizgileri (ekvator hariç) ve boylam çizgileri
  const enlem = useMemo(
    () =>
      Array.from({ length: 17 }, (_, i) => i - 8)
        .filter((k) => k !== 0)
        .map((k) => {
          const dy = k * 54;
          const hw = Math.sqrt(R * R - dy * dy);
          const y = C + dy;
          return `M${C - hw} ${y} Q${C} ${y + Math.max(6, 24 + k * 4)} ${C + hw} ${y}`;
        }),
    []
  );
  const boylam = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => i - 6).map((j) => {
        const x0 = C + j * 68;
        const hh = Math.sqrt(R * R - (x0 - C) * (x0 - C));
        return `M${x0} ${C - hh} Q${C + (x0 - C) * 1.28} ${C} ${x0} ${C + hh}`;
      }),
    []
  );

  // ekvator çukurundaki pencere ışıkları
  const isiklar = useMemo(
    () =>
      Array.from({ length: 72 }, (_, i) => {
        const x = C - R * 0.97 + i * ((2 * R * 0.97) / 72);
        const t = (x - (C - R)) / (2 * R);
        return { x, y: C + 10 + 60 * t * (1 - t) + 6 + rnd(i, 7) * 10, o: 0.45 + rnd(i, 8) * 0.5, w: 2 + rnd(i, 9) * 3 };
      }),
    []
  );

  const kolSayisi = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 1000 1000">
      <Defs>
        <RadialGradient id="ody-govde" cx="32%" cy="30%" r="85%">
          <Stop offset="0" stopColor="#aab3c2" />
          <Stop offset="0.35" stopColor="#6d7686" />
          <Stop offset="0.65" stopColor="#3a4150" />
          <Stop offset="1" stopColor="#171b25" />
        </RadialGradient>
        <RadialGradient id="ody-golge" cx="28%" cy="30%" r="100%">
          <Stop offset="0.3" stopColor="#02030a" stopOpacity="0" />
          <Stop offset="0.65" stopColor="#05070c" stopOpacity="0.25" />
          <Stop offset="1" stopColor="#02030a" stopOpacity="0.92" />
        </RadialGradient>
        <LinearGradient id="ody-isik" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#8fb4ff" stopOpacity="0.3" />
          <Stop offset="0.35" stopColor="#8fb4ff" stopOpacity="0" />
        </LinearGradient>
        <RadialGradient id="ody-cukur" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#1a2430" />
          <Stop offset="0.7" stopColor="#0b1018" />
          <Stop offset="1" stopColor="#1b212c" />
        </RadialGradient>
        <RadialGradient id="ody-yesil" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#eafff0" stopOpacity="1" />
          <Stop offset="0.4" stopColor="#3dff7a" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#0a5a2a" stopOpacity="0" />
        </RadialGradient>
        <ClipPath id="ody-klip">
          <Circle cx={C} cy={C} r={R} />
        </ClipPath>
      </Defs>

      <Circle cx={C} cy={C} r={R} fill="url(#ody-govde)" />

      <G clipPath="url(#ody-klip)">
        {/* panel ağı */}
        {enlem.map((d, i) => <Path key={`e${i}`} d={d} fill="none" stroke="#0b0e15" strokeOpacity={0.35} strokeWidth={1.6} />)}
        {boylam.map((d, i) => <Path key={`b${i}`} d={d} fill="none" stroke="#0b0e15" strokeOpacity={0.3} strokeWidth={1.4} />)}

        {/* yüzey parçaları */}
        {parcalar.map((p, i) => (
          <Rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={p.acik ? '#c9d2e0' : '#0b0e15'} opacity={p.o} />
        ))}

        {/* ekvator çukuru */}
        <Path
          d={`M${C - R} ${C + 10} Q${C} ${C + 40} ${C + R} ${C + 10} L${C + R} ${C + 34} Q${C} ${C + 64} ${C - R} ${C + 34} Z`}
          fill="#06080d" opacity={0.92}
        />
        <Path d={`M${C - R} ${C + 10} Q${C} ${C + 40} ${C + R} ${C + 10}`} fill="none" stroke="#c9d2e0" strokeOpacity={0.35} strokeWidth={1.5} />
        {isiklar.map((l, i) => <Rect key={i} x={l.x} y={l.y} width={l.w} height={2} fill="#ffe9a6" opacity={l.o} />)}

        {/* süper lazer çanağı */}
        <G rotation={-24} origin={`${KASE.x}, ${KASE.y}`}>
          <Ellipse cx={KASE.x} cy={KASE.y} rx={128} ry={112} fill="#10141c" stroke="#aab4c6" strokeWidth={5} strokeOpacity={0.55} />
          <Ellipse cx={KASE.x} cy={KASE.y} rx={118} ry={102} fill="url(#ody-cukur)" />
          {[96, 72, 48].map((rx, i) => (
            <Ellipse key={i} cx={KASE.x} cy={KASE.y} rx={rx} ry={rx * 0.865} fill="none" stroke="#4a5365" strokeOpacity={0.7} strokeWidth={2} />
          ))}
          {kolSayisi.map((deg) => {
            const r = (deg * Math.PI) / 180;
            return (
              <Path
                key={deg}
                d={`M${KASE.x} ${KASE.y} L${KASE.x + Math.cos(r) * 118} ${KASE.y + Math.sin(r) * 102}`}
                stroke="#2a303d" strokeWidth={3.5} strokeOpacity={0.9}
              />
            );
          })}
          <Circle cx={KASE.x} cy={KASE.y} r={30} fill="url(#ody-yesil)" />
          <Circle cx={KASE.x} cy={KASE.y} r={9} fill="#f4fff7" />
        </G>

        {/* gölge ve yan aydınlatma */}
        <Circle cx={C} cy={C} r={R} fill="url(#ody-golge)" />
        <Circle cx={C} cy={C} r={R} fill="url(#ody-isik)" />
      </G>

      <Circle cx={C} cy={C} r={R} fill="none" stroke="#c0cbe0" strokeOpacity={0.25} strokeWidth={2} />
    </Svg>
  );
}

export default memo(OlumYildizi);