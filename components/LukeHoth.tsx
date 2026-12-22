import { memo } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// 120x260'lık çizim: ayaklar alt kenarda, yüz yukarı ve sola bakıyor, sağ el kaşta
function LukeHoth({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 120 260">
      <Defs>
        <LinearGradient id="lk-parka" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#8d846d" />
          <Stop offset="0.45" stopColor="#d4caB1" />
          <Stop offset="1" stopColor="#a1987f" />
        </LinearGradient>
        <LinearGradient id="lk-pantolon" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#4f4e49" />
          <Stop offset="0.5" stopColor="#7a786f" />
          <Stop offset="1" stopColor="#4a4944" />
        </LinearGradient>
        <LinearGradient id="lk-kurk" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#f6f3ea" />
          <Stop offset="1" stopColor="#c9c4b4" />
        </LinearGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={60} cy={255} rx={40} ry={5} fill="#000000" opacity={0.3} />

      {/* bacaklar */}
      <Path d="M44 150 L38 238 L58 238 L62 150 Z" fill="url(#lk-pantolon)" />
      <Path d="M62 150 L66 238 L86 238 L80 150 Z" fill="url(#lk-pantolon)" />
      <Path d="M50 160 L47 230 M72 160 L75 230" stroke="#2c2b28" strokeOpacity={0.4} strokeWidth={1.2} />

      {/* botlar */}
      <Path d="M36 236 L60 236 L60 250 Q60 255 55 255 L26 255 Q22 255 24 250 L32 242 Z" fill="#2a2927" />
      <Path d="M64 236 L88 236 L88 250 Q88 255 83 255 L54 255 Q50 255 52 250 L60 242 Z" fill="#2a2927" />
      <Rect x={36} y={236} width={24} height={3} fill="#5a5750" />
      <Rect x={64} y={236} width={24} height={3} fill="#5a5750" />

      {/* gövde: kar montu */}
      <Path
        d="M36 78 C34 100 34 130 38 162 L86 162 C90 130 88 100 84 78 C76 70 44 70 36 78 Z"
        fill="url(#lk-parka)" stroke="#6d6552" strokeWidth={0.8}
      />
      <Path d="M60 76 L60 160" stroke="#6d6552" strokeOpacity={0.7} strokeWidth={1.2} />
      <Path d="M40 104 C52 108 68 108 82 104 M39 128 C52 132 70 132 84 128" stroke="#6d6552" strokeOpacity={0.35} strokeWidth={1} fill="none" />
      <Path d="M84 80 C91 102 91 132 87 162" stroke="#bfe0ff" strokeOpacity={0.55} strokeWidth={2} fill="none" />

      {/* kemer */}
      <Rect x={37} y={146} width={50} height={9} fill="#2a2927" />
      <Rect x={54} y={145} width={12} height={11} rx={2} fill="#9b8f6d" stroke="#2a2927" />

      {/* sol kol: aşağıda */}
      <Path d="M36 84 C26 112 26 142 30 160 L42 162 C42 140 43 112 48 90 Z" fill="url(#lk-parka)" stroke="#6d6552" strokeWidth={0.8} />
      <Ellipse cx={36} cy={165} rx={8} ry={9} fill="#3a342b" />

      {/* sağ kol: elini kaşına götürmüş */}
      <Path d="M80 82 L99 98 L92 108 L75 94 Z" fill="url(#lk-parka)" stroke="#6d6552" strokeWidth={0.8} />
      <Path d="M89 107 L101 100 L79 57 L66 63 Z" fill="url(#lk-parka)" stroke="#6d6552" strokeWidth={0.8} />
      <Circle cx={71} cy={58} r={8} fill="#3a342b" />

      {/* kapüşon ve kürk */}
      <Ellipse cx={60} cy={52} rx={27} ry={29} fill="url(#lk-kurk)" stroke="#a8a290" strokeWidth={0.8} />
      <Ellipse cx={55} cy={55} rx={18} ry={21} fill="#4a4338" />

      {/* yüz */}
      <Ellipse cx={53} cy={56} rx={13} ry={16} fill="#e2bc9d" />
      <Path d="M44 60 Q52 70 62 62" stroke="#b98d6f" strokeOpacity={0.5} strokeWidth={1.2} fill="none" />
      <Path d="M46 68 Q53 72 60 67" stroke="#9a6f58" strokeWidth={1.2} fill="none" />
      <Path d="M52 56 L50 63 Q53 65 56 63" stroke="#b98d6f" strokeWidth={1.1} fill="none" />

      {/* gözlük */}
      <Rect x={39} y={45} width={28} height={10} rx={5} fill="#1a1a1a" />
      <Ellipse cx={47} cy={50} rx={6} ry={3.6} fill="#e0a83e" />
      <Ellipse cx={60} cy={50} rx={6} ry={3.6} fill="#e0a83e" />
      <Ellipse cx={45.5} cy={48.8} rx={2.2} ry={1.1} fill="#fff3c9" opacity={0.8} />
      <Ellipse cx={58.5} cy={48.8} rx={2.2} ry={1.1} fill="#fff3c9" opacity={0.8} />

      {/* yüzün etrafındaki kürk kenar */}
      <Ellipse cx={55} cy={55} rx={20} ry={23} fill="none" stroke="#f4f1e8" strokeWidth={6} strokeOpacity={0.9} />
    </Svg>
  );
}

export default memo(LukeHoth);