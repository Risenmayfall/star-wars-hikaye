import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GucYildirimi, TahtOdasiPenceresi, TahtPlatformu } from './ImparatorMekan';
import { ImparatorPalpatine, TahtLuke, TahtVader } from './ImparatorKarakterleri';
import { cikis, lerp, rnd, sik, trap } from './animasyonYardimcilari';

const D = 7600; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const SON = 6550; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

function kurSahne(W: number, H: number, t: Animated.Value) {
  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne sağdaki açık alana yerleşir
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;
  const cx = ax0 + aw * 0.54;

  const pencereBoy = genis ? Math.min(aw * 0.78, H * 0.62, 420) : Math.min(aw * 0.84, H * 0.46, 330);
  const pencereY = genis ? H * 0.42 : H * 0.34;

  const tahtW = pencereBoy * 0.66;
  const tahtH = (tahtW * 180) / 260;
  const tahtY = pencereY + pencereBoy * 0.34;

  const palpH = tahtH * 0.78;
  const palpW = (palpH * 110) / 140;

  const vaderH = genis ? Math.min(H * 0.32, 235) : Math.min(H * 0.24, 185);
  const vaderW = (vaderH * 110) / 210;
  const lukeH = vaderH * 0.86;
  const lukeW = (lukeH * 90) / 185;

  // Pencere dışına hiperuzaydan çıkan isyancı filosu siluetleri
  const gemiler = Array.from({ length: 7 }, (_, i) => {
    const t0 = 2500 + i * 110;
    const dx = (rnd(i, 21) - 0.5) * pencereBoy * 0.56;
    const dy = (rnd(i, 22) - 0.5) * pencereBoy * 0.32 - pencereBoy * 0.14;
    const boy = i < 2 ? 12 : 5 + rnd(i, 23) * 4;
    return {
      x: cx + dx,
      y: pencereY + dy,
      boy,
      isKruvazor: i < 2,
      op: ornek((ms) => trap(ms, t0, t0 + 180, SON, D)),
      sc: ornek((ms) => (ms < t0 ? 0.2 : ms < t0 + 260 ? lerp(0.2, 1, cikis((ms - t0) / 260)) : 1)),
    };
  });

  // Pencere dışında kısa uzay savaşı lazer atışları
  const lazerler = Array.from({ length: 6 }, (_, i) => {
    const t0 = 3550 + i * 360;
    const y = pencereY - pencereBoy * 0.2 + (rnd(i, 31) - 0.5) * pencereBoy * 0.34;
    const soldan = i % 2 === 0;
    return {
      y,
      renk: soldan ? '#ff4d5e' : '#4dff88',
      x: ornek((ms) =>
        soldan
          ? lerp(cx - pencereBoy * 0.28, cx + pencereBoy * 0.24, sik((ms - t0) / 280))
          : lerp(cx + pencereBoy * 0.28, cx - pencereBoy * 0.24, sik((ms - t0) / 280))
      ),
      op: ornek((ms) => (ms < t0 ? 0 : ms < t0 + 280 ? 0.9 : 0)),
    };
  });

  // Palpatine'in ellerinde kısa Güç yıldırımı çakmaları
  const yildirimOp = ornek((ms) => {
    const c1 = ms >= 4000 && ms < 4240 ? 0.95 : 0;
    const c2 = ms >= 4360 && ms < 4520 ? 0.75 : 0;
    const c3 = ms >= 4720 && ms < 5080 ? 0.9 * (0.65 + 0.35 * Math.sin(ms / 35)) : 0;
    return Math.max(c1, c2, c3);
  });

  return {
    cx, pencereBoy, pencereY, tahtW, tahtH, tahtY, palpW, palpH, vaderW, vaderH, lukeW, lukeH,
    gemiler, lazerler, yildirimOp,
    zarf: ornek((ms) => trap(ms, 0, 950, SON, D)),
    odaIsik: ornek((ms) => trap(ms, 400, 1200, SON, D) * 0.22),
    flas: ornek((ms) => {
      const f1 = ms >= 4000 && ms < 4240 ? 0.16 : 0;
      const f2 = ms >= 4720 && ms < 5080 ? 0.12 : 0;
      return Math.max(f1, f2);
    }),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
    vaderNefes: ornek((ms) => 0.55 + 0.45 * Math.sin(ms / 520)),
  };
}

export default function ImparatorAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(4600 / D); // durağan kare: filo pencerenin dışında, Palpatine tahtta
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const yildirimW = s.palpW * 2.1;
  const yildirimH = (yildirimW * 120) / 180;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* soğuk mavi-mor taht odası atmosferi */}
      <Animated.View style={[mutlak, { opacity: s.odaIsik }]}>
        <LinearGradient
          colors={['rgba(40,56,120,0)', 'rgba(54,40,112,0.55)', 'rgba(10,12,26,0.8)']}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      {/* dev yuvarlak taht odası penceresi */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.pencereBoy / 2,
          top: s.pencereY - s.pencereBoy / 2,
          width: s.pencereBoy,
          height: s.pencereBoy,
          opacity: s.zarf,
        }}
      >
        <TahtOdasiPenceresi boyut={s.pencereBoy} />
      </Animated.View>

      {/* pencere dışında beliren isyancı filosu */}
      {s.gemiler.map((g, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: g.x - g.boy / 2,
            top: g.y - (g.isKruvazor ? 2 : 1.5),
            width: g.boy,
            height: g.isKruvazor ? 4 : 3,
            borderRadius: 2,
            backgroundColor: g.isKruvazor ? '#d4e2ff' : '#ffd8a8',
            opacity: g.op,
            transform: [{ scaleX: g.sc }],
          }}
        />
      ))}

      {/* pencere dışında uzaktaki lazer atışları */}
      {s.lazerler.map((l, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute', left: 0, top: l.y - 1.5, width: 32, height: 3, opacity: l.op,
            transform: [{ translateX: l.x }],
          }}
        >
          <Svg width={32} height={3}>
            <Defs>
              <SvgGradyan id={`imp-laz-${i}`} x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={l.renk} stopOpacity="0" />
                <Stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
                <Stop offset="1" stopColor={l.renk} stopOpacity="0" />
              </SvgGradyan>
            </Defs>
            <Rect x={0} y={0} width={32} height={3} rx={1.5} fill={`url(#imp-laz-${i})`} />
          </Svg>
        </Animated.View>
      ))}

      {/* taht ve merdivenler */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.tahtW / 2,
          top: s.tahtY - s.tahtH / 2,
          width: s.tahtW,
          height: s.tahtH,
          opacity: s.zarf,
        }}
      >
        <TahtPlatformu w={s.tahtW} h={s.tahtH} />
      </Animated.View>

      {/* İmparator Palpatine */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.palpW / 2,
          top: s.tahtY - s.tahtH * 0.44,
          width: s.palpW,
          height: s.palpH,
          opacity: s.zarf,
        }}
      >
        <ImparatorPalpatine w={s.palpW} h={s.palpH} />
      </Animated.View>

      {/* kısa Güç yıldırımı çakmaları */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - yildirimW / 2,
          top: s.tahtY - s.tahtH * 0.16 - yildirimH / 2,
          width: yildirimW,
          height: yildirimH,
          opacity: s.yildirimOp,
        }}
      >
        <GucYildirimi w={yildirimW} h={yildirimH} id="sol" />
      </Animated.View>

      {/* ön planda Luke ve Darth Vader */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.lukeW * 1.4,
          top: s.tahtY + s.tahtH * 0.34,
          width: s.lukeW,
          height: s.lukeH,
          opacity: s.zarf,
        }}
      >
        <TahtLuke w={s.lukeW} h={s.lukeH} />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx + s.vaderW * 0.38,
          top: s.tahtY + s.tahtH * 0.28,
          width: s.vaderW,
          height: s.vaderH,
          opacity: Animated.multiply(s.zarf, s.vaderNefes.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] })),
        }}
      >
        <TahtVader w={s.vaderW} h={s.vaderH} />
      </Animated.View>

      {/* yıldırım sırasında odaya yayılan kısa mavi-mor parıltı */}
      <Animated.View style={[mutlak, { backgroundColor: '#7a98ff', opacity: s.flas }]} />
    </Animated.View>
  );
}
