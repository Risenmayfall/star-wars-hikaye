import { memo } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

// 190x250'lik yüksek detaylı Darth Maul: agresif Sith dövüş duruşu (sola dönük).
// Bot tabanları y ≈ 240.
function DarthMaul({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 190 250">
      <Defs>
        <LinearGradient id="dm-robe" x1="0" y1="0" x2="1" y2="0.1">
          <Stop offset="0" stopColor="#591c28" />
          <Stop offset="0.18" stopColor="#1b1822" />
          <Stop offset="0.62" stopColor="#090a10" />
          <Stop offset="1" stopColor="#030408" />
        </LinearGradient>
        <LinearGradient id="dm-deri" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#3c1a24" />
          <Stop offset="0.45" stopColor="#14151c" />
          <Stop offset="1" stopColor="#07080d" />
        </LinearGradient>
        <LinearGradient id="dm-yuz" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#e83b46" />
          <Stop offset="0.55" stopColor="#b01c26" />
          <Stop offset="1" stopColor="#4f0d12" />
        </LinearGradient>
        <RadialGradient id="dm-goz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fffde0" />
          <Stop offset="0.45" stopColor="#ffaa00" />
          <Stop offset="1" stopColor="#b82500" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={96} cy={240} rx={58} ry={8} fill="#020307" opacity={0.78} />

      {/* geniş siyah etek / tabard arka dalgalanma */}
      <Path
        d="M84 128 L128 128 L156 226 L120 228 L104 166 Z"
        fill="#08090f"
        stroke="#361c26"
        strokeWidth={1}
        strokeLinejoin="round"
      />

      {/* arka bacak (sağa geri destekli) */}
      <Path d="M104 134 L132 184 L148 232 L126 238 L108 190 L92 146 Z" fill="url(#dm-deri)" stroke="#2e2129" strokeWidth={1} />
      <Path d="M122 224 L154 226 L160 240 L124 240 Z" fill="#090a0f" stroke="#472833" strokeWidth={0.9} />

      {/* ön bacak (sola hamle pozisyonu, diz bükülü) */}
      <Path d="M84 132 L54 176 L46 230 L70 234 L76 184 L100 144 Z" fill="url(#dm-robe)" stroke="#6e2838" strokeWidth={1.1} />
      <Path d="M54 176 L46 228" stroke="#ff5e75" strokeOpacity={0.68} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M36 226 L72 226 L70 240 L28 240 Z" fill="#090a0f" stroke="#7d2f40" strokeWidth={1} />

      {/* akan Sith tuniği ve çapraz göğüs şeritleri */}
      <Path
        d="M68 72 L118 72 L128 142 L62 142 Z"
        fill="url(#dm-robe)"
        stroke="#662432"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <Path d="M72 74 L112 136 M112 74 L72 136" stroke="#05060a" strokeWidth={3.2} />
      {/* kırmızı ışın kılıcı kenar ışığı */}
      <Path d="M68 74 L62 140" stroke="#ff667d" strokeOpacity={0.82} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      {/* geniş kuşak ve kemer */}
      <Rect x={62} y={124} width={66} height={14} rx={2} fill="#14151c" stroke="#592634" strokeWidth={1} />
      <Rect x={82} y={122} width={16} height={18} rx={2} fill="#3c3f4d" stroke="#111218" strokeWidth={1} />

      {/* arka kol (denge için sağda) */}
      <Path d="M112 78 L138 112 L126 124 L104 94 Z" fill="#101118" stroke="#36222b" strokeWidth={1} />
      <Ellipse cx={131} cy={121} rx={7.5} ry={7} fill="#0e0f14" stroke="#472833" strokeWidth={0.9} />

      {/* ön kol (çift taraflı kırmızı kılıcı sola uzatıyor) */}
      <Path d="M76 78 L46 106 L58 118 L88 92 Z" fill="url(#dm-robe)" stroke="#7a2c3c" strokeWidth={1.1} />
      <Ellipse cx={51} cy={112} rx={8} ry={7.5} fill="#0d0e14" stroke="#ff667d" strokeWidth={0.9} />

      {/* yüksek detaylı Zabrak başı, boynuzları ve siyah dövmeleri */}
      <Path
        d="M68 42 C68 24 84 18 98 22 C110 26 114 40 110 58 C106 70 92 74 78 68 C68 62 66 52 68 42 Z"
        fill="url(#dm-yuz)"
        stroke="#24080b"
        strokeWidth={1.1}
      />
      {/* ikonik siyah Sith yüz dövmeleri */}
      <Path d="M72 28 L86 48 L74 64 M98 24 L86 44 L106 58 M69 44 L108 42" stroke="#0c0507" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M84 22 L84 68" stroke="#0c0507" strokeWidth={3} strokeLinecap="round" />
      {/* sivri Zabrak boynuz tacı */}
      <Path d="M74 26 L68 12 L80 22 Z" fill="#dfd5c3" stroke="#241c16" strokeWidth={0.9} />
      <Path d="M88 21 L88 6 L94 21 Z" fill="#dfd5c3" stroke="#241c16" strokeWidth={0.9} />
      <Path d="M102 25 L108 11 L108 28 Z" fill="#cfc4b0" stroke="#241c16" strokeWidth={0.9} />
      <Path d="M111 36 L120 26 L114 42 Z" fill="#bfb4a0" stroke="#241c16" strokeWidth={0.9} />
      {/* öfkeli sarı Sith gözleri */}
      <Path d="M72 42 L84 45 L82 49 L72 47 Z" fill="#0d0506" />
      <Path d="M88 45 L100 42 L99 47 L88 49 Z" fill="#0d0506" />
      <Circle cx={78} cy={45.5} r={3.6} fill="url(#dm-goz)" />
      <Circle cx={94} cy={45.5} r={3.4} fill="url(#dm-goz)" />
      <Path d="M74 44.5 L81 46.2" stroke="#fff7c2" strokeWidth={1.6} strokeLinecap="round" />
      <Path d="M90 46.2 L97 44.5" stroke="#fff7c2" strokeWidth={1.6} strokeLinecap="round" />
      {/* hırıltılı ağız */}
      <Path d="M74 59 L84 56 L94 60" stroke="#0d0506" strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

// Çift taraflı kırmızı ışın kılıcı (çok katmanlı parlama)
function CiftKilic({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 260 28">
      <Defs>
        <LinearGradient id="dm-bicak-hale" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#ff1438" stopOpacity="0" />
          <Stop offset="0.5" stopColor="#ff3b5c" stopOpacity="0.95" />
          <Stop offset="1" stopColor="#ff1438" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      {/* sol ve sağ kırmızı plazma bıçakları */}
      <Rect x={2} y={2} width={104} height={24} rx={12} fill="url(#dm-bicak-hale)" />
      <Rect x={6} y={11} width={98} height={6} rx={3} fill="#ffffff" />
      <Rect x={154} y={2} width={104} height={24} rx={12} fill="url(#dm-bicak-hale)" />
      <Rect x={156} y={11} width={98} height={6} rx={3} fill="#ffffff" />
      {/* uzun metalik çift kabza */}
      <Rect x={100} y={8.5} width={60} height={11} rx={3} fill="#7d899e" stroke="#181c24" strokeWidth={1.2} />
      {[110, 122, 134, 146].map((x) => (
        <Rect key={x} x={x} y={8.5} width={4.5} height={11} fill="#1f2530" />
      ))}
      <Circle cx={130} cy={14} r={2} fill="#ff3b5c" />
    </Svg>
  );
}

// 220x250'lik yüksek detaylı Jedi figürü: 'quigon' (yeşil) veya 'obiwan' (mavi), sağa hamle duruşu.
// Bot tabanları y ≈ 240.
function JediFigur({ w, h, tur }: { w: number; h: number; tur: 'quigon' | 'obiwan' }) {
  const quigon = tur === 'quigon';
  const renk = quigon ? '#38ff7a' : '#3ea6ff';
  const kenar = quigon ? '#9effbc' : '#9ed4ff';
  return (
    <Svg width={w} height={h} viewBox="0 0 220 250">
      <Defs>
        <LinearGradient id={`jd-tunik-${tur}`} x1="0" y1="0" x2="1" y2="0.15">
          <Stop offset="0" stopColor="#4f3e2d" />
          <Stop offset="0.45" stopColor={quigon ? '#c7b08b' : '#dbd0b8'} />
          <Stop offset="0.88" stopColor={quigon ? '#a18c6d' : '#a8997e'} />
          <Stop offset="1" stopColor={kenar} />
        </LinearGradient>
        <LinearGradient id={`jd-tabard-${tur}`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#3d2f22" />
          <Stop offset="0.6" stopColor="#69503b" />
          <Stop offset="1" stopColor="#453526" />
        </LinearGradient>
        <LinearGradient id={`jd-yuz-${tur}`} x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#9c7054" />
          <Stop offset="0.6" stopColor="#e2bc9d" />
          <Stop offset="1" stopColor={kenar} />
        </LinearGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={76} cy={240} rx={56} ry={8} fill="#020307" opacity={0.75} />

      {/* arka bacak ve bot */}
      <Path d="M62 136 L34 188 L22 232 L46 236 L60 190 L78 144 Z" fill="#594838" stroke="#241c15" strokeWidth={1} />
      <Path d="M14 226 L48 226 L46 240 L10 240 Z" fill="#2e2117" stroke="#140f0a" strokeWidth={0.9} />

      {/* ön bacak ve bot (sağa hamle) */}
      <Path d="M78 134 L106 178 L112 232 L88 234 L82 184 L66 146 Z" fill={`url(#jd-tunik-${tur})`} stroke="#382b1e" strokeWidth={1} />
      <Path d="M84 226 L122 226 L126 240 L84 240 Z" fill="#3b2a1d" stroke="#17100b" strokeWidth={1} />
      <Path d="M108 178 L114 228" stroke={kenar} strokeOpacity={0.72} strokeWidth={1.8} fill="none" />

      {/* etek parçaları & katmanlı Jedi tuniği */}
      <Path d="M48 72 L100 72 L106 146 L42 146 Z" fill={`url(#jd-tunik-${tur})`} stroke="#3b2e21" strokeWidth={1.1} />
      {/* omuzdan sarkan kahverengi Jedi şeritleri (tabards) */}
      <Path d="M56 72 L66 146 L52 146 L46 72 Z" fill={`url(#jd-tabard-${tur})`} />
      <Path d="M82 72 L96 72 L98 146 L86 146 Z" fill={`url(#jd-tabard-${tur})`} />
      {/* deri Jedi kemeri ve ekipman kapsülleri */}
      <Rect x={42} y={124} width={64} height={13} rx={2} fill="#2e2016" stroke="#140d09" strokeWidth={0.9} />
      <Rect x={72} y={123} width={12} height={15} rx={1.5} fill="#8c96a8" stroke="#1b1f29" strokeWidth={0.9} />
      <Rect x={50} y={122} width={11} height={16} rx={2} fill="#4d3524" stroke="#1c130c" strokeWidth={0.8} />
      {/* sağ kenarda kılıç yansıması */}
      <Path d="M98 74 L105 142" stroke={kenar} strokeOpacity={0.85} strokeWidth={2.2} fill="none" strokeLinecap="round" />

      {/* baş, yüz ve saç */}
      <Path
        d="M62 34 C72 22 92 26 94 42 C96 56 88 66 76 68 C64 68 58 58 58 46 C58 40 60 36 62 34 Z"
        fill={`url(#jd-yuz-${tur})`}
        stroke="#4f3728"
        strokeWidth={0.9}
      />
      {/* kararlı kaş ve göz */}
      <Path d="M78 44 L90 45" stroke="#2c1d12" strokeWidth={2} strokeLinecap="round" />
      <Circle cx={84} cy={48.5} r={1.8} fill="#1f1610" />
      {quigon ? (
        <>
          {/* Qui-Gon: uzun koyu kahverengi saç + sakal */}
          <Path d="M52 54 C50 28 66 18 86 22 C94 24 96 32 92 36 C82 28 66 32 62 48 L58 70 C54 68 52 60 52 54 Z" fill="#422c1d" />
          <Path d="M68 58 Q80 70 92 58 L88 70 Q76 74 68 66 Z" fill="#4a3323" />
        </>
      ) : (
        <>
          {/* Obi-Wan: kısa kumral saç + Padawan örgüsü */}
          <Path d="M56 42 C54 22 76 16 92 28 C84 26 68 28 62 42 Z" fill="#825b3b" />
          <Path d="M64 46 L59 74" stroke="#6b492e" strokeWidth={2.8} strokeLinecap="round" />
          <Circle cx={59} cy={74} r={2} fill="#d6c278" />
        </>
      )}

      {/* öne uzanan kollar ve parlayan ışın kılıcı */}
      <Path d="M88 78 L126 92 L118 106 L78 90 Z" fill={`url(#jd-tunik-${tur})`} stroke="#3b2e21" strokeWidth={1} />
      <Ellipse cx={123} cy={98} rx={8} ry={7} fill="#d6ae8d" stroke="#5c422c" strokeWidth={0.9} />
      {/* ayrıntılı metal kılıç kabzası */}
      <Rect x={118} y={92} width={22} height={8} rx={2} rotation={-30} origin="129, 96" fill="#8c96ab" stroke="#181c24" strokeWidth={1} />
      {/* çok katmanlı parlayan ışın kılıcı bıçağı */}
      <Line x1={134} y1={90} x2={212} y2={38} stroke={renk} strokeWidth={18} strokeOpacity={0.28} strokeLinecap="round" />
      <Line x1={134} y1={90} x2={212} y2={38} stroke={renk} strokeWidth={8} strokeOpacity={0.85} strokeLinecap="round" />
      <Line x1={134} y1={90} x2={212} y2={38} stroke="#ffffff" strokeWidth={3.2} strokeLinecap="round" />
    </Svg>
  );
}

export const DarthMaulFigur = memo(DarthMaul);
export const CiftTarafliKilic = memo(CiftKilic);
export const JediDuelloFigur = memo(JediFigur);
