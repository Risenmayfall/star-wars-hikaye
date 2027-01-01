import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Bicak, Sap } from './Kilic';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { rnd, trap } from './animasyonYardimcilari';

const D = 7600; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const SON = 6650; // sönüş başlar

// Tekil ve eşzamanlı çift parry anları
const VUR_YESIL_1 = 950;
const VUR_MAVI_1 = 1850;
const VUR_CIFT_1 = 2850;
const VUR_MAVI_2 = 4850;
const VUR_CIFT_2 = 5800;

const YESIL = { renk: '#2dff7a', acik: '#e2ffec' };
const MAVI = { renk: '#2f7bff', acik: '#cfe4ff' };
const KIRMIZI = { renk: '#ff2a3d', acik: '#ffd9d9' };

const IZ = [
  { g: 0.007, o: 0.48 }, { g: 0.014, o: 0.36 }, { g: 0.022, o: 0.26 },
  { g: 0.03, o: 0.17 }, { g: 0.039, o: 0.09 },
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

function kurSahne(W: number, H: number, t: Animated.Value) {
  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  const BH = Math.max(36, Math.min(68, Math.min(W, H) * 0.078));
  const L = Math.max(Math.hypot(W * 0.28, H * 0.36), 340) * 1.18;

  // Çift taraflı kırmızı kılıcın merkezi (sağ-orta denge noktası)
  const rx = W * 0.6;
  const ry = H * 0.5;
  const ciftHL = BH * 2.2;
  const ciftHH = BH * 0.62;
  const ciftBladeL = Math.max(L * 0.92, 260);
  const ciftW = ciftHL * 2 + ciftBladeL * 2;
  const ciftH = BH;

  // Çarpışma noktaları (kırmızı çift bıçağın üst/alt/orta temas yerleri)
  const ptY1 = { x: W * 0.52, y: H * 0.34 };
  const ptM1 = { x: W * 0.52, y: H * 0.66 };
  const ptC1Y = { x: W * 0.57, y: H * 0.32 };
  const ptC1M = { x: W * 0.63, y: H * 0.68 };
  const ptM2 = { x: W * 0.51, y: H * 0.56 };
  const ptC2Y = { x: W * 0.5, y: H * 0.36 };
  const ptC2M = { x: W * 0.64, y: H * 0.64 };

  // Yeşil ışın kılıcı (sol üstten gelir, saldırıp geri çekilir)
  const yP1 = { x: W * 0.08, y: H * 0.2 };
  const yP2 = { x: W * 0.14, y: H * 0.14 };
  const yP3 = { x: W * 0.06, y: H * 0.24 };
  const yesilPoz: Poz[] = [
    { ms: 0, x: -W * 0.16, y: H * 0.1, aci: -48, e: lin },
    { ms: 580, x: yP1.x - W * 0.04, y: yP1.y - H * 0.06, aci: -35, e: yumusat },
    { ms: VUR_YESIL_1, x: yP1.x, y: yP1.y, aci: derece(ptY1.y - yP1.y, ptY1.x - yP1.x), e: hizlan },
    { ms: 1450, x: yP1.x - W * 0.08, y: yP1.y - H * 0.05, aci: -42, e: yavasla },
    { ms: 2400, x: yP2.x - W * 0.06, y: yP2.y - H * 0.08, aci: -36, e: yumusat },
    { ms: VUR_CIFT_1, x: yP2.x, y: yP2.y, aci: derece(ptC1Y.y - yP2.y, ptC1Y.x - yP2.x), e: hizlan },
    { ms: 3450, x: yP2.x - W * 0.1, y: yP2.y - H * 0.04, aci: -52, e: yavasla },
    { ms: 5300, x: yP3.x - W * 0.08, y: yP3.y - H * 0.06, aci: -34, e: yumusat },
    { ms: VUR_CIFT_2, x: yP3.x, y: yP3.y, aci: derece(ptC2Y.y - yP3.y, ptC2Y.x - yP3.x), e: hizlan },
    { ms: 6500, x: yP3.x - W * 0.08, y: yP3.y - H * 0.02, aci: -26, e: yavasla },
    { ms: D, x: -W * 0.14, y: H * 0.18, aci: -40, e: yumusat },
  ];

  // Mavi ışın kılıcı (sol alttan / sağ alttan gelir, kırmızı sürekli parryler)
  const mP1 = { x: W * 0.08, y: H * 0.88 };
  const mP2 = { x: W * 0.92, y: H * 0.88 };
  const mP3 = { x: W * 0.06, y: H * 0.78 };
  const mP4 = { x: W * 0.94, y: H * 0.86 };
  const maviPoz: Poz[] = [
    { ms: 0, x: -W * 0.14, y: H * 0.98, aci: 42, e: lin },
    { ms: 1450, x: mP1.x - W * 0.04, y: mP1.y + H * 0.06, aci: 32, e: yumusat },
    { ms: VUR_MAVI_1, x: mP1.x, y: mP1.y, aci: derece(ptM1.y - mP1.y, ptM1.x - mP1.x), e: hizlan },
    { ms: 2300, x: W * 0.98, y: H * 1.04, aci: -145, e: yavasla },
    { ms: VUR_CIFT_1, x: mP2.x, y: mP2.y, aci: derece(ptC1M.y - mP2.y, ptC1M.x - mP2.x), e: hizlan },
    { ms: 3450, x: W * 1.06, y: H * 0.98, aci: -135, e: yavasla },
    { ms: 4400, x: mP3.x - W * 0.06, y: mP3.y + H * 0.08, aci: 18, e: yumusat },
    { ms: VUR_MAVI_2, x: mP3.x, y: mP3.y, aci: derece(ptM2.y - mP3.y, ptM2.x - mP3.x), e: hizlan },
    { ms: 5350, x: W * 0.98, y: H * 1.02, aci: -150, e: yavasla },
    { ms: VUR_CIFT_2, x: mP4.x, y: mP4.y, aci: derece(ptC2M.y - mP4.y, ptC2M.x - mP4.x), e: hizlan },
    { ms: 6500, x: W * 1.04, y: H * 0.92, aci: -136, e: yavasla },
    { ms: D, x: W * 1.12, y: H * 0.98, aci: -132, e: yumusat },
  ];

  // Çift taraflı kırmızı kılıcın parry açıları ve ortadaki 360° dönüş şovu
  const kirmiziAci = egri([
    { ms: 0, v: -20, e: lin },
    { ms: 550, v: 26, e: yumusat },
    { ms: VUR_YESIL_1, v: -44, e: hizlan },
    { ms: 1380, v: -12, e: yavasla },
    { ms: VUR_MAVI_1, v: 42, e: hizlan },
    { ms: 2350, v: 18, e: yavasla },
    { ms: VUR_CIFT_1, v: -76, e: hizlan },
    { ms: 3450, v: -76, e: lin },
    { ms: 4380, v: 284, e: yumusat },
    { ms: VUR_MAVI_2, v: 304, e: hizlan },
    { ms: 5320, v: 274, e: yavasla },
    { ms: VUR_CIFT_2, v: 392, e: hizlan },
    { ms: 6550, v: 392, e: lin },
    { ms: D, v: 340, e: yumusat },
  ]);

  const kirmiziX = egri([
    { ms: 0, v: rx + W * 0.08, e: lin },
    { ms: 600, v: rx, e: yumusat },
    { ms: VUR_YESIL_1, v: rx - W * 0.03, e: hizlan },
    { ms: VUR_MAVI_1, v: rx - W * 0.02, e: yumusat },
    { ms: VUR_CIFT_1, v: rx, e: hizlan },
    { ms: VUR_MAVI_2, v: rx - W * 0.03, e: yumusat },
    { ms: VUR_CIFT_2, v: rx - W * 0.02, e: hizlan },
    { ms: D, v: rx, e: lin },
  ]);

  const hazirla = (pz: Poz[]) => {
    const kx = egri(pz.map((p) => ({ ms: p.ms, v: p.x, e: p.e })));
    const ky = egri(pz.map((p) => ({ ms: p.ms, v: p.y, e: p.e })));
    const ka = egri(pz.map((p) => ({ ms: p.ms, v: p.aci, e: p.e })));
    return (gecikme: number) => {
      const tt: any = gecikme ? Animated.subtract(t, gecikme) : t;
      return { x: uygula(tt, kx), y: uygula(tt, ky), aci: uygula(tt, ka, true) };
    };
  };

  const yesil = hazirla(yesilPoz);
  const mavi = hazirla(maviPoz);

  const carpismaZamanlari = [VUR_YESIL_1, VUR_MAVI_1, VUR_CIFT_1, VUR_MAVI_2, VUR_CIFT_2];
  const sallanti = (ms: number) => {
    for (const c of carpismaZamanlari) {
      if (ms >= c && ms < c + 240) {
        const g = c === VUR_CIFT_1 || c === VUR_CIFT_2 ? 1 : 0.65;
        return g * (1 - (ms - c) / 240);
      }
    }
    return 0;
  };

  const patlama = (c: number) =>
    t.interpolate({ inputRange: [c / D, (c + 820) / D], outputRange: [0, 1], extrapolate: 'clamp' });

  return {
    BH, L, ciftW, ciftH, ciftHL, ciftHH, ciftBladeL, ry,
    ptY1, ptM1, ptC1Y, ptC1M, ptM2, ptC2Y, ptC2M,
    yesilAna: yesil(0),
    maviAna: mavi(0),
    yesilIz: IZ.map((z) => yesil(z.g)),
    maviIz: IZ.map((z) => mavi(z.g)),
    kirmiziX: uygula(t, kirmiziX),
    kirmiziAci: uygula(t, kirmiziAci, true),
    kirmiziIz: IZ.map((z) => {
      const tt: any = Animated.subtract(t, z.g);
      return { x: uygula(tt, kirmiziX), aci: uygula(tt, kirmiziAci, true) };
    }),
    pY1: patlama(VUR_YESIL_1),
    pM1: patlama(VUR_MAVI_1),
    pC1: patlama(VUR_CIFT_1),
    pM2: patlama(VUR_MAVI_2),
    pC2: patlama(VUR_CIFT_2),
    sx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 11 * sallanti(ms)),
    sy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 8 * sallanti(ms)),
    flas: ornek((ms) => {
      for (const c of carpismaZamanlari) {
        if (ms >= c && ms < c + 170) {
          const g = c === VUR_CIFT_1 || c === VUR_CIFT_2 ? 0.34 : 0.2;
          return g * (1 - (ms - c) / 170);
        }
      }
      return 0;
    }),
    zarf: ornek((ms) => trap(ms, 0, 320, SON, D)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (p: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: p.x }, { translateY: p.y }, { rotate: p.aci }],
});

type KilicProps = { poz: any; iz: any[]; L: number; BH: number; tur: typeof YESIL; kimlik: string };

function IzlerVeKilit({ iz, L, BH, tur, kimlik }: Omit<KilicProps, 'poz'>) {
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

function AnaKilic({ poz, L, BH, tur, kimlik }: Omit<KilicProps, 'iz'>) {
  const HL = BH * 2.8;
  const HH = BH * 0.62;
  return (
    <Animated.View style={kok(poz)}>
      <View style={{ position: 'absolute', left: 0, top: -BH / 2, width: L, height: BH }}>
        <Bicak L={L} BH={BH} renk={tur.renk} acik={tur.acik} kimlik={kimlik} />
      </View>
      <View style={{ position: 'absolute', left: -HL, top: -HH / 2, width: HL, height: HH }}>
        <Sap HL={HL} HH={HH} renk={tur.renk} koyu={false} kimlik={kimlik} />
      </View>
    </Animated.View>
  );
}

function CiftKilicAyniStil({
  BH, HL, HH, bladeL, sade, kimlik,
}: {
  BH: number;
  HL: number;
  HH: number;
  bladeL: number;
  sade?: boolean;
  kimlik: string;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', height: BH }}>
      {/* sol kırmızı bıçak (sola uzanır) */}
      <View style={{ width: bladeL, height: BH, transform: [{ rotate: '180deg' }] }}>
        <Bicak L={bladeL} BH={BH} renk={KIRMIZI.renk} acik={KIRMIZI.acik} kimlik={`${kimlik}-sol`} sade={sade} />
      </View>
      {/* kabza alanı (izlerde aynı hizayı korumak için boşluk) */}
      {sade ? (
        <View style={{ width: HL * 2, height: HH }} />
      ) : (
        <>
          <View style={{ width: HL, height: HH, transform: [{ rotate: '180deg' }] }}>
            <Sap HL={HL} HH={HH} renk={KIRMIZI.renk} koyu kimlik={`${kimlik}-sap-sol`} />
          </View>
          <View style={{ width: HL, height: HH }}>
            <Sap HL={HL} HH={HH} renk={KIRMIZI.renk} koyu kimlik={`${kimlik}-sap-sag`} />
          </View>
        </>
      )}
      {/* sağ kırmızı bıçak (sağa uzanır) */}
      <View style={{ width: bladeL, height: BH }}>
        <Bicak L={bladeL} BH={BH} renk={KIRMIZI.renk} acik={KIRMIZI.acik} kimlik={`${kimlik}-sag`} sade={sade} />
      </View>
    </View>
  );
}

export default function KaderlerinDuellosuAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(VUR_CIFT_1 / D); // durağan kare: kırmızı çift kılıç mavi ve yeşili aynı anda parryliyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const boyut = Math.min(W, H) * 0.78;
  const mutlak = StyleSheet.absoluteFill;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* ortam ışıkları: sol üst yeşil, sol alt mavi, sağ kırmızı */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(45,255,122,0.18)', 'rgba(45,255,122,0)']}
          start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 0.5 }}
          style={mutlak}
        />
        <LinearGradient
          colors={['rgba(47,123,255,0.18)', 'rgba(47,123,255,0)']}
          start={{ x: 0, y: 1 }} end={{ x: 0.6, y: 0.5 }}
          style={mutlak}
        />
        <LinearGradient
          colors={['rgba(255,42,61,0)', 'rgba(255,42,61,0.24)']}
          start={{ x: 0.35, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.sx }, { translateY: s.sy }] }]}>
        {/* yeşil ve mavi kılıçların hareket izleri */}
        <IzlerVeKilit iz={s.yesilIz} L={s.L} BH={s.BH} tur={YESIL} kimlik="kd-yesil" />
        <IzlerVeKilit iz={s.maviIz} L={s.L} BH={s.BH} tur={MAVI} kimlik="kd-mavi" />

        {/* çift taraflı kırmızı kılıcın hareket izleri */}
        {s.kirmiziIz.map((p, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: -s.ciftW / 2,
              top: s.ry - s.ciftH / 2,
              width: s.ciftW,
              height: s.ciftH,
              opacity: IZ[i].o,
              transform: [{ translateX: p.x }, { rotate: p.aci }],
            }}
          >
            <CiftKilicAyniStil BH={s.BH} HL={s.ciftHL} HH={s.ciftHH} bladeL={s.ciftBladeL} sade kimlik="kd-kirmizi-iz" />
          </Animated.View>
        ))}

        {/* ana çift taraflı kırmızı ışın kılıcı (diğerleriyle aynı kabza ve bıçak stili) */}
        <Animated.View
          style={{
            position: 'absolute',
            left: -s.ciftW / 2,
            top: s.ry - s.ciftH / 2,
            width: s.ciftW,
            height: s.ciftH,
            transform: [{ translateX: s.kirmiziX }, { rotate: s.kirmiziAci }],
          }}
        >
          <CiftKilicAyniStil BH={s.BH} HL={s.ciftHL} HH={s.ciftHH} bladeL={s.ciftBladeL} kimlik="kd-kirmizi" />
        </Animated.View>

        {/* yeşil (Qui-Gon) ve mavi (Obi-Wan) ışın kılıçları */}
        <AnaKilic poz={s.yesilAna} L={s.L} BH={s.BH} tur={YESIL} kimlik="kd-yesil" />
        <AnaKilic poz={s.maviAna} L={s.L} BH={s.BH} tur={MAVI} kimlik="kd-mavi" />

        {/* tekil ve eşzamanlı çift parry patlamaları */}
        <CarpismaPatlamasi x={s.ptY1.x} y={s.ptY1.y} p={s.pY1} boyut={boyut} />
        <CarpismaPatlamasi x={s.ptM1.x} y={s.ptM1.y} p={s.pM1} boyut={boyut} />
        <CarpismaPatlamasi x={s.ptC1Y.x} y={s.ptC1Y.y} p={s.pC1} boyut={boyut * 1.1} />
        <CarpismaPatlamasi x={s.ptC1M.x} y={s.ptC1M.y} p={s.pC1} boyut={boyut * 1.1} />
        <CarpismaPatlamasi x={s.ptM2.x} y={s.ptM2.y} p={s.pM2} boyut={boyut} />
        <CarpismaPatlamasi x={s.ptC2Y.x} y={s.ptC2Y.y} p={s.pC2} boyut={boyut * 1.2} />
        <CarpismaPatlamasi x={s.ptC2M.x} y={s.ptC2M.y} p={s.pC2} boyut={boyut * 1.2} />
      </Animated.View>

      <Animated.View style={[mutlak, { backgroundColor: '#ffe6ec', opacity: s.flas }]} />
    </Animated.View>
  );
}
