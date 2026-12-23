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

// 240x240'lık Viper İmparatorluk Sonda Droidi çizimi.
// Ana kırmızı sensör gözünün merkezi yaklaşık (136, 98), aşağı-sağa bakar.
function SondaDroid({ boyut }: { boyut: number }) {
  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 240 240">
      <Defs>
        <LinearGradient id="sd-kubbe" x1="0.1" y1="0" x2="0.95" y2="0.8">
          <Stop offset="0" stopColor="#5e6a80" />
          <Stop offset="0.28" stopColor="#353d4c" />
          <Stop offset="0.65" stopColor="#1b2029" />
          <Stop offset="1" stopColor="#090b10" />
        </LinearGradient>
        <LinearGradient id="sd-govde" x1="0" y1="0" x2="1" y2="0.15">
          <Stop offset="0" stopColor="#4f5a6e" />
          <Stop offset="0.25" stopColor="#2c3340" />
          <Stop offset="0.65" stopColor="#171b23" />
          <Stop offset="1" stopColor="#080a0e" />
        </LinearGradient>
        <LinearGradient id="sd-metal" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#181c24" />
          <Stop offset="0.45" stopColor="#5c6678" />
          <Stop offset="1" stopColor="#12161d" />
        </LinearGradient>
        <LinearGradient id="sd-bacak-arka" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#1c212b" />
          <Stop offset="1" stopColor="#0a0c10" />
        </LinearGradient>
        <RadialGradient id="sd-itki" cx="50%" cy="35%" r="55%">
          <Stop offset="0" stopColor="#9cd8ff" stopOpacity="0.9" />
          <Stop offset="0.42" stopColor="#4da3ff" stopOpacity="0.45" />
          <Stop offset="1" stopColor="#2b70cc" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="sd-goz" cx="42%" cy="38%" r="58%">
          <Stop offset="0" stopColor="#fff0ed" />
          <Stop offset="0.28" stopColor="#ff4d4d" />
          <Stop offset="0.68" stopColor="#b0141c" />
          <Stop offset="1" stopColor="#330407" />
        </RadialGradient>
      </Defs>

      {/* alt repulsorlift itki parıltısı */}
      <Ellipse cx={120} cy={176} rx={48} ry={16} fill="url(#sd-itki)" />
      <Ellipse cx={120} cy={166} rx={26} ry={6} fill="#8bd4ff" opacity={0.45} />

      {/* antenler: asimetrik klasik İmparatorluk silueti */}
      <Line x1={120} y1={52} x2={120} y2={10} stroke="#2a303c" strokeWidth={3} />
      <Line x1={120} y1={52} x2={120} y2={10} stroke="#78849b" strokeWidth={0.9} opacity={0.6} />
      <Rect x={115} y={24} width={10} height={3.5} rx={1} fill="#3e4656" />
      <Ellipse cx={120} cy={9} rx={12} ry={3.5} fill="#3c4454" stroke="#0d1016" strokeWidth={1} />
      <Line x1={96} y1={58} x2={78} y2={20} stroke="#202530" strokeWidth={2.3} />
      <Line x1={144} y1={58} x2={164} y2={18} stroke="#202530" strokeWidth={2.2} />
      <Line x1={154} y1={62} x2={176} y2={38} stroke="#1a1f28" strokeWidth={1.6} />
      <Circle cx={78} cy={19} r={2.8} fill="#ff4d5e" />
      <Circle cx={164} cy={17} r={2.6} fill="#c4ccd9" />
      <Circle cx={176} cy={37} r={2} fill="#ff9e4a" />

      {/* arka manipülatör kollar (derinlik için daha koyu) */}
      <Path
        d="M90 156 L72 184 L62 214 M148 156 L168 186 L178 218"
        stroke="url(#sd-bacak-arka)"
        strokeWidth={4.5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M62 214 L55 224 M62 214 L67 225" stroke="#181c24" strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M178 218 L173 230 M178 218 L186 227" stroke="#181c24" strokeWidth={2.6} strokeLinecap="round" />

      {/* gövde alt etek / itici haznesi */}
      <Path
        d="M78 148 L162 148 L152 164 Q120 172 88 164 Z"
        fill="#13171f"
        stroke="#080a0e"
        strokeWidth={1.2}
      />
      <Path d="M96 152 L96 164 M110 152 L110 166 M130 152 L130 166 M144 152 L144 164" stroke="#3c4456" strokeWidth={1.5} />

      {/* ana zırhlı gövde (alt küresel/silindirik blok) */}
      <Path
        d="M70 116 L170 116 L164 150 Q120 162 76 150 Z"
        fill="url(#sd-govde)"
        stroke="#090b10"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      {/* gövde panel çizgileri ve havalandırma ızgaraları */}
      <Path d="M72 132 Q120 142 168 132" stroke="#6f7c94" strokeOpacity={0.38} strokeWidth={1.2} fill="none" />
      <Path d="M96 117 L94 152 M144 117 L146 152" stroke="#0b0d12" strokeWidth={1.8} />
      <Path d="M98 117 L96 151" stroke="#8593ad" strokeOpacity={0.35} strokeWidth={0.9} />
      <Rect x={105} y={126} width={30} height={14} rx={2} fill="#0c0f14" stroke="#3a4252" strokeWidth={0.9} />
      <Line x1={109} y1={130} x2={131} y2={130} stroke="#4e586b" strokeWidth={1.4} />
      <Line x1={109} y1={134} x2={131} y2={134} stroke="#4e586b" strokeWidth={1.4} />
      {/* yan itici/silah nozulu */}
      <Rect x={156} y={126} width={14} height={7} rx={2} fill="url(#sd-metal)" stroke="#080a0e" strokeWidth={0.9} />
      <Rect x={70} y={128} width={11} height={6} rx={1.5} fill="#252c38" stroke="#080a0e" strokeWidth={0.8} />

      {/* boyun / döner taret halkası */}
      <Rect x={74} y={108} width={92} height={11} rx={3} fill="url(#sd-metal)" stroke="#080a0e" strokeWidth={1.1} />
      <Path d="M84 109 L84 118 M98 109 L98 118 M112 109 L112 118 M128 109 L128 118 M142 109 L142 118 M156 109 L156 118" stroke="#0d1016" strokeWidth={1.5} />

      {/* üst zırhlı kubbe kafa */}
      <Path
        d="M64 104 C62 66 84 48 120 48 C156 48 178 66 176 104 L170 112 Q120 120 70 112 Z"
        fill="url(#sd-kubbe)"
        stroke="#090b10"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      {/* kubbe üst rim ışığı (soğuk Hoth gökyüzü yansıması) */}
      <Path
        d="M72 86 C75 62 94 52 120 52 C142 52 158 60 165 76"
        stroke="#b8d4f2"
        strokeOpacity={0.5}
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />
      {/* kubbe dikişleri ve çıkıntı */}
      <Path d="M120 48 L120 74 M82 62 L92 80 M158 62 L148 80" stroke="#0c0f15" strokeWidth={1.5} />
      <Path d="M68 78 Q120 68 172 78" stroke="#7d8ba3" strokeOpacity={0.35} strokeWidth={1.2} fill="none" />

      {/* koyu sensör vizör kuşağı */}
      <Path
        d="M65 86 Q120 78 175 86 L174 106 Q120 114 66 106 Z"
        fill="#0d1016"
        stroke="#2f3645"
        strokeWidth={1}
      />

      {/* ikincil optik sensörler */}
      <Circle cx={88} cy={95} r={7} fill="#1f2530" stroke="#5b667a" strokeWidth={1.4} />
      <Circle cx={88} cy={95} r={3.5} fill="#2d3b4d" />
      <Circle cx={86.8} cy={93.8} r={1.2} fill="#8bd4ff" opacity={0.8} />

      <Circle cx={162} cy={96} r={5.5} fill="#1f2530" stroke="#5b667a" strokeWidth={1.2} />
      <Circle cx={162} cy={96} r={2.6} fill="#7a2a2e" />

      {/* küçük durum ışıkları */}
      <Rect x={102} y={88} width={5} height={9} rx={1.2} fill="#ff4d5e" opacity={0.9} />
      <Rect x={110} y={89} width={4} height={7} rx={1} fill="#ffb84d" opacity={0.85} />
      <Circle cx={152} cy={89} r={2} fill="#ff4d5e" opacity={0.85} />

      {/* ana kırmızı fotoreseptör göz (hafif sağ-aşağı, Luke'a değil araziye bakıyor) */}
      <Circle cx={136} cy={98} r={14.5} fill="#1a1f28" stroke="#6d798f" strokeWidth={2.2} />
      <Circle cx={136} cy={98} r={10.5} fill="#080a0e" />
      <Circle cx={136} cy={98} r={8.6} fill="url(#sd-goz)" />
      <Circle cx={136} cy={98} r={5} fill="none" stroke="#ffd1cc" strokeOpacity={0.35} strokeWidth={0.9} />
      <Circle cx={133.5} cy={94.8} r={2.3} fill="#ffffff" opacity={0.92} />

      {/* ön eklemli örümcek manipülatör kolları */}
      {/* sol dış kol */}
      <Path
        d="M84 152 L54 172 L40 206 L48 220"
        stroke="#2f3645"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M84 152 L54 172 L40 206 L48 220"
        stroke="#6b778f"
        strokeWidth={1.6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
      <Circle cx={84} cy={152} r={5.5} fill="#2a313e" stroke="#0d1016" strokeWidth={1.2} />
      <Circle cx={54} cy={172} r={4.2} fill="#3f4859" stroke="#0d1016" strokeWidth={1} />
      <Circle cx={40} cy={206} r={3.2} fill="#3f4859" stroke="#0d1016" strokeWidth={1} />
      <Path d="M48 220 L42 232 M48 220 L57 229" stroke="#5b667a" strokeWidth={2.6} strokeLinecap="round" />

      {/* orta-sol kısa sonda kolu */}
      <Path
        d="M104 158 L98 188 L90 218"
        stroke="#282f3c"
        strokeWidth={4.8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={104} cy={158} r={4.5} fill="#373f4f" stroke="#0d1016" strokeWidth={1} />
      <Circle cx={98} cy={188} r={3.2} fill="#4c5669" stroke="#0d1016" strokeWidth={0.9} />
      <Path d="M90 218 L86 230" stroke="#9aa6bc" strokeWidth={2} strokeLinecap="round" />

      {/* orta sarkan numune kolu */}
      <Path
        d="M122 162 L120 198 L126 220"
        stroke="#222833"
        strokeWidth={4.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={120} cy={198} r={3} fill="#4a5466" stroke="#0d1016" strokeWidth={0.9} />
      <Path d="M126 220 L122 229 M126 220 L132 227" stroke="#6f7c94" strokeWidth={2.2} strokeLinecap="round" />

      {/* sağ dış uzun manipülatör kol */}
      <Path
        d="M156 152 L182 176 L192 212 L186 226"
        stroke="#2b3240"
        strokeWidth={5.6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M156 152 L182 176 L192 212"
        stroke="#78849b"
        strokeWidth={1.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.5}
      />
      <Circle cx={156} cy={152} r={5.2} fill="#2a313e" stroke="#0d1016" strokeWidth={1.2} />
      <Circle cx={182} cy={176} r={4} fill="#3f4859" stroke="#0d1016" strokeWidth={1} />
      <Circle cx={192} cy={212} r={3.2} fill="#3f4859" stroke="#0d1016" strokeWidth={1} />
      <Path d="M186 226 L180 236 M186 226 L195 233" stroke="#5b667a" strokeWidth={2.6} strokeLinecap="round" />

      {/* sağ iç tarayıcı kol */}
      <Path
        d="M138 158 L148 188 L144 216"
        stroke="#242a36"
        strokeWidth={4.2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={138} cy={158} r={4.2} fill="#373f4f" stroke="#0d1016" strokeWidth={1} />
      <Circle cx={148} cy={188} r={3} fill="#4c5669" stroke="#0d1016" strokeWidth={0.9} />
      <Circle cx={144} cy={217} r={2.8} fill="#7d8ba3" stroke="#0d1016" strokeWidth={0.8} />
    </Svg>
  );
}

export default memo(SondaDroid);
