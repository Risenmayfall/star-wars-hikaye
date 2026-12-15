import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient as SvgGradyan, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import LeiaFigur from './LeiaFigur';

const D = 5500; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const GIRIS = 900; // cihaz yerine oturur
const PROJ = 1700; // hologram tamamen belirir
const KONUSMA = [1800, 4000];
const KONUSMA_BITIS = 4100; // geri çekilme başlar
const GERI = 4800; // hologram cihazın içine çekilmiş olur
const AYRIL = 4700; // cihaz uzaklaşmaya başlar
const CIRPMA = [2300, 3200, 3700]; // parazit anları
const DURAK = [[2250, 2380], [2900, 3050], [3500, 3640]]; // konuşmada duraksamalar
const GOZ = [[2000, 2120], [3300, 3420], [3900, 4000]]; // göz kırpma

// Sabit tohumlu rastgelelik: her çalıştırmada aynı titreme ve ağız hareketi çıkar
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const icinde = (ms: number, araliklar: number[][]) => araliklar.some(([a, b]) => ms >= a && ms <= b);

function titresim(ms: number) {
  const i = Math.floor(ms / ADIM);
  if (CIRPMA.some((c) => ms >= c && ms < c + 80)) return 0.3 + 0.2 * rnd(i, 2);
  return 0.84 + 0.16 * rnd(i, 1);
}

function holoOpaklik(ms: number) {
  const i = Math.floor(ms / ADIM);
  if (ms < GIRIS) return 0;
  if (ms < PROJ) return sik(((ms - GIRIS) / (PROJ - GIRIS)) * 1.5) * (0.4 + 0.6 * rnd(i, 3));
  if (ms < KONUSMA_BITIS) return titresim(ms);
  if (ms < GERI) return (1 - (ms - KONUSMA_BITIS) / (GERI - KONUSMA_BITIS)) * (0.5 + 0.5 * rnd(i, 4));
  return 0;
}

// [dikey ölçek, yatay ölçek]: belirirken alttan yukarı açılır, kapanırken cihaza doğru daralır
function holoOlcek(ms: number): [number, number] {
  if (ms < GIRIS) return [0.001, 0.001];
  if (ms < PROJ) {
    const e = cikis((ms - GIRIS) / (PROJ - GIRIS));
    return [0.02 + 0.98 * e, 0.7 + 0.3 * e];
  }
  if (ms < KONUSMA_BITIS) return [1, 1];
  if (ms < GERI) {
    const k = Math.pow((ms - KONUSMA_BITIS) / (GERI - KONUSMA_BITIS), 2);
    return [Math.max(0.001, 1 - k), Math.max(0.001, 1 - 0.9 * k)];
  }
  return [0.001, 0.001];
}

function zarf(ms: number) {
  if (ms < GIRIS) return 0;
  if (ms < GIRIS + 600) return (ms - GIRIS) / 600;
  if (ms < 4400) return 1;
  if (ms < 4900) return 1 - (ms - 4400) / 500;
  return 0;
}

function agiz(ms: number) {
  if (ms < KONUSMA[0] || ms > KONUSMA[1] || icinde(ms, DURAK)) return 0.08;
  const i = Math.floor(ms / ADIM);
  return 0.18 + 0.82 * Math.min(1, 0.55 * Math.abs(Math.sin(ms / 62)) + 0.45 * rnd(i, 5));
}

// Cihazın yolu: alttan yükselir, havada hafifçe sallanır, sonra savrularak sağdan çıkar
function cihazKonum(ms: number, W: number, H: number, cx: number, rest: number) {
  const hover = (m: number) => Math.sin(m / 420) * 4 * sik((m - 800) / 500);
  if (ms < GIRIS) {
    const e = cikis(ms / GIRIS);
    const bas = H + 140;
    return { x: cx, y: bas + (rest - bas) * e, r: -14 * (1 - e) };
  }
  if (ms < AYRIL) {
    return { x: cx, y: rest + hover(ms), r: Math.sin(ms / 700) * 1.2 * sik((ms - 800) / 500) };
  }
  const k = (ms - AYRIL) / (D - AYRIL);
  const e = Math.pow(k, 1.7);
  return {
    x: cx + (W + 240 - cx) * e + Math.sin(k * 7) * 18 * k,
    y: rest + hover(AYRIL) - H * 0.22 * e + Math.sin(k * 9) * 20 * k,
    r: 26 * e + Math.sin(k * 8) * 7 * k,
  };
}

function kurSahne(W: number, H: number, t: Animated.Value) {
  const HH = Math.min(H * 0.6, 540); // hologram yüksekliği
  const HW = HH * 0.6;
  const DW = Math.max(84, Math.min(130, Math.min(W, H) * 0.17)); // cihaz genişliği
  const DH = DW * 0.75;
  const LY = -DH * 0.3; // mercek merkezinin cihaz merkezine göre yüksekliği
  const konuH = HH * 0.98;
  const konuW = HW * 1.15;
  const cx = W >= 900 ? W * 0.72 : W * 0.5;
  const rest = H * 0.84;

  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };
  const ornekAci = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: string[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(`${f(ms)}deg`); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  const konuSy = (ms: number) => (ms < GIRIS ? 0.001 : ms < GIRIS + 600 ? 0.001 + 0.999 * cikis((ms - GIRIS) / 600) : 1);

  const parcaciklar = Array.from({ length: 10 }, (_, i) => {
    const per = 1300 + rnd(i, 9) * 900;
    const ofs = rnd(i, 10) * 2000;
    const faz = (ms: number) => ((ms + ofs) % per) / per;
    return {
      x: (rnd(i, 8) - 0.5) * HW * 0.7,
      boy: 2 + rnd(i, 11) * 3,
      y: ornek((ms) => -faz(ms) * HH * 0.9),
      op: ornek((ms) => Math.sin(faz(ms) * Math.PI) * 0.85 * zarf(ms)),
    };
  });

  return {
    HH, HW, DW, DH, LY, konuH, konuW,
    cihaz: {
      x: ornek((ms) => cihazKonum(ms, W, H, cx, rest).x),
      y: ornek((ms) => cihazKonum(ms, W, H, cx, rest).y),
      r: ornekAci((ms) => cihazKonum(ms, W, H, cx, rest).r),
    },
    zarf: ornek(zarf),
    tint: ornek((ms) => zarf(ms) * 0.9),
    konuOp: ornek((ms) => 0.9 * zarf(ms) * (0.85 + 0.15 * rnd(Math.floor(ms / ADIM), 6))),
    konuSy: ornek(konuSy),
    konuTy: ornek((ms) => (konuH * (1 - konuSy(ms))) / 2),
    holoOp: ornek(holoOpaklik),
    holoSy: ornek((ms) => holoOlcek(ms)[0]),
    holoSx: ornek((ms) => holoOlcek(ms)[1]),
    holoTy: ornek((ms) => (HH * (1 - holoOlcek(ms)[0])) / 2),
    holoX: ornek((ms) => {
      const c = CIRPMA.find((v) => ms >= v && ms < v + 80);
      return c ? (Math.floor(ms / ADIM) % 2 ? 1 : -1) * (8 + 6 * rnd(Math.floor(ms / ADIM), 7)) : 0;
    }),
    holoRot: ornekAci((ms) => Math.sin(ms / 650) * 1.2 * sik((ms - 1500) / 300) * (1 - sik((ms - KONUSMA_BITIS) / 400))),
    agizY: ornek(agiz),
    agizX: ornek((ms) => 0.8 + 0.2 * agiz(ms)),
    goz: ornek((ms) => (icinde(ms, GOZ) ? 1 : 0)),
    isinY: ornek((ms) => (ms < 1000 ? 0 : (((ms - 1000) % 900) / 900) * HH)),
    isinOp: ornek((ms) => (ms < 1000 || ms > 4500 ? 0 : Math.sin((((ms - 1000) % 900) / 900) * Math.PI) * 0.8)),
    parcaciklar,
  };
}

const kok = (p: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: p.x }, { translateY: p.y }, { rotate: p.r }],
});

// Küçük projeksiyon cihazı
function Cihaz({ w, h }: { w: number; h: number }) {
  return (
    <Svg width={w} height={h} viewBox="0 0 120 90">
      <Defs>
        <SvgGradyan id="metal" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#9aa6b8" />
          <Stop offset="0.35" stopColor="#d9e0ea" />
          <Stop offset="0.6" stopColor="#7b8698" />
          <Stop offset="1" stopColor="#2a303c" />
        </SvgGradyan>
        <RadialGradient id="itki" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#7fe3ff" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#7fe3ff" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={60} cy={84} rx={28} ry={6} fill="url(#itki)" />
      <Rect x={24} y={68} width={72} height={12} rx={6} fill="#1d222c" stroke="#0a0d14" />
      <Rect x={30} y={72} width={60} height={2} fill="#4fd0ff" opacity={0.8} />
      <Rect x={10} y={30} width={100} height={42} rx={16} fill="url(#metal)" stroke="#0a0d14" strokeWidth={1.5} />
      <Rect x={26} y={34} width={2} height={34} fill="#0a0d14" opacity={0.35} />
      <Rect x={92} y={34} width={2} height={34} fill="#0a0d14" opacity={0.35} />
      <Rect x={44} y={44} width={32} height={14} rx={3} fill="#1b2230" />
      <Circle cx={52} cy={51} r={2.5} fill="#4fd0ff" />
      <Circle cx={60} cy={51} r={2.5} fill="#ff4d5e" />
      <Circle cx={68} cy={51} r={2.5} fill="#ffd54a" />
      <Path d="M30 32 C30 6 90 6 90 32 Z" fill="url(#metal)" stroke="#0a0d14" strokeWidth={1.5} />
      <Ellipse cx={60} cy={18} rx={19} ry={6} fill="#0c1b26" stroke="#9fb4c8" strokeWidth={1.5} />
      <Ellipse cx={60} cy={18} rx={11} ry={3.4} fill="#7fe3ff" />
      <Rect x={96} y={14} width={2} height={18} fill="#9fb4c8" />
      <Circle cx={97} cy={13} r={2.5} fill="#ff4d5e" />
    </Svg>
  );
}

export default function LeiaHologramAnimasyonu({ aktif }: { aktif: boolean }) {
  const { width: W, height: H } = useWindowDimensions();
  const azalt = useReducedMotion();
  const native = Platform.OS !== 'web';
  const t = useRef(new Animated.Value(0)).current;
  const gorun = useRef(new Animated.Value(0)).current;

  const s = useMemo(() => kurSahne(W, H, t), [W, H]);

  // Bölüm aktif olunca bir kez oynar; çıkıp yeniden girilirse baştan oynar
  useEffect(() => {
    if (!aktif) {
      Animated.timing(gorun, { toValue: 0, duration: 300, useNativeDriver: native }).start(({ finished }) => {
        if (finished) t.setValue(0);
      });
      return undefined;
    }
    t.setValue(0);
    Animated.timing(gorun, { toValue: 1, duration: 200, useNativeDriver: native }).start();
    if (azalt) {
      t.setValue(3000 / D); // hareket istemeyen kullanıcıya durağan kare: hologram konuşma anında
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: native });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt]);

  const { HH, HW, DW, DH, LY, konuH, konuW } = s;
  const MW = HW * 0.12;
  const MH = MW * 0.64;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: gorun }]}
    >
      {/* sahneye yayılan mavi ortam ışığı */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: s.tint }]}>
        <LinearGradient
          colors={['rgba(40,140,255,0)', 'rgba(40,150,255,0.16)']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={kok(s.cihaz)}>
        {/* hologramın arkasındaki yumuşak parıltı */}
        <Animated.View
          style={{
            position: 'absolute', left: -HW * 1.1, top: LY - HH * 1.15, width: HW * 2.2, height: HH * 1.3,
            opacity: Animated.multiply(s.zarf, 0.6),
          }}
        >
          <Svg width={HW * 2.2} height={HH * 1.3}>
            <Defs>
              <RadialGradient id="parilti" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor="#6fd8ff" stopOpacity="0.5" />
                <Stop offset="1" stopColor="#6fd8ff" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Ellipse cx={HW * 1.1} cy={HH * 0.65} rx={HW * 1.1} ry={HH * 0.65} fill="url(#parilti)" />
          </Svg>
        </Animated.View>

        {/* ışık konisi */}
        <Animated.View
          style={{
            position: 'absolute', left: -konuW / 2, top: LY - konuH, width: konuW, height: konuH,
            opacity: s.konuOp, transform: [{ translateY: s.konuTy }, { scaleY: s.konuSy }],
          }}
        >
          <Svg width={konuW} height={konuH}>
            <Defs>
              <SvgGradyan id="konus" x1="0" y1="1" x2="0" y2="0">
                <Stop offset="0" stopColor="#7fe3ff" stopOpacity="0.55" />
                <Stop offset="1" stopColor="#7fe3ff" stopOpacity="0.03" />
              </SvgGradyan>
            </Defs>
            <Path
              d={`M${konuW / 2 - DW * 0.19} ${konuH} L${konuW / 2 + DW * 0.19} ${konuH} L${konuW} 0 L0 0 Z`}
              fill="url(#konus)"
            />
          </Svg>
        </Animated.View>

        {/* yükselen ışık parçacıkları */}
        {s.parcaciklar.map((p, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: p.x - p.boy / 2, top: LY - 4, width: p.boy, height: p.boy,
              borderRadius: p.boy, backgroundColor: '#d8f6ff', opacity: p.op,
              transform: [{ translateY: p.y }],
            }}
          />
        ))}

        {/* hologram */}
        <Animated.View
          style={{
            position: 'absolute', left: -HW / 2, top: LY - HH, width: HW, height: HH, opacity: s.holoOp,
            transform: [
              { translateX: s.holoX }, { translateY: s.holoTy }, { rotate: s.holoRot },
              { scaleY: s.holoSy }, { scaleX: s.holoSx },
            ],
          }}
        >
          <LeiaFigur genislik={HW} yukseklik={HH} />

          {/* göz kırpma */}
          <Animated.View style={{ position: 'absolute', left: 0, top: 0, width: HW, height: HH, opacity: s.goz }}>
            <Svg width={HW} height={HH} viewBox="0 0 240 400">
              <Ellipse cx={108} cy={80} rx={7.5} ry={4.2} fill="#52c6ec" />
              <Ellipse cx={132} cy={80} rx={7.5} ry={4.2} fill="#52c6ec" />
            </Svg>
          </Animated.View>

          {/* konuşan ağız */}
          <Animated.View
            style={{
              position: 'absolute', left: HW / 2 - MW / 2, top: HH * 0.26 - MH / 2, width: MW, height: MH,
              transform: [{ scaleY: s.agizY }, { scaleX: s.agizX }],
            }}
          >
            <Svg width={MW} height={MH} viewBox="0 0 28 18">
              <Ellipse cx={14} cy={9} rx={12} ry={8} fill="#03222e" fillOpacity={0.85} stroke="#d8f6ff" strokeWidth={1.6} />
            </Svg>
          </Animated.View>

          {/* hologramı tarayan ışık çizgisi */}
          <Animated.View
            style={{
              position: 'absolute', left: -HW * 0.1, top: -6, width: HW * 1.2, height: 12,
              opacity: s.isinOp, transform: [{ translateY: s.isinY }],
            }}
          >
            <Svg width={HW * 1.2} height={12}>
              <Defs>
                <SvgGradyan id="isin" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#6fd8ff" stopOpacity="0" />
                  <Stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
                  <Stop offset="1" stopColor="#6fd8ff" stopOpacity="0" />
                </SvgGradyan>
              </Defs>
              <Rect x={0} y={4} width={HW * 1.2} height={4} rx={2} fill="url(#isin)" />
            </Svg>
          </Animated.View>
        </Animated.View>

        {/* cihaz */}
        <View style={{ position: 'absolute', left: -DW / 2, top: -DH / 2, width: DW, height: DH }}>
          <Cihaz w={DW} h={DH} />
        </View>

        {/* merceğin parıltısı */}
        <Animated.View
          style={{ position: 'absolute', left: -DW * 0.8, top: LY - DW * 0.8, width: DW * 1.6, height: DW * 1.6, opacity: s.zarf }}
        >
          <Svg width={DW * 1.6} height={DW * 1.6}>
            <Defs>
              <RadialGradient id="mercek" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
                <Stop offset="0.3" stopColor="#7fe3ff" stopOpacity="0.5" />
                <Stop offset="1" stopColor="#7fe3ff" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Circle cx={DW * 0.8} cy={DW * 0.8} r={DW * 0.8} fill="url(#mercek)" />
          </Svg>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}