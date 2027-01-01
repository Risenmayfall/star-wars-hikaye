import { memo } from 'react';
import Svg, { Defs, Ellipse, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// İkinci Ölüm Yıldızı reaktör boşluğu: sağ kenarda aşağı inen parlak mavi uçurum
function ReaktorBoslugu({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 180 440" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="kr-ucurum" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#02050d" />
          <Stop offset="0.35" stopColor="#071329" />
          <Stop offset="0.72" stopColor="#123a6b" />
          <Stop offset="1" stopColor="#5ed3ff" />
        </LinearGradient>
        <RadialGradient id="kr-dip-isik" cx="50%" cy="98%" r="55%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <Stop offset="0.3" stopColor="#6edcff" stopOpacity="0.65" />
          <Stop offset="0.7" stopColor="#1f66c2" stopOpacity="0.22" />
          <Stop offset="1" stopColor="#061229" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="kr-duvar" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#121826" />
          <Stop offset="0.4" stopColor="#05080f" />
          <Stop offset="1" stopColor="#10182b" />
        </LinearGradient>
      </Defs>

      {/* derin şaft arka planı */}
      <Rect x={0} y={0} width={w} height={h} fill="url(#kr-ucurum)" opacity={0} />
      <Path d="M18 0 L166 0 L166 440 L18 440 Z" fill="url(#kr-ucurum)" />
      {/* şaft içindeki perspektif metal halkalar */}
      {[42, 92, 146, 204, 266, 330, 392].map((y, i) => (
        <Path
          key={y}
          d={`M18 ${y} Q92 ${y + 16 + i * 2} 166 ${y}`}
          stroke="#4685c7"
          strokeOpacity={0.22 + i * 0.06}
          strokeWidth={2 + i * 0.3}
          fill="none"
        />
      ))}
      {/* dikey şaft taşıyıcıları */}
      <Line x1={52} y1={0} x2={44} y2={440} stroke="#040812" strokeWidth={5} />
      <Line x1={132} y1={0} x2={140} y2={440} stroke="#040812" strokeWidth={5} />
      {/* alttan yükselen mavi reaktör ışığı */}
      <Ellipse cx={92} cy={436} rx={96} ry={130} fill="url(#kr-dip-isik)" />
      {/* sol ve sağ şaft kenar çerçevesi */}
      <Rect x={0} y={0} width={22} height={440} fill="url(#kr-duvar)" />
      <Rect x={162} y={0} width={18} height={440} fill="url(#kr-duvar)" />
      <Line x1={22} y1={0} x2={22} y2={440} stroke="#4e80bd" strokeOpacity={0.5} strokeWidth={1.8} />
    </Svg>
  );
}

// Çelik yürüme köprüsü, korkuluk ve arka plan kolonları
function TahtKoprusu({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 420 120" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="kr-zemin" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#263147" />
          <Stop offset="0.32" stopColor="#141a28" />
          <Stop offset="1" stopColor="#07090f" />
        </LinearGradient>
        <LinearGradient id="kr-korkuluk" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#28354f" />
          <Stop offset="0.8" stopColor="#5a82b5" />
          <Stop offset="1" stopColor="#89c9ff" />
        </LinearGradient>
      </Defs>

      {/* köprü korkuluğu */}
      <Line x1={0} y1={14} x2={342} y2={14} stroke="url(#kr-korkuluk)" strokeWidth={3.5} />
      <Line x1={0} y1={34} x2={342} y2={34} stroke="#28344c" strokeWidth={2} />
      {[28, 92, 156, 220, 284, 338].map((x) => (
        <Line key={x} x1={x} y1={14} x2={x} y2={58} stroke="#202a3d" strokeWidth={4} />
      ))}

      {/* metal güverte tabanı */}
      <Path d="M0 54 L346 54 L356 120 L0 120 Z" fill="url(#kr-zemin)" />
      {/* zemin panel çizgileri ve soğuk mavi şerit ışıklar */}
      <Line x1={0} y1={54} x2={346} y2={54} stroke="#7ab3f0" strokeOpacity={0.6} strokeWidth={2} />
      <Line x1={0} y1={72} x2={349} y2={72} stroke="#0a0e17" strokeWidth={2.2} />
      <Line x1={0} y1={96} x2={353} y2={96} stroke="#0a0e17" strokeWidth={2.6} />
      {[64, 128, 192, 256, 318].map((x) => (
        <Line key={x} x1={x} y1={54} x2={x - 18} y2={120} stroke="#0d121d" strokeWidth={2} />
      ))}
      <Rect x={34} y={59} width={38} height={3} rx={1.5} fill="#6ea8ff" opacity={0.45} />
      <Rect x={144} y={59} width={38} height={3} rx={1.5} fill="#6ea8ff" opacity={0.45} />
      <Rect x={254} y={59} width={38} height={3} rx={1.5} fill="#6ea8ff" opacity={0.45} />

      {/* sağ şaft ucundaki sarı-mavi uyarı çizgisi */}
      <Rect x={338} y={54} width={9} height={66} fill="#141a28" />
      <Line x1={346} y1={54} x2={356} y2={120} stroke="#79d2ff" strokeOpacity={0.75} strokeWidth={2.5} />
    </Svg>
  );
}

// Çok katmanlı, keskin dallanan Güç yıldırımı demeti (sağdan sola Luke'a doğru)
function YildirimDemeti({ w, h, kare }: { w: number; h: number; kare: 0 | 1 | 2 }) {
  const yollar =
    kare === 0
      ? [
          'M210 52 L176 46 L154 64 L120 50 L92 68 L58 58 L26 76 L6 82',
          'M210 60 L182 72 L152 68 L126 88 L90 78 L62 96 L28 88 L8 92',
          'M154 64 L144 38 L120 26',
          'M120 50 L108 32 L86 24',
          'M92 68 L78 96 L52 108',
          'M58 58 L42 38',
        ]
      : kare === 1
        ? [
            'M210 50 L172 62 L148 44 L116 66 L84 52 L54 78 L22 72 L6 88',
            'M210 62 L180 56 L150 78 L118 74 L92 92 L60 84 L28 96 L8 90',
            'M148 44 L132 22 L106 16',
            'M116 66 L104 94 L76 106',
            'M84 52 L72 30 L48 22',
            'M54 78 L38 102',
          ]
        : [
            'M210 56 L178 40 L146 58 L114 44 L86 64 L52 54 L22 78 L6 84',
            'M210 48 L174 70 L142 66 L112 86 L82 76 L50 96 L24 88 L8 96',
            'M178 40 L158 20 L134 14',
            'M114 44 L100 26',
            'M86 64 L74 92 L48 104',
            'M52 54 L36 34 L18 28',
          ];

  return (
    <Svg width={w} height={h} viewBox="0 0 220 120">
      {/* dış elektrik mavisi hale */}
      {yollar.map((d, i) => (
        <Path
          key={`g${i}`}
          d={d}
          stroke="#5c88ff"
          strokeWidth={i < 2 ? 11 : 6}
          strokeOpacity={0.28}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {/* orta mor-mavi katman */}
      {yollar.map((d, i) => (
        <Path
          key={`m${i}`}
          d={d}
          stroke="#9ebaff"
          strokeWidth={i < 2 ? 5 : 2.8}
          strokeOpacity={0.72}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {/* saf beyaz keskin çekirdek */}
      {yollar.map((d, i) => (
        <Path
          key={`c${i}`}
          d={d}
          stroke="#f5f9ff"
          strokeWidth={i < 2 ? 2.1 : 1.1}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
}

// Yukarıya doğru çakan başıboş yıldırım (Vader Palpatine'i kaldırdığında)
function YukariYildirim({ w, h }: { w: number; h: number }) {
  const yollar = [
    'M80 150 L62 118 L82 96 L56 64 L72 34 L48 6',
    'M88 148 L108 112 L94 84 L122 54 L108 24 L132 4',
    'M62 118 L34 100 L18 78',
    'M108 112 L138 96 L156 76',
    'M56 64 L30 48',
  ];
  return (
    <Svg width={w} height={h} viewBox="0 0 170 160">
      {yollar.map((d, i) => (
        <Path
          key={`ug${i}`}
          d={d}
          stroke="#6b94ff"
          strokeWidth={i < 2 ? 9 : 5}
          strokeOpacity={0.32}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {yollar.map((d, i) => (
        <Path
          key={`uc${i}`}
          d={d}
          stroke="#eef5ff"
          strokeWidth={i < 2 ? 2 : 1.1}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
}

export const KurtulusReaktor = memo(ReaktorBoslugu);
export const KurtulusKoprusu = memo(TahtKoprusu);
export const KurtulusYildirim = memo(YildirimDemeti);
export const KurtulusYukariYildirim = memo(YukariYildirim);
