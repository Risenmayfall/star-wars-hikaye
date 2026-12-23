import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Path, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AtAtBacak, AtAtGovde, ATAT_NAMLU } from './AtAt';
import { FALCON_MOTOR, MillenniumFalcon, XWING_MOTORLAR, XWing } from './RebelGemileri';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import KarKatman from './KarKatman';
import Parilti from './Parilti';

const D = 7200; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const GIRIS = 900; // AT-AT'ler ve gemiler belirir
const BOLT_MS = 380; // bir lazerin uçuş süresi
const FALCON0 = 3000; // Falcon motorlarını açar
const XWING0 = 3400; // X-wing motorlarını açar
const SON = 6400; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

// Atışlar: hangi AT-AT, ne zaman, sahne alanında nereye (genişlik ve yükseklik oranı)
const BOLTS = [
  { a: 0, t0: 1500, tx: 0.3, ty: 0.78 },
  { a: 1, t0: 1850, tx: 0.1, ty: 0.74 },
  { a: 2, t0: 2150, tx: 0.22, ty: 0.7 },
  { a: 0, t0: 2500, tx: 0.06, ty: 0.94 },
  { a: 1, t0: 2900, tx: 0.44, ty: 0.8 },
  { a: 2, t0: 3300, tx: 0.16, ty: 0.72 },
  { a: 0, t0: 3700, tx: 0.34, ty: 0.95 },
];
const BUYUK_VURUS = [3, 6]; // bu atışlar büyük patlama ve ekran parlaması yapar
const VURUSLAR = BOLTS.map((b) => b.t0 + BOLT_MS);

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const kare = (k: number) => k * k;
const dogru = (k: number) => k;
const yumusat = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Ekran sarsıntısı: yürüyüşten hafif, vuruşlardan ve kalkıştan güçlü
const sarsinti = (ms: number) => {
  let v = ms > 600 ? 0.07 : 0;
  VURUSLAR.forEach((h) => {
    if (ms >= h && ms < h + 360) v = Math.max(v, 0.55 * (1 - (ms - h) / 360));
  });
  if (ms > FALCON0 && ms < 4300) v = Math.max(v, 0.2);
  return v;
};
const flas = (ms: number) => {
  let v = 0;
  BUYUK_VURUS.forEach((i) => {
    const h = VURUSLAR[i];
    if (ms >= h && ms < h + 260) v = Math.max(v, 0.16 * (1 - (ms - h) / 260));
  });
  return v;
};

type Kare = { ms: number; x: number; y: number; s: number; r: number; e: (k: number) => number };
type Nokta = { x: number; y: number; s: number; r: number };

// Anahtar karelerden o anki konum, ölçek ve açı
const yolBul = (kf: Kare[], ms: number): Nokta => {
  if (ms <= kf[0].ms) return kf[0];
  for (let i = 1; i < kf.length; i += 1) {
    if (ms <= kf[i].ms) {
      const a = kf[i - 1];
      const b = kf[i];
      const k = b.e((ms - a.ms) / (b.ms - a.ms));
      return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), s: lerp(a.s, b.s, k), r: lerp(a.r, b.r, k) };
    }
  }
  return kf[kf.length - 1];
};

// AT-AT parçalarının ölçüleri (gövde genişliğine göre)
function geo(w: number) {
  const bh = w * 0.5; // gövde çizimi yüksekliği
  const lh = w * 0.42; // bacak yüksekliği
  const lw = (lh * 70) / 150;
  const hipY = -lh * 0.98;
  const bodyTop = hipY - bh * (118 / 200) + lh * 0.06;
  return {
    bh, lh, lw, hipY, bodyTop,
    hipF: -0.15 * w,
    hipR: 0.225 * w,
    mx: -w / 2 + (w * ATAT_NAMLU.x) / 400, // namlu, çapa noktasına göre
    my: bodyTop + (bh * ATAT_NAMLU.y) / 200,
  };
}

function kurSahne(W: number, H: number, t: Animated.Value) {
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
  // a..b arası 0'dan v'ye çıkar, b..c arası v'de kalır, c..d arası söner
  const zarf = (a: number, b: number, c: number, d: number, v = 1) =>
    t.interpolate({ inputRange: [a / D, b / D, c / D, d / D], outputRange: [0, v, v, 0], extrapolate: 'clamp' });
  const pencere = (a: number, b: number) =>
    t.interpolate({ inputRange: [a / D, b / D], outputRange: [0, 1], extrapolate: 'clamp' });

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne kutunun sağındaki alanda
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;

  // AT-AT'ler: önde büyük, arkada iki küçük (uzakta, ufka yakın)
  const w1 = Math.min(aw * 0.5, H * 0.6);
  const ATS = [
    { w: w1, gx: ax0 + aw * 0.68, gy: H * 0.92, op: 1, fas: 0 },
    { w: w1 * 0.62, gx: ax0 + aw * 0.4, gy: H * 0.78, op: 0.92, fas: 1.3 },
    { w: w1 * 0.42, gx: ax0 + aw * 0.24, gy: H * 0.7, op: 0.84, fas: 2.4 },
  ];
  const WALK = [aw * 0.06, aw * 0.04, aw * 0.025];
  const geos = ATS.map((a) => geo(a.w));
  // AT-AT'nin o anki yatay kayması: yürüyüş ve girişteki sağdan kayma
  const atX = (i: number, ms: number) => -WALK[i] * (ms / D) + (1 - cikis(sik(ms / GIRIS))) * aw * 0.14;

  const atlar = ATS.map((a, i) => ({
    x: ornek((ms) => atX(i, ms)),
    bob: ornek((ms) => Math.sin(ms / 230 + a.fas * 2) * a.w * 0.006),
    rotA: ornekAci((ms) => 14 * Math.sin(ms / 470 + a.fas)),
    rotB: ornekAci((ms) => 14 * Math.sin(ms / 470 + a.fas + Math.PI)),
  }));

  // Lazerler
  const bolts = BOLTS.map((b) => {
    const a = ATS[b.a];
    const g = geos[b.a];
    const x0 = a.gx + atX(b.a, b.t0) + g.mx;
    const y0 = a.gy + g.my;
    const x1 = ax0 + aw * b.tx;
    const y1 = H * b.ty;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const p = pencere(b.t0, b.t0 + BOLT_MS);
    const boy = H * (0.06 + 0.25 * (b.ty - 0.68));
    return {
      x0, y0, x1, y1, boy,
      aci: `${(Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI}deg`,
      len: 30 + a.w * 0.18,
      th: 3 + a.w * 0.012,
      fs: 20 + a.w * 0.1,
      tx: p.interpolate({ inputRange: [0, 1], outputRange: [0, dist] }),
      op: p.interpolate({ inputRange: [0, 0.01, 0.97, 1], outputRange: [0, 1, 1, 0] }),
      flash: zarf(b.t0 - 40, b.t0, b.t0 + 60, b.t0 + 200),
      hit: pencere(b.t0 + BOLT_MS, b.t0 + BOLT_MS + 800),
      hitUzun: pencere(b.t0 + BOLT_MS, b.t0 + BOLT_MS + 1000),
    };
  });

  // Gemiler
    const fw = Math.min(aw * 0.22, H * 0.24, 280);
  const fh = fw * 0.9;
  const xw = fw * 0.9;
  const xh = (xw * 200) / 220;
  // Gemiler sahnenin sol tarafında ve birbirinden ayrı: X-wing solda ve aşağıda, Falcon sağında ve yukarıda
  const Xx = Math.max(ax0 + aw * 0.07, xw * 0.6);
  const Fx = Math.max(ax0 + aw * 0.34, Xx + (xw + fw) * 0.5 + fw * 0.2); // aralarında en az fw*0.2 boşluk
  const F = { x: Fx, y: H * 0.72 };
  const X = { x: Xx, y: H * 0.8 };
  const F0 = { x: F.x, y: F.y, s: 1, r: 28 };
  const X0 = { x: X.x, y: X.y, s: 1, r: 20 };
  const solF = F.x + fw; // Falcon'dan ekranın sol kenarının ötesine mesafe
  const solX = X.x + xw; // X-wing için aynısı
  const kfF: Kare[] = [
    { ms: 0, ...F0, e: dogru },
    { ms: FALCON0, ...F0, e: dogru },
    { ms: 3900, x: F.x - solF * 0.03, y: F.y - H * 0.14, s: 0.95, r: 36, e: yumusat },
    { ms: 4700, x: F.x - solF * 0.3, y: F.y - H * 0.38, s: 0.6, r: 50, e: kare },
    { ms: 5600, x: F.x - solF * 0.78, y: F.y - H * 0.7, s: 0.14, r: 58, e: dogru },
    { ms: 6000, x: F.x - solF * 0.95, y: F.y - H * 0.82, s: 0.08, r: 60, e: dogru },
  ];
  const kfX: Kare[] = [
    { ms: 0, ...X0, e: dogru },
    { ms: XWING0, ...X0, e: dogru },
    { ms: 4300, x: X.x - solX * 0.03, y: X.y - H * 0.13, s: 0.95, r: 30, e: yumusat },
    { ms: 5100, x: X.x - solX * 0.3, y: X.y - H * 0.38, s: 0.55, r: 46, e: kare },
    { ms: 5900, x: X.x - solX * 0.8, y: X.y - H * 0.78, s: 0.1, r: 56, e: dogru },
    { ms: 6200, x: X.x - solX * 0.95, y: X.y - H * 0.86, s: 0.06, r: 58, e: dogru },
  ];
  const gemi = (kf: Kare[], baslangic: number, kaybol: number) => {
    const thr = ornek((ms) =>
      ms < baslangic ? 0.3 + 0.1 * Math.sin(ms / 130) : Math.min(1, 0.3 + (0.7 * (ms - baslangic)) / 700)
    );
    return {
      x: ornek((ms) => yolBul(kf, ms).x),
      y: ornek((ms) => yolBul(kf, ms).y),
      s: ornek((ms) => yolBul(kf, ms).s),
      r: ornekAci((ms) => yolBul(kf, ms).r),
      op: ornek((ms) => sik(ms / 600) * (1 - sik((ms - kaybol) / 500))),
      thr,
      thrOlcek: thr.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.4] }),
      iz: zarf(baslangic + 300, baslangic + 1100, kaybol - 100, kaybol + 400, 0.85),
    };
  };

  return {
    ax0, aw, ATS, geos, atlar, bolts, fw, fh, xw, xh, F, X,
    falcon: gemi(kfF, FALCON0, 5400),
    xwing: gemi(kfX, XWING0, 5500),
    tozF: zarf(2900, 3300, 4200, 5200, 0.55),
    tozX: zarf(3300, 3700, 4600, 5600, 0.55),
    kar: pencere(0, 700),
    zarf: pencere(0, GIRIS),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 14 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 10 * sarsinti(ms)),
    flas: ornek(flas),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (x: number, y: number, aci?: string): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: x }, { translateY: y }, ...(aci ? [{ rotate: aci }] : [])],
});

// Lazerin zemine çarpması: kor, halka ve savrulan kar bulutu
function Darbe({ x, y, p, boyut }: { x: number; y: number; p: any; boyut: number }) {
  return (
    <View pointerEvents="none" style={kok(x, y)}>
      <Animated.View
        style={{
          position: 'absolute', left: -boyut, top: -boyut,
          opacity: p.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 0.75, 0] }),
          transform: [
            { scaleX: p.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1.3] }) },
            { scaleY: p.interpolate({ inputRange: [0, 1], outputRange: [0.2, 0.7] }) },
          ],
        }}
      >
        <Parilti boyut={boyut * 2} id="sv-kar" renkler={['#ffffff', '#dbe9fb', '#9ec2e8']} />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute', left: -boyut / 2, top: -boyut / 2,
          opacity: p.interpolate({ inputRange: [0, 0.1, 0.6, 1], outputRange: [0, 1, 0.4, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1.3] }) }],
        }}
      >
        <Parilti boyut={boyut} id="sv-kor" renkler={['#ffffff', '#ffb15a', '#ff4a1a']} />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute', left: -boyut / 2, top: -boyut * 0.18, width: boyut, height: boyut * 0.36,
          borderRadius: boyut, borderWidth: 2, borderColor: 'rgba(255,225,190,0.9)',
          opacity: p.interpolate({ inputRange: [0, 0.06, 1], outputRange: [0, 0.9, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1.9] }) }],
        }}
      />
    </View>
  );
}

type AtSahneProps = { a: { w: number; gx: number; gy: number; op: number }; g: ReturnType<typeof geo>; anim: any };

// Bir AT-AT: uzak bacaklar, gövde, yakın bacaklar. Çapraz yürüyüş: A ve B zıt fazlı.
function AtAtSahne({ a, g, anim }: AtSahneProps) {
  const dondur = (rot: any) => [{ translateY: -g.lh / 2 }, { rotate: rot }, { translateY: g.lh / 2 }];
  const bacak = (kalcaX: number, rot: any, koyu: boolean, anahtar: string) => (
    <Animated.View
      key={anahtar}
      style={{ position: 'absolute', left: kalcaX - g.lw / 2, top: g.hipY, width: g.lw, height: g.lh, transform: dondur(rot) }}
    >
      <AtAtBacak w={g.lw} h={g.lh} koyu={koyu} />
    </Animated.View>
  );
  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', left: a.gx, top: a.gy, width: 0, height: 0, opacity: a.op, transform: [{ translateX: anim.x }] }}
    >
      <View
        style={{
          position: 'absolute', left: -a.w * 0.42, top: -a.w * 0.02, width: a.w * 0.84, height: a.w * 0.05,
          borderRadius: a.w, backgroundColor: '#0a1424', opacity: 0.28,
        }}
      />
      {bacak(g.hipF + a.w * 0.04, anim.rotB, true, 'uf')}
      {bacak(g.hipR + a.w * 0.04, anim.rotA, true, 'ur')}
      <Animated.View style={{ position: 'absolute', left: -a.w / 2, top: g.bodyTop, transform: [{ translateY: anim.bob }] }}>
        <AtAtGovde w={a.w} />
      </Animated.View>
      {bacak(g.hipF, anim.rotA, false, 'yf')}
      {bacak(g.hipR, anim.rotB, false, 'yr')}
    </Animated.View>
  );
}

type UcanProps = {
  g: any;
  w: number;
  h: number;
  motorlar: { x: number; y: number; r: number }[];
  children: ReactNode;
};

// Havalanan gemi: motor ışığı, ışık izi ve konum, ölçek, dönüş
function UcanGemi({ g, w, h, motorlar, children }: UcanProps) {
  return (
    <Animated.View
      style={{
        position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: g.op,
        transform: [{ translateX: g.x }, { translateY: g.y }, { rotate: g.r }, { scale: g.s }, { scaleX: -1 }],
      }}
    >
      <Animated.View
        style={{ position: 'absolute', left: -w / 2 - w * 1.5, top: -h * 0.07, width: w * 1.5, height: h * 0.14, opacity: g.iz }}
      >
        <Svg width={w * 1.5} height={h * 0.14}>
          <Defs>
            <SvgGradyan id="uc-iz" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#7fe3ff" stopOpacity="0" />
              <Stop offset="1" stopColor="#d8f6ff" stopOpacity="0.9" />
            </SvgGradyan>
          </Defs>
          <Rect x={0} y={0} width={w * 1.5} height={h * 0.14} rx={h * 0.07} fill="url(#uc-iz)" />
        </Svg>
      </Animated.View>
      <View style={{ position: 'absolute', left: -w / 2, top: -h / 2 }}>
        {children}
        {motorlar.map((m, i) => (
          <Animated.View
            key={i}
            style={{ position: 'absolute', left: m.x - m.r, top: m.y - m.r, opacity: g.thr, transform: [{ scale: g.thrOlcek }] }}
          >
            <Parilti boyut={m.r * 2} id="uc-motor" renkler={['#ffffff', '#7fe3ff', '#2a8cff']} />
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
}

export default function HothSavasAnimasyonu({ aktif }: { aktif: boolean }) {
  const { width: W, height: H } = useWindowDimensions();
  const azalt = useReducedMotion();
  const [t] = useState(() => new Animated.Value(0));
  const [gorun] = useState(() => new Animated.Value(0));
  const [kar] = useState(() => [new Animated.Value(0.3), new Animated.Value(0.3), new Animated.Value(0.3)]);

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
      t.setValue(2700 / D); // hareket istemeyen kullanıcıya durağan kare: saldırı sürüyor, gemiler yerde
      return undefined;
    }
    const sureler = [9000, 6500, 4200];
    const donguler = kar.map((v, i) =>
      Animated.loop(Animated.timing(v, { toValue: 1, duration: sureler[i], easing: Easing.linear, useNativeDriver: NATIVE }))
    );
    kar.forEach((v) => v.setValue(0));
    donguler.forEach((d) => d.start());
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => {
      anim.stop();
      donguler.forEach((d) => d.stop());
    };
  }, [aktif, azalt, gorun, kar, t]);

  const mutlak = StyleSheet.absoluteFill;
  const fk = s.fw / 200;
  const xk = s.xw / 220;
  const falconMotor = [{ x: FALCON_MOTOR.x * fk, y: FALCON_MOTOR.y * fk, r: s.fw * 0.1 }];
  const xwingMotor = XWING_MOTORLAR.ys.map((y) => ({ x: XWING_MOTORLAR.x * xk, y: y * xk, r: s.xw * 0.07 }));

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* soğuk mavi hava */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient colors={['rgba(120,170,230,0.22)', 'rgba(120,170,230,0)']} style={mutlak} />
      </Animated.View>

      {/* uzak ve orta kar katmanları: sahnenin arkasında */}
      <KarKatman W={W} H={H} n={70} b0={1} b1={2.2} tohum={11} deger={kar[0]} op={Animated.multiply(s.kar, 0.55)} />
      <KarKatman W={W} H={H} n={46} b0={2} b1={3.4} tohum={21} deger={kar[1]} op={Animated.multiply(s.kar, 0.8)} />

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* zemin: karlı yamaç */}
        <Animated.View style={[mutlak, { opacity: s.zarf }]}>
          <Svg width={W} height={H}>
            <Defs>
              <SvgGradyan id="sv-zemin" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#bcd4ee" stopOpacity="0" />
                <Stop offset="1" stopColor="#dbe9fb" stopOpacity="0.32" />
              </SvgGradyan>
            </Defs>
            <Path d={`M0 ${H * 0.66} Q${W * 0.5} ${H * 0.6} ${W} ${H * 0.66} L${W} ${H} L0 ${H} Z`} fill="url(#sv-zemin)" />
          </Svg>
        </Animated.View>

        {/* AT-AT'ler: uzaktan yakına */}
        {[2, 1, 0].map((i) => (
          <AtAtSahne key={i} a={s.ATS[i]} g={s.geos[i]} anim={s.atlar[i]} />
        ))}

        {/* namlu parıltıları ve lazerler */}
        {s.bolts.map((b, i) => (
          <Animated.View key={`f${i}`} style={[kok(b.x0, b.y0), { opacity: b.flash }]}>
            <View style={{ position: 'absolute', left: -b.fs / 2, top: -b.fs / 2 }}>
              <Parilti boyut={b.fs} id="sv-namlu" renkler={['#ffffff', '#ff8a6a', '#ff2a3d']} />
            </View>
          </Animated.View>
        ))}
        {s.bolts.map((b, i) => (
          <View key={`b${i}`} style={kok(b.x0, b.y0, b.aci)}>
            <Animated.View
              style={{
                position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: b.op,
                transform: [{ translateX: b.tx }],
              }}
            >
              <View style={{ position: 'absolute', left: -b.len, top: -b.th / 2, width: b.len, height: b.th }}>
                <Svg width={b.len} height={b.th}>
                  <Defs>
                    <SvgGradyan id="sv-bolt" x1="0" y1="0" x2="1" y2="0">
                      <Stop offset="0" stopColor="#ff2a3d" stopOpacity="0" />
                      <Stop offset="0.7" stopColor="#ff4d5e" stopOpacity="0.9" />
                      <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                    </SvgGradyan>
                  </Defs>
                  <Rect x={0} y={0} width={b.len} height={b.th} rx={b.th / 2} fill="url(#sv-bolt)" />
                </Svg>
              </View>
              <View style={{ position: 'absolute', left: -b.th * 2.2, top: -b.th * 2.2 }}>
                <Parilti boyut={b.th * 4.4} id="sv-bolt-bas" renkler={['#ffffff', '#ff8a6a', '#ff2a3d']} />
              </View>
            </Animated.View>
          </View>
        ))}

        {/* vuruşlar */}
        {s.bolts.map((b, i) => (
          <Darbe key={`d${i}`} x={b.x1} y={b.y1} p={b.hit} boyut={b.boy} />
        ))}
        {BUYUK_VURUS.map((i) => (
          <CarpismaPatlamasi key={`c${i}`} x={s.bolts[i].x1} y={s.bolts[i].y1} p={s.bolts[i].hitUzun} boyut={s.bolts[i].boy * 2.2} />
        ))}

        {/* kalkışta kalkan kar tozu */}
        <Animated.View style={[kok(s.F.x - s.fw * 0.05, s.F.y + s.fh * 0.35), { opacity: s.tozF }]}>
          <View style={{ position: 'absolute', left: -s.fw * 0.85, top: -s.fw * 0.85, transform: [{ scaleX: 1.5 }, { scaleY: 0.6 }] }}>
            <Parilti boyut={s.fw * 1.7} id="sv-toz" renkler={['#ffffff', '#cfe4ff', '#9ec2e8']} />
          </View>
        </Animated.View>
        <Animated.View style={[kok(s.X.x, s.X.y + s.xh * 0.35), { opacity: s.tozX }]}>
          <View style={{ position: 'absolute', left: -s.xw * 0.85, top: -s.xw * 0.85, transform: [{ scaleX: 1.5 }, { scaleY: 0.6 }] }}>
            <Parilti boyut={s.xw * 1.7} id="sv-toz" renkler={['#ffffff', '#cfe4ff', '#9ec2e8']} />
          </View>
        </Animated.View>

        {/* gemiler */}
        <UcanGemi g={s.xwing} w={s.xw} h={s.xh} motorlar={xwingMotor}>
          <XWing w={s.xw} />
        </UcanGemi>
        <UcanGemi g={s.falcon} w={s.fw} h={s.fh} motorlar={falconMotor}>
          <MillenniumFalcon w={s.fw} />
        </UcanGemi>
      </Animated.View>

      {/* yakın kar katmanı: sahnenin önünde */}
      <KarKatman W={W} H={H} n={26} b0={3.4} b1={6} tohum={31} deger={kar[2]} op={s.kar} />

      {/* büyük vuruşlarda ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#fff2e0', opacity: s.flas }]} />
    </Animated.View>
  );
}