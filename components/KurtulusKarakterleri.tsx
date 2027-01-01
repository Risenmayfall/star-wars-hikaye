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

// 220x120'lik profesyonel çizim: Luke Skywalker yerde sırtüstü yatıyor (sağa/yukarı bakıyor, kolunu savunmada kaldırmış)
// Gövde alt sınırı y ≈ 112 (doğrudan köprü zeminine oturur).
function Luke({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 220 120">
      <Defs>
        <LinearGradient id="kl-luke-kumas" x1="0" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor="#4c6ea8" />
          <Stop offset="0.24" stopColor="#1e2536" />
          <Stop offset="0.68" stopColor="#0d111a" />
          <Stop offset="1" stopColor="#06080d" />
        </LinearGradient>
        <LinearGradient id="kl-luke-bot" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#3c4f75" />
          <Stop offset="0.45" stopColor="#141924" />
          <Stop offset="1" stopColor="#07090e" />
        </LinearGradient>
        <LinearGradient id="kl-luke-ten" x1="0" y1="0" x2="1" y2="0.5">
          <Stop offset="0" stopColor="#7a5640" />
          <Stop offset="0.52" stopColor="#c79572" />
          <Stop offset="0.88" stopColor="#ecc7a8" />
          <Stop offset="1" stopColor="#cce0ff" />
        </LinearGradient>
        <LinearGradient id="kl-luke-sac" x1="0" y1="0" x2="1" y2="0.4">
          <Stop offset="0" stopColor="#5e4429" />
          <Stop offset="0.5" stopColor="#a8844f" />
          <Stop offset="0.88" stopColor="#e6cb95" />
          <Stop offset="1" stopColor="#dceeff" />
        </LinearGradient>
        <RadialGradient id="kl-luke-golge" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#02040a" stopOpacity="0.82" />
          <Stop offset="0.72" stopColor="#02040a" stopOpacity="0.4" />
          <Stop offset="1" stopColor="#02040a" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="kl-luke-vurus" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <Stop offset="0.38" stopColor="#85b8ff" stopOpacity="0.45" />
          <Stop offset="1" stopColor="#3e72ff" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* yerde uzun gölge */}
      <Ellipse cx={108} cy={108} rx={98} ry={10} fill="url(#kl-luke-golge)" />

      {/* arka bacak (yere uzanmış) */}
      <Path
        d="M84 88 L42 92 L22 98 L24 109 L86 108 Z"
        fill="#0b0f18"
        stroke="#2c3a59"
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      {/* arka bot */}
      <Path d="M24 94 L12 80 L4 86 L12 108 L26 109 Z" fill="url(#kl-luke-bot)" stroke="#4c679c" strokeWidth={0.9} />

      {/* ön bacak (hafif dizden bükülü yerde) */}
      <Path
        d="M96 82 L62 72 L30 96 L38 109 L68 92 L98 102 Z"
        fill="url(#kl-luke-kumas)"
        stroke="#4f6fa8"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <Path d="M62 72 L31 95" stroke="#9ec4ff" strokeOpacity={0.6} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {/* ön bot */}
      <Path d="M36 90 L18 76 L8 84 L24 108 L39 107 Z" fill="url(#kl-luke-bot)" stroke="#6285cc" strokeWidth={0.9} />
      <Path d="M18 77 L34 90" stroke="#bad4ff" strokeOpacity={0.75} strokeWidth={1.5} strokeLinecap="round" />

      {/* sol kol (yere dayalı destek) */}
      <Path
        d="M138 86 L128 106 L146 108 L156 90 Z"
        fill="#0e121c"
        stroke="#36486e"
        strokeWidth={0.9}
      />
      <Ellipse cx={140} cy={107} rx={9} ry={4.5} fill="#181e2b" stroke="#4f6ca8" strokeWidth={0.8} />

      {/* gövde: yerde yatan siyah Jedi tuniği */}
      <Path
        d="M86 78 C108 68 140 62 158 72 L152 102 C126 108 98 108 82 102 Z"
        fill="url(#kl-luke-kumas)"
        stroke="#4d6ea8"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* göğüs çapraz dikiş & gölgeler */}
      <Path d="M112 72 L134 100 M128 68 L148 94" stroke="#080b12" strokeWidth={2} opacity={0.7} />
      {/* üst kenarda yıldırım rim ışığı */}
      <Path d="M90 77 C112 67 140 62 156 71" stroke="#c8e0ff" strokeOpacity={0.85} strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* kemer ve gümüş toka */}
      <Path d="M94 75 L104 105 L114 104 L104 72 Z" fill="#1a1817" stroke="#57534e" strokeWidth={0.9} />
      <Rect x={97} y={84} width={9} height={11} rx={1.5} fill="#a3adc2" stroke="#1e222b" strokeWidth={0.8} />

      {/* baş (hafif kalkık, sağ-yukarı yıldırıma bakıyor) */}
      <Path
        d="M152 54 C162 42 180 42 186 56 C190 67 184 78 174 82 C163 85 153 78 150 68 C148 62 149 57 152 54 Z"
        fill="url(#kl-luke-ten)"
        stroke="#573d2e"
        strokeWidth={0.85}
      />
      {/* sarı saç (rüzgârlı, üstten elektrik mavisi parlama) */}
      <Path
        d="M148 70 C142 54 150 38 168 38 C182 38 189 46 187 54 C178 46 164 46 158 56 C155 61 155 68 154 74 Z"
        fill="url(#kl-luke-sac)"
        stroke="#5c4223"
        strokeWidth={0.8}
      />
      <Path d="M152 44 C164 36 178 36 186 46" stroke="#e8f3ff" strokeOpacity={0.85} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {/* acı içinde kaş, göz, burun, ağız */}
      <Path d="M170 57 L182 59" stroke="#3d2719" strokeWidth={2} strokeLinecap="round" />
      <Path d="M172 62 Q177 64 181 61" stroke="#2c1c12" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Path d="M180 61 L186 68 Q182 70 179 68" stroke="#8f6348" strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <Path d="M174 74 Q179 72 183 75 Q179 78 174 77 Z" fill="#592622" />

      {/* sağ kol: yıldırıma karşı yukarı kalkmış, sibernetik siyah eldivenli */}
      <Path
        d="M142 66 L158 44 L176 28 L168 20 L146 38 L130 62 Z"
        fill="url(#kl-luke-kumas)"
        stroke="#78a6f2"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* sibernetik eldiven ve açık parmaklar */}
      <Path d="M168 20 L180 12 L185 18 L178 29 L170 29 Z" fill="#121620" stroke="#c8e0ff" strokeWidth={1} />
      <Path d="M178 12 L184 5 M182 16 L191 11 M184 22 L192 20" stroke="#181e2b" strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M178 12 L184 5 M182 16 L191 11" stroke="#dcecff" strokeWidth={0.9} strokeLinecap="round" />

      {/* yıldırımın ele çarptığı ışık patlaması */}
      <Circle cx={178} cy={20} r={22} fill="url(#kl-luke-vurus)" />
    </Svg>
  );
}

// 180x260'lık karanlık, ölümcül ve film havasında İmparator Palpatine:
// Sivri ve sarkık derin Sith kapüşonu, zifiri karanlık içine gömülmüş iskeletimsi yüz,
// çökük göz çukurlarında kısık ve öfkeli sarı Sith gözleri, aşağı dönük ürkütücü ağız.
// Alt sınır y ≈ 252 (ayaktayken doğrudan köprü zeminine oturur).
function Palpatine({ w, h, ellerKalkik }: { w: number; h: number; ellerKalkik?: boolean }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 180 260">
      <Defs>
        <LinearGradient id="kl-palp-robe" x1="0" y1="0" x2="1" y2="0.1">
          <Stop offset="0" stopColor="#4c70b8" />
          <Stop offset="0.12" stopColor="#171d2e" />
          <Stop offset="0.48" stopColor="#070a11" />
          <Stop offset="1" stopColor="#020306" />
        </LinearGradient>
        <LinearGradient id="kl-palp-kat" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#101524" />
          <Stop offset="0.5" stopColor="#04060b" />
          <Stop offset="1" stopColor="#0a0e18" />
        </LinearGradient>
        <LinearGradient id="kl-palp-yuz" x1="0" y1="0.8" x2="0.85" y2="0.15">
          <Stop offset="0" stopColor="#c4d6ff" />
          <Stop offset="0.28" stopColor="#83899e" />
          <Stop offset="0.62" stopColor="#353747" />
          <Stop offset="1" stopColor="#090b12" />
        </LinearGradient>
        <RadialGradient id="kl-palp-goz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff9cc" />
          <Stop offset="0.38" stopColor="#ffaa00" />
          <Stop offset="0.78" stopColor="#c43e00" stopOpacity="0.6" />
          <Stop offset="1" stopColor="#801500" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="kl-palp-enerji" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <Stop offset="0.38" stopColor="#85b8ff" stopOpacity="0.65" />
          <Stop offset="1" stopColor="#3d6eff" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={92} cy={250} rx={58} ry={8} fill="#010205" opacity={0.82} />

      {/* akan ağır Sith cübbesi (köşeli ve tehditkâr siluet) */}
      <Path
        d="M48 82 L68 58 L114 58 L134 86 L154 246 C120 255 60 255 28 246 Z"
        fill="url(#kl-palp-robe)"
        stroke="#2f426e"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <Path d="M70 90 L54 248 M96 86 L98 250 M122 92 L138 248" stroke="#020307" strokeWidth={3.6} opacity={0.85} />
      <Path d="M52 86 L32 242" stroke="#9fc6ff" strokeOpacity={0.62} strokeWidth={2.2} fill="none" strokeLinecap="round" />

      {/* iç tunik ve bronz pelerin tokası */}
      <Path d="M68 82 L88 248 L112 248 L108 82 Z" fill="url(#kl-palp-kat)" />
      <Path d="M71 78 L98 78 L94 86 L74 86 Z" fill="#594d42" stroke="#18130f" strokeWidth={0.9} />

      {/* ikonik sivri, sarkık ve keskin hatlı Sith kapüşonu (kask gibi yuvarlak değil!) */}
      <Path
        d="M42 84 L38 56 L50 28 L80 6 L112 10 L132 34 L140 68 L134 90 L114 98 L66 96 Z"
        fill="#080b14"
        stroke="#4f6fa8"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      {/* kapüşon kırışıklıkları ve üst kenarda keskin yıldırım ışığı */}
      <Path d="M52 32 L78 10 L108 16" stroke="#b0d2ff" strokeOpacity={0.78} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M41 58 L50 32" stroke="#98c0ff" strokeOpacity={0.65} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <Path d="M126 36 L118 82 M60 28 L52 82" stroke="#020306" strokeWidth={2.8} opacity={0.7} />

      {/* kapüşonun içindeki derin zifiri karanlık */}
      <Path
        d="M48 82 L47 52 L60 26 L88 18 L112 28 L118 60 L110 86 L72 90 Z"
        fill="#010205"
      />

      {/* yüz: yarı karanlıkta, köşeli ve çökük yanaklı iskeletimsi siluet (sola dönük) */}
      <Path
        d="M54 44 L66 36 L88 38 L94 54 L88 70 L78 82 L64 82 L55 72 L53 56 Z"
        fill="url(#kl-palp-yuz)"
      />
      {/* çökük yanak ve derin çene gölgeleri */}
      <Path d="M62 56 L66 72 L58 68 Z" fill="#1b1c26" opacity={0.72} />
      <Path d="M78 55 L86 70 L76 74 Z" fill="#14151e" opacity={0.78} />
      {/* keskin karga burun */}
      <Path d="M58 50 L49 62 L59 64" fill="#9ea8c2" stroke="#222433" strokeWidth={1} strokeLinejoin="round" />
      <Path d="M59 50 L50 61" stroke="#dfe9ff" strokeOpacity={0.7} strokeWidth={1} strokeLinecap="round" />
      {/* alnı ve kaş üstünü örten zifiri kapüşon gölgesi (V şeklinde öfkeli eğim) */}
      <Path
        d="M46 48 L58 34 L94 34 L96 48 L78 52 L64 52 L48 48 Z"
        fill="#010205"
      />
      {/* derin kapkara göz çukurları */}
      <Path d="M55 50 L66 53 L64 58 L54 55 Z" fill="#010205" />
      <Path d="M70 53 L83 50 L82 55 L70 58 Z" fill="#010205" />
      {/* kısık, öfkeli, yırtıcı sarı Sith gözleri */}
      <Circle cx={60} cy={54} r={4.8} fill="url(#kl-palp-goz)" />
      <Circle cx={76} cy={54} r={4.4} fill="url(#kl-palp-goz)" />
      <Path d="M56 52.5 L64 54.8 L62.5 56 L56 54.2 Z" fill="#fff7b8" />
      <Path d="M71.5 54.8 L80 52.5 L79.5 54.2 L72.5 56 Z" fill="#fff7b8" />

      {/* ağız çevresi sert gölge çizgileri ve aşağı kıvrık tehditkâr sırıtış / hırıltı */}
      <Path d="M55 66 L59 75 M77 65 L73 75" stroke="#1e1f29" strokeWidth={1.3} strokeLinecap="round" />
      <Path d="M56 75 L64 71 L74 74 L70 78 L60 76 Z" fill="#0e0608" stroke="#2c2633" strokeWidth={0.8} strokeLinejoin="round" />
      <Path d="M59 73.5 L70 73.5" stroke="#9ea4b5" strokeOpacity={0.6} strokeWidth={0.9} />

      {/* sivri kemikli çene altı gölgesi */}
      <Path d="M59 80 Q68 85 78 79" stroke="#020307" strokeWidth={2.5} fill="none" />

      {/* kollar ve kemikli pençe eller */}
      {ellerKalkik ? (
        <>
          <Path d="M52 88 L20 48 L35 36 L68 78 Z" fill="#0a0e1a" stroke="#6c96e6" strokeWidth={1.1} strokeLinejoin="round" />
          <Path d="M124 88 L154 46 L139 34 L108 78 Z" fill="#090d17" stroke="#4a6db5" strokeWidth={1.1} strokeLinejoin="round" />
          <Path d="M20 48 L10 30 M18 42 L8 38 M26 40 L20 24" stroke="#cfd6eb" strokeWidth={2.8} strokeLinecap="round" />
          <Path d="M154 46 L164 28 M156 40 L166 36 M148 38 L154 22" stroke="#b9c2db" strokeWidth={2.8} strokeLinecap="round" />
          <Circle cx={14} cy={30} r={16} fill="url(#kl-palp-enerji)" />
          <Circle cx={160} cy={28} r={16} fill="url(#kl-palp-enerji)" />
        </>
      ) : (
        <>
          <Path d="M60 88 L12 104 L18 134 L66 122 Z" fill="#0a0e1a" stroke="#6c96e6" strokeWidth={1.1} strokeLinejoin="round" />
          <Path d="M74 96 L26 118 L32 146 L78 130 Z" fill="#060911" stroke="#3e5ea3" strokeWidth={1} strokeLinejoin="round" />
          {/* pençe gibi gerilmiş parmaklar */}
          <Path d="M16 108 L4 100 L14 114 L2 112 L15 119 L5 124" stroke="#cad6f2" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Path d="M29 124 L17 118 L27 129 L15 131" stroke="#b2bfe0" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Circle cx={7} cy={112} r={19} fill="url(#kl-palp-enerji)" />
        </>
      )}
    </Svg>
  );
}

// 210x295'lik profesyonel, ağır ve heybetli Darth Vader çizimi.
// Bot tabanları y ≈ 284 (doğrudan köprü zeminine tam oturur, havada kalmaz!).
function Vader({ w, h, poz }: { w: number; h: number; poz: 'durus' | 'kaldir' }) {
  const kaldir = poz === 'kaldir';
  return (
    <Svg width={w} height={h} viewBox="0 0 210 295">
      <Defs>
        <LinearGradient id={`kl-v-pelerin-${poz}`} x1="0" y1="0" x2="1" y2="0.12">
          <Stop offset="0" stopColor="#2e4575" />
          <Stop offset="0.16" stopColor="#0a0e17" />
          <Stop offset="0.65" stopColor="#04060a" />
          <Stop offset="1" stopColor="#141b2b" />
        </LinearGradient>
        <LinearGradient id={`kl-v-zirh-${poz}`} x1="0" y1="0" x2="1" y2="0.22">
          <Stop offset="0" stopColor="#6c92d9" />
          <Stop offset="0.26" stopColor="#242e42" />
          <Stop offset="0.66" stopColor="#0e131d" />
          <Stop offset="1" stopColor="#05070c" />
        </LinearGradient>
        <LinearGradient id={`kl-v-kask-${poz}`} x1="0" y1="0" x2="1" y2="0.38">
          <Stop offset="0" stopColor="#9ec4ff" />
          <Stop offset="0.22" stopColor="#35476b" />
          <Stop offset="0.58" stopColor="#0f1420" />
          <Stop offset="1" stopColor="#05070b" />
        </LinearGradient>
        <RadialGradient id={`kl-v-golge-${poz}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#010205" stopOpacity="0.88" />
          <Stop offset="1" stopColor="#010205" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* zemin gölgesi */}
      <Ellipse cx={106} cy={284} rx={68} ry={9} fill={`url(#kl-v-golge-${poz})`} />

      {/* geniş akan pelerin */}
      <Path
        d="M58 84 L154 84 L188 278 L24 278 Z"
        fill={`url(#kl-v-pelerin-${poz})`}
        stroke="#2f436e"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <Path d="M74 96 L52 276 M138 96 L160 276" stroke="#020306" strokeWidth={4.2} />
      <Path d="M58 86 L26 276" stroke="#96bfff" strokeOpacity={0.58} strokeWidth={2.2} fill="none" />

      {/* bacaklar ve yere sağlam basan ağır botlar */}
      <Path d="M68 182 L60 268 L92 268 L98 194 L112 194 L118 268 L150 268 L142 182 Z" fill="#0d111a" stroke="#314163" strokeWidth={1} />
      {/* parlak zırhlı dizlikler */}
      <Path d="M63 216 Q79 210 95 216 L93 234 Q78 229 62 234 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#5d7ec2" strokeWidth={0.9} />
      <Path d="M115 216 Q131 210 147 216 L148 234 Q132 229 117 234 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#405685" strokeWidth={0.9} />
      {/* ağır botlar (tabanlar y=284) */}
      <Path d="M58 258 L94 258 L92 284 L50 284 Z" fill="#0b0e15" stroke="#5d7ec2" strokeWidth={1} />
      <Path d="M116 258 L152 258 L160 284 L118 284 Z" fill="#0b0e15" stroke="#42598a" strokeWidth={1} />
      <Line x1={52} y1={282} x2={90} y2={282} stroke="#8fb8ff" strokeOpacity={0.35} strokeWidth={1.6} />
      <Line x1={120} y1={282} x2={158} y2={282} stroke="#7da6f0" strokeOpacity={0.28} strokeWidth={1.6} />

      {/* kapitone deri gövde */}
      <Path d="M62 88 L148 88 L142 186 L68 186 Z" fill="#101520" stroke="#3f5482" strokeWidth={1} />
      {[106, 122, 138, 154].map((y) => (
        <Line key={y} x1={70} y1={y} x2={140} y2={y} stroke="#232e47" strokeWidth={1.6} />
      ))}

      {/* göğüs yaşam destek paneli */}
      <Rect x={85} y={108} width={40} height={38} rx={3} fill="#090c12" stroke="#6888cf" strokeWidth={1.2} />
      <Rect x={91} y={114} width={8} height={11} rx={1.2} fill="#ff3b4d" />
      <Rect x={101} y={114} width={8} height={11} rx={1.2} fill="#38b6ff" />
      <Rect x={111} y={114} width={8} height={11} rx={1.2} fill="#ffbf47" />
      <Rect x={91} y={131} width={28} height={9} rx={1.2} fill="#1f2738" />
      <Circle cx={97} cy={135.5} r={2} fill="#7dff9b" />
      <Circle cx={105} cy={135.5} r={2} fill="#eef5ff" />
      <Circle cx={113} cy={135.5} r={2} fill="#ff4d5e" />

      {/* kemer ve yan kutular */}
      <Rect x={66} y={170} width={78} height={13} rx={2} fill="#0c0f16" stroke="#5d7ec2" strokeWidth={1} />
      <Rect x={96} y={168} width={18} height={17} rx={2} fill="#96a3ba" stroke="#181c26" strokeWidth={1} />
      <Rect x={73} y={172} width={15} height={9.5} rx={1.5} fill="#21293b" />
      <Circle cx={80.5} cy={176.8} r={1.8} fill="#ff4d5e" />
      <Rect x={122} y={172} width={15} height={9.5} rx={1.5} fill="#21293b" />
      <Circle cx={129.5} cy={176.8} r={1.8} fill="#66c7ff" />

      {/* heykelsi omuz zırhı plakaları */}
      <Path
        d="M40 98 Q74 70 105 88 L142 88 Q158 76 170 98 L160 118 Q105 98 50 118 Z"
        fill={`url(#kl-v-zirh-${poz})`}
        stroke="#739be8"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <Path d="M44 96 Q74 74 102 89" stroke="#cde2ff" strokeOpacity={0.85} strokeWidth={2.4} fill="none" strokeLinecap="round" />

      {/* kollar: duruş ya da Palpatine'i havaya kaldırma */}
      {kaldir ? (
        <>
          <Path d="M58 98 L44 36 L68 30 L80 90 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#7ba6f2" strokeWidth={1.1} strokeLinejoin="round" />
          <Path d="M150 98 L164 36 L140 30 L128 90 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#587ec9" strokeWidth={1.1} strokeLinejoin="round" />
          <Ellipse cx={55} cy={24} rx={12} ry={9.5} fill="#121622" stroke="#a6cbff" strokeWidth={1} />
          <Ellipse cx={153} cy={24} rx={12} ry={9.5} fill="#121622" stroke="#85b0f5" strokeWidth={1} />
        </>
      ) : (
        <>
          <Path d="M58 98 L36 160 L56 168 L74 114 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#6892e3" strokeWidth={1.1} strokeLinejoin="round" />
          <Path d="M150 98 L170 160 L150 168 L134 114 Z" fill={`url(#kl-v-zirh-${poz})`} stroke="#4563a3" strokeWidth={1.1} strokeLinejoin="round" />
          <Ellipse cx={45} cy={168} rx={9.5} ry={10.5} fill="#111520" stroke="#85b0f5" strokeWidth={0.9} />
          {/* kesilmiş mekanik sağ bilek (ince kıvılcım) */}
          <Rect x={153} y={162} width={12} height={7} rx={1.5} fill="#6c768a" stroke="#181c24" strokeWidth={0.8} />
          <Circle cx={159} cy={168} r={3} fill="#ff944d" opacity={0.85} />
        </>
      )}

      {/* ikonik samurai kubbeli Darth Vader miğferi */}
      <Path
        d="M64 78 C59 36 76 16 105 16 C134 16 151 36 146 78 L160 94 L50 94 Z"
        fill={`url(#kl-v-kask-${poz})`}
        stroke="#7da6f2"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <Path d="M74 48 C78 24 98 18 118 24" stroke="#dcecff" strokeOpacity={0.88} strokeWidth={2.8} fill="none" strokeLinecap="round" />
      <Path d="M78 44 L132 44 L128 86 Q105 94 82 86 Z" fill="#080b12" stroke="#42598a" strokeWidth={1} />
      {/* derin koyu göz mercekleri */}
      <Ellipse cx={92} cy={56} rx={10.5} ry={6.8} rotation={-8} origin="92, 56" fill="#020306" stroke="#5d7ec2" strokeWidth={1.1} />
      <Ellipse cx={118} cy={56} rx={10.5} ry={6.8} rotation={8} origin="118, 56" fill="#020306" stroke="#456199" strokeWidth={1.1} />
      <Ellipse cx={88} cy={54} rx={3.6} ry={1.6} fill="#c4deff" opacity={0.78} />
      {/* keskin üçgen solunum ızgarası */}
      <Path d="M105 55 L88 83 L122 83 Z" fill="#1a2234" stroke="#6282c4" strokeWidth={1.1} strokeLinejoin="round" />
      <Line x1={96} y1={72} x2={96} y2={83} stroke="#96b8f5" strokeWidth={1.6} />
      <Line x1={105} y1={66} x2={105} y2={83} stroke="#96b8f5" strokeWidth={1.8} />
      <Line x1={114} y1={72} x2={114} y2={83} stroke="#96b8f5" strokeWidth={1.6} />
      <Circle cx={105} cy={88} r={3.6} fill="#4c6496" stroke="#0c0f16" strokeWidth={0.9} />
    </Svg>
  );
}

export const DetayliLuke = memo(Luke);
export const DetayliPalpatine = memo(Palpatine);
export const DetayliVader = memo(Vader);
