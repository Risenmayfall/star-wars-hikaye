import { memo, useMemo } from 'react';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// Kolun yarım kalınlığı: bilekte ince, omuzda kalın (1000x200'lük çizimde, sol uç bilek)
const yari = (x: number) => 58 + (38 * x) / 1000;

// Kol gövdesi: sol uç bilek, sağ uç omuz. Esnetilerek istenen uzunluğa getirilir.
function Kol({ w, h }: { w: number; h: number }) {
  const { govde, ustTuy, altTuy } = useMemo(() => {
    const ust: string[] = [];
    const alt: string[] = [];
    for (let x = 0; x <= 1000; x += 50) {
      ust.push(`${x} ${100 - yari(x)}`);
      alt.push(`${x} ${100 + yari(x)}`);
    }
    const govde = `M${ust.join(' L')} L${alt.reverse().join(' L')} Z`;
    let ustTuy = '';
    let altTuy = '';
    for (let i = 0; i < 38; i++) {
      const x = i * 26 + rnd(i, 1) * 10;
      const tu = 100 - yari(x);
      const ta = 100 + yari(x);
      ustTuy += `M${x} ${tu + 2} L${x + 8 + rnd(i, 2) * 6} ${tu - 12 - rnd(i, 3) * 16} L${x + 24} ${100 - yari(x + 24) + 2} Z `;
      altTuy += `M${x} ${ta - 2} L${x + 8 + rnd(i, 4) * 6} ${ta + 12 + rnd(i, 5) * 16} L${x + 24} ${100 + yari(x + 24) - 2} Z `;
    }
    return { govde, ustTuy, altTuy };
  }, []);

  return (
    <Svg width={w} height={h} viewBox="0 0 1000 200" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="wk-kol" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#eef1f5" />
          <Stop offset="0.5" stopColor="#c3c9d3" />
          <Stop offset="1" stopColor="#7a8291" />
        </LinearGradient>
        <LinearGradient id="wk-golge" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0.6" stopColor="#0a1220" stopOpacity="0" />
          <Stop offset="1" stopColor="#0a1220" stopOpacity="0.65" />
        </LinearGradient>
      </Defs>
      <Path d={altTuy} fill="#8d95a4" />
      <Path d={ustTuy} fill="#e8ecf1" />
      <Path d={govde} fill="url(#wk-kol)" />
      <Path d="M0 70 L1000 56 M0 100 L1000 100 M0 130 L1000 146" stroke="#5f6877" strokeOpacity={0.25} strokeWidth={3} />
      <Rect x={0} y={0} width={1000} height={200} fill="url(#wk-golge)" />
    </Svg>
  );
}

// El ve pençeler: sola doğru uzanır, sağ kenar kola bağlanır (240x200'lük çizim)
function El({ w, h }: { w: number; h: number }) {
  const parmaklar = [48, 80, 114, 148];
  return (
    <Svg width={w} height={h} viewBox="0 0 240 200">
      <Defs>
        <LinearGradient id="wk-el" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#f2f4f7" />
          <Stop offset="0.55" stopColor="#c0c6d0" />
          <Stop offset="1" stopColor="#7a8291" />
        </LinearGradient>
        <LinearGradient id="wk-pence" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#f6efdb" />
          <Stop offset="1" stopColor="#8a7d60" />
        </LinearGradient>
      </Defs>

      {parmaklar.map((y, i) => (
        <Path
          key={`p${i}`}
          d={`M62 ${y - 8} Q30 ${y - 14} 4 ${y + 16} Q34 ${y + 4} 62 ${y + 9} Z`}
          fill="url(#wk-pence)" stroke="#4a402c" strokeWidth={1.2}
        />
      ))}
      {parmaklar.map((y, i) => (
        <Rect key={`f${i}`} x={56} y={y - 13} width={110} height={26} rx={13} fill="url(#wk-el)" stroke="#6b7384" strokeWidth={1} />
      ))}
      <Rect x={130} y={32} width={110} height={138} rx={42} fill="url(#wk-el)" stroke="#6b7384" strokeWidth={1} />

      {/* eklem üstü tüyler */}
      {parmaklar.map((y, i) => (
        <Path key={`t${i}`} d={`M150 ${y - 12} L158 ${y - 24} L166 ${y - 12} M138 ${y + 10} L146 ${y + 22} L154 ${y + 10}`} fill="#e8ecf1" stroke="#9aa3b2" strokeWidth={0.8} />
      ))}
      <Path d="M130 40 L116 30 L122 52 Z M130 160 L116 172 L122 148 Z" fill="#dfe3ea" />
    </Svg>
  );
}

export const WampaKol = memo(Kol);
export const WampaEl = memo(El);