import { memo, useMemo } from 'react';
import Svg, { Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { rnd } from './animasyonYardimcilari';

// Tekrarlayan dev sekoya ağacı şeridi (yatay parallax kaydırma için)
function AgacKatmani({
  genislik,
  yukseklik,
  adet,
  kalinlik,
  renkKoyu,
  renkAcik,
  tohum,
}: {
  genislik: number;
  yukseklik: number;
  adet: number;
  kalinlik: number;
  renkKoyu: string;
  renkAcik: string;
  tohum: number;
}) {
  const agaclar = useMemo(() => {
    const adim = genislik / adet;
    return Array.from({ length: adet }, (_, i) => {
      const w = kalinlik * (0.65 + rnd(i, tohum) * 0.7);
      const x = i * adim + rnd(i, tohum + 1) * (adim * 0.45);
      const egim = (rnd(i, tohum + 2) - 0.5) * 14;
      return { x, w, egim };
    });
  }, [genislik, adet, kalinlik, tohum]);

  const gradId = `en-agac-${tohum}`;
  return (
    <Svg width={genislik} height={yukseklik}>
      <Defs>
        <LinearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={renkKoyu} />
          <Stop offset="0.72" stopColor={renkAcik} />
          <Stop offset="1" stopColor={renkKoyu} />
        </LinearGradient>
      </Defs>
      {agaclar.map((a, i) => (
        <Path
          key={i}
          d={`M${a.x} ${yukseklik} L${a.x + a.egim} 0 L${a.x + a.egim + a.w} 0 L${a.x + a.w * 1.18} ${yukseklik} Z`}
          fill={`url(#${gradId})`}
        />
      ))}
    </Svg>
  );
}

// Çarpma ağacı: Scout Trooper'ın hız motorunun çarptığı dev ön sekoya
function CarpmaAgaci({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 120 400" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="en-hero-govde" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#14110e" />
          <Stop offset="0.35" stopColor="#35261c" />
          <Stop offset="0.72" stopColor="#4f3928" />
          <Stop offset="1" stopColor="#19130f" />
        </LinearGradient>
        <LinearGradient id="en-hero-yosun" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#264024" stopOpacity="0" />
          <Stop offset="1" stopColor="#1e381c" stopOpacity="0.85" />
        </LinearGradient>
      </Defs>
      <Path d="M10 400 L18 0 L102 0 L114 400 Z" fill="url(#en-hero-govde)" />
      <Path
        d="M34 0 L30 400 M56 0 L52 400 M78 0 L82 400"
        stroke="#0e0a07"
        strokeOpacity={0.45}
        strokeWidth={3}
      />
      {/* ağaç kenarında hafif güneş ışığı */}
      <Path d="M98 0 L109 400" stroke="#9be084" strokeOpacity={0.28} strokeWidth={3} />
      <Rect x={8} y={290} width={108} height={110} fill="url(#en-hero-yosun)" />
    </Svg>
  );
}

// Orman tepelerinden süzülen yumuşak yeşil-altın güneş huzmeleri
function IsikHuzmeleri({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <Defs>
        <LinearGradient id="en-huzme" x1="0.2" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor="#c4f59f" stopOpacity="0.22" />
          <Stop offset="0.6" stopColor="#83cf74" stopOpacity="0.08" />
          <Stop offset="1" stopColor="#83cf74" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Path d={`M${w * 0.25} 0 L${w * 0.44} 0 L${w * 0.2} ${h} L${w * 0.02} ${h} Z`} fill="url(#en-huzme)" />
      <Path d={`M${w * 0.56} 0 L${w * 0.78} 0 L${w * 0.58} ${h} L${w * 0.34} ${h} Z`} fill="url(#en-huzme)" />
      <Path d={`M${w * 0.82} 0 L${w * 0.98} 0 L${w * 0.88} ${h} L${w * 0.68} ${h} Z`} fill="url(#en-huzme)" />
    </Svg>
  );
}

// Wicket'in arkasından çıkıp baktığı eğrelti otları ve orman çalılığı
function Calilik({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 260 110">
      <Defs>
        <LinearGradient id="en-cali-koyu" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#264d29" />
          <Stop offset="1" stopColor="#0e2112" />
        </LinearGradient>
        <LinearGradient id="en-cali-acik" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#467d3b" />
          <Stop offset="1" stopColor="#17331a" />
        </LinearGradient>
      </Defs>

      {/* eğrelti yaprakları */}
      <Path d="M40 104 Q22 60 8 38 Q36 52 54 96 Z" fill="url(#en-cali-acik)" />
      <Path d="M68 106 Q62 54 44 26 Q72 44 82 96 Z" fill="url(#en-cali-koyu)" />
      <Path d="M182 104 Q198 56 226 30 Q212 62 198 102 Z" fill="url(#en-cali-acik)" />
      <Path d="M210 106 Q230 68 254 48 Q238 82 224 106 Z" fill="url(#en-cali-koyu)" />

      {/* ön çalılık öbeği */}
      <Ellipse cx={64} cy={92} rx={52} ry={28} fill="url(#en-cali-koyu)" />
      <Ellipse cx={128} cy={88} rx={58} ry={26} fill="url(#en-cali-acik)" />
      <Ellipse cx={194} cy={92} rx={54} ry={28} fill="url(#en-cali-koyu)" />
      <Ellipse cx={102} cy={98} rx={48} ry={20} fill="#1b3b1e" />
      <Ellipse cx={162} cy={98} rx={46} ry={20} fill="#152f18" />
      <Path d="M88 74 Q124 62 158 72" stroke="#80bd66" strokeOpacity={0.35} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

export const EndorAgacKatmani = memo(AgacKatmani);
export const EndorCarpmaAgaci = memo(CarpmaAgaci);
export const EndorIsikHuzmeleri = memo(IsikHuzmeleri);
export const EndorCalilik = memo(Calilik);
