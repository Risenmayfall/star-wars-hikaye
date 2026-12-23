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

// 180x260'lık çizim: ayaklar alt kenarda (y ≈ 252), 3/4 profil sağ-yukarı bakıyor.
// Dürbünün ön mercek ucu yaklaşık (136, 44).
function LukeHoth({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 180 260">
      <Defs>
        <LinearGradient id="lk-parka" x1="0" y1="0" x2="1" y2="0.15">
          <Stop offset="0" stopColor="#6f6754" />
          <Stop offset="0.32" stopColor="#a99f85" />
          <Stop offset="0.7" stopColor="#d8cfB8" />
          <Stop offset="1" stopColor="#8f8771" />
        </LinearGradient>
        <LinearGradient id="lk-parka-koyu" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#585242" />
          <Stop offset="0.65" stopColor="#948b73" />
          <Stop offset="1" stopColor="#726b58" />
        </LinearGradient>
        <LinearGradient id="lk-pantolon" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#4c4d4f" />
          <Stop offset="0.52" stopColor="#8e8e88" />
          <Stop offset="0.88" stopColor="#b5b2a6" />
          <Stop offset="1" stopColor="#686a6d" />
        </LinearGradient>
        <LinearGradient id="lk-bot" x1="0" y1="0" x2="1" y2="0.4">
          <Stop offset="0" stopColor="#1b1c1f" />
          <Stop offset="0.55" stopColor="#353430" />
          <Stop offset="1" stopColor="#504d46" />
        </LinearGradient>
        <LinearGradient id="lk-kurk" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#9ca6b8" />
          <Stop offset="0.35" stopColor="#e8e6de" />
          <Stop offset="0.8" stopColor="#faf7ef" />
          <Stop offset="1" stopColor="#cfd7e6" />
        </LinearGradient>
        <LinearGradient id="lk-deri" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#261f1a" />
          <Stop offset="0.55" stopColor="#4e3d30" />
          <Stop offset="1" stopColor="#2b221c" />
        </LinearGradient>
        <LinearGradient id="lk-yuz" x1="0" y1="0" x2="1" y2="0.3">
          <Stop offset="0" stopColor="#a97b5c" />
          <Stop offset="0.55" stopColor="#dfb492" />
          <Stop offset="1" stopColor="#ecc8a9" />
        </LinearGradient>
        <LinearGradient id="lk-atki" x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor="#393b30" />
          <Stop offset="0.55" stopColor="#5a5c4b" />
          <Stop offset="1" stopColor="#444638" />
        </LinearGradient>
        <LinearGradient id="lk-durbun" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#2c3340" />
          <Stop offset="0.45" stopColor="#6f7a8e" />
          <Stop offset="0.8" stopColor="#3c4454" />
          <Stop offset="1" stopColor="#1b2029" />
        </LinearGradient>
        <LinearGradient id="lk-gozluk-cam" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#7a4c0e" />
          <Stop offset="0.45" stopColor="#e5a93c" />
          <Stop offset="0.8" stopColor="#ffe599" />
          <Stop offset="1" stopColor="#9c6415" />
        </LinearGradient>
        <RadialGradient id="lk-lens-parilti" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#e6fbff" stopOpacity="1" />
          <Stop offset="0.45" stopColor="#63d8ff" stopOpacity="0.85" />
          <Stop offset="1" stopColor="#2580c2" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="lk-golge" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#081224" stopOpacity="0.55" />
          <Stop offset="0.65" stopColor="#081224" stopOpacity="0.22" />
          <Stop offset="1" stopColor="#081224" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={78} cy={252} rx={52} ry={8} fill="url(#lk-golge)" />

      {/* rüzgarda sola uçuşan atkı ucu */}
      <Path
        d="M66 78 C46 86 24 88 10 82 C16 92 26 98 44 96 C28 102 18 108 14 114 C30 112 52 104 72 90 Z"
        fill="url(#lk-atki)"
        stroke="#27281f"
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <Path
        d="M64 84 C46 92 28 94 18 90"
        stroke="#7e816b"
        strokeOpacity={0.45}
        strokeWidth={1.1}
        fill="none"
      />

      {/* arka bacak (sol) */}
      <Path
        d="M52 152 L42 200 L38 232 L62 232 L67 196 L72 152 Z"
        fill="url(#lk-pantolon)"
        stroke="#393b3f"
        strokeWidth={0.9}
      />
      {/* arka bacak dizlik ve kıvrım */}
      <Path d="M44 190 Q54 194 64 189 L63 206 Q53 210 42 205 Z" fill="#6f706c" stroke="#393b3f" strokeWidth={0.8} />
      <Path d="M48 164 L46 184 M58 212 L56 228" stroke="#333438" strokeOpacity={0.4} strokeWidth={1.1} fill="none" />

      {/* arka bot */}
      <Path
        d="M36 226 L63 226 L66 244 L76 248 Q79 252 74 253 L34 253 Q30 252 32 246 L35 236 Z"
        fill="url(#lk-bot)"
        stroke="#131417"
        strokeWidth={0.9}
      />
      <Path d="M35 234 L63 234 M35 241 L64 241" stroke="#6d695f" strokeWidth={1.4} opacity={0.7} />
      <Rect x={32} y={250} width={44} height={3.5} rx={1.2} fill="#141518" />
      <Path d="M62 248 Q68 250 72 247" stroke="#dce9f7" strokeWidth={1.3} strokeLinecap="round" opacity={0.55} />

      {/* ön bacak (sağ - öne adım atmış dengeli duruş) */}
      <Path
        d="M72 150 L79 196 L88 232 L114 232 L106 192 L100 150 Z"
        fill="url(#lk-pantolon)"
        stroke="#393b3f"
        strokeWidth={0.9}
      />
      {/* dizlik ve yan cep detayı */}
      <Path d="M81 188 Q94 192 106 187 L109 205 Q95 210 83 205 Z" fill="#a2a096" stroke="#3f4145" strokeWidth={0.85} />
      <Path d="M97 156 L102 184 L89 186" stroke="#45474b" strokeOpacity={0.45} strokeWidth={1} fill="none" />
      <Path d="M100 152 L107 192 L114 232" stroke="#cde4fb" strokeOpacity={0.55} strokeWidth={1.6} fill="none" />

      {/* tabanca kılıfı (sağ uylukta) */}
      <Path
        d="M84 156 L99 156 L103 184 L92 188 L85 172 Z"
        fill="url(#lk-deri)"
        stroke="#1c1510"
        strokeWidth={0.9}
      />
      <Path d="M77 166 L106 168" stroke="#231c17" strokeWidth={3.5} strokeLinecap="round" />
      <Rect x={87} y={147} width={9} height={11} rx={1.5} fill="#252830" stroke="#101216" strokeWidth={0.8} />

      {/* ön bot */}
      <Path
        d="M86 226 L115 226 L119 240 L132 246 Q137 251 131 253 L87 253 Q82 252 84 245 Z"
        fill="url(#lk-bot)"
        stroke="#131417"
        strokeWidth={0.9}
      />
      <Path d="M86 234 L116 234 M86 242 L117 242" stroke="#7c776b" strokeWidth={1.5} opacity={0.75} />
      <Rect x={100} y={232} width={8} height={4} rx={0.8} fill="#8c8370" />
      <Rect x={84} y={250} width={49} height={3.5} rx={1.2} fill="#141518" />
      <Path d="M114 242 Q123 245 129 246" stroke="#dce9f7" strokeWidth={1.5} strokeLinecap="round" opacity={0.65} />

      {/* parka etek ve gövde */}
      <Path
        d="M46 80 C43 104 42 136 44 166 L60 172 L106 168 C108 138 106 104 98 78 C88 68 58 68 46 80 Z"
        fill="url(#lk-parka)"
        stroke="#57503f"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* arka omuz / sırt gölgesi ve kumaş kıvrımları */}
      <Path
        d="M47 82 C44 106 43 136 45 166 L58 170 L61 118 C61 102 60 88 55 76 Z"
        fill="#4f483a"
        opacity={0.35}
      />
      {/* parka ön fermuar patı */}
      <Path d="M84 78 L88 168" stroke="#5c5442" strokeWidth={1.6} />
      <Path d="M77 79 L80 169" stroke="#6f6651" strokeOpacity={0.7} strokeWidth={1} />
      {/* çıtçıt düğmeler */}
      <Circle cx={82} cy={92} r={1.6} fill="#3d382c" />
      <Circle cx={83} cy={108} r={1.6} fill="#3d382c" />
      <Circle cx={84} cy={124} r={1.6} fill="#3d382c" />
      <Circle cx={85} cy={140} r={1.6} fill="#3d382c" />
      {/* kapitone yatay dikişler */}
      <Path
        d="M46 102 Q74 108 103 101 M45 122 Q74 128 105 120 M45 142 Q74 147 106 140"
        stroke="#625a47"
        strokeOpacity={0.38}
        strokeWidth={1.1}
        fill="none"
      />
      {/* göğüs rütbe rozeti */}
      <Rect x={63} y={96} width={11} height={7} rx={1.2} fill="#33363e" stroke="#1e2026" strokeWidth={0.6} />
      <Rect x={65} y={98} width={3} height={3} fill="#d94436" />
      <Rect x={69} y={98} width={3} height={3} fill="#4fa8ff" />
      {/* yan cep */}
      <Path d="M51 124 L69 126 L69 138 L50 136 Z" fill="#b7ad93" fillOpacity={0.5} stroke="#5e5645" strokeWidth={0.9} />
      <Path d="M50 124 L70 126" stroke="#4f483a" strokeWidth={2} />
      {/* sağ kenarda soğuk Hoth rim ışığı */}
      <Path
        d="M98 78 C106 104 108 136 106 168"
        stroke="#cce6ff"
        strokeOpacity={0.7}
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
      />

      {/* kemer ve çantalar */}
      <Rect x={44} y={145} width={63} height={9.5} rx={1.5} fill="url(#lk-deri)" stroke="#1a140f" strokeWidth={0.8} />
      <Rect x={76} y={144} width={13} height={11.5} rx={1.8} fill="#b5ab92" stroke="#2c2620" strokeWidth={0.9} />
      <Rect x={79} y={146.5} width={7} height={6.5} rx={0.8} fill="#766e59" />
      {/* küçük kemer kesesi */}
      <Rect x={52} y={143} width={11} height={13} rx={2} fill="#5e4b3a" stroke="#201811" strokeWidth={0.8} />
      {/* ışın kılıcı kabzası (kemerin solunda asılı) */}
      <Rect x={65} y={152} width={5.5} height={22} rx={1.5} fill="#8c94a3" stroke="#1e222a" strokeWidth={0.8} />
      <Rect x={65} y={156} width={5.5} height={2.5} fill="#252932" />
      <Rect x={65} y={163} width={5.5} height={5} fill="#1f232b" />
      <Circle cx={67.8} cy={159.5} r={1.1} fill="#b8984c" />

      {/* sol kol (uzak kol - dürbünü alttan/yandan destekliyor) */}
      <Path
        d="M84 82 C98 76 112 66 122 58 L113 48 C100 56 88 64 78 72 Z"
        fill="url(#lk-parka-koyu)"
        stroke="#4f483a"
        strokeWidth={0.9}
      />

      {/* atkı boyun kısmı */}
      <Path
        d="M54 70 C62 82 88 83 96 70 L94 86 C82 94 60 92 52 82 Z"
        fill="url(#lk-atki)"
        stroke="#27281f"
        strokeWidth={0.9}
      />
      <Path d="M58 76 Q76 84 92 75" stroke="#7e816b" strokeOpacity={0.45} strokeWidth={1.1} fill="none" />

      {/* kapüşon dış kabuk */}
      <Path
        d="M44 74 C38 56 42 32 58 22 C74 12 94 18 100 36 C103 48 100 66 94 76 C84 82 58 84 44 74 Z"
        fill="url(#lk-parka)"
        stroke="#57503f"
        strokeWidth={1}
      />
      {/* kapüşon üst soğuk ışık */}
      <Path d="M56 23 C72 14 91 18 98 32" stroke="#dcecff" strokeOpacity={0.7} strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* kapüşon iç karanlık boşluk */}
      <Path
        d="M66 26 C80 22 95 30 96 48 C97 64 88 74 74 74 C60 74 56 62 58 46 C60 34 62 28 66 26 Z"
        fill="#2b2620"
      />

      {/* yüz (3/4 sağa ve hafif yukarı dönük) */}
      <Path
        d="M68 35 C80 31 94 38 96 50 C97 60 94 66 90 69 C84 73 73 72 67 65 C63 59 63 42 68 35 Z"
        fill="url(#lk-yuz)"
      />
      {/* sarı saç tutamı */}
      <Path
        d="M62 40 C65 29 77 25 89 31 C93 34 95 38 92 40 C86 35 76 34 69 40 C67 43 65 48 64 52 C61 48 61 44 62 40 Z"
        fill="#b89158"
        stroke="#70542c"
        strokeWidth={0.7}
      />
      {/* kulak / gölge */}
      <Ellipse cx={67} cy={52} rx={3} ry={5} fill="#c89a78" />
      {/* burun, yanak gölgesi ve ağız */}
      <Path d="M90 50 L96 57 Q92 60 88 59" stroke="#9e6f52" strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <Path d="M84 64 Q89 65 92 63" stroke="#855840" strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <Path d="M72 60 Q79 66 86 62" stroke="#a6775a" strokeOpacity={0.35} strokeWidth={1.4} fill="none" />

      {/* alın üzerinde yukarı itilmiş amber Hoth kar gözlüğü */}
      <Path
        d="M62 34 C72 28 88 29 97 36 L96 42 C86 37 72 36 62 41 Z"
        fill="#1e2024"
        stroke="#0f1014"
        strokeWidth={0.9}
      />
      <Ellipse cx={80} cy={35} rx={7} ry={4} fill="url(#lk-gozluk-cam)" stroke="#2b2b2b" strokeWidth={1} />
      <Ellipse cx={92} cy={37.5} rx={5.5} ry={3.8} fill="url(#lk-gozluk-cam)" stroke="#2b2b2b" strokeWidth={1} />
      <Ellipse cx={78.5} cy={33.6} rx={2.6} ry={1.1} fill="#fff7d6" opacity={0.85} />
      <Ellipse cx={90.5} cy={36.2} rx={2} ry={0.9} fill="#fff7d6" opacity={0.85} />

      {/* kapüşon etrafında organik kürk kenar */}
      <Path
        d="M55 72 L52 63 L56 58 L51 50 L57 44 L53 36 L60 32 L58 24 L67 25 L71 19 L79 23 L86 19 L91 25 L98 25 L96 33 L102 39 L97 45 L101 53 L95 59 L97 67 L89 72 L83 76 L73 74 L65 77 Z"
        fill="none"
        stroke="url(#lk-kurk)"
        strokeWidth={5.2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <Path
        d="M59 69 L56 60 L60 53 L56 46 L61 39 L60 31 L69 27 L77 25 L86 24 L94 29 L98 37 L96 47"
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.6}
        strokeOpacity={0.75}
        strokeLinejoin="round"
      />

      {/* uzak el (sol eldiven - dürbünü altından kavrıyor) */}
      <Ellipse cx={116} cy={55} rx={7} ry={6.5} fill="#362c24" stroke="#18130e" strokeWidth={0.9} />

      {/* dürbün / makrodürbün (sağ-yukarı nişanlı, droid'e doğru) */}
      <Path
        d="M95 51 L126 35 L138 41 L135 51 L100 61 Z"
        fill="url(#lk-durbun)"
        stroke="#151921"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* dürbün gövde detayları: vizör, kadran, ön mercek bileziği */}
      <Path d="M104 51 L130 39" stroke="#99a8bf" strokeOpacity={0.55} strokeWidth={1.3} fill="none" />
      <Rect x={112} y={40} width={8} height={4} rx={1} rotation={-24} origin="116, 42" fill="#b8984c" stroke="#221e14" strokeWidth={0.6} />
      <Ellipse cx={136} cy={45} rx={3.6} ry={5.6} rotation={-24} origin="136, 45" fill="#0c1522" stroke="#7d8ba3" strokeWidth={1} />
      <Ellipse cx={136.5} cy={44.8} rx={2.2} ry={3.8} rotation={-24} origin="136.5, 44.8" fill="#4ec7ff" />
      {/* mercekten yansıyan gözlem parıltısı */}
      <Circle cx={137} cy={44.5} r={8} fill="url(#lk-lens-parilti)" />

      {/* sağ kol (ön kol - dürbünü kaldırıp gözüne tutuyor) */}
      <Path
        d="M46 84 C41 102 45 120 62 122 C76 123 94 112 104 98 L120 64 L107 58 L91 88 C82 99 70 104 64 100 C61 95 62 86 64 78 Z"
        fill="url(#lk-parka)"
        stroke="#57503f"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* dirsek kıvrımları ve soğuk ışık */}
      <Path d="M62 102 Q74 112 88 106 M70 116 Q88 112 101 97" stroke="#5d5544" strokeOpacity={0.45} strokeWidth={1.1} fill="none" />
      <Path d="M120 64 L106 96" stroke="#d1e8ff" strokeOpacity={0.65} strokeWidth={2} fill="none" strokeLinecap="round" />

      {/* ön el (sağ eldiven - bileklik manşeti ve dürbün tutuşu) */}
      <Path d="M105 56 L123 64 L120 71 L102 63 Z" fill="#2c241d" stroke="#14100d" strokeWidth={0.8} />
      <Path
        d="M108 55 C107 47 116 43 123 48 C127 52 127 59 121 63 L110 61 Z"
        fill="#43362c"
        stroke="#1b1510"
        strokeWidth={1}
      />
      <Path d="M112 52 L121 50 M113 56 L122 54" stroke="#1f1812" strokeWidth={1.1} strokeLinecap="round" />
    </Svg>
  );
}

export default memo(LukeHoth);
