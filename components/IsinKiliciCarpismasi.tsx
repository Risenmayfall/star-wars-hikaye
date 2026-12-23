import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Bicak, Sap } from './Kilic';
import CarpismaPatlamasi from './CarpismaPatlamasi';

const D = 4400; // toplam süre (ms)
const CARPISMA = [1000, 2700]; // iki çarpışmanın zamanı (ms)

const MAVI = { renk: '#2f7bff', acik: '#cfe4ff' };
const KIRMIZI = { renk: '#ff2a3d', acik: '#ffd9d9' };

// Kılıçların arkasında kalan ışık izleri: g = zaman gecikmesi (0..1), o = görünürlük
const IZ = [
  { g: 0.007, o: 0.5 }, { g: 0.014, o: 0.4 }, { g: 0.021, o: 0.3 },
  { g: 0.028, o: 0.22 }, { g: 0.036, o: 0.14 }, { g: 0.045, o: 0.08 },
];

const lin = (k: number) => k;
const hizlan = (k: number) => k * k * k;
const yavasla = (k: number) => 1 - Math.pow(1 - k, 3);
const yumusat = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const derece = (dy: number, dx: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

type Anahtar = { ms: number; v: number; e?: (k: number) => number };

// Anahtar karelerden, yumuşatma eğrili bir interpolate ayarı üretir
function egri(anahtarlar: Anahtar[]) {
  const girdi: number[] = [];
  const cikti: number[] = [];
  anahtarlar.forEach((a, i) => {
    if (i === 0) { girdi.push(a.ms / D); cikti.push(a.v); return; }
    const o = anahtarlar[i - 1];
    const e = a.e ?? lin;
    for (let k = 1; k <= 8; k++) {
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

// Mavi kılıcın hareketi; kırmızı, ekranın ortasına göre aynalanır
function pozlar(W: number, H: number, ayna: boolean, d: number): Poz[] {
  const c1 = { x: W * 0.5, y: H * 0.4 };
  const c2 = { x: W * 0.5, y: H * 0.58 };
  const p1 = { x: W * 0.2, y: H * 0.9 }; // 1. vuruş kabza konumu (alttan)
  const p2 = { x: W * 0.06, y: H * 0.8 }; // 2. vuruş kabza konumu (yandan)
  const a1 = derece(c1.y - p1.y, c1.x - p1.x);
  const a2 = derece(c2.y - p2.y, c2.x - p2.x);

  const mavi: Poz[] = [
    { ms: 0, x: W * 0.1, y: H * 1.04, aci: a1 - 95, e: lin },
    { ms: CARPISMA[0], x: p1.x, y: p1.y, aci: a1, e: hizlan },
    { ms: 1450 + d, x: p1.x - W * 0.03, y: p1.y + H * 0.03, aci: a1 - 14, e: yavasla },
    { ms: 1950 + d, x: p2.x - W * 0.04, y: p2.y + H * 0.03, aci: -112, e: yumusat },
    { ms: CARPISMA[1], x: p2.x, y: p2.y, aci: a2, e: hizlan },
    { ms: 3100, x: p2.x - W * 0.02, y: p2.y + H * 0.01, aci: a2 - 10, e: yavasla },
    { ms: 4200, x: p2.x - W * 0.12, y: p2.y + H * 0.06, aci: a2 - 30, e: yumusat },
  ];
  return ayna ? mavi.map((p) => ({ ...p, x: W - p.x, aci: -180 - p.aci })) : mavi;
}

function kurSahne(W: number, H: number, t: Animated.Value) {
  const BH = Math.max(40, Math.min(76, Math.min(W, H) * 0.085)); // ışın kalınlığı
  const d1 = Math.hypot(W * 0.3, H * 0.5);
  const d2 = Math.hypot(W * 0.44, H * 0.22);
  const L = Math.max(d1, d2) * 1.35; // ekranı kaplayan kılıç uzunluğu

  const hazirla = (pz: Poz[]) => {
    const kx = egri(pz.map((p) => ({ ms: p.ms, v: p.x, e: p.e })));
    const ky = egri(pz.map((p) => ({ ms: p.ms, v: p.y, e: p.e })));
    const ka = egri(pz.map((p) => ({ ms: p.ms, v: p.aci, e: p.e })));
    return (gecikme: number) => {
      const tt: any = gecikme ? Animated.subtract(t, gecikme) : t;
      return { x: uygula(tt, kx), y: uygula(tt, ky), aci: uygula(tt, ka, true) };
    };
  };
  const mavi = hazirla(pozlar(W, H, false, 0));
  const kirmizi = hazirla(pozlar(W, H, true, 40));

  const sallanti = (genlik: number, ters: boolean) => {
    const ofs: [number, number][] = [[0, 0], [25, 1], [55, -0.9], [90, 0.65], [125, -0.4], [170, 0]];
    const a: Anahtar[] = [{ ms: 0, v: 0 }];
    CARPISMA.forEach((c) => ofs.forEach(([o, v]) => a.push({ ms: c + o, v: (ters ? -v : v) * genlik })));
    a.push({ ms: D, v: 0 });
    return egri(a);
  };
  const flas = (() => {
    const a: Anahtar[] = [{ ms: 0, v: 0 }];
    CARPISMA.forEach((c) => {
      a.push({ ms: c - 1, v: 0 });
      a.push({ ms: c + 20, v: 0.26, e: yavasla });
      a.push({ ms: c + 160, v: 0, e: yavasla });
    });
    a.push({ ms: D, v: 0 });
    return egri(a);
  })();
  const patlama = (c: number) =>
    t.interpolate({ inputRange: [c / D, (c + 950) / D], outputRange: [0, 1], extrapolate: 'clamp' });

  return {
    BH, L,
    c1: { x: W * 0.5, y: H * 0.4 },
    c2: { x: W * 0.5, y: H * 0.58 },
    maviAna: mavi(0),
    kirmiziAna: kirmizi(0),
    maviIz: IZ.map((z) => mavi(z.g)),
    kirmiziIz: IZ.map((z) => kirmizi(z.g)),
    p1: patlama(CARPISMA[0]),
    p2: patlama(CARPISMA[1]),
    sx: uygula(t, sallanti(9, false)),
    sy: uygula(t, sallanti(6, true)),
    flas: uygula(t, flas),
    sonuk: t.interpolate({ inputRange: [0, 3500 / D, 1], outputRange: [1, 1, 0] }),
  };
}

// Kabzası olan noktada duran, boyutsuz bir kap: dönme ekseni tam kabza olur
const kok = (p: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: p.x }, { translateY: p.y }, { rotate: p.aci }],
});

type KilicProps = { poz: any; iz: any[]; L: number; BH: number; tur: typeof MAVI; kimlik: string; koyu: boolean };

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

const NATIVE = Platform.OS !== 'web';

export default function IsinKiliciCarpismasi({ aktif }: { aktif: boolean }) {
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
    Animated.timing(gorun, { toValue: 1, duration: 220, useNativeDriver: NATIVE }).start();
    if (azalt) {
      t.setValue(CARPISMA[0] / D); // hareket istemeyen kullanıcıya durağan kare
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const boyut = Math.min(W, H) * 0.9;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* iki taraftan gelen renkli ortam ışığı */}
      <LinearGradient
        colors={['rgba(47,123,255,0.24)', 'rgba(47,123,255,0)']}
        start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
        style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '55%' }}
      />
      <LinearGradient
        colors={['rgba(255,42,61,0)', 'rgba(255,42,61,0.24)']}
        start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
        style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55%' }}
      />

      {/* çarpışmalarda hafif ekran sarsıntısı */}
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX: s.sx }, { translateY: s.sy }] }]}>
        <IzlerVeKilit iz={s.maviIz} L={s.L} BH={s.BH} tur={MAVI} kimlik="mavi" />
        <IzlerVeKilit iz={s.kirmiziIz} L={s.L} BH={s.BH} tur={KIRMIZI} kimlik="kirmizi" />
        <AnaKilic poz={s.maviAna} L={s.L} BH={s.BH} tur={MAVI} kimlik="mavi" koyu={false} />
        <AnaKilic poz={s.kirmiziAna} L={s.L} BH={s.BH} tur={KIRMIZI} kimlik="kirmizi" koyu />
        <CarpismaPatlamasi x={s.c1.x} y={s.c1.y} p={s.p1} boyut={boyut} />
        <CarpismaPatlamasi x={s.c2.x} y={s.c2.y} p={s.p2} boyut={boyut} />
      </Animated.View>

      {/* çarpışma anında ekran kısa süre parlar */}
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: '#cfe0ff', opacity: s.flas }]}
      />
    </Animated.View>
  );
}