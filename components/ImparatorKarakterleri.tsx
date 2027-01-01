import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

// İmparator Palpatine: tahtta oturan kapüşonlu siluet, parlayan sarı gözler
function Palpatine({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 110 140">
      <Defs>
        <LinearGradient id="imp-cuppe" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#05060a" />
          <Stop offset="0.5" stopColor="#1b2030" />
          <Stop offset="1" stopColor="#07090e" />
        </LinearGradient>
        <RadialGradient id="imp-sith-goz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff8d6" />
          <Stop offset="0.45" stopColor="#ffd147" />
          <Stop offset="1" stopColor="#ff7700" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* cübbe omuzları ve gövde */}
      <Path
        d="M16 132 L22 72 C24 54 38 42 55 42 C72 42 86 54 88 72 L94 132 Z"
        fill="url(#imp-cuppe)"
        stroke="#2f3a54"
        strokeWidth={1}
      />
      <Path d="M40 52 L34 130 M70 52 L76 130" stroke="#080a0f" strokeWidth={2.5} />

      {/* geniş siyah kapüşon */}
      <Path
        d="M30 56 C28 24 40 12 55 12 C70 12 82 24 80 56 L72 68 Q55 74 38 68 Z"
        fill="#0c1018"
        stroke="#465882"
        strokeWidth={1.1}
      />
      <Path d="M36 48 C37 26 45 18 55 18 C65 18 73 26 74 48 L66 60 Q55 64 44 60 Z" fill="#030407" />

      {/* sarı Sith gözleri */}
      <Circle cx={48} cy={42} r={5.5} fill="url(#imp-sith-goz)" />
      <Circle cx={62} cy={42} r={5.5} fill="url(#imp-sith-goz)" />
      <Ellipse cx={48} cy={42} rx={2.2} ry={1.3} fill="#fff3b0" />
      <Ellipse cx={62} cy={42} rx={2.2} ry={1.3} fill="#fff3b0" />

      {/* hafif kalkmış soluk eller */}
      <Path d="M22 80 L10 92 L18 100 L30 90 Z" fill="#131722" />
      <Path d="M88 80 L100 92 L92 100 L80 90 Z" fill="#131722" />
      <Ellipse cx={14} cy={95} rx={5.5} ry={4.5} fill="#8c8c96" opacity={0.75} />
      <Ellipse cx={96} cy={95} rx={5.5} ry={4.5} fill="#8c8c96" opacity={0.75} />
    </Svg>
  );
}

// Darth Vader: arkadan/yan profilden tahta bakan siluet
function Vader({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 110 210">
      <Defs>
        <LinearGradient id="imp-vader-pelerin" x1="0" y1="0" x2="1" y2="0.1">
          <Stop offset="0" stopColor="#040508" />
          <Stop offset="0.45" stopColor="#141824" />
          <Stop offset="1" stopColor="#05060a" />
        </LinearGradient>
      </Defs>

      <Ellipse cx={55} cy={202} rx={36} ry={6} fill="#020307" opacity={0.55} />
      {/* geniş pelerin */}
      <Path
        d="M28 56 L82 56 L98 198 L12 198 Z"
        fill="url(#imp-vader-pelerin)"
        stroke="#36466b"
        strokeWidth={1}
      />
      <Path d="M38 64 L30 192 M72 64 L80 192" stroke="#080a0f" strokeWidth={3} />
      {/* omuzluk zırhı */}
      <Path d="M22 60 Q55 44 88 60 L84 74 Q55 64 26 74 Z" fill="#191e2b" stroke="#536896" strokeWidth={1.1} />
      {/* karakteristik kubbe miğfer */}
      <Path
        d="M35 46 C34 18 44 10 55 10 C66 10 76 18 75 46 L82 58 L28 58 Z"
        fill="#0d1017"
        stroke="#5b73a8"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <Path d="M40 28 C44 17 58 14 66 20" stroke="#9eb8ff" strokeOpacity={0.35} strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* hafif parlayan göğüs ışığı yansıması (yan kenarda) */}
      <Rect x={76} y={96} width={3.5} height={7} rx={1} fill="#ff3b4d" opacity={0.6} />
    </Svg>
  );
}

// Luke Skywalker (Return of the Jedi siyah Jedi kıyafeti, sırtı dönük tahta bakıyor)
function Luke({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 90 185">
      <Ellipse cx={45} cy={178} rx={26} ry={5} fill="#020307" opacity={0.5} />
      {/* bacaklar ve botlar */}
      <Path d="M32 106 L28 172 L42 172 L45 112 L48 172 L62 172 L58 106 Z" fill="#10131c" stroke="#2c3752" strokeWidth={0.8} />
      {/* siyah Jedi tuniği */}
      <Path
        d="M24 54 C26 44 64 44 66 54 L64 114 L26 114 Z"
        fill="#141824"
        stroke="#4b6194"
        strokeWidth={1}
      />
      {/* omuzda pencereden gelen soğuk mavi ışık */}
      <Path d="M26 52 Q45 45 64 52" stroke="#96baff" strokeOpacity={0.45} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {/* kollar */}
      <Path d="M24 56 L18 108 L26 110 L30 68 Z" fill="#10131d" stroke="#2d3954" strokeWidth={0.8} />
      <Path d="M66 56 L72 108 L64 110 L60 68 Z" fill="#10131d" stroke="#2d3954" strokeWidth={0.8} />
      {/* kemer */}
      <Rect x={26} y={96} width={38} height={6} rx={1.5} fill="#252936" />
      {/* baş ve saç silueti */}
      <Circle cx={45} cy={32} r={14} fill="#2a221c" stroke="#647eb5" strokeWidth={0.8} />
      <Path d="M31 32 C31 18 59 18 59 32 C56 26 34 26 31 32 Z" fill="#5e462d" />
    </Svg>
  );
}

export const ImparatorPalpatine = memo(Palpatine);
export const TahtVader = memo(Vader);
export const TahtLuke = memo(Luke);
