import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { TatooineGunesler, TatooineKanyon } from './PodYarisiMekan';
import { PodRacer } from './PodYarisiAraclari';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { dogru, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 7600; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const SURTME = 3150; // iki podun yan yana gelip kıvılcım çıkardığı an
const SON = 6650; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

type AktorProps = { a: any; w: number; h: number; children: ReactNode };

function Aktor({ a, w, h, children }: AktorProps) {
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: a.op,
        transform: [{ translateX: a.x }, { translateY: a.y }, { rotate: a.r }, { scale: a.s }],
      }}
    >
      <View style={{ position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h }}>{children}</View>
    </Animated.View>
  );
}

const sarsinti = (ms: number) => (ms >= SURTME && ms < SURTME + 420 ? 1 - (ms - SURTME) / 420 : 0);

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

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne sağdaki açık alana yerleşir
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;

  const podW = genis ? Math.min(aw * 0.36, 210) : Math.min(aw * 0.44, 180);
  const podH = (podW * 86) / 220;

  // Sebulba önde başlar, Anakin yan yana gelip virajda onu geçer ve yarışı kazanır
  const sebulbaKf = [
    { ms: 500, x: ax0 - podW * 0.7, y: H * 0.56, s: 0.94, r: 0, e: dogru },
    { ms: 1850, x: ax0 + aw * 0.44, y: H * 0.52, s: 1, r: -2, e: yumusat },
    { ms: SURTME, x: ax0 + aw * 0.5, y: H * 0.5, s: 1.02, r: 2, e: yumusat },
    { ms: 4650, x: ax0 + aw * 0.54, y: H * 0.55, s: 0.98, r: -2, e: yumusat },
    { ms: 5950, x: W + podW * 0.9, y: H * 0.56, s: 0.96, r: 0, e: dogru },
  ];

  const anakinKf = [
    { ms: 850, x: ax0 - podW * 0.9, y: H * 0.65, s: 0.94, r: 0, e: dogru },
    { ms: 2250, x: ax0 + aw * 0.34, y: H * 0.62, s: 1, r: -3, e: yumusat },
    { ms: SURTME, x: ax0 + aw * 0.46, y: H * 0.58, s: 1.04, r: -4, e: yumusat },
    { ms: 4450, x: ax0 + aw * 0.74, y: H * 0.52, s: 1.08, r: -2, e: yumusat },
    { ms: 5400, x: W + podW * 1.1, y: H * 0.48, s: 1.08, r: -1, e: dogru },
  ];

  // Hız çizgileri ve kum tozları
  const cizgiler = Array.from({ length: 14 }, (_, i) => ({
    y: H * (0.42 + rnd(i, 31) * 0.36),
    boy: aw * (0.12 + rnd(i, 32) * 0.22),
    hiz: 0.35 + rnd(i, 33) * 0.35,
    bas: rnd(i, 34),
    renk: i % 3 === 0 ? '#ffe6b3' : '#f2c185',
  }));

  return {
    ax0, aw, podW, podH,
    zarf: ornek((ms) => trap(ms, 0, 720, SON, D)),
    uzakX: ornek((ms) => -aw * 0.32 * (ms / D)),
    yakinX: ornek((ms) => -aw * 0.78 * (ms / D)),
    hizOp: ornek((ms) => trap(ms, 400, 950, 5200, 6200)),
    cizgiler: cizgiler.map((c) => ({
      ...c,
      tx: ornek((ms) => {
        const f = ((ms * c.hiz) / 260 + c.bas) % 1;
        return ax0 + aw * (1.15 - f * 1.45);
      }),
    })),
    sebulba: {
      x: ornek((ms) => yolBul(sebulbaKf, ms).x),
      y: ornek((ms) => yolBul(sebulbaKf, ms).y),
      s: ornek((ms) => yolBul(sebulbaKf, ms).s),
      r: ornekAci((ms) => yolBul(sebulbaKf, ms).r),
      op: ornek((ms) => trap(ms, 480, 680, 5750, 5950)),
    },
    anakin: {
      x: ornek((ms) => yolBul(anakinKf, ms).x),
      y: ornek((ms) => yolBul(anakinKf, ms).y),
      s: ornek((ms) => yolBul(anakinKf, ms).s),
      r: ornekAci((ms) => yolBul(anakinKf, ms).r),
      op: ornek((ms) => trap(ms, 820, 1020, 5200, 5400)),
    },
    pSurtme: ornek((ms) => sik((ms - SURTME) / 650)),
    surtmeX: ax0 + aw * 0.48,
    surtmeY: H * 0.54,
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 8 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 6 * sarsinti(ms)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function PodYarisiAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(4400 / D); // durağan kare: Anakin Sebulba'yı geçiyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* sıcak Tatooine gün batımı */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(255,160,70,0)', 'rgba(180,96,42,0.28)', 'rgba(64,30,14,0.52)']}
          start={{ x: 0.35, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* ufuktaki çift güneş */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.ax0 + s.aw * 0.42,
            top: H * 0.22,
            width: 220,
            height: 120,
            opacity: Animated.multiply(s.zarf, 0.72),
          }}
        >
          <TatooineGunesler w={220} h={120} />
        </Animated.View>

        {/* uzak kanyon kayalıkları */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.ax0,
            top: H * 0.28,
            width: s.aw * 2,
            height: H * 0.72,
            opacity: Animated.multiply(s.zarf, 0.65),
            transform: [{ translateX: s.uzakX }],
          }}
        >
          <TatooineKanyon genislik={s.aw * 2} yukseklik={H * 0.72} renkUst="#99582e" renkAlt="#2e180c" tohum={17} />
        </Animated.View>

        {/* yakın çöl tabanı / kayalıklar */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.ax0,
            top: H * 0.56,
            width: s.aw * 2.2,
            height: H * 0.44,
            opacity: Animated.multiply(s.zarf, 0.85),
            transform: [{ translateX: s.yakinX }],
          }}
        >
          <TatooineKanyon genislik={s.aw * 2.2} yukseklik={H * 0.44} renkUst="#6e3c1f" renkAlt="#1f1008" tohum={33} />
        </Animated.View>

        {/* hız ve kum tozu çizgileri */}
        <Animated.View style={[mutlak, { opacity: s.hizOp }]}>
          {s.cizgiler.map((c, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: c.y,
                width: c.boy,
                height: 2,
                borderRadius: 1,
                backgroundColor: c.renk,
                opacity: 0.3,
                transform: [{ translateX: c.tx }],
              }}
            />
          ))}
        </Animated.View>

        {/* Sebulba ve Anakin */}
        <Aktor a={s.sebulba} w={s.podW} h={s.podH}>
          <PodRacer w={s.podW} h={s.podH} tur="sebulba" />
        </Aktor>
        <Aktor a={s.anakin} w={s.podW} h={s.podH}>
          <PodRacer w={s.podW} h={s.podH} tur="anakin" />
        </Aktor>

        {/* sürtme kıvılcımı */}
        <CarpismaPatlamasi x={s.surtmeX} y={s.surtmeY} p={s.pSurtme} boyut={s.podW * 0.7} />
      </Animated.View>
    </Animated.View>
  );
}
