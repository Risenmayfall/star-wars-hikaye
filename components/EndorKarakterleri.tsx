import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// 220x120'lik 74-Z Hız Motoru + binici çizimi (sağa doğru gider)
function HizMotoru({ w, h, tur }: { w: number; h: number; tur: 'leia' | 'scout' }) {
  const leia = tur === 'leia';
  return (
    <Svg width={w} height={h} viewBox="0 0 220 120">
      <Defs>
        <LinearGradient id={`hm-govde-${tur}`} x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#2a241f" />
          <Stop offset="0.5" stopColor="#5e5245" />
          <Stop offset="1" stopColor="#352e27" />
        </LinearGradient>
        <LinearGradient id={`hm-pancho-${tur}`} x1="0" y1="0" x2="1" y2="0.3">
          <Stop offset="0" stopColor="#3b4d2b" />
          <Stop offset="0.5" stopColor="#6c7a49" />
          <Stop offset="1" stopColor="#465232" />
        </LinearGradient>
        <RadialGradient id={`hm-egzoz-${tur}`} cx="80%" cy="50%" r="60%">
          <Stop offset="0" stopColor="#fff4d6" stopOpacity="1" />
          <Stop offset="0.45" stopColor="#ff9b42" stopOpacity="0.65" />
          <Stop offset="1" stopColor="#ff551a" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* motor egzoz parıltısı */}
      <Ellipse cx={26} cy={78} rx={24} ry={10} fill={`url(#hm-egzoz-${tur})`} />

      {/* motor ön çatalı (uzun ikiz yönlendirici kollar) */}
      <Path d="M126 70 L204 68 L216 64 L214 73 L128 78 Z" fill="#2c2d30" stroke="#121316" strokeWidth={1} />
      <Path d="M132 76 L208 77 L218 82 L202 84 L126 84 Z" fill="#46423d" stroke="#121316" strokeWidth={1} />
      <Path d="M204 66 L216 62 L212 86 L200 84 Z" fill="#23252a" />
      <LineStub />

      {/* motor ana gövde / itici */}
      <Path
        d="M36 66 L124 62 L144 74 L126 88 L46 86 L28 78 Z"
        fill={`url(#hm-govde-${tur})`}
        stroke="#151311"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <Path d="M52 72 L120 70" stroke="#998b78" strokeOpacity={0.45} strokeWidth={1.6} />
      <Rect x={48} y={76} width={34} height={7} rx={2} fill="#1f1d1b" />
      {/* alt denge kanatçığı */}
      <Path d="M98 86 L124 86 L112 99 L88 99 Z" fill="#2a2826" stroke="#121110" strokeWidth={0.9} />
      {/* sele */}
      <Path d="M62 62 L106 62 L102 68 L66 68 Z" fill="#1e1b18" />

      {/* binici */}
      {leia ? (
        <>
          {/* rüzgârda geriye dalgalanan Endor kamuflaj pançosu */}
          <Path
            d="M84 36 C60 40 34 38 14 48 C28 54 44 56 64 56 L82 64 Z"
            fill={`url(#hm-pancho-${tur})`}
            stroke="#222b1a"
            strokeWidth={0.9}
            strokeLinejoin="round"
          />
          <Path d="M72 44 C52 46 36 48 24 52" stroke="#9aa368" strokeOpacity={0.5} strokeWidth={1.4} fill="none" />
          {/* bacak ve bot */}
          <Path d="M78 58 L98 70 L92 84 L74 74 Z" fill="#3a332a" stroke="#1a1612" strokeWidth={0.8} />
          <Rect x={86} y={78} width={16} height={8} rx={2} fill="#241e18" />
          {/* gövde */}
          <Path d="M74 36 L102 36 L108 62 L78 62 Z" fill={`url(#hm-pancho-${tur})`} stroke="#252e1c" strokeWidth={0.9} />
          {/* öne uzanan kol */}
          <Path d="M98 40 L132 58 L128 65 L92 48 Z" fill="#59663d" stroke="#222b1a" strokeWidth={0.9} />
          <Circle cx={131} cy={62} r={4.2} fill="#362c24" />
          {/* baş & geniş siperlikli Endor miğferi */}
          <Circle cx={94} cy={27} r={10} fill="#e2bc9d" />
          <Path d="M80 25 C82 12 104 10 109 24 L116 27 L82 29 Z" fill="#5e6448" stroke="#23261b" strokeWidth={1} />
          <Path d="M83 22 Q96 17 107 22" stroke="#a8b087" strokeOpacity={0.55} strokeWidth={1.4} fill="none" />
          <Path d="M96 31 L101 31" stroke="#6e4b36" strokeWidth={1.1} />
        </>
      ) : (
        <>
          {/* Scout Trooper siyah iç tulum ve beyaz zırh */}
          <Path d="M76 58 L98 70 L94 84 L74 72 Z" fill="#17191e" />
          <Path d="M78 58 L98 68 L94 75 L74 66 Z" fill="#e6eaf0" stroke="#262b33" strokeWidth={0.8} />
          <Rect x={86} y={78} width={16} height={8} rx={2} fill="#dfe4eb" stroke="#262b33" strokeWidth={0.8} />
          {/* gövde zırhı */}
          <Path d="M72 38 L98 34 L110 58 L84 62 Z" fill="#181b21" />
          <Path d="M74 36 L100 34 L106 54 L80 56 Z" fill="#eef1f5" stroke="#2a3038" strokeWidth={0.9} />
          {/* öne uzanan kol */}
          <Path d="M96 40 L132 58 L128 65 L92 48 Z" fill="#e5e9ef" stroke="#2a3038" strokeWidth={0.9} />
          <Circle cx={131} cy={62} r={4.2} fill="#1b1e24" />
          {/* karakteristik Scout miğferi */}
          <Path
            d="M84 26 C84 13 105 11 111 22 L119 28 L112 34 L88 33 Z"
            fill="#f4f6f9"
            stroke="#262b33"
            strokeWidth={1}
            strokeLinejoin="round"
          />
          <Path d="M98 22 L116 25 L112 29 L96 27 Z" fill="#121418" />
          <Path d="M90 18 Q100 14 109 19" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={1.3} fill="none" />
        </>
      )}
    </Svg>
  );
}

// Küçük ön sabitleyici direk çizgisi
function LineStub() {
  return <Rect x={170} y={71} width={4} height={9} rx={1} fill="#1c1e22" />;
}

// 140x160'lık Wicket (Ewok) çizimi: meraklı, mızraklı, kukuletalı
function Wicket({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 140 160">
      <Defs>
        <LinearGradient id="wk-kurk-govde" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#4f3520" />
          <Stop offset="0.5" stopColor="#855a36" />
          <Stop offset="1" stopColor="#5e3e24" />
        </LinearGradient>
        <LinearGradient id="wk-kapuson" x1="0" y1="0" x2="1" y2="0.4">
          <Stop offset="0" stopColor="#2c1d13" />
          <Stop offset="0.55" stopColor="#543824" />
          <Stop offset="1" stopColor="#352216" />
        </LinearGradient>
        <LinearGradient id="wk-mizrak" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#3d2b1c" />
          <Stop offset="0.5" stopColor="#7a5838" />
          <Stop offset="1" stopColor="#352417" />
        </LinearGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={64} cy={150} rx={36} ry={6} fill="#050e07" opacity={0.45} />

      {/* tahta mızrak ve çakmaktaşı ucu */}
      <Rect x={106} y={26} width={5.5} height={124} rx={2.5} fill="url(#wk-mizrak)" />
      <Path d="M108.8 6 L116 28 L108.8 25 L101.6 28 Z" fill="#b8b4aa" stroke="#2f2c26" strokeWidth={0.9} />
      <Rect x={104.5} y={27} width={8.5} height={5} rx={1} fill="#3d291a" />

      {/* gövde (tüylü yuvarlak siluet) */}
      <Ellipse cx={64} cy={112} rx={31} ry={34} fill="url(#wk-kurk-govde)" stroke="#382414" strokeWidth={1} />
      <Ellipse cx={66} cy={118} rx={18} ry={22} fill="#b08256" opacity={0.65} />

      {/* ayaklar */}
      <Ellipse cx={48} cy={146} rx={12} ry={6} fill="#3d2817" />
      <Ellipse cx={80} cy={146} rx={12} ry={6} fill="#3d2817" />

      {/* mızrağı tutan sağ kol ve sol kol */}
      <Path d="M88 100 Q104 94 110 92" stroke="#6e492b" strokeWidth={12} strokeLinecap="round" fill="none" />
      <Circle cx={109} cy={92} r={6.5} fill="#3d2817" />
      <Path d="M40 100 Q30 116 40 124" stroke="#6e492b" strokeWidth={12} strokeLinecap="round" fill="none" />

      {/* kulaklar */}
      <Ellipse cx={38} cy={52} rx={9} ry={12} fill="#6e492b" stroke="#2e1d10" strokeWidth={0.9} />
      <Ellipse cx={39} cy={53} rx={4.5} ry={6.5} fill="#a17249" />
      <Ellipse cx={90} cy={52} rx={9} ry={12} fill="#6e492b" stroke="#2e1d10" strokeWidth={0.9} />
      <Ellipse cx={89} cy={53} rx={4.5} ry={6.5} fill="#a17249" />

      {/* koyu kahve kukuleta / şapka */}
      <Path
        d="M28 84 C26 50 42 32 64 28 C86 32 102 50 100 84 L96 96 Q64 106 32 96 Z"
        fill="url(#wk-kapuson)"
        stroke="#1c120b"
        strokeWidth={1.1}
      />
      <Path d="M36 52 Q64 34 92 52" stroke="#7d593c" strokeOpacity={0.45} strokeWidth={1.5} fill="none" />

      {/* yüz (açık-kahve tüy halkası) */}
      <Ellipse cx={64} cy={69} rx={22} ry={19} fill="#9c6f46" />
      <Ellipse cx={64} cy={72} rx={16} ry={13} fill="#c49a70" />

      {/* iri parlak meraklı gözler */}
      <Circle cx={55} cy={66} r={5} fill="#140f0c" />
      <Circle cx={53.4} cy={64.2} r={1.8} fill="#ffffff" opacity={0.95} />
      <Circle cx={73} cy={66} r={5} fill="#140f0c" />
      <Circle cx={71.4} cy={64.2} r={1.8} fill="#ffffff" opacity={0.95} />

      {/* burun ve gülümseyen ağız */}
      <Ellipse cx={64} cy={73.5} rx={4.2} ry={2.8} fill="#211610" />
      <Path d="M58 79 Q64 83 70 79" stroke="#3b2618" strokeWidth={1.4} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export const HizMotoruBinicisi = memo(HizMotoru);
export const WicketEwok = memo(Wicket);
