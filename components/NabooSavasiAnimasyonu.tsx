import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FederasyonKruvazoru, NabooGezegeni } from './NabooMekan';
import { NabooN1Savasci } from './NabooSavasiAraclari';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { cikis, dogru, lerp, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 8000; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const VUR1 = 2900; // reaktör ilk isabet
const PATLA = 3650; // kontrol gemisinin büyük patlaması
const SON = 7000; // sönüş başlar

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

const sarsinti = (ms: number) => {
  if (ms >= VUR1 && ms < PATLA) return 0.35;
  if (ms >= PATLA && ms < PATLA + 950) return 1 - (ms - PATLA) / 950;
  return 0;
};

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

  const planetBoy = genis ? Math.min(aw * 0.62, H * 0.46, 330) : Math.min(aw * 0.68, H * 0.36, 250);
  const planetX = ax0 + aw * 0.3;
  const planetY = H * 0.8;

  const fedW = genis ? Math.min(aw * 0.56, 290) : Math.min(aw * 0.62, 230);
  const fedH = (fedW * 110) / 220;
  const fedX = ax0 + aw * 0.68;
  const fedY = H * 0.38;

  const n1W = genis ? Math.min(aw * 0.3, 175) : Math.min(aw * 0.36, 145);
  const n1H = (n1W * 96) / 220;

  // Anakin'in N-1 yıldız savaşçısı: saldırı yapar, torpidoyu bırakıp zafer dönüşüyle çıkar
  const anakinKf = [
    { ms: 850, x: ax0 - n1W * 0.6, y: H * 0.54, s: 0.9, r: -14, e: dogru },
    { ms: 2400, x: ax0 + aw * 0.42, y: H * 0.43, s: 1.04, r: -8, e: yumusat },
    { ms: 3450, x: ax0 + aw * 0.58, y: H * 0.3, s: 0.98, r: -24, e: yumusat },
    { ms: 5400, x: W + n1W * 1.1, y: H * 0.16, s: 0.84, r: -18, e: dogru },
  ];

  // Kanat adamı N-1
  const escortKf = [
    { ms: 1200, x: ax0 - n1W * 0.7, y: H * 0.62, s: 0.76, r: -16, e: dogru },
    { ms: 3100, x: ax0 + aw * 0.5, y: H * 0.52, s: 0.8, r: -10, e: yumusat },
    { ms: 5600, x: W + n1W, y: H * 0.32, s: 0.7, r: -14, e: dogru },
  ];

  // Yeşil proton torpidoları (Anakin -> kontrol gemisinin çekirdeği)
  const torpidolar = [0, 1].map((i) => {
    const t0 = 2420 + i * 240;
    const basX = ax0 + aw * 0.44;
    const basY = H * (0.43 - i * 0.02);
    const aci = `${(Math.atan2(fedY - basY, fedX - basX) * 180) / Math.PI}deg`;
    return {
      aci,
      x: ornek((ms) => lerp(basX, fedX, sik((ms - t0) / 360))),
      y: ornek((ms) => lerp(basY, fedY, sik((ms - t0) / 360))),
      op: ornek((ms) => (ms < t0 ? 0 : ms < t0 + 360 ? 1 : 0)),
    };
  });

  // Patlamadan saçılan kıvılcım ve enkaz parçaları
  const pPat = ornek((ms) => sik((ms - PATLA) / 1700));
  const enkazlar = Array.from({ length: 18 }, (_, i) => {
    const a = rnd(i, 71) * Math.PI * 2;
    const m = fedW * (0.45 + rnd(i, 72) * 0.9);
    return {
      boy: 3 + rnd(i, 73) * 6,
      renk: i % 3 === 0 ? '#fff5cc' : i % 3 === 1 ? '#ffae4d' : '#ff552a',
      tx: pPat.interpolate({ inputRange: [0, 1], outputRange: [fedX, fedX + Math.cos(a) * m] }),
      ty: pPat.interpolate({ inputRange: [0, 1], outputRange: [fedY, fedY + Math.sin(a) * m] }),
    };
  });

  const yildizlar = Array.from({ length: 24 }, (_, i) => ({
    x: ax0 + aw * rnd(i, 11),
    y: H * (0.06 + rnd(i, 12) * 0.8),
    boy: 1.4 + rnd(i, 13) * 2.2,
    op: 0.35 + rnd(i, 14) * 0.55,
  }));

  return {
    ax0, aw, planetBoy, planetX, planetY, fedW, fedH, fedX, fedY, n1W, n1H,
    yildizlar, torpidolar, enkazlar, pPat,
    zarf: ornek((ms) => trap(ms, 0, 820, SON, D)),
    fedOp: ornek((ms) => (ms < PATLA + 400 ? trap(ms, 0, 750, PATLA, PATLA + 400) : 0)),
    fedSc: ornek((ms) => (ms < PATLA ? 1 : lerp(1, 1.18, cikis(sik((ms - PATLA) / 400))))),
    anakin: {
      x: ornek((ms) => yolBul(anakinKf, ms).x),
      y: ornek((ms) => yolBul(anakinKf, ms).y),
      s: ornek((ms) => yolBul(anakinKf, ms).s),
      r: ornekAci((ms) => yolBul(anakinKf, ms).r),
      op: ornek((ms) => trap(ms, 820, 1080, 5150, 5400)),
    },
    escort: {
      x: ornek((ms) => yolBul(escortKf, ms).x),
      y: ornek((ms) => yolBul(escortKf, ms).y),
      s: ornek((ms) => yolBul(escortKf, ms).s),
      r: ornekAci((ms) => yolBul(escortKf, ms).r),
      op: ornek((ms) => trap(ms, 1180, 1420, 5350, 5600)),
    },
    pVur1: ornek((ms) => sik((ms - VUR1) / 850)),
    halkaSc: ornek((ms) => (ms < PATLA ? 0.2 : lerp(0.2, 3.2, cikis(sik((ms - PATLA) / 1400))))),
    halkaOp: ornek((ms) => (ms < PATLA ? 0 : ms < PATLA + 180 ? (ms - PATLA) / 180 : sik(1 - (ms - PATLA - 180) / 1220))),
    enkazOp: ornek((ms) => (ms < PATLA ? 0 : sik(1 - (ms - PATLA) / 1600))),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 13 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 9 * sarsinti(ms)),
    flas: ornek((ms) =>
      ms < PATLA ? 0 : ms < PATLA + 65 ? (0.72 * (ms - PATLA)) / 65 : ms < PATLA + 800 ? 0.72 * (1 - (ms - PATLA - 65) / 735) : 0
    ),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function NabooSavasiAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(3900 / D); // durağan kare: patlayan kontrol gemisi ve kaçan N-1
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const halkaBoy = s.fedW * 0.85;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(16,42,32,0)', 'rgba(18,48,38,0.34)', 'rgba(6,14,18,0.58)']}
          start={{ x: 0.32, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* yıldızlar */}
        <Animated.View style={[mutlak, { opacity: s.zarf }]}>
          {s.yildizlar.map((y, i) => (
            <View
              key={i}
              style={{
                position: 'absolute', left: y.x, top: y.y, width: y.boy, height: y.boy,
                borderRadius: y.boy / 2, backgroundColor: '#e6f2ff', opacity: y.op,
              }}
            />
          ))}
        </Animated.View>

        {/* Naboo gezegeni */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.planetX - s.planetBoy / 2,
            top: s.planetY - s.planetBoy / 2,
            width: s.planetBoy,
            height: s.planetBoy,
            opacity: s.zarf,
          }}
        >
          <NabooGezegeni boyut={s.planetBoy} />
        </Animated.View>

        {/* Droid kontrol gemisi */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.fedX - s.fedW / 2,
            top: s.fedY - s.fedH / 2,
            width: s.fedW,
            height: s.fedH,
            opacity: s.fedOp,
            transform: [{ scale: s.fedSc }],
          }}
        >
          <FederasyonKruvazoru w={s.fedW} h={s.fedH} />
        </Animated.View>

        {/* yeşil proton torpidoları */}
        {s.torpidolar.map((l, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -24, top: -3, width: 48, height: 6, opacity: l.op,
              transform: [{ translateX: l.x }, { translateY: l.y }, { rotate: l.aci }],
            }}
          >
            <Svg width={48} height={6}>
              <Defs>
                <SvgGradyan id={`ns-torp-${i}`} x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#2aff7a" stopOpacity="0" />
                  <Stop offset="0.55" stopColor="#75ffa8" stopOpacity="0.95" />
                  <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                </SvgGradyan>
              </Defs>
              <Rect x={0} y={0} width={48} height={6} rx={3} fill={`url(#ns-torp-${i})`} />
            </Svg>
          </Animated.View>
        ))}

        {/* N-1 Naboo yıldız savaşçıları */}
        <Aktor a={s.escort} w={s.n1W} h={s.n1H}>
          <NabooN1Savasci w={s.n1W} h={s.n1H} />
        </Aktor>
        <Aktor a={s.anakin} w={s.n1W} h={s.n1H}>
          <NabooN1Savasci w={s.n1W} h={s.n1H} />
        </Aktor>

        {/* ilk isabet ve büyük zincirleme patlama */}
        <CarpismaPatlamasi x={s.fedX} y={s.fedY} p={s.pVur1} boyut={s.fedW * 0.72} />
        <CarpismaPatlamasi x={s.fedX} y={s.fedY} p={s.pPat} boyut={s.fedW * 2.1} />

        {/* şok halkası */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.fedX - halkaBoy / 2,
            top: s.fedY - halkaBoy / 2,
            width: halkaBoy,
            height: halkaBoy,
            borderRadius: halkaBoy / 2,
            borderWidth: 3,
            borderColor: '#ffe3a8',
            opacity: s.halkaOp,
            transform: [{ scale: s.halkaSc }],
          }}
        />

        {/* saçılan enkaz kıvılcımları */}
        {s.enkazlar.map((e, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -e.boy / 2, top: -e.boy / 2, width: e.boy, height: e.boy,
              borderRadius: e.boy / 2, backgroundColor: e.renk, opacity: s.enkazOp,
              transform: [{ translateX: e.tx }, { translateY: e.ty }],
            }}
          />
        ))}
      </Animated.View>

      {/* büyük patlama anında sıcak ekran flaşı */}
      <Animated.View style={[mutlak, { backgroundColor: '#fff2db', opacity: s.flas }]} />
    </Animated.View>
  );
}
