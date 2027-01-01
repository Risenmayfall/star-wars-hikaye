import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FederasyonKruvazoru, NabooGezegeni } from './NabooMekan';
import { KraliyetGemisi } from './NabooGemisi';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { cikis, dogru, lerp, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 7600; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const HASAR = 3150; // geminin yandan isabet aldığı an
const KACIS = 4450; // hiperuzaya atlayıp kaçtığı an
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

const sarsinti = (ms: number) => (ms >= HASAR && ms < HASAR + 480 ? 1 - (ms - HASAR) / 480 : 0);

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

  const planetBoy = genis ? Math.min(aw * 0.62, H * 0.48, 340) : Math.min(aw * 0.68, H * 0.36, 260);
  const planetX = ax0 + aw * 0.72;
  const planetY = H * 0.76;

  const fedW = genis ? Math.min(aw * 0.44, 230) : Math.min(aw * 0.48, 190);
  const fedH = (fedW * 110) / 220;
  const fed1X = ax0 + aw * 0.38;
  const fed1Y = H * 0.34;
  const fed2X = ax0 + aw * 0.78;
  const fed2Y = H * 0.28;

  const shipW = genis ? Math.min(aw * 0.3, 165) : Math.min(aw * 0.36, 138);
  const shipH = (shipW * 76) / 180;

  // Kraliyet gemisinin yolu: Naboo'dan çıkıp ablukayı yarar, isabet alır ve sağa hiperuzaya kaçar
  const shipKf = [
    { ms: 900, x: ax0 + aw * 0.22, y: H * 0.68, s: 0.7, r: -16, e: dogru },
    { ms: 2150, x: ax0 + aw * 0.44, y: H * 0.54, s: 0.96, r: -10, e: yumusat },
    { ms: HASAR, x: ax0 + aw * 0.58, y: H * 0.48, s: 1.02, r: -4, e: yumusat },
    { ms: KACIS, x: ax0 + aw * 0.7, y: H * 0.44, s: 1.04, r: -12, e: yumusat },
    { ms: 5050, x: W + shipW * 1.4, y: H * 0.36, s: 1.25, r: -10, e: dogru },
  ];

  // Federasyon gemilerinden atılan kırmızı lazer atışları
  const lazerler = [0, 1, 2, 3].map((i) => {
    const t0 = 1950 + i * 480;
    const basX = i % 2 === 0 ? fed1X : fed2X;
    const basY = (i % 2 === 0 ? fed1Y : fed2Y) + fedH * 0.16;
    const hedefX = ax0 + aw * (0.4 + i * 0.08);
    const hedefY = H * (0.52 - i * 0.02);
    const aci = `${(Math.atan2(hedefY - basY, hedefX - basX) * 180) / Math.PI}deg`;
    return {
      aci,
      x: ornek((ms) => lerp(basX, hedefX, sik((ms - t0) / 360))),
      y: ornek((ms) => lerp(basY, hedefY, sik((ms - t0) / 360))),
      op: ornek((ms) => (ms < t0 ? 0 : ms < t0 + 360 ? 1 : 0)),
    };
  });

  // Hiperuzay kaçış çizgisi
  const izOp = ornek((ms) => (ms < KACIS ? 0 : ms < KACIS + 220 ? (ms - KACIS) / 220 : sik(1 - (ms - KACIS - 220) / 480)));
  const izSc = ornek((ms) => (ms < KACIS ? 0.1 : lerp(0.1, 2.2, cikis(sik((ms - KACIS) / 450)))));

  const yildizlar = Array.from({ length: 24 }, (_, i) => ({
    x: ax0 + aw * rnd(i, 11),
    y: H * (0.06 + rnd(i, 12) * 0.8),
    boy: 1.4 + rnd(i, 13) * 2.2,
    op: 0.35 + rnd(i, 14) * 0.55,
  }));

  return {
    ax0, aw, planetBoy, planetX, planetY, fedW, fedH, fed1X, fed1Y, fed2X, fed2Y, shipW, shipH,
    yildizlar, lazerler, izOp, izSc,
    zarf: ornek((ms) => trap(ms, 0, 880, SON, D)),
    fed1YAnim: ornek((ms) => fed1Y + Math.sin(ms / 900) * 5),
    fed2YAnim: ornek((ms) => fed2Y + Math.cos(ms / 820) * 6),
    ship: {
      x: ornek((ms) => yolBul(shipKf, ms).x),
      y: ornek((ms) => yolBul(shipKf, ms).y),
      s: ornek((ms) => yolBul(shipKf, ms).s),
      r: ornekAci((ms) => yolBul(shipKf, ms).r),
      op: ornek((ms) => trap(ms, 880, 1150, 4850, 5050)),
    },
    pHasar: ornek((ms) => sik((ms - HASAR) / 900)),
    hasarX: ax0 + aw * 0.56,
    hasarY: H * 0.49,
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 9 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 7 * sarsinti(ms)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function NabooKusatmasiAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(3300 / D); // durağan kare: Kraliyet gemisi ablukadan geçiyor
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
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(14,32,52,0)', 'rgba(20,44,68,0.34)', 'rgba(6,12,24,0.5)']}
          start={{ x: 0.35, y: 0 }}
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
                position: 'absolute',
                left: y.x,
                top: y.y,
                width: y.boy,
                height: y.boy,
                borderRadius: y.boy / 2,
                backgroundColor: '#e6f0ff',
                opacity: y.op,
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

        {/* Ticaret Federasyonu abluka gemileri */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.fed1X - s.fedW / 2,
            top: -s.fedH / 2,
            width: s.fedW,
            height: s.fedH,
            opacity: s.zarf,
            transform: [{ translateY: s.fed1YAnim }],
          }}
        >
          <FederasyonKruvazoru w={s.fedW} h={s.fedH} />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: s.fed2X - (s.fedW * 0.72) / 2,
            top: -(s.fedH * 0.72) / 2,
            width: s.fedW * 0.72,
            height: s.fedH * 0.72,
            opacity: Animated.multiply(s.zarf, 0.85),
            transform: [{ translateY: s.fed2YAnim }],
          }}
        >
          <FederasyonKruvazoru w={s.fedW * 0.72} h={s.fedH * 0.72} />
        </Animated.View>

        {/* Federasyon lazer atışları */}
        {s.lazerler.map((l, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -24, top: -2, width: 48, height: 4, opacity: l.op,
              transform: [{ translateX: l.x }, { translateY: l.y }, { rotate: l.aci }],
            }}
          >
            <Svg width={48} height={4}>
              <Defs>
                <SvgGradyan id={`nb-laz-${i}`} x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#ff2a3d" stopOpacity="0" />
                  <Stop offset="0.55" stopColor="#ff4d5e" stopOpacity="0.95" />
                  <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                </SvgGradyan>
              </Defs>
              <Rect x={0} y={0} width={48} height={4} rx={2} fill={`url(#nb-laz-${i})`} />
            </Svg>
          </Animated.View>
        ))}

        {/* hiperuzay kaçış izi */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.ax0 + s.aw * 0.62,
            top: H * 0.42 - 3,
            width: s.aw * 0.48,
            height: 6,
            borderRadius: 3,
            backgroundColor: '#a8e6ff',
            opacity: s.izOp,
            transform: [{ rotate: '-10deg' }, { scaleX: s.izSc }],
          }}
        />

        {/* Kraliçe Amidala'nın krom Kraliyet Gemisi */}
        <Aktor a={s.ship} w={s.shipW} h={s.shipH}>
          <KraliyetGemisi w={s.shipW} h={s.shipH} />
        </Aktor>

        {/* kalkan isabet patlaması */}
        <CarpismaPatlamasi x={s.hasarX} y={s.hasarY} p={s.pHasar} boyut={s.shipW * 0.95} />
      </Animated.View>
    </Animated.View>
  );
}
