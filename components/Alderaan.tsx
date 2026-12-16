import { memo, useMemo } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

// Sabit tohumlu rastgelelik: her çalıştırmada aynı çatlaklar çıkar
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// 240x240'lık çizim: gezegen merkezi (120,120), yarıçapı 100; kalan alan atmosfer içindir
function Alderaan({ boyut }: { boyut: number }) {
  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 240 240">
      <Defs>
        <RadialGradient id="ald-hale" cx="50%" cy="50%" r="50%">
          <Stop offset="0.8" stopColor="#6bb8ff" stopOpacity="0.55" />
          <Stop offset="0.9" stopColor="#6bb8ff" stopOpacity="0.18" />
          <Stop offset="1" stopColor="#6bb8ff" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="ald-okyanus" cx="35%" cy="30%" r="80%">
          <Stop offset="0" stopColor="#8fd3ff" />
          <Stop offset="0.3" stopColor="#3a95e0" />
          <Stop offset="0.65" stopColor="#145aa8" />
          <Stop offset="1" stopColor="#071f4d" />
        </RadialGradient>
        <LinearGradient id="ald-kita" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#92c96c" />
          <Stop offset="0.5" stopColor="#3f8c47" />
          <Stop offset="1" stopColor="#24582e" />
        </LinearGradient>
        <RadialGradient id="ald-golge" cx="32%" cy="28%" r="95%">
          <Stop offset="0.45" stopColor="#020816" stopOpacity="0" />
          <Stop offset="1" stopColor="#020816" stopOpacity="0.8" />
        </RadialGradient>
        <ClipPath id="ald-klip">
          <Circle cx={120} cy={120} r={100} />
        </ClipPath>
      </Defs>

      {/* atmosfer parıltısı */}
      <Circle cx={120} cy={120} r={120} fill="url(#ald-hale)" />

      {/* okyanus */}
      <Circle cx={120} cy={120} r={100} fill="url(#ald-okyanus)" />

      <G clipPath="url(#ald-klip)">
        {/* kıtalar */}
        <Path d="M52 98 C58 78 82 66 100 72 C112 76 108 90 98 98 C104 108 96 122 84 124 C70 126 62 116 52 98 Z" fill="url(#ald-kita)" stroke="#1f4a2a" strokeOpacity={0.5} strokeWidth={1} />
        <Path d="M128 54 C146 50 166 62 170 80 C172 92 160 96 150 90 C142 84 132 86 126 76 C122 68 122 58 128 54 Z" fill="url(#ald-kita)" stroke="#1f4a2a" strokeOpacity={0.5} strokeWidth={1} />
        <Path d="M96 150 C112 142 134 146 146 160 C152 170 142 182 126 184 C108 186 92 176 90 164 C88 158 90 153 96 150 Z" fill="url(#ald-kita)" stroke="#1f4a2a" strokeOpacity={0.5} strokeWidth={1} />
        <Path d="M160 118 C172 114 184 124 182 138 C180 148 168 150 162 142 C156 134 154 124 160 118 Z" fill="url(#ald-kita)" stroke="#1f4a2a" strokeOpacity={0.5} strokeWidth={1} />
        {/* dağlar ve çöl bölgeleri */}
        <Path d="M70 96 C76 88 88 88 92 96 C86 104 76 104 70 96 Z" fill="#8a7a4a" fillOpacity={0.6} />
        <Ellipse cx={150} cy={74} rx={12} ry={7} fill="#b9a469" fillOpacity={0.5} />
        <Ellipse cx={118} cy={168} rx={14} ry={6} fill="#b9a469" fillOpacity={0.45} />
        <Ellipse cx={170} cy={132} rx={7} ry={5} fill="#7d6e45" fillOpacity={0.5} />

        {/* kutup buzulları */}
        <Ellipse cx={120} cy={26} rx={44} ry={14} fill="#ffffff" fillOpacity={0.75} />
        <Ellipse cx={120} cy={216} rx={40} ry={12} fill="#ffffff" fillOpacity={0.65} />

        {/* bulut bantları */}
        <G stroke="#ffffff" strokeLinecap="round" fill="none">
          <Path d="M30 80 C60 66 84 82 112 70 C140 58 168 76 206 66" strokeWidth={9} strokeOpacity={0.5} />
          <Path d="M24 120 C52 108 76 124 108 112 C138 100 160 118 210 106" strokeWidth={6} strokeOpacity={0.4} />
          <Path d="M40 160 C70 148 96 164 126 152 C156 140 182 156 214 146" strokeWidth={8} strokeOpacity={0.45} />
          <Path d="M60 186 C84 178 104 190 130 182" strokeWidth={5} strokeOpacity={0.35} />
        </G>
        <Ellipse cx={90} cy={60} rx={26} ry={7} fill="#ffffff" fillOpacity={0.5} />
        <Ellipse cx={160} cy={130} rx={30} ry={8} fill="#ffffff" fillOpacity={0.4} />
        <Ellipse cx={70} cy={140} rx={22} ry={6} fill="#ffffff" fillOpacity={0.4} />
        <Ellipse cx={150} cy={175} rx={24} ry={6} fill="#ffffff" fillOpacity={0.4} />

        {/* gece gölgesi */}
        <Circle cx={120} cy={120} r={100} fill="url(#ald-golge)" />
      </G>

      {/* kenar ışığı */}
      <Circle cx={120} cy={120} r={100} fill="none" stroke="#9fd8ff" strokeOpacity={0.5} strokeWidth={1.2} />
      <Path d="M52 60 A100 100 0 0 1 130 22" fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export default memo(Alderaan);

type CatlakProps = { boyut: number; hx: number; hy: number; mod: 'isi' | 'kisa' | 'tam' };

// Işının vurduğu noktadan (hx,hy) gezegenin içine yayılan çatlaklar ve iç ısı
function CatlakCiz({ boyut, hx, hy, mod }: CatlakProps) {
  const yollar = useMemo(() => {
    const taban = Math.atan2(120 - hy, 120 - hx);
    return Array.from({ length: 9 }, (_, k) => {
      let a = taban + (k - 4) * 0.2 + (rnd(k, 41) - 0.5) * 0.18;
      let x = hx;
      let y = hy;
      const noktalar = [`M${x.toFixed(1)} ${y.toFixed(1)}`];
      for (let s = 1; s <= 6; s++) {
        a += (rnd(k * 10 + s, 42) - 0.5) * 0.7;
        const adim = (24 + 14 * rnd(k * 10 + s, 43)) * (k % 3 === 0 ? 1.1 : 0.85);
        x += Math.cos(a) * adim;
        y += Math.sin(a) * adim;
        noktalar.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return noktalar;
    });
  }, [hx, hy]);

  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 240 240">
      <Defs>
        <RadialGradient id="ald-isi" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff4c8" stopOpacity="0.95" />
          <Stop offset="0.4" stopColor="#ff9a3c" stopOpacity="0.6" />
          <Stop offset="1" stopColor="#ff4a1a" stopOpacity="0.1" />
        </RadialGradient>
        <ClipPath id="catlak-klip">
          <Circle cx={120} cy={120} r={100} />
        </ClipPath>
      </Defs>

      {mod === 'isi' ? (
        <Circle cx={120} cy={120} r={100} fill="url(#ald-isi)" />
      ) : (
        <G clipPath="url(#catlak-klip)">
          {yollar.map((n, i) => {
            const d = (mod === 'kisa' ? n.slice(0, 4) : n).join(' ');
            return (
              <G key={i}>
                <Path d={d} fill="none" stroke="#ff7a1a" strokeWidth={6} strokeOpacity={0.45} strokeLinecap="round" strokeLinejoin="round" />
                <Path d={d} fill="none" stroke="#fff1c4" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              </G>
            );
          })}
        </G>
      )}
    </Svg>
  );
}

export const AlderaanCatlak = memo(CatlakCiz);