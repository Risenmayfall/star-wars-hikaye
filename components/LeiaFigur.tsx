import { memo } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

type Props = { genislik: number; yukseklik: number };

const RENK = '#6fd8ff';
const ACIK = '#d8f6ff';

// Silüet parçaları: hem dolgu hem tarama çizgisi kırpması için kullanılır
const GOVDE = 'M96 136 C70 144 54 158 50 190 L62 330 L20 400 L220 400 L178 330 L190 190 C186 158 170 144 144 136 Q120 150 96 136 Z';
const KOL_SOL = 'M54 170 C30 220 28 280 46 336 L78 326 C70 272 74 220 86 176 Z';
const KOL_SAG = 'M186 170 C210 220 212 280 194 336 L162 326 C170 272 166 220 154 176 Z';
const YUZ = 'M88 72 C88 50 152 50 152 72 C152 96 140 118 120 120 C100 118 88 96 88 72 Z';
const SAC_USTU = 'M86 74 C84 28 156 28 154 74 C150 54 90 54 86 74 Z';

function LeiaFigur({ genislik, yukseklik }: Props) {
  const cizgi = { stroke: ACIK, strokeOpacity: 0.85, strokeWidth: 1.4, fill: 'none' as const };

  return (
    <Svg width={genislik} height={yukseklik} viewBox="0 0 240 400">
      <Defs>
        <LinearGradient id="dolgu" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={RENK} stopOpacity="0.8" />
          <Stop offset="0.6" stopColor={RENK} stopOpacity="0.5" />
          <Stop offset="1" stopColor={RENK} stopOpacity="0.1" />
        </LinearGradient>
        <ClipPath id="siluet">
          <Path d={GOVDE} />
          <Path d={KOL_SOL} />
          <Path d={KOL_SAG} />
          <Path d={YUZ} />
          <Path d={SAC_USTU} />
          <Circle cx={70} cy={86} r={21} />
          <Circle cx={170} cy={86} r={21} />
          <Ellipse cx={62} cy={340} rx={9} ry={12} />
          <Ellipse cx={178} cy={340} rx={9} ry={12} />
        </ClipPath>
      </Defs>

      {/* gövde ve kollar */}
      <Path d={GOVDE} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.85} strokeWidth={1.4} />
      <Path d={KOL_SOL} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.85} strokeWidth={1.4} />
      <Path d={KOL_SAG} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.85} strokeWidth={1.4} />
      <Ellipse cx={62} cy={340} rx={9} ry={12} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.85} />
      <Ellipse cx={178} cy={340} rx={9} ry={12} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.85} />

      {/* elbise detayları: yaka, kemer, kıvrımlar */}
      <Path d="M96 136 L120 188 L144 136" {...cizgi} />
      <Path d="M98 130 Q120 146 142 130" {...cizgi} />
      <Rect x={80} y={238} width={80} height={8} rx={2} fill={RENK} fillOpacity={0.5} stroke={ACIK} strokeOpacity={0.8} />
      <Rect x={112} y={235} width={16} height={14} rx={3} fill="none" stroke={ACIK} strokeOpacity={0.9} />
      <Path d="M96 250 L70 400 M120 250 L120 400 M144 250 L170 400" {...cizgi} strokeOpacity={0.45} />
      <Path d="M60 190 C52 240 54 290 62 326 M180 190 C188 240 186 290 178 326" {...cizgi} strokeOpacity={0.4} />

      {/* boyun */}
      <Rect x={108} y={110} width={24} height={32} rx={8} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.7} />

      {/* topuz saçlar */}
      <Circle cx={70} cy={86} r={21} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.9} strokeWidth={1.4} />
      <Circle cx={170} cy={86} r={21} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.9} strokeWidth={1.4} />
      <Path d="M70 74 C82 76 84 92 70 96 C60 98 56 86 64 82 C70 80 72 86 68 88" {...cizgi} />
      <Path d="M170 74 C158 76 156 92 170 96 C180 98 184 86 176 82 C170 80 168 86 172 88" {...cizgi} />

      {/* yüz */}
      <Path d={YUZ} fill="url(#dolgu)" stroke={ACIK} strokeOpacity={0.9} strokeWidth={1.4} />
      <Path d={SAC_USTU} fill={RENK} fillOpacity={0.75} stroke={ACIK} strokeOpacity={0.9} strokeWidth={1.4} />
      <Path d="M90 70 Q92 90 98 100 M150 70 Q148 90 142 100" {...cizgi} strokeOpacity={0.5} />

      {/* kaşlar, gözler, burun */}
      <Path d="M100 71 Q108 67 116 70 M124 70 Q132 67 140 71" {...cizgi} strokeWidth={1.8} />
      <Ellipse cx={108} cy={80} rx={5.5} ry={2.8} fill="#06202c" fillOpacity={0.85} stroke={ACIK} strokeOpacity={0.9} />
      <Ellipse cx={132} cy={80} rx={5.5} ry={2.8} fill="#06202c" fillOpacity={0.85} stroke={ACIK} strokeOpacity={0.9} />
      <Circle cx={108} cy={80} r={1.5} fill={ACIK} />
      <Circle cx={132} cy={80} r={1.5} fill={ACIK} />
      <Path d="M120 84 L117 97 Q120 100 123 97" {...cizgi} />

      {/* tarama çizgileri: yalnızca silüetin içine çizilir */}
      <G clipPath="url(#siluet)">
        {Array.from({ length: 80 }, (_, i) => (
          <Rect key={i} x={0} y={i * 5} width={240} height={1.6} fill="#031722" opacity={0.35} />
        ))}
      </G>
    </Svg>
  );
}

export default memo(LeiaFigur);