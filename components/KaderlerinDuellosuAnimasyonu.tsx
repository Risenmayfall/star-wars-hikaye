import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EnerjiKapisiDuvari, NabooEnerjiKoridoru } from './MaulMekan';
import { CiftTarafliKilic, DarthMaulFigur, JediDuelloFigur } from './MaulKarakterleri';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { cikis, lerp, rnd, sik, trap } from './animasyonYardimcilari';

const D = 8400; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const VUR1 = 2250; // Qui-Gon ile ilk büyük çarpışma
const KAPI0 = 2850; // enerji kapıları kapanır
const KAPI1 = 4450; // enerji kapıları açılır
const VUR2 = 5700; // Obi-Wan ile son çarpışma
const SON = 7450; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

const sarsinti = (ms: number) => {
  if (ms >= VUR1 && ms < VUR1 + 420) return 0.7 * (1 - (ms - VUR1) / 420);
  if (ms >= VUR2 && ms < VUR2 + 650) return 1 - (ms - VUR2) / 650;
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

  const koridorY = genis ? H * 0.2 : H * 0.22;
  const koridorH = H * 0.72;
  const zeminY = koridorY + koridorH * (264 / 340);

  const figH = genis ? Math.min(H * 0.34, aw * 0.4, 240) : Math.min(H * 0.26, 185);
  const jediW = (figH * 180) / 220;
  const maulW = (figH * 130) / 220;
  const kilicW = figH * 1.1;
  const kilicH = (kilicW * 24) / 240;

  // Enerji kapısı x konumu (Obi-Wan ile Maul/Qui-Gon arası)
  const kapiX = ax0 + aw * 0.34;

  // Qui-Gon: başta merkezde Maul'la çarpışır, kapıdan sonra düşer
  const quigonX = (ms: number) =>
    ms < VUR1
      ? lerp(ax0 + aw * 0.28, ax0 + aw * 0.48, cikis(sik((ms - 600) / (VUR1 - 600))))
      : ax0 + aw * 0.48;
  const quigonOp = (ms: number) => (ms < 4100 ? trap(ms, 0, 700, 3900, 4100) : 0);

  // Obi-Wan: kapının arkasında bekler, açılınca Maul'a fırlar
  const obiX = (ms: number) => {
    if (ms < KAPI1) return ax0 + aw * 0.14;
    if (ms < VUR2) return lerp(ax0 + aw * 0.14, ax0 + aw * 0.56, cikis((ms - KAPI1) / (VUR2 - KAPI1)));
    return ax0 + aw * 0.56;
  };

  // Darth Maul: sağdan saldırır, VUR2 sonrası yenilip geri savrulur
  const maulX = (ms: number) => {
    if (ms < VUR1) return lerp(ax0 + aw * 0.78, ax0 + aw * 0.62, cikis(sik((ms - 600) / (VUR1 - 600))));
    if (ms < VUR2) return ax0 + aw * 0.64 + Math.sin(ms / 340) * 6;
    return lerp(ax0 + aw * 0.64, W + maulW * 0.8, cikis(sik((ms - VUR2) / 900)));
  };
  const maulY = (ms: number) => {
    if (ms < VUR2) return zeminY - figH * (210 / 220);
    return zeminY - figH * (210 / 220) + sik((ms - VUR2) / 900) * H * 0.22;
  };

  return {
    ax0, aw, koridorY, koridorH, zeminY, figH, jediW, maulW, kilicW, kilicH, kapiX,
    zarf: ornek((ms) => trap(ms, 0, 750, SON, D)),
    kapiOp: ornek((ms) => trap(ms, KAPI0, KAPI0 + 220, KAPI1 - 180, KAPI1)),
    quigonX: ornek(quigonX),
    quigonOp: ornek(quigonOp),
    obiX: ornek(obiX),
    maulX: ornek(maulX),
    maulY: ornek(maulY),
    maulOp: ornek((ms) => (ms < VUR2 + 820 ? trap(ms, 0, 700, VUR2 + 450, VUR2 + 820) : 0)),
    // Maul'un çift taraflı kırmızı kılıcının dönüşü
    kilicRot: ornekAci((ms) => (ms < VUR2 ? Math.sin(ms / 180) * 28 - 18 : 110)),
    p1: ornek((ms) => sik((ms - VUR1) / 800)),
    p2: ornek((ms) => sik((ms - VUR2) / 950)),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 51) - 0.5) * 2 * 10 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 52) - 0.5) * 2 * 7 * sarsinti(ms)),
    flas: ornek((ms) => {
      const f1 = ms >= VUR1 && ms < VUR1 + 180 ? 0.22 : 0;
      const f2 = ms >= VUR2 && ms < VUR2 + 240 ? 0.34 : 0;
      return Math.max(f1, f2);
    }),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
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
      t.setValue(2350 / D); // durağan kare: Qui-Gon ve Maul çarpışıyor, Obi-Wan arkada
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const figTop = s.zeminY - s.figH * (210 / 220);

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(44,12,24,0)', 'rgba(38,14,26,0.4)', 'rgba(10,8,16,0.7)']}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* Naboo plazma koridoru */}
        <Animated.View
          style={{
            position: 'absolute', left: s.ax0, top: s.koridorY, width: s.aw, height: s.koridorH,
            opacity: s.zarf,
          }}
        >
          <NabooEnerjiKoridoru w={s.aw} h={s.koridorH} />
        </Animated.View>

        {/* Obi-Wan Kenobi (mavi ışın kılıcı) */}
        <Animated.View
          style={{
            position: 'absolute', left: -s.jediW * 0.35, top: figTop, width: s.jediW, height: s.figH,
            opacity: s.zarf,
            transform: [{ translateX: s.obiX }],
          }}
        >
          <JediDuelloFigur w={s.jediW} h={s.figH} tur="obiwan" />
        </Animated.View>

        {/* kırmızı enerji kapıları */}
        <Animated.View
          style={{
            position: 'absolute', left: s.kapiX - 14, top: s.koridorY + 12, width: 28, height: s.koridorH * 0.78,
            opacity: s.kapiOp,
          }}
        >
          <EnerjiKapisiDuvari h={s.koridorH * 0.78} />
        </Animated.View>

        {/* Qui-Gon Jinn (yeşil ışın kılıcı) */}
        <Animated.View
          style={{
            position: 'absolute', left: -s.jediW * 0.35, top: figTop, width: s.jediW, height: s.figH,
            opacity: s.quigonOp,
            transform: [{ translateX: s.quigonX }],
          }}
        >
          <JediDuelloFigur w={s.jediW} h={s.figH} tur="quigon" />
        </Animated.View>

        {/* Darth Maul ve çift taraflı kırmızı kılıcı */}
        <Animated.View
          style={{
            position: 'absolute', left: -s.maulW / 2, top: 0, width: s.maulW, height: s.figH,
            opacity: s.maulOp,
            transform: [{ translateX: s.maulX }, { translateY: s.maulY }],
          }}
        >
          <DarthMaulFigur w={s.maulW} h={s.figH} />
          <Animated.View
            style={{
              position: 'absolute',
              left: s.maulW * 0.24 - s.kilicW / 2,
              top: s.figH * 0.44 - s.kilicH / 2,
              width: s.kilicW,
              height: s.kilicH,
              transform: [{ rotate: s.kilicRot }],
            }}
          >
            <CiftTarafliKilic w={s.kilicW} h={s.kilicH} />
          </Animated.View>
        </Animated.View>

        {/* ışın kılıcı çarpışma kıvılcımları */}
        <CarpismaPatlamasi x={s.ax0 + s.aw * 0.56} y={s.zeminY - s.figH * 0.56} p={s.p1} boyut={s.figH * 0.95} />
        <CarpismaPatlamasi x={s.ax0 + s.aw * 0.62} y={s.zeminY - s.figH * 0.58} p={s.p2} boyut={s.figH * 1.25} />
      </Animated.View>

      {/* çarpışma anı flaşı */}
      <Animated.View style={[mutlak, { backgroundColor: '#ffe0e6', opacity: s.flas }]} />
    </Animated.View>
  );
}
