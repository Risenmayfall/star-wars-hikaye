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

// 280x110'luk detaylı Podracer çizimi (sağa doğru yarışır)
function Podracer({ w, h, tur }: { w: number; h: number; tur: 'anakin' | 'sebulba' }) {
  const anakin = tur === 'anakin';
  return (
    <Svg width={w} height={h} viewBox="0 0 280 110">
      <Defs>
        <LinearGradient id={`pod-mot-govde-${tur}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={anakin ? '#ffe26a' : '#ff8c3a'} />
          <Stop offset="0.35" stopColor={anakin ? '#d9ab26' : '#c9521a'} />
          <Stop offset="0.72" stopColor={anakin ? '#6c7a91' : '#3a2a26'} />
          <Stop offset="1" stopColor={anakin ? '#2a3345' : '#1b1412'} />
        </LinearGradient>
        <LinearGradient id={`pod-kapak-${tur}`} x1="0" y1="0" x2="1" y2="0.2">
          <Stop offset="0" stopColor={anakin ? '#1f4f9c' : '#261d1c'} />
          <Stop offset="0.5" stopColor={anakin ? '#3876d4' : '#573c33'} />
          <Stop offset="1" stopColor={anakin ? '#16356b' : '#1a1211'} />
        </LinearGradient>
        <LinearGradient id={`pod-kokpit-${tur}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={anakin ? '#ffffff' : '#6e5246'} />
          <Stop offset="0.45" stopColor={anakin ? '#cfdcf0' : '#3d2c26'} />
          <Stop offset="1" stopColor={anakin ? '#586882' : '#1c1412'} />
        </LinearGradient>
        <RadialGradient id={`pod-egz-${tur}`} cx="85%" cy="50%" r="58%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <Stop offset="0.32" stopColor={anakin ? '#7ae2ff' : '#ffbe4d'} stopOpacity="0.92" />
          <Stop offset="0.68" stopColor={anakin ? '#2678ff' : '#ff551a'} stopOpacity="0.45" />
          <Stop offset="1" stopColor={anakin ? '#1038a8' : '#8a1a00'} stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id={`pod-bag-parilti-${tur}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff0fe" stopOpacity="1" />
          <Stop offset="0.42" stopColor={anakin ? '#ff5ce8' : '#ff3b5c'} stopOpacity="0.7" />
          <Stop offset="1" stopColor={anakin ? '#9926ff' : '#aa0022'} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* çelik çekme kabloları (kokpit <-> ikiz motorlar) */}
      <Line x1={76} y1={52} x2={166} y2={24} stroke="#424a59" strokeWidth={2.8} />
      <Line x1={76} y1={52} x2={166} y2={24} stroke="#c8d4e6" strokeWidth={1.1} />
      <Line x1={76} y1={58} x2={166} y2={86} stroke="#424a59" strokeWidth={2.8} />
      <Line x1={76} y1={58} x2={166} y2={86} stroke="#c8d4e6" strokeWidth={1.1} />

      {/* motorların önündeki kırıklı enerji bağlayıcı (energy binder) */}
      <Path
        d="M222 24 L217 38 L225 54 L218 70 L222 86"
        stroke={anakin ? '#e84dff' : '#ff3b5c'}
        strokeWidth={9}
        strokeOpacity={0.32}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M222 24 L217 38 L225 54 L218 70 L222 86"
        stroke="#fff2fe"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={222} cy={24} r={7} fill={`url(#pod-bag-parilti-${tur})`} />
      <Circle cx={222} cy={86} r={7} fill={`url(#pod-bag-parilti-${tur})`} />

      {/* öndeki ikiz türbin motorları */}
      {[24, 86].map((cy) => (
        <Motor
          key={cy}
          cy={cy}
          tur={tur}
          ust={cy < 55}
        />
      ))}

      {/* arka kokpit gövdesi */}
      {anakin ? (
        <>
          {/* küçük yan denge kanatçıkları */}
          <Path d="M16 40 L48 34 L54 44 L22 46 Z" fill="url(#pod-kapak-anakin)" stroke="#162133" strokeWidth={1} />
          <Path d="M16 70 L48 76 L54 66 L22 64 Z" fill="url(#pod-kapak-anakin)" stroke="#162133" strokeWidth={1} />
          {/* yuvarlak zarif Radon-Ulzer kapsülü */}
          <Path
            d="M14 55 C20 36 62 34 86 55 C62 76 20 74 14 55 Z"
            fill="url(#pod-kokpit-anakin)"
            stroke="#1b2333"
            strokeWidth={1.3}
          />
          {/* mavi şerit ve metalik kenar */}
          <Path d="M22 48 C40 41 64 42 78 52" stroke="#2c6fe0" strokeWidth={4.2} fill="none" strokeLinecap="round" />
          <Path d="M24 44 C42 38 62 39 74 47" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={1.2} fill="none" />
          {/* yan soğutma yarığı */}
          <Rect x={26} y={53} width={22} height={4.5} rx={2} fill="#1f2838" />
          {/* Anakin sürücü silueti (deri kask + gözlük) */}
          <Circle cx={52} cy={47} r={7.5} fill="#8a6240" stroke="#241911" strokeWidth={1} />
          <Rect x={48} y={44} width={9} height={4.2} rx={1.6} fill="#1f242e" />
          <Circle cx={55} cy={46} r={1.4} fill="#8cd8ff" />
          {/* ön cam vizör */}
          <Path d="M58 43 Q70 43 74 52" stroke="#a6d4ff" strokeOpacity={0.75} strokeWidth={2} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Sebulba'nın köşeli agresif arka kapsülü */}
          <Path d="M8 38 L46 32 L54 44 L14 48 Z" fill="#2e221e" stroke="#140e0c" strokeWidth={1} />
          <Path d="M8 72 L46 78 L54 66 L14 62 Z" fill="#2e221e" stroke="#140e0c" strokeWidth={1} />
          <Path
            d="M12 55 L26 37 L74 41 L86 55 L74 69 L26 73 Z"
            fill="url(#pod-kokpit-sebulba)"
            stroke="#140e0c"
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          <Path d="M24 44 L70 47" stroke="#ff7726" strokeWidth={3.8} strokeLinecap="round" />
          <Rect x={24} y={53} width={24} height={4.5} rx={1.5} fill="#1a1210" />
          {/* koruma kafesi ve sürücü */}
          <Circle cx={52} cy={48} r={7.5} fill="#6e503c" stroke="#1e1510" strokeWidth={1} />
          <Path d="M40 50 L50 38 L66 42" stroke="#1d1817" strokeWidth={2.2} fill="none" strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}

// Ayrıntılı tek türbin motoru (ön hava girişi, yan soğutma kanatçıkları, egzoz nozulu ve alev izi)
function Motor({ cy, tur, ust }: { cy: number; tur: 'anakin' | 'sebulba'; ust: boolean }) {
  const anakin = tur === 'anakin';
  const y = ust ? -1 : 1;
  return (
    <>
      {/* uzun sıcak egzoz alevi */}
      <Ellipse cx={128} cy={cy} rx={36} ry={9.5} fill={`url(#pod-egz-${tur})`} />
      <Ellipse cx={142} cy={cy} rx={18} ry={4.2} fill="#ffffff" opacity={0.85} />

      {/* arka egzoz nozulu konisi */}
      <Path
        d={`M150 ${cy - 7} L168 ${cy - 10} L168 ${cy + 10} L150 ${cy + 7} Z`}
        fill="#2b313e"
        stroke="#12151c"
        strokeWidth={1}
      />
      <Line x1={156} y1={cy - 8} x2={156} y2={cy + 8} stroke="#69758c" strokeWidth={1} />

      {/* ana silindirik motor gövdesi */}
      <Path
        d={`M166 ${cy - 10} L242 ${cy - 12} L260 ${cy - 6} L264 ${cy} L260 ${cy + 6} L242 ${cy + 12} L166 ${cy + 10} Z`}
        fill={`url(#pod-mot-govde-${tur})`}
        stroke="#141821"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />

      {/* üst parlama şeridi */}
      <Path
        d={`M172 ${cy - 7.5} L240 ${cy - 9}`}
        stroke="#ffffff"
        strokeOpacity={0.55}
        strokeWidth={1.5}
        strokeLinecap="round"
      />

      {/* Anakin'in ikonik 3'lü ön hava giriş kanatları / Sebulba'nın X-tipi açılı kalkanları */}
      {anakin ? (
        <>
          <Path
            d={`M234 ${cy - 11} L264 ${cy - 17} L274 ${cy - 11} L244 ${cy - 6} Z`}
            fill="url(#pod-kapak-anakin)"
            stroke="#121a29"
            strokeWidth={0.9}
          />
          <Path
            d={`M234 ${cy + 11} L264 ${cy + 17} L274 ${cy + 11} L244 ${cy + 6} Z`}
            fill="url(#pod-kapak-anakin)"
            stroke="#121a29"
            strokeWidth={0.9}
          />
          <Path
            d={`M240 ${cy - 3} L272 ${cy - 2} L274 ${cy} L272 ${cy + 2} L240 ${cy + 3} Z`}
            fill="#e6e9f0"
            stroke="#1c222e"
            strokeWidth={0.8}
          />
        </>
      ) : (
        <>
          <Path
            d={`M210 ${cy + y * 10} L256 ${cy + y * 20} L268 ${cy + y * 12} L232 ${cy + y * 6} Z`}
            fill="url(#pod-kapak-sebulba)"
            stroke="#120d0c"
            strokeWidth={1}
          />
          <Path
            d={`M222 ${cy - y * 10} L262 ${cy - y * 14} L272 ${cy - y * 4} L242 ${cy - y * 3} Z`}
            fill="#ff7726"
            stroke="#120d0c"
            strokeWidth={0.9}
          />
        </>
      )}

      {/* motor üstü panel dikişleri ve soğutma ızgaraları */}
      <Rect x={182} y={cy - 5} width={28} height={10} rx={2} fill="#181c24" opacity={0.55} />
      <Line x1={188} y1={cy - 5} x2={188} y2={cy + 5} stroke="#8f9ab0" strokeOpacity={0.45} strokeWidth={1.2} />
      <Line x1={196} y1={cy - 5} x2={196} y2={cy + 5} stroke="#8f9ab0" strokeOpacity={0.45} strokeWidth={1.2} />
      <Line x1={204} y1={cy - 5} x2={204} y2={cy + 5} stroke="#8f9ab0" strokeOpacity={0.45} strokeWidth={1.2} />
      <Line x1={224} y1={cy - 10} x2={224} y2={cy + 10} stroke="#141821" strokeWidth={1.4} />
    </>
  );
}

export const PodRacer = memo(Podracer);
