import { memo } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

type Props = { genislik: number; yukseklik: number };

const RENK = '#6fd8ff';
const ACIK = '#dcf7ff';
const GOLGE = '#031722';

// Silüet parçaları: hem çizim hem tarama çizgisi kırpması için kullanılır
const GOVDE =
  'M104 136 C86 140 72 150 68 172 C66 200 74 230 84 250 C78 300 58 350 40 392 L200 392 C182 350 162 300 156 250 C166 230 174 200 172 172 C168 150 154 140 136 136 C130 146 110 146 104 136 Z';
const KOL_SOL =
  'M74 154 C54 196 40 250 48 298 C66 316 100 314 112 298 L104 280 C92 286 80 282 76 272 C72 238 80 204 92 172 Z';
const KOL_SAG =
  'M166 154 C186 196 200 250 192 298 C174 316 140 314 128 298 L136 280 C148 286 160 282 164 272 C168 238 160 204 148 172 Z';
const ELLER = 'M101 290 C103 279 137 279 139 290 C141 305 131 313 120 313 C109 313 99 305 101 290 Z';
const KAPUSON =
  'M96 134 C84 148 82 160 90 170 C104 160 136 160 150 170 C158 160 156 148 144 134 C136 146 104 146 96 134 Z';
const BOYUN = 'M108 112 L108 138 C108 146 132 146 132 138 L132 112 Z';
const YUZ =
  'M120 50 C98 50 90 68 91 86 C92 104 102 122 120 124 C138 122 148 104 149 86 C150 68 142 50 120 50 Z';
const SAC =
  'M88 86 C82 52 102 36 120 36 C138 36 158 52 152 86 C150 68 140 56 120 55 C100 56 90 68 88 86 Z';
const KEMER = 'M84 246 C108 255 132 255 156 246 L157 258 C132 267 108 267 83 258 Z';

// Dış hat: altta yumuşak bir parlama, üstte net çizgi
function K({ d, dolgu, kalin = 1.3, parlak = 0.9 }: { d: string; dolgu: string; kalin?: number; parlak?: number }) {
  return (
    <>
      <Path d={d} fill="none" stroke={RENK} strokeWidth={5} strokeOpacity={0.14} strokeLinejoin="round" />
      <Path d={d} fill={dolgu} stroke={ACIK} strokeWidth={kalin} strokeOpacity={parlak} strokeLinejoin="round" />
    </>
  );
}

function Cizgi({ d, o = 0.5, k = 1.1 }: { d: string; o?: number; k?: number }) {
  return <Path d={d} fill="none" stroke={ACIK} strokeOpacity={o} strokeWidth={k} strokeLinecap="round" strokeLinejoin="round" />;
}

function Golge({ d, o = 0.16 }: { d: string; o?: number }) {
  return <Path d={d} fill={GOLGE} opacity={o} />;
}

// Örgülü spiral topuz; m = 1 sol, m = -1 sağ (ayna)
function Topuz({ cx, cy, m }: { cx: number; cy: number; m: number }) {
  const p = (x: number, y: number) => `${cx + m * x} ${cy + y}`;
  const spiral = `M${p(0, -14)} C${p(10, -14)} ${p(15, -6)} ${p(12, 3)} C${p(9, 11)} ${p(-2, 14)} ${p(-9, 8)} C${p(-14, 3)} ${p(-11, -6)} ${p(-4, -8)} C${p(2, -9)} ${p(6, -4)} ${p(3, 0)}`;
  const orgu = `M${p(-17, -2)} L${p(-12, -6)} M${p(-18, 5)} L${p(-12, 2)} M${p(-15, 12)} L${p(-10, 8)} M${p(8, -16)} L${p(5, -12)} M${p(15, -9)} L${p(11, -6)}`;
  return (
    <>
      <Circle cx={cx} cy={cy} r={19} fill="none" stroke={RENK} strokeWidth={5} strokeOpacity={0.14} />
      <Circle cx={cx} cy={cy} r={19} fill="url(#sac)" stroke={ACIK} strokeWidth={1.3} strokeOpacity={0.9} />
      <Cizgi d={spiral} o={0.75} k={1.3} />
      <Cizgi d={orgu} o={0.5} k={1} />
    </>
  );
}

function LeiaFigur({ genislik, yukseklik }: Props) {
  return (
    <Svg width={genislik} height={yukseklik} viewBox="0 0 240 400">
      <Defs>
        <LinearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={RENK} stopOpacity="0.72" />
          <Stop offset="0.55" stopColor={RENK} stopOpacity="0.5" />
          <Stop offset="1" stopColor={RENK} stopOpacity="0.14" />
        </LinearGradient>
        <LinearGradient id="dy" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={RENK} stopOpacity="0.62" />
          <Stop offset="1" stopColor={RENK} stopOpacity="0.46" />
        </LinearGradient>
        <LinearGradient id="sac" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={RENK} stopOpacity="0.92" />
          <Stop offset="1" stopColor={RENK} stopOpacity="0.68" />
        </LinearGradient>
        <ClipPath id="siluet">
          <Path d={GOVDE} />
          <Path d={KOL_SOL} />
          <Path d={KOL_SAG} />
          <Path d={ELLER} />
          <Path d={KAPUSON} />
          <Path d={BOYUN} />
          <Path d={YUZ} />
          <Path d={SAC} />
          <Circle cx={70} cy={92} r={19} />
          <Circle cx={170} cy={92} r={19} />
        </ClipPath>
      </Defs>

      {/* projeksiyon halkası */}
      <Ellipse cx={120} cy={394} rx={92} ry={7} fill={RENK} fillOpacity={0.22} stroke={ACIK} strokeOpacity={0.5} strokeWidth={1} />
      <Ellipse cx={120} cy={394} rx={66} ry={4.5} fill="none" stroke={ACIK} strokeOpacity={0.3} strokeWidth={0.8} />

      {/* elbise: etek ve gövde */}
      <K d={GOVDE} dolgu="url(#dg)" />
      <Golge d="M100 256 C96 300 80 350 66 392 L90 392 C98 352 106 310 110 258 Z" />
      <Golge d="M140 256 C144 300 160 350 174 392 L152 392 C142 352 134 310 130 258 Z" />
      <Cizgi d="M100 258 C96 300 80 350 66 392" o={0.5} />
      <Cizgi d="M140 258 C144 300 160 350 174 392" o={0.5} />
      <Cizgi d="M120 262 C120 310 118 352 116 392" o={0.35} />
      <Cizgi d="M108 260 C106 305 98 352 90 392" o={0.25} />
      <Cizgi d="M132 260 C134 305 142 352 150 392" o={0.25} />

      {/* boyun ve çene altı gölgesi */}
      <K d={BOYUN} dolgu="url(#dy)" parlak={0.6} />
      <Golge d="M108 118 C114 130 126 130 132 118 L132 138 L108 138 Z" o={0.2} />

      {/* kapüşon yakası */}
      <K d={KAPUSON} dolgu="url(#dg)" />
      <Cizgi d="M104 138 L120 176 L136 138" o={0.7} />
      <Cizgi d="M90 164 C100 158 112 160 120 176 C128 160 140 158 150 164" o={0.45} />

      {/* kollar */}
      <K d={KOL_SOL} dolgu="url(#dg)" />
      <K d={KOL_SAG} dolgu="url(#dg)" />
      <Cizgi d="M62 200 C54 240 58 280 70 306" o={0.45} />
      <Cizgi d="M178 200 C186 240 182 280 170 306" o={0.45} />
      <Cizgi d="M80 186 C72 224 72 262 80 290" o={0.3} />
      <Cizgi d="M160 186 C168 224 168 262 160 290" o={0.3} />
      <Cizgi d="M48 298 C66 316 100 314 112 298" o={0.75} k={1.3} />
      <Cizgi d="M192 298 C174 316 140 314 128 298" o={0.75} k={1.3} />

      {/* kemer */}
      <K d={KEMER} dolgu="url(#dg)" parlak={0.85} />
      <Rect x={111} y={247} width={18} height={14} rx={3} fill="none" stroke={ACIK} strokeOpacity={0.9} strokeWidth={1.2} />
      <Rect x={115} y={251} width={10} height={6} rx={1.5} fill={RENK} fillOpacity={0.7} />

      {/* birleşik eller */}
      <K d={ELLER} dolgu="url(#dy)" parlak={0.8} />
      <Cizgi d="M108 288 L110 306 M115 287 L116 308 M122 287 L122 308 M129 288 L128 306" o={0.35} k={1} />
      <Cizgi d="M102 292 C108 298 114 300 118 298" o={0.4} />

      {/* yüz */}
      <K d={YUZ} dolgu="url(#dy)" />
      <Ellipse cx={99} cy={100} rx={6} ry={13} fill={GOLGE} opacity={0.12} />
      <Ellipse cx={141} cy={100} rx={6} ry={13} fill={GOLGE} opacity={0.14} />
      <Cizgi d="M96 92 Q100 104 108 113" o={0.3} k={1} />
      <Cizgi d="M144 92 Q140 104 132 113" o={0.3} k={1} />
      <Golge d="M122 84 C123 92 124 95 126 98 L121 99 Z" o={0.14} />

      {/* kaşlar */}
      <Cizgi d="M98 71 Q107 66 117 70" o={0.9} k={1.7} />
      <Cizgi d="M123 70 Q133 66 142 71" o={0.9} k={1.7} />

      {/* gözler: kırpma animasyonu bu konumlarda (108,80) ve (132,80) yapılır */}
      <Path d="M100 80 Q108 75 116 80 Q108 84 100 80 Z" fill="#06202c" fillOpacity={0.88} stroke={ACIK} strokeOpacity={0.9} strokeWidth={1} />
      <Path d="M124 80 Q132 75 140 80 Q132 84 124 80 Z" fill="#06202c" fillOpacity={0.88} stroke={ACIK} strokeOpacity={0.9} strokeWidth={1} />
      <Circle cx={108} cy={80} r={2.4} fill={ACIK} />
      <Circle cx={132} cy={80} r={2.4} fill={ACIK} />
      <Cizgi d="M99 79 Q108 73 117 79" o={0.7} k={1} />
      <Cizgi d="M123 79 Q132 73 141 79" o={0.7} k={1} />

      {/* burun */}
      <Cizgi d="M120 82 C119 90 117 94 116 97 Q120 100 124 97" o={0.55} />

      {/* dudaklar: konuşma animasyonu bu hizada (120,104) çalışır */}
      <Path d="M112 105 Q116 102 120 103.5 Q124 102 128 105 Q120 108 112 105 Z" fill={RENK} fillOpacity={0.7} stroke={ACIK} strokeOpacity={0.8} strokeWidth={0.9} />
      <Cizgi d="M113 106 Q120 111 127 106" o={0.5} k={1} />

      {/* saç: ortadan ayrık, topuzlara taranmış */}
      <K d={SAC} dolgu="url(#sac)" />
      <Cizgi d="M120 37 L120 55" o={0.6} k={1} />
      <Cizgi d="M118 40 C106 44 96 56 92 76" o={0.45} k={1} />
      <Cizgi d="M122 40 C134 44 144 56 148 76" o={0.45} k={1} />
      <Cizgi d="M112 40 C100 48 94 60 91 80" o={0.3} k={1} />
      <Cizgi d="M128 40 C140 48 146 60 149 80" o={0.3} k={1} />
      <Cizgi d="M90 68 C80 72 76 80 76 92" o={0.5} k={1} />
      <Cizgi d="M150 68 C160 72 164 80 164 92" o={0.5} k={1} />
      <Topuz cx={70} cy={92} m={1} />
      <Topuz cx={170} cy={92} m={-1} />

      {/* tarama çizgileri: yalnızca silüetin içine çizilir */}
      <G clipPath="url(#siluet)">
        {Array.from({ length: 100 }, (_, i) => (
          <Rect key={i} x={0} y={i * 4} width={240} height={1.2} fill={GOLGE} opacity={0.34} />
        ))}
      </G>
    </Svg>
  );
}

export default memo(LeiaFigur);