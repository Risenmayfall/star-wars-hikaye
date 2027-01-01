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

// 220x86'lık Podracer çizimi (sağa doğru yarışır)
function Podracer({ w, h, tur }: { w: number; h: number; tur: 'anakin' | 'sebulba' }) {
  const anakin = tur === 'anakin';
  return (
    <Svg width={w} height={h} viewBox="0 0 220 86">
      <Defs>
        <LinearGradient id={`pod-mot-${tur}`} x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor={anakin ? '#2a5ea8' : '#3a221c'} />
          <Stop offset="0.55" stopColor={anakin ? '#e6c23c' : '#d96926'} />
          <Stop offset="1" stopColor={anakin ? '#8c99ad' : '#2e2524'} />
        </LinearGradient>
        <RadialGradient id={`pod-egz-${tur}`} cx="82%" cy="50%" r="55%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <Stop offset="0.38" stopColor={anakin ? '#6edcff' : '#ffaa4a'} stopOpacity="0.88" />
          <Stop offset="1" stopColor={anakin ? '#2678ff' : '#ff4d1a'} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* çelik çekme kabloları (kokpit <-> öndeki ikiz motorlar) */}
      <Line x1={58} y1={42} x2={128} y2={24} stroke="#9aa3b2" strokeWidth={1.6} />
      <Line x1={58} y1={46} x2={128} y2={62} stroke="#9aa3b2" strokeWidth={1.6} />

      {/* motorların arasındaki pembe-mor enerji bağlayıcısı */}
      <Line
        x1={164}
        y1={24}
        x2={164}
        y2={62}
        stroke={anakin ? '#ff6ef2' : '#ff4d6a'}
        strokeWidth={6}
        strokeOpacity={0.35}
        strokeLinecap="round"
      />
      <Line
        x1={164}
        y1={24}
        x2={164}
        y2={62}
        stroke="#ffe6fd"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* öndeki ikiz türbin motorları + egzoz alevleri */}
      {[22, 62].map((cy) => (
        <ReactFragment key={cy}>
          <Ellipse cx={116} cy={cy} rx={22} ry={6.5} fill={`url(#pod-egz-${tur})`} />
          <Path
            d={`M122 ${cy - 7} L198 ${cy - 10} L214 ${cy} L198 ${cy + 10} L122 ${cy + 7} Z`}
            fill={`url(#pod-mot-${tur})`}
            stroke="#151821"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
          <Rect x={144} y={cy - 4} width={22} height={8} rx={2} fill="#1f2530" opacity={0.6} />
          <Path
            d={`M196 ${cy - 8} L212 ${cy} L196 ${cy + 8}`}
            fill="none"
            stroke="#ffffff"
            strokeOpacity={0.55}
            strokeWidth={1.2}
          />
        </ReactFragment>
      ))}

      {/* arka kokpit kapsülü ve sürücü kaskı */}
      <Path
        d={
          anakin
            ? 'M12 44 C18 28 52 28 66 44 C52 60 18 60 12 44 Z'
            : 'M10 44 L22 30 L64 34 L70 44 L64 54 L22 58 Z'
        }
        fill={anakin ? '#dce6f5' : '#42332e'}
        stroke="#181c24"
        strokeWidth={1.2}
      />
      <Path
        d="M24 38 Q42 32 56 38"
        stroke={anakin ? '#2a6ef0' : '#ff7733'}
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={42} cy={38} r={6} fill={anakin ? '#e6c28a' : '#7a5a46'} stroke="#1e1b18" strokeWidth={0.9} />
    </Svg>
  );
}

function ReactFragment({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export const PodRacer = memo(Podracer);
