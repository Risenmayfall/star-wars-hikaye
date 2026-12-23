import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradyan, RadialGradient, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';

const D = 4800; // toplam süre (ms)
const GIRIS = 1400; // hızlı giriş biter
const YAVAS = 3400; // 2 saniyelik yavaş bölüm biter

const yavasla = (k: number) => 1 - Math.pow(1 - k, 3);
const hizlan = (k: number) => k * k * k;

// Güneşin yay üzerindeki konumu: ekranın alt ortası yayın merkezi, güneşler bu merkezin çevresinde döner
function gunesKonumu(ms: number, sol: boolean, W: number, H: number) {
  const R0 = Math.min(H * 0.6, W * 0.9);
  const cx = W / 2;
  const cy = H * 0.98;
  let aci: number;
  let yaricap: number;

  if (ms <= GIRIS) {
    aci = 208 + (112 - 208) * yavasla(ms / GIRIS); // ekranın dışından yükselir, ortaya yaklaşırken yavaşlar
    yaricap = 1;
  } else if (ms <= YAVAS) {
    const k = (ms - GIRIS) / (YAVAS - GIRIS);
    aci = 112 + (106 - 112) * k; // çok yavaş sürüklenme
    yaricap = 1 + 0.04 * k;
  } else {
    const k = hizlan(Math.min(1, (ms - YAVAS) / (D - YAVAS)));
    aci = 106 + (98 - 106) * k; // yayın devamında hızlanarak yukarı çıkar
    yaricap = 1.04 + (2.4 - 1.04) * k;
  }

  const a = (((sol ? aci : 180 - aci) as number) * Math.PI) / 180;
  return { x: cx + R0 * yaricap * Math.cos(a), y: cy - R0 * yaricap * Math.sin(a) };
}

// Konumu önceden örnekleyip interpolate'a verir: yay hareketi native sürücüyle de çalışır
function yolHazirla(sol: boolean, W: number, H: number) {
  const girdi: number[] = [];
  const x: number[] = [];
  const y: number[] = [];
  for (let ms = 0; ms <= D; ms += 50) {
    const p = gunesKonumu(ms, sol, W, H);
    girdi.push(ms / D);
    x.push(p.x);
    y.push(p.y);
  }
  return { girdi, x, y };
}

const IZ = [
  { g: 0.008, o: 0.34 }, { g: 0.016, o: 0.24 }, { g: 0.025, o: 0.15 }, { g: 0.035, o: 0.08 },
];

type GunesProps = { S: number; kimlik: string; beyaz: string; sicak: string; derin: string };

function Gunes({ S, kimlik, beyaz, sicak, derin }: GunesProps) {
  const B = S * 3.6;
  const c = B / 2;
  const r = S / 2;
  const u = (ad: string) => `url(#${ad}-${kimlik})`;
  return (
    <Svg width={B} height={B}>
      <Defs>
        <RadialGradient id={`korona-${kimlik}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={sicak} stopOpacity="0.55" />
          <Stop offset="0.28" stopColor={sicak} stopOpacity="0.28" />
          <Stop offset="0.55" stopColor={derin} stopOpacity="0.1" />
          <Stop offset="1" stopColor={derin} stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id={`hale-${kimlik}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={beyaz} stopOpacity="0.95" />
          <Stop offset="0.5" stopColor={sicak} stopOpacity="0.7" />
          <Stop offset="1" stopColor={derin} stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id={`disk-${kimlik}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" />
          <Stop offset="0.45" stopColor={beyaz} />
          <Stop offset="0.85" stopColor={sicak} />
          <Stop offset="1" stopColor={derin} />
        </RadialGradient>
        <SvgGradyan id={`flas-${kimlik}`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={sicak} stopOpacity="0" />
          <Stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
          <Stop offset="1" stopColor={sicak} stopOpacity="0" />
        </SvgGradyan>
      </Defs>
      <Circle cx={c} cy={c} r={c} fill={u('korona')} />
      <Circle cx={c} cy={c} r={r * 1.9} fill={u('hale')} />
      <Circle cx={c} cy={c} r={r} fill={u('disk')} />
      {/* yatay mercek ışığı */}
      <Rect x={c - B * 0.48} y={c - 5} width={B * 0.96} height={10} rx={5} fill={u('flas')} opacity={0.25} />
      <Rect x={c - B * 0.44} y={c - 1.5} width={B * 0.88} height={3} rx={1.5} fill={u('flas')} />
    </Svg>
  );
}

// Hızlı hareket sırasında arkada kalan, sade bir ışık izi
function IzKuresi({ S, renk }: { S: number; renk: string }) {
  const B = S * 1.7;
  return (
    <Svg width={B} height={B}>
      <Defs>
        <RadialGradient id="iz" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#fff2cf" stopOpacity="0.9" />
          <Stop offset="0.45" stopColor={renk} stopOpacity="0.55" />
          <Stop offset="1" stopColor={renk} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={B / 2} cy={B / 2} r={B / 2} fill="url(#iz)" />
    </Svg>
  );
}

function kurSahne(W: number, H: number, t: Animated.Value) {
  const S = Math.min(W, H) * 0.26; // güneş çapı
  const yolSol = yolHazirla(true, W, H);
  const yolSag = yolHazirla(false, W, H);

  const konum = (yol: ReturnType<typeof yolHazirla>, gecikme: number) => {
    const tt: any = gecikme ? Animated.subtract(t, gecikme) : t;
    return {
      x: tt.interpolate({ inputRange: yol.girdi, outputRange: yol.x, extrapolate: 'clamp' }),
      y: tt.interpolate({ inputRange: yol.girdi, outputRange: yol.y, extrapolate: 'clamp' }),
    };
  };

  const buyume = t.interpolate({
    inputRange: [0, GIRIS / D, YAVAS / D, 1],
    outputRange: [0.85, 1, 1.07, 1.15],
  });

  return {
    S,
    sol: { ana: konum(yolSol, 0), iz: IZ.map((z) => konum(yolSol, z.g)) },
    sag: { ana: konum(yolSag, 0), iz: IZ.map((z) => konum(yolSag, z.g)) },
    buyume,
    // çöl ışığı: giriş sırasında artar, bekleme boyunca tam parlak, çıkışta söner
    atmosfer: t.interpolate({ inputRange: [0, GIRIS / D, YAVAS / D, 1], outputRange: [0, 0.8, 1, 0] }),
    sicakIsik: t.interpolate({ inputRange: [0, GIRIS / D, YAVAS / D, 1], outputRange: [0, 0.1, 0.17, 0] }),
    sonuk: t.interpolate({ inputRange: [0, 0.92, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (p: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: p.x }, { translateY: p.y }],
});

const NATIVE = Platform.OS !== 'web';

export default function IkiGunesAnimasyonu({ aktif }: { aktif: boolean }) {
  const { width: W, height: H } = useWindowDimensions();
  const azalt = useReducedMotion();
  const [t] = useState(() => new Animated.Value(0));
  const [gorun] = useState(() => new Animated.Value(0));

  const s = useMemo(() => kurSahne(W, H, t), [W, H, t]);
  const opaklik = useMemo(() => Animated.multiply(gorun, s.sonuk), [gorun, s]);

  // Bölüm aktif olunca bir kez oynar; çıkıp yeniden girilirse baştan oynar
  useEffect(() => {
    if (!aktif) {
      Animated.timing(gorun, { toValue: 0, duration: 300, useNativeDriver: NATIVE }).start(({ finished }) => {
        if (finished) t.setValue(0);
      });
      return undefined;
    }
    t.setValue(0);
    Animated.timing(gorun, { toValue: 1, duration: 200, useNativeDriver: NATIVE }).start();
    if (azalt) {
      t.setValue(2400 / D); // hareket istemeyen kullanıcıya durağan kare: güneşler ortada
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const B1 = s.S * 3.6; // soldaki (büyük) güneşin kutusu
  const B2 = s.S * 0.82 * 3.6; // sağdaki (küçük) güneşin kutusu

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* çöl gökyüzü: alta doğru yoğunlaşan turuncu ışık */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: s.atmosfer }]}>
        <LinearGradient
          colors={['rgba(255,170,80,0)', 'rgba(255,140,50,0.2)', 'rgba(255,100,35,0.38)']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      {/* güneşler ortadayken tüm ekran sıcak bir ışıkla parlar */}
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#ffb766', opacity: s.sicakIsik }]} />

      {/* ışık izleri */}
      {s.sol.iz.map((p, i) => (
        <Animated.View key={`siz${i}`} style={[kok(p), { opacity: IZ[i].o }]}>
          <View style={{ position: 'absolute', left: -s.S * 0.85, top: -s.S * 0.85 }}>
            <IzKuresi S={s.S} renk="#ffb35c" />
          </View>
        </Animated.View>
      ))}
      {s.sag.iz.map((p, i) => (
        <Animated.View key={`ziz${i}`} style={[kok(p), { opacity: IZ[i].o }]}>
          <View style={{ position: 'absolute', left: -s.S * 0.7, top: -s.S * 0.7 }}>
            <IzKuresi S={s.S * 0.82} renk="#ff8a4a" />
          </View>
        </Animated.View>
      ))}

      {/* sol güneş: Tatoo I, daha büyük ve sarı-beyaz */}
      <Animated.View style={kok(s.sol.ana)}>
        <Animated.View
          style={{ position: 'absolute', left: -B1 / 2, top: -B1 / 2, width: B1, height: B1, transform: [{ scale: s.buyume }] }}
        >
          <Gunes S={s.S} kimlik="sol" beyaz="#fff1cc" sicak="#ffb24d" derin="#e8741f" />
        </Animated.View>
      </Animated.View>

      {/* sağ güneş: Tatoo II, daha küçük ve turuncu */}
      <Animated.View style={kok(s.sag.ana)}>
        <Animated.View
          style={{ position: 'absolute', left: -B2 / 2, top: -B2 / 2, width: B2, height: B2, transform: [{ scale: s.buyume }] }}
        >
          <Gunes S={s.S * 0.82} kimlik="sag" beyaz="#ffd9a3" sicak="#ff8c47" derin="#d9441c" />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}