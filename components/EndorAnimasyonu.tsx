import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EndorAgacKatmani, EndorCalilik, EndorCarpmaAgaci, EndorIsikHuzmeleri } from './EndorMekan';
import { HizMotoruBinicisi, WicketEwok } from './EndorKarakterleri';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { cikis, dogru, lerp, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 7600; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const VURUS = 2920; // Scout Trooper'ın ağaca çarptığı an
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

// Ormanın parallax kayma mesafesi: kovalamaca sırasında hızlı, çarpma sonrası yumuşakça durur
const kayma = (ms: number) => {
  if (ms <= 2900) return ms / 2900;
  if (ms <= 4200) return 1 + 0.24 * cikis((ms - 2900) / 1300);
  return 1.24;
};

const sarsinti = (ms: number) => (ms >= VURUS && ms < VURUS + 620 ? 1 - (ms - VURUS) / 620 : 0);
const flas = (ms: number) =>
  ms < VURUS ? 0 : ms < VURUS + 45 ? (0.45 * (ms - VURUS)) / 45 : ms < VURUS + 420 ? 0.45 * (1 - (ms - VURUS - 45) / 375) : 0;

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

  const bikeW = Math.min(aw * 0.34, H * 0.34, 210);
  const bikeH = (bikeW * 120) / 220;
  const agacX = ax0 + aw * 0.78;
  const agacW = Math.max(54, Math.min(aw * 0.14, 92));

  const wicketH = Math.min(H * 0.24, aw * 0.32, 170);
  const wicketW = (wicketH * 140) / 160;
  const caliW = Math.min(aw * 0.52, wicketW * 2.15, 290);
  const caliH = (caliW * 110) / 260;
  const wicketX = ax0 + aw * 0.62;
  const wicketDipY = H * 0.86;

  // Leia'nın yolu: soldan hızla girer, ağaçların arasında süzülerek sağdan çıkar
  const leiaKf = [
    { ms: 400, x: ax0 - bikeW * 0.8, y: H * 0.48, s: 0.94, r: 2, e: dogru },
    { ms: 1200, x: ax0 + aw * 0.38, y: H * 0.42, s: 1, r: -4, e: yumusat },
    { ms: 1950, x: ax0 + aw * 0.66, y: H * 0.49, s: 1.02, r: 3, e: yumusat },
    { ms: 2680, x: W + bikeW * 0.9, y: H * 0.42, s: 0.98, r: -2, e: dogru },
  ];

  // Scout Trooper'ın yolu: Leia'yı kovalar, ardından sağdaki dev sekoya ağacına çarpar
  const scoutKf = [
    { ms: 900, x: ax0 - bikeW * 0.9, y: H * 0.56, s: 0.94, r: 2, e: dogru },
    { ms: 1750, x: ax0 + aw * 0.26, y: H * 0.52, s: 1, r: -3, e: yumusat },
    { ms: 2450, x: ax0 + aw * 0.5, y: H * 0.5, s: 1.02, r: 1, e: yumusat },
    { ms: VURUS, x: agacX - bikeW * 0.34, y: H * 0.5, s: 1.04, r: -14, e: dogru },
  ];

  // Lazer atışları: Scout Trooper -> Leia yönüne iki hızlı atış
  const lazerler = [0, 1].map((i) => {
    const t0 = 1520 + i * 420;
    const y = H * (0.51 - i * 0.02);
    return {
      y,
      x: ornek((ms) => lerp(ax0 + aw * 0.24, W + 120, sik((ms - t0) / 380))),
      op: ornek((ms) => (ms < t0 ? 0 : ms < t0 + 380 ? 1 : 0)),
    };
  });

  // Hız çizgileri (kovalamaca sırasında)
  const cizgiler = Array.from({ length: 12 }, (_, i) => ({
    y: H * (0.12 + rnd(i, 41) * 0.72),
    boy: aw * (0.14 + rnd(i, 42) * 0.2),
    hiz: 0.32 + rnd(i, 43) * 0.35,
    bas: rnd(i, 44),
  }));

  // Orman tozları / ateşböcekleri (sakinleşme ve Wicket anında belirgin)
  const tozlar = Array.from({ length: 16 }, (_, i) => ({
    x: ax0 + aw * (0.08 + rnd(i, 71) * 0.88),
    y: H * (0.18 + rnd(i, 72) * 0.68),
    boy: 2.5 + rnd(i, 73) * 3.5,
    op: ornek((ms) => trap(ms, 3000, 4000, 6500, 7400) * (0.35 + 0.65 * Math.abs(Math.sin(ms / (420 + i * 55))))),
    dy: ornek((ms) => -Math.sin(ms / (900 + i * 70)) * 12),
  }));

  // Çarpma sonrası uçan kıvılcımlar
  const pPat = ornek((ms) => sik((ms - VURUS) / 1100));
  const kivilcimlar = Array.from({ length: 14 }, (_, i) => {
    const a = rnd(i, 61) * Math.PI * 2;
    const m = bikeW * (0.45 + rnd(i, 62) * 0.95);
    return {
      boy: 3 + rnd(i, 63) * 5,
      renk: i % 3 === 0 ? '#fff2cc' : i % 3 === 1 ? '#ffae4d' : '#ff5f2a',
      tx: pPat.interpolate({ inputRange: [0, 1], outputRange: [agacX, agacX + Math.cos(a) * m] }),
      ty: pPat.interpolate({ inputRange: [0, 1], outputRange: [H * 0.5, H * 0.5 + Math.sin(a) * m + 28] }),
    };
  });

  return {
    ax0, aw, bikeW, bikeH, agacX, agacW, wicketW, wicketH, caliW, caliH, wicketX, wicketDipY,
    zarf: ornek((ms) => trap(ms, 0, 750, SON, D)),
    uzakX: ornek((ms) => -aw * 0.35 * kayma(ms)),
    ortaX: ornek((ms) => -aw * 0.65 * kayma(ms)),
    agacGirisX: ornek((ms) => lerp(W + agacW * 1.4, agacX - agacW / 2, sik((ms - 2200) / 700))),
    agacOp: ornek((ms) => trap(ms, 2150, 2320, 4400, 5200)),
    hizOp: ornek((ms) => trap(ms, 250, 700, 2850, 3600)),
    cizgiler: cizgiler.map((c) => ({
      ...c,
      tx: ornek((ms) => {
        const f = ((ms * c.hiz) / 280 + c.bas) % 1;
        return ax0 + aw * (1.15 - f * 1.45);
      }),
    })),
    leia: {
      x: ornek((ms) => yolBul(leiaKf, ms).x),
      y: ornek((ms) => yolBul(leiaKf, ms).y),
      s: ornek((ms) => yolBul(leiaKf, ms).s),
      r: ornekAci((ms) => yolBul(leiaKf, ms).r),
      op: ornek((ms) => trap(ms, 380, 580, 2520, 2720)),
    },
    scout: {
      x: ornek((ms) => yolBul(scoutKf, ms).x),
      y: ornek((ms) => yolBul(scoutKf, ms).y),
      s: ornek((ms) => yolBul(scoutKf, ms).s),
      r: ornekAci((ms) => yolBul(scoutKf, ms).r),
      op: ornek((ms) => (ms < 880 ? 0 : ms < 1050 ? (ms - 880) / 170 : ms < VURUS ? 1 : 0)),
    },
    lazerler,
    pPat,
    kivilcimlar,
    kivilcimOp: ornek((ms) => (ms < VURUS ? 0 : sik(1 - (ms - VURUS) / 1000))),
    // Wicket: çalılığın arkasından merakla yükselir ve başını hafifçe eğer
    wicketY: ornek((ms) => {
      if (ms < 4050) return wicketDipY + wicketH * 0.55;
      if (ms < 4850) return lerp(wicketDipY + wicketH * 0.55, wicketDipY - wicketH * 0.1, cikis((ms - 4050) / 800));
      return wicketDipY - wicketH * 0.1 + Math.sin(ms / 600) * 3;
    }),
    wicketRot: ornekAci((ms) => (ms < 4700 ? 0 : Math.sin((ms - 4700) / 520) * 4)),
    wicketOp: ornek((ms) => trap(ms, 3950, 4400, SON, D)),
    caliOp: ornek((ms) => trap(ms, 3600, 4250, SON, D)),
    tozlar,
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 81) - 0.5) * 2 * 11 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 82) - 0.5) * 2 * 8 * sarsinti(ms)),
    flas: ornek(flas),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function EndorAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(5400 / D); // hareket istemeyen kullanıcıya durağan kare: sakin orman ve Wicket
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
      {/* Endor ormanı yeşil-altın atmosfer */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(38,84,42,0.0)', 'rgba(26,58,32,0.28)', 'rgba(12,28,16,0.45)']}
          start={{ x: 0.35, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* uzak sekoya ağaç katmanı */}
        <Animated.View
          style={{
            position: 'absolute', left: s.ax0, top: 0, width: s.aw * 2, height: H,
            opacity: Animated.multiply(s.zarf, 0.55),
            transform: [{ translateX: s.uzakX }],
          }}
        >
          <EndorAgacKatmani genislik={s.aw * 2} yukseklik={H} adet={11} kalinlik={30} renkKoyu="#0e1b13" renkAcik="#1f3825" tohum={13} />
        </Animated.View>

        {/* tepeden süzülen yeşil-altın güneş huzmeleri */}
        <Animated.View style={{ position: 'absolute', left: s.ax0, top: 0, width: s.aw, height: H, opacity: s.zarf }}>
          <EndorIsikHuzmeleri w={s.aw} h={H} />
        </Animated.View>

        {/* orta sekoya ağaç katmanı */}
        <Animated.View
          style={{
            position: 'absolute', left: s.ax0, top: 0, width: s.aw * 2.2, height: H,
            opacity: Animated.multiply(s.zarf, 0.8),
            transform: [{ translateX: s.ortaX }],
          }}
        >
          <EndorAgacKatmani genislik={s.aw * 2.2} yukseklik={H} adet={8} kalinlik={48} renkKoyu="#120e0b" renkAcik="#2e241b" tohum={29} />
        </Animated.View>

        {/* hız çizgileri (kovalamaca sırasında) */}
        <Animated.View style={[mutlak, { opacity: s.hizOp }]}>
          {s.cizgiler.map((c, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute', left: 0, top: c.y, width: c.boy, height: 2,
                borderRadius: 1, backgroundColor: '#d7f7c8', opacity: 0.25,
                transform: [{ translateX: c.tx }],
              }}
            />
          ))}
        </Animated.View>

        {/* çarpma ağacı (Scout Trooper bu ağaca çarpar) */}
        <Animated.View
          style={{
            position: 'absolute', left: 0, top: 0, width: s.agacW, height: H,
            opacity: s.agacOp,
            transform: [{ translateX: s.agacGirisX }],
          }}
        >
          <EndorCarpmaAgaci w={s.agacW} h={H} />
        </Animated.View>

        {/* Scout Trooper lazer atışları */}
        {s.lazerler.map((l, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: 0, top: l.y - 3, width: 64, height: 6, opacity: l.op,
              transform: [{ translateX: l.x }],
            }}
          >
            <Svg width={64} height={6}>
              <Defs>
                <SvgGradyan id={`en-lazer-${i}`} x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#ff2a3d" stopOpacity="0" />
                  <Stop offset="0.65" stopColor="#ff4d5e" stopOpacity="0.9" />
                  <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                </SvgGradyan>
              </Defs>
              <Rect x={0} y={0} width={64} height={6} rx={3} fill={`url(#en-lazer-${i})`} />
            </Svg>
          </Animated.View>
        ))}

        {/* Leia ve Scout Trooper hız motorlarında */}
        <Aktor a={s.leia} w={s.bikeW} h={s.bikeH}>
          <HizMotoruBinicisi w={s.bikeW} h={s.bikeH} tur="leia" />
        </Aktor>
        <Aktor a={s.scout} w={s.bikeW} h={s.bikeH}>
          <HizMotoruBinicisi w={s.bikeW} h={s.bikeH} tur="scout" />
        </Aktor>

        {/* ağaç çarpma patlaması ve kıvılcımlar */}
        <CarpismaPatlamasi x={s.agacX} y={H * 0.5} p={s.pPat} boyut={s.bikeW * 1.45} />
        {s.kivilcimlar.map((k, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -k.boy / 2, top: -k.boy / 2, width: k.boy, height: k.boy,
              borderRadius: k.boy / 2, backgroundColor: k.renk, opacity: s.kivilcimOp,
              transform: [{ translateX: k.tx }, { translateY: k.ty }],
            }}
          />
        ))}

        {/* Wicket ve önündeki çalılık */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.wicketX - s.wicketW / 2,
            top: 0,
            width: s.wicketW,
            height: s.wicketH,
            opacity: s.wicketOp,
            transform: [{ translateY: s.wicketY }, { rotate: s.wicketRot }],
          }}
        >
          <WicketEwok w={s.wicketW} h={s.wicketH} />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: s.wicketX - s.caliW / 2,
            top: s.wicketDipY + s.wicketH * 0.42 - s.caliH * 0.5,
            width: s.caliW,
            height: s.caliH,
            opacity: s.caliOp,
          }}
        >
          <EndorCalilik w={s.caliW} h={s.caliH} />
        </Animated.View>

        {/* süzülen orman tozları / ateşböcekleri */}
        {s.tozlar.map((z, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: z.x, top: z.y, width: z.boy, height: z.boy,
              borderRadius: z.boy / 2, backgroundColor: '#e8ffbe', opacity: z.op,
              transform: [{ translateY: z.dy }],
            }}
          />
        ))}
      </Animated.View>

      {/* çarpma anında kısa sıcak flaş */}
      <Animated.View style={[mutlak, { backgroundColor: '#fff1d9', opacity: s.flas }]} />
    </Animated.View>
  );
}
