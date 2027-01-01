import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Bicak, Sap } from './Kilic';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { KurtulusYildirim } from './KurtulusMekan';
import { rnd, trap } from './animasyonYardimcilari';

const D = 6800; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const CARPISMA = [950, 1950, 2950]; // 3 çarpışma anı (ms)
const YILDIRIM0 = 3450; // yeşil ışın kılıcına yıldırım yağmaya başlar
const YILDIRIM1 = 5950; // yıldırım kesilir
const SON = 6050; // sönüş başlar

const YESIL = { renk: '#2dff7a', acik: '#e2ffec' };
const KIRMIZI = { renk: '#ff2a3d', acik: '#ffd9d9' };

// Kılıçların arkasındaki ışık izleri
const IZ = [
  { g: 0.007, o: 0.5 }, { g: 0.014, o: 0.4 }, { g: 0.021, o: 0.3 },
  { g: 0.028, o: 0.22 }, { g: 0.036, o: 0.14 }, { g: 0.045, o: 0.08 },
];

const lin = (k: number) => k;
const hizlan = (k: number) => k * k * k;
const yavasla = (k: number) => 1 - Math.pow(1 - k, 3);
const yumusat = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const derece = (dy: number, dx: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

const NATIVE = Platform.OS !== 'web';

type Anahtar = { ms: number; v: number; e?: (k: number) => number };

function egri(anahtarlar: Anahtar[]) {
  const girdi: number[] = [];
  const cikti: number[] = [];
  anahtarlar.forEach((a, i) => {
    if (i === 0) { girdi.push(a.ms / D); cikti.push(a.v); return; }
    const o = anahtarlar[i - 1];
    const e = a.e ?? lin;
    for (let k = 1; k <= 8; k += 1) {
      const x = k / 8;
      girdi.push((o.ms + (a.ms - o.ms) * x) / D);
      cikti.push(o.v + (a.v - o.v) * e(x));
    }
  });
  return { girdi, cikti };
}

const uygula = (kaynak: any, k: { girdi: number[]; cikti: number[] }, aci = false) =>
  kaynak.interpolate({
    inputRange: k.girdi,
    outputRange: aci ? k.cikti.map((v) => `${v}deg`) : k.cikti,
    extrapolate: 'clamp',
  });

type Poz = { ms: number; x: number; y: number; aci: number; e: (k: number) => number };

function yesilPozlar(W: number, H: number): Poz[] {
  const c1 = { x: W * 0.5, y: H * 0.42 };
  const c2 = { x: W * 0.5, y: H * 0.56 };
  const c3 = { x: W * 0.5, y: H * 0.46 };
  const p1 = { x: W * 0.22, y: H * 0.9 };
  const p2 = { x: W * 0.08, y: H * 0.78 };
  const p3 = { x: W * 0.2, y: H * 0.86 };
  const a1 = derece(c1.y - p1.y, c1.x - p1.x);
  const a2 = derece(c2.y - p2.y, c2.x - p2.x);
  const a3 = derece(c3.y - p3.y, c3.x - p3.x);

  return [
    { ms: 0, x: W * 0.1, y: H * 1.04, aci: a1 - 90, e: lin },
    { ms: CARPISMA[0], x: p1.x, y: p1.y, aci: a1, e: hizlan },
    { ms: 1320, x: p1.x - W * 0.03, y: p1.y + H * 0.02, aci: a1 - 14, e: yavasla },
    { ms: 1620, x: p2.x - W * 0.03, y: p2.y + H * 0.03, aci: -108, e: yumusat },
    { ms: CARPISMA[1], x: p2.x, y: p2.y, aci: a2, e: hizlan },
    { ms: 2350, x: p2.x - W * 0.02, y: p2.y + H * 0.02, aci: a2 - 12, e: yavasla },
    { ms: 2620, x: p3.x - W * 0.04, y: p3.y + H * 0.02, aci: -95, e: yumusat },
    { ms: CARPISMA[2], x: p3.x, y: p3.y, aci: a3, e: hizlan },
    // 3. çarpışma sonrası yeşil kılıç savunma pozisyonunda kalır ve üzerine yıldırım yağar
    { ms: 3450, x: W * 0.34, y: H * 0.84, aci: -36, e: yumusat },
    { ms: D, x: W * 0.34, y: H * 0.84, aci: -36, e: lin },
  ];
}

function kirmiziPozlar(W: number, H: number): Poz[] {
  const c1 = { x: W * 0.5, y: H * 0.42 };
  const c2 = { x: W * 0.5, y: H * 0.56 };
  const c3 = { x: W * 0.5, y: H * 0.46 };
  const p1 = { x: W * 0.78, y: H * 0.9 };
  const p2 = { x: W * 0.92, y: H * 0.78 };
  const p3 = { x: W * 0.8, y: H * 0.86 };
  const a1 = derece(c1.y - p1.y, c1.x - p1.x);
  const a2 = derece(c2.y - p2.y, c2.x - p2.x);
  const a3 = derece(c3.y - p3.y, c3.x - p3.x);

  return [
    { ms: 0, x: W * 0.9, y: H * 1.04, aci: a1 + 90, e: lin },
    { ms: CARPISMA[0], x: p1.x, y: p1.y, aci: a1, e: hizlan },
    { ms: 1350, x: p1.x + W * 0.03, y: p1.y + H * 0.02, aci: a1 + 14, e: yavasla },
    { ms: 1640, x: p2.x + W * 0.03, y: p2.y + H * 0.03, aci: -72, e: yumusat },
    { ms: CARPISMA[1], x: p2.x, y: p2.y, aci: a2, e: hizlan },
    { ms: 2380, x: p2.x + W * 0.02, y: p2.y + H * 0.02, aci: a2 + 12, e: yavasla },
    { ms: 2650, x: p3.x + W * 0.04, y: p3.y + H * 0.02, aci: -85, e: yumusat },
    { ms: CARPISMA[2], x: p3.x, y: p3.y, aci: a3, e: hizlan },
    // kırmızı kılıç geri çekilir, yerini yıldırım yağmuruna bırakır
    { ms: 3750, x: W * 1.12, y: H * 1.08, aci: a3 + 38, e: yumusat },
    { ms: D, x: W * 1.12, y: H * 1.08, aci: a3 + 38, e: lin },
  ];
}

function kurSahne(W: number, H: number, t: Animated.Value) {
  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  const BH = Math.max(40, Math.min(76, Math.min(W, H) * 0.085));
  const L = Math.max(Math.hypot(W * 0.3, H * 0.5), Math.hypot(W * 0.44, H * 0.24)) * 1.32;

  const hazirla = (pz: Poz[]) => {
    const kx = egri(pz.map((p) => ({ ms: p.ms, v: p.x, e: p.e })));
    const ky = egri(pz.map((p) => ({ ms: p.ms, v: p.y, e: p.e })));
    const ka = egri(pz.map((p) => ({ ms: p.ms, v: p.aci, e: p.e })));
    return (gecikme: number) => {
      const tt: any = gecikme ? Animated.subtract(t, gecikme) : t;
      return { x: uygula(tt, kx), y: uygula(tt, ky), aci: uygula(tt, ka, true) };
    };
  };

  const yesil = hazirla(yesilPozlar(W, H));
  const kirmizi = hazirla(kirmiziPozlar(W, H));

  // Çarpışma sonrası yeşil kılıcın üzerinde yıldırımın vurduğu nokta
  const hitRad = (-36 * Math.PI) / 180;
  const hitX = W * 0.34 + Math.cos(hitRad) * L * 0.48;
  const hitY = H * 0.84 + Math.sin(hitRad) * L * 0.48;

  // 3 hızlı karede değişen yıldırım yağmuru
  const yildirimYogunluk = (ms: number) =>
    ms < YILDIRIM0 || ms > YILDIRIM1
      ? 0
      : trap(ms, YILDIRIM0, YILDIRIM0 + 220, YILDIRIM1 - 240, YILDIRIM1) * (0.72 + 0.28 * Math.abs(Math.sin(ms / 52)));
  const yildirimFrame = (hedef: 0 | 1 | 2) =>
    ornek((ms) => (Math.floor(ms / 75) % 3 === hedef ? yildirimYogunluk(ms) : 0));

  const sallanti = (ms: number) => {
    for (const c of CARPISMA) {
      if (ms >= c && ms < c + 240) return 1 - (ms - c) / 240;
    }
    if (ms >= YILDIRIM0 && ms < YILDIRIM1) return 0.32;
    return 0;
  };

  const patlama = (c: number) =>
    t.interpolate({ inputRange: [c / D, (c + 900) / D], outputRange: [0, 1], extrapolate: 'clamp' });

  return {
    BH, L, hitX, hitY,
    c1: { x: W * 0.5, y: H * 0.42 },
    c2: { x: W * 0.5, y: H * 0.56 },
    c3: { x: W * 0.5, y: H * 0.46 },
    yesilAna: yesil(0),
    kirmiziAna: kirmizi(0),
    yesilIz: IZ.map((z) => yesil(z.g)),
    kirmiziIz: IZ.map((z) => kirmizi(z.g)),
    p1: patlama(CARPISMA[0]),
    p2: patlama(CARPISMA[1]),
    p3: patlama(CARPISMA[2]),
    // Yıldırımın yeşil kılıca çarptığı noktada tekrarlayan elektrik parlaması
    pYildirim: ornek((ms) => (ms < YILDIRIM0 || ms > YILDIRIM1 ? 0 : ((ms - YILDIRIM0) % 420) / 420)),
    yildirim0: yildirimFrame(0),
    yildirim1: yildirimFrame(1),
    yildirim2: yildirimFrame(2),
    yildirimIsikOp: ornek((ms) => yildirimYogunluk(ms) * 0.28),
    kirmiziOrtamOp: ornek((ms) => trap(ms, 0, 300, 3200, 3850) * 0.9),
    sx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 41) - 0.5) * 2 * 10 * sallanti(ms)),
    sy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 42) - 0.5) * 2 * 7 * sallanti(ms)),
    flas: ornek((ms) => {
      for (const c of CARPISMA) {
        if (ms >= c && ms < c + 160) return 0.24 * (1 - (ms - c) / 160);
      }
      if (ms >= YILDIRIM0 && ms < YILDIRIM1) return 0.1 + 0.08 * Math.abs(Math.sin(ms / 68));
      return 0;
    }),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (p: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: p.x }, { translateY: p.y }, { rotate: p.aci }],
});

type KilicProps = { poz: any; iz: any[]; L: number; BH: number; tur: typeof YESIL; kimlik: string; koyu: boolean };

function IzlerVeKilit({ iz, L, BH, tur, kimlik }: Omit<KilicProps, 'poz' | 'koyu'>) {
  return (
    <>
      {iz.map((p, i) => (
        <Animated.View key={i} style={[kok(p), { opacity: IZ[i].o }]}>
          <View style={{ position: 'absolute', left: 0, top: -BH / 2, width: L, height: BH }}>
            <Bicak L={L} BH={BH} renk={tur.renk} acik={tur.acik} kimlik={`${kimlik}iz`} sade />
          </View>
        </Animated.View>
      ))}
    </>
  );
}

function AnaKilic({ poz, L, BH, tur, kimlik, koyu }: Omit<KilicProps, 'iz'>) {
  const HL = BH * 2.8;
  const HH = BH * 0.62;
  return (
    <Animated.View style={kok(poz)}>
      <View style={{ position: 'absolute', left: 0, top: -BH / 2, width: L, height: BH }}>
        <Bicak L={L} BH={BH} renk={tur.renk} acik={tur.acik} kimlik={kimlik} />
      </View>
      <View style={{ position: 'absolute', left: -HL, top: -HH / 2, width: HL, height: HH }}>
        <Sap HL={HL} HH={HH} renk={tur.renk} koyu={koyu} kimlik={kimlik} />
      </View>
    </Animated.View>
  );
}

export default function KurtulusAnimasyonu({ aktif }: { aktif: boolean }) {
  const { width: W, height: H } = useWindowDimensions();
  const azalt = useReducedMotion();
  const [t] = useState(() => new Animated.Value(0));
  const [gorun] = useState(() => new Animated.Value(0));

  const s = useMemo(() => kurSahne(W, H, t), [W, H, t]);
  const opaklik = useMemo(() => Animated.multiply(gorun, s.sonuk), [gorun, s]);

  useEffect(() => {
    if (!aktif) {
      Animated.timing(gorun, { toValue: 0, duration: 300, useNativeDriver: NATIVE }).start(({ finished }) => {
        if (finished) t.setValue(0);
      });
      return undefined;
    }
    t.setValue(0);
    Animated.timing(gorun, { toValue: 1, duration: 220, useNativeDriver: NATIVE }).start();
    if (azalt) {
      t.setValue(4300 / D); // durağan kare: yeşil kılıcın üzerine yıldırım yağıyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const boyut = Math.min(W, H) * 0.88;
  const boltW = Math.min(W * 0.56, 520);
  const boltH = (boltW * 120) / 220;
  const boltAci = '-48deg';
  const mutlak = StyleSheet.absoluteFill;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* sol taraftan yeşil ortam ışığı, sağ taraftan kırmızı ortam ışığı */}
      <LinearGradient
        colors={['rgba(45,255,122,0.22)', 'rgba(45,255,122,0)']}
        start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
        style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '55%' }}
      />
      <Animated.View style={[mutlak, { opacity: s.kirmiziOrtamOp }]}>
        <LinearGradient
          colors={['rgba(255,42,61,0)', 'rgba(255,42,61,0.24)']}
          start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55%' }}
        />
      </Animated.View>

      {/* yıldırım sırasında üst sağdan yayılan mavi-mor ortam ışığı */}
      <Animated.View style={[mutlak, { opacity: s.yildirimIsikOp }]}>
        <LinearGradient
          colors={['rgba(110,160,255,0.6)', 'rgba(110,160,255,0)']}
          start={{ x: 0.85, y: 0 }} end={{ x: 0.2, y: 0.9 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.sx }, { translateY: s.sy }] }]}>
        <IzlerVeKilit iz={s.yesilIz} L={s.L} BH={s.BH} tur={YESIL} kimlik="kr-yesil" />
        <IzlerVeKilit iz={s.kirmiziIz} L={s.L} BH={s.BH} tur={KIRMIZI} kimlik="kr-kirmizi" />
        <AnaKilic poz={s.yesilAna} L={s.L} BH={s.BH} tur={YESIL} kimlik="kr-yesil" koyu={false} />
        <AnaKilic poz={s.kirmiziAna} L={s.L} BH={s.BH} tur={KIRMIZI} kimlik="kr-kirmizi" koyu />

        <CarpismaPatlamasi x={s.c1.x} y={s.c1.y} p={s.p1} boyut={boyut} />
        <CarpismaPatlamasi x={s.c2.x} y={s.c2.y} p={s.p2} boyut={boyut} />
        <CarpismaPatlamasi x={s.c3.x} y={s.c3.y} p={s.p3} boyut={boyut * 1.1} />

        {/* yeşil ışın kılıcının üstüne yağan dallanan Güç yıldırımları (3 hızlı kare) */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.hitX - boltW * 0.08,
            top: s.hitY - boltH * 0.56,
            width: boltW,
            height: boltH,
            opacity: s.yildirim0,
            transform: [{ rotate: boltAci }],
          }}
        >
          <KurtulusYildirim w={boltW} h={boltH} kare={0} />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: s.hitX - boltW * 0.08,
            top: s.hitY - boltH * 0.56,
            width: boltW,
            height: boltH,
            opacity: s.yildirim1,
            transform: [{ rotate: boltAci }],
          }}
        >
          <KurtulusYildirim w={boltW} h={boltH} kare={1} />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: s.hitX - boltW * 0.08,
            top: s.hitY - boltH * 0.56,
            width: boltW,
            height: boltH,
            opacity: s.yildirim2,
            transform: [{ rotate: boltAci }],
          }}
        >
          <KurtulusYildirim w={boltW} h={boltH} kare={2} />
        </Animated.View>

        {/* yıldırımın yeşil bıçağa çarptığı noktada enerji patlaması */}
        <CarpismaPatlamasi x={s.hitX} y={s.hitY} p={s.pYildirim} boyut={boyut * 0.58} />
      </Animated.View>

      {/* çarpışma ve yıldırım anı flaşı */}
      <Animated.View style={[mutlak, { backgroundColor: '#cfe8ff', opacity: s.flas }]} />
    </Animated.View>
  );
}
