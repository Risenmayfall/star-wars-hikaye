import { memo } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

// Darth Maul: boynuzlu kırmızı-siyah yüz, siyah Sith tuniği ve çift taraflı kırmızı ışın kılıcı
function DarthMaul({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 130 220">
      <Defs>
        <LinearGradient id="dm-robe" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#07080d" />
          <Stop offset="0.5" stopColor="#1b1c26" />
          <Stop offset="1" stopColor="#2e1118" />
        </LinearGradient>
        <RadialGradient id="dm-goz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff8cc" />
          <Stop offset="0.5" stopColor="#ffaa00" />
          <Stop offset="1" stopColor="#cc3300" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Ellipse cx={65} cy={210} rx={36} ry={6} fill="#04050a" opacity={0.65} />

      {/* geniş siyah Sith pelerini ve pantolon */}
      <Path d="M40 120 L28 206 L52 206 L64 138 L78 206 L102 206 L90 120 Z" fill="#0d0e14" stroke="#3a1c24" strokeWidth={0.9} />
      <Path d="M36 62 L94 62 L100 138 L30 138 Z" fill="url(#dm-robe)" stroke="#5c202e" strokeWidth={1} />
      {/* omuzda kırmızı kılıç yansıması */}
      <Path d="M38 64 L32 132" stroke="#ff4d66" strokeOpacity={0.65} strokeWidth={2.2} fill="none" />

      {/* kırmızı-siyah dövmeli baş ve Zabrak boynuzları */}
      <Circle cx={65} cy={38} r={17} fill="#b8232d" stroke="#180a0d" strokeWidth={1.1} />
      {/* siyah yüz dövme şeritleri */}
      <Path d="M52 29 L62 46 M78 29 L68 46 M65 21 L65 55" stroke="#12080a" strokeWidth={3.2} strokeLinecap="round" />
      {/* boynuzlar */}
      <Path d="M54 24 L50 14 L58 21 Z M65 21 L65 10 L69 21 Z M76 24 L80 14 L72 21 Z" fill="#d9d2c5" stroke="#1e1915" strokeWidth={0.8} />
      {/* parlayan sarı Sith gözleri */}
      <Circle cx={58} cy={38} r={4} fill="url(#dm-goz)" />
      <Circle cx={72} cy={38} r={4} fill="url(#dm-goz)" />
      <Ellipse cx={58} cy={38} rx={1.8} ry={1} fill="#fff5b8" />
      <Ellipse cx={72} cy={38} rx={1.8} ry={1} fill="#fff5b8" />

      {/* sola uzanan eller */}
      <Path d="M38 72 L18 96 L30 104 L50 82 Z" fill="#181a24" />
    </Svg>
  );
}

// Çift taraflı kırmızı ışın kılıcı (döndürülmeye hazır)
function CiftKilic({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 240 24">
      <Defs>
        <LinearGradient id="dm-bicak" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#ff1f3d" stopOpacity="0" />
          <Stop offset="0.5" stopColor="#ff3b5c" stopOpacity="0.95" />
          <Stop offset="1" stopColor="#ff1f3d" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      {/* sol ve sağ kırmızı plazma bıçaklar */}
      <Rect x={2} y={2} width={96} height={20} rx={10} fill="url(#dm-bicak)" />
      <Rect x={6} y={9.5} width={90} height={5} rx={2.5} fill="#ffffff" />
      <Rect x={142} y={2} width={96} height={20} rx={10} fill="url(#dm-bicak)" />
      <Rect x={144} y={9.5} width={90} height={5} rx={2.5} fill="#ffffff" />
      {/* uzun metalik çift kabza */}
      <Rect x={94} y={7.5} width={52} height={9} rx={2.5} fill="#5c6678" stroke="#181c24" strokeWidth={1.1} />
      <Rect x={106} y={7.5} width={6} height={9} fill="#1f242e" />
      <Rect x={128} y={7.5} width={6} height={9} fill="#1f242e" />
    </Svg>
  );
}

// Jedi figürü: 'quigon' (yeşil kılıç, uzun saç) veya 'obiwan' (mavi kılıç, kısa saç)
function JediFigur({ w, h, tur }: { w: number; h: number; tur: 'quigon' | 'obiwan' }) {
  const quigon = tur === 'quigon';
  const kilicRenk = quigon ? '#38ff7a' : '#3ea6ff';
  return (
    <Svg width={w} height={h} viewBox="0 0 180 220">
      <Defs>
        <LinearGradient id={`jd-tunik-${tur}`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#594a38" />
          <Stop offset="0.55" stopColor={quigon ? '#c4b08d' : '#d6c6a8'} />
          <Stop offset="1" stopColor={quigon ? '#7d684f' : '#8c7a62'} />
        </LinearGradient>
        <LinearGradient id={`jd-bicak-${tur}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={kilicRenk} stopOpacity="0" />
          <Stop offset="0.5" stopColor={kilicRenk} stopOpacity="0.95" />
          <Stop offset="1" stopColor={kilicRenk} stopOpacity="0" />
        </LinearGradient>
      </Defs>

      <Ellipse cx={64} cy={210} rx={36} ry={6} fill="#04050a" opacity={0.62} />

      {/* bacaklar ve botlar */}
      <Path d="M44 122 L34 206 L58 206 L64 138 L74 206 L94 206 L84 122 Z" fill="#4f4030" stroke="#1e1812" strokeWidth={0.9} />
      {/* Jedi tuniği */}
      <Path d="M36 62 L90 62 L96 138 L32 138 Z" fill={`url(#jd-tunik-${tur})`} stroke="#382d20" strokeWidth={1} />
      <Rect x={34} y={118} width={60} height={10} rx={1.5} fill="#36261a" />

      {/* baş ve saç */}
      <Circle cx={64} cy={38} r={15} fill="#e2bc9d" stroke="#5c422c" strokeWidth={0.9} />
      {quigon ? (
        <Path d="M46 38 C46 18 82 18 82 38 C82 54 78 60 72 62 C74 44 64 30 46 38 Z" fill="#4a3322" />
      ) : (
        <Path d="M48 36 C48 20 80 20 80 34 C72 26 56 26 48 36 Z" fill="#825b3b" />
      )}

      {/* öne uzanan kol ve ışın kılıcı */}
      <Path d="M84 72 L106 86 L98 96 L76 82 Z" fill={`url(#jd-tunik-${tur})`} stroke="#382d20" strokeWidth={0.9} />
      <Rect x={96} y={82} width={16} height={6} rx={1.5} fill="#8b96ab" stroke="#1e222b" strokeWidth={0.8} />
      <Path d="M110 85 L176 42" stroke={kilicRenk} strokeWidth={12} strokeOpacity={0.34} strokeLinecap="round" />
      <Path d="M110 85 L176 42" stroke="#ffffff" strokeWidth={3.2} strokeLinecap="round" />
    </Svg>
  );
}

export const DarthMaulFigur = memo(DarthMaul);
export const CiftTarafliKilic = memo(CiftKilic);
export const JediDuelloFigur = memo(JediFigur);
