import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradyan, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Alderaan, { AlderaanCatlak } from './Alderaan';
import OlumYildizi, { KASE } from './OlumYildizi';
import CarpismaPatlamasi from './CarpismaPatlamasi';

const D = 6400; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı (aşağıdaki zamanlar ADIM'ın katıdır)
const GIRIS = 880; // gezegen ve Ölüm Yıldızı belirir
const ATES = 2400; // şarj biter, ışın fırlar
const VURUS = 2640; // ışın gezegene çarpar
const KIRIK = 3240; // gezegen parçalanır
const SON = 6000; // sönüş başlar
const N = 12; // gezegen parçası sayısı

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const cikis2 = (k: number) => 1 - Math.pow(1 - k, 2);

// Gezegen parçası renkleri: okyanus ve kara parçaları
const PARCA_RENK = ['#2f86d8', '#1e5fae', '#44a05a', '#2a73c4', '#5db068', '#7d6e45'];

// Zamana bağlı iki fonksiyon: şarj ilerlemesi (0..1) ve parlaklıkları
const sarj = (ms: number) => (ms < GIRIS ? 0 : ms < ATES ? cikis2((ms - GIRIS) / (ATES - GIRIS)) : 1);
const sarjOp = (ms: number) =>
  ms < GIRIS ? 0 : ms < ATES ? (0.55 + 0.45 * rnd(Math.floor(ms / ADIM), 3)) * sik((ms - GIRIS) / 300) : ms < ATES + 160 ? 1 - (ms - ATES) / 160 : 0;
const cukurIsik = (ms: number) =>
  ms < GIRIS ? 0 : ms < ATES ? 0.2 + 0.8 * sarj(ms) : ms < 3000 ? 1 : ms < 3400 ? 1 - (ms - 3000) / 400 : 0;
const topOlcek = (ms: number) =>
  ms < GIRIS ? 0 : ms < ATES ? 0.15 + 0.85 * sarj(ms) : ms < 3000 ? 1 + 0.15 * Math.sin(ms / 40) : ms < 3300 ? 1 - (ms - 3000) / 300 : 0;
const isinOlcek = (ms: number) => (ms < ATES ? 0.001 : ms < VURUS ? Math.max(0.001, (ms - ATES) / (VURUS - ATES)) : 1);
const isinOp = (ms: number) =>
  ms < ATES ? 0 : ms < 3000 ? 0.9 + 0.1 * rnd(Math.floor(ms / ADIM), 4) : ms < 3300 ? 1 - (ms - 3000) / 300 : 0;

// Ekran sarsıntısının şiddeti: vuruşta hafif, parçalanmada güçlü
const sarsinti = (ms: number) =>
  ms >= VURUS && ms < KIRIK ? 0.4 : ms >= KIRIK && ms < KIRIK + 1100 ? 1 - (ms - KIRIK) / 1100 : 0;

const flas = (ms: number) => {
  const f1 = ms < VURUS ? 0 : ms < VURUS + 40 ? (0.3 * (ms - VURUS)) / 40 : ms < VURUS + 280 ? 0.3 * (1 - (ms - VURUS - 40) / 240) : 0;
  const f2 = ms < KIRIK ? 0 : ms < KIRIK + 40 ? (0.9 * (ms - KIRIK)) / 40 : ms < KIRIK + 720 ? 0.9 * (1 - (ms - KIRIK - 40) / 680) : 0;
  return Math.max(f1, f2);
};

function Isin({ L, BH }: { L: number; BH: number }) {
  return (
    <Svg width={L} height={BH}>
      <Defs>
        <SvgGradyan id="ib-dis" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#2dff7a" stopOpacity="0" />
          <Stop offset="0.5" stopColor="#2dff7a" stopOpacity="0.5" />
          <Stop offset="1" stopColor="#2dff7a" stopOpacity="0" />
        </SvgGradyan>
        <SvgGradyan id="ib-orta" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#38ff85" stopOpacity="0.3" />
          <Stop offset="0.5" stopColor="#7dffa8" stopOpacity="0.95" />
          <Stop offset="1" stopColor="#38ff85" stopOpacity="0.3" />
        </SvgGradyan>
      </Defs>
      <Rect x={0} y={0} width={L} height={BH} rx={BH / 2} fill="url(#ib-dis)" />
      <Rect x={0} y={BH * 0.2} width={L} height={BH * 0.6} rx={BH * 0.3} fill="url(#ib-orta)" />
      <Rect x={0} y={BH * 0.38} width={L} height={BH * 0.24} rx={BH * 0.12} fill="#e9fff0" />
      <Rect x={0} y={BH * 0.46} width={L} height={BH * 0.08} rx={BH * 0.04} fill="#ffffff" />
    </Svg>
  );
}

function Parilti({ boyut, id, renkler }: { boyut: number; id: string; renkler: [string, string, string] }) {
  return (
    <Svg width={boyut} height={boyut}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={renkler[0]} stopOpacity="1" />
          <Stop offset="0.35" stopColor={renkler[1]} stopOpacity="0.6" />
          <Stop offset="1" stopColor={renkler[2]} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={boyut / 2} cy={boyut / 2} r={boyut / 2} fill={`url(#${id})`} />
    </Svg>
  );
}

function kurSahne(W: number, H: number, t: Animated.Value) {
  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  // Yerleşim: geniş ekranda gezegen solda, Ölüm Yıldızı sağ kenarda; dar ekranda gezegen üstte, Ölüm Yıldızı altta
  const genis = W >= H * 1.05;
  const R = genis ? Math.min(W * 0.14, H * 0.2) : Math.min(W * 0.2, H * 0.12);
  const px = genis ? W * 0.27 : W * 0.3;
  const py = genis ? H * 0.52 : H * 0.26;
  const Rds = genis ? Math.max(H * 0.7, W * 0.28) : W * 0.95;
  const dsx = genis ? W + Rds * 0.12 : W * 1.05;
  const dsy = genis ? H * 0.52 : H * 0.9;
  const SZ = (Rds * 1000) / 480;
  const sc = SZ / 1000;
  const dishX = dsx - SZ / 2 + KASE.x * sc;
  const dishY = dsy - SZ / 2 + KASE.y * sc;

  // Işının yönü ve uzunluğu
  const dx = px - dishX;
  const dy = py - dishY;
  const dist = Math.hypot(dx, dy);
  const ux = dx / dist;
  const uy = dy / dist;
  const aci = (Math.atan2(dy, dx) * 180) / Math.PI;
  const LB = dist - R * 0.96;
  const BH = Math.max(34, Math.min(90, Rds * 0.11));
  const ip = { x: px - ux * R * 0.96, y: py - uy * R * 0.96 }; // vuruş noktası

  // Şarj ışınları: çanağın kenarından odak noktasına
  const fx = dishX + ux * Rds * 0.2;
  const fy = dishY + uy * Rds * 0.2;
  const rot = (-24 * Math.PI) / 180;
  const kollar = Array.from({ length: 8 }, (_, k) => {
    const th = (k * Math.PI) / 4;
    const ex = Math.cos(th) * 118 * sc;
    const ey = Math.sin(th) * 102 * sc;
    const x = dishX + ex * Math.cos(rot) - ey * Math.sin(rot);
    const y = dishY + ex * Math.sin(rot) + ey * Math.cos(rot);
    return { x, y, l: Math.hypot(fx - x, fy - y), aci: `${(Math.atan2(fy - y, fx - x) * 180) / Math.PI}deg` };
  });
  const carg = ornek(sarj);

  // Gezegen parçaları: her biri bir dilim, merkezinden dışarı savrulur
  const pParca = ornek((ms) => (ms < KIRIK ? 0 : cikis2(sik((ms - KIRIK) / 3000))));
  const SS = R * 1.3;
  const j = (k: number) => rnd(k % N, 21);
  const parcalar = Array.from({ length: N }, (_, i) => {
    const a0 = ((i * 360) / N + (j(i) - 0.5) * 8) * (Math.PI / 180);
    const a1 = (((i + 1) * 360) / N + (j(i + 1) - 0.5) * 8) * (Math.PI / 180);
    const am = (a0 + a1) / 2;
    const rin = R * (0.16 + 0.1 * rnd(i, 22));
    const ro = (k: number) => R * (0.94 + 0.06 * rnd(i, 23 + k));
    const nk: [number, number][] = [
      [Math.cos(a0) * rin, Math.sin(a0) * rin],
      [Math.cos(a0) * ro(0), Math.sin(a0) * ro(0)],
      [Math.cos((a0 + am) / 2) * R * 0.99, Math.sin((a0 + am) / 2) * R * 0.99],
      [Math.cos(am) * ro(1), Math.sin(am) * ro(1)],
      [Math.cos((am + a1) / 2) * R * 0.99, Math.sin((am + a1) / 2) * R * 0.99],
      [Math.cos(a1) * ro(2), Math.sin(a1) * ro(2)],
      [Math.cos(a1) * rin, Math.sin(a1) * rin],
      [Math.cos(am) * rin * 0.55, Math.sin(am) * rin * 0.55],
    ];
    const cx = nk.reduce((a, p) => a + p[0], 0) / nk.length;
    const cy = nk.reduce((a, p) => a + p[1], 0) / nk.length;
    const yerel = nk.map(([x, y]) => [x - cx, y - cy]);
    const yol = (olcek: number) =>
      yerel.map(([x, y], k) => `${k ? 'L' : 'M'}${(x * olcek).toFixed(1)} ${(y * olcek).toFixed(1)}`).join(' ') + ' Z';
    const mesafe = R * (1.2 + 2.4 * rnd(i, 24));
    const yon = Math.atan2(cy, cx);
    const spin = (rnd(i, 25) - 0.5) * 720;
    const baslaX = px + cx;
    const baslaY = py + cy;
    return {
      d: yol(1),
      ic: yol(0.78),
      renk: PARCA_RENK[i % PARCA_RENK.length],
      tx: pParca.interpolate({ inputRange: [0, 1], outputRange: [baslaX, baslaX + Math.cos(yon) * mesafe] }),
      ty: pParca.interpolate({ inputRange: [0, 1], outputRange: [baslaY, baslaY + Math.sin(yon) * mesafe] }),
      rot: pParca.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${spin}deg`] }),
      sc: pParca.interpolate({ inputRange: [0, 1], outputRange: [1, 0.55] }),
    };
  });

  // Küçük kaya parçaları ve kor parçacıkları
  const kayalar = Array.from({ length: 18 }, (_, i) => {
    const a = rnd(i, 51) * Math.PI * 2;
    const m = R * (2 + 3.5 * rnd(i, 52));
    return {
      boy: 3 + rnd(i, 53) * 8,
      renk: i % 3 === 0 ? '#ff9a3c' : '#5a4a3a',
      tx: pParca.interpolate({ inputRange: [0, 1], outputRange: [px, px + Math.cos(a) * m] }),
      ty: pParca.interpolate({ inputRange: [0, 1], outputRange: [py, py + Math.sin(a) * m] }),
    };
  });

  return {
    R, px, py, Rds, dsx, dsy, SZ, dishX, dishY, aci, LB, BH, ip, fx, fy, kollar, parcalar, kayalar, SS,
    // Ölüm Yıldızı ve gezegen girişi
    giris: ornek((ms) => sik(ms / GIRIS)),
    dsKayma: ornek((ms) => (1 - sik(ms / GIRIS)) * W * 0.05),
    pOlcek: ornek((ms) => 0.94 + 0.06 * cikis(sik(ms / GIRIS))),
    planetOp: ornek((ms) => sik(ms / GIRIS) * (ms < KIRIK ? 1 : ms < KIRIK + 80 ? 1 - (ms - KIRIK) / 80 : 0)),
    pjx: ornek((ms) => (ms < VURUS || ms >= KIRIK ? 0 : (rnd(Math.floor(ms / ADIM), 31) - 0.5) * 2 * (1 + (5 * (ms - VURUS)) / (KIRIK - VURUS)))),
    pjy: ornek((ms) => (ms < VURUS || ms >= KIRIK ? 0 : (rnd(Math.floor(ms / ADIM), 32) - 0.5) * 2 * (1 + (5 * (ms - VURUS)) / (KIRIK - VURUS)))),
    catA: ornek((ms) => sik((ms - VURUS) / 160)),
    catB: ornek((ms) => sik((ms - VURUS - 160) / 440)),
    isiOp: ornek((ms) => (ms < VURUS ? 0 : 0.8 * sik((ms - VURUS) / (KIRIK - VURUS)))),
    // şarj ve ışın
    carg,
    cargOlcek: carg.interpolate({ inputRange: [0, 1], outputRange: [0.001, 1] }),
    sarjOp: ornek(sarjOp),
    cukurOp: ornek(cukurIsik),
    topOlcek: ornek(topOlcek),
    isinOlcek: ornek(isinOlcek),
    isinKayma: ornek((ms) => -(LB / 2) * (1 - isinOlcek(ms))),
    isinOp: ornek(isinOp),
    yesilTint: ornek((ms) => cukurIsik(ms) * 0.55),
    // patlamalar
    p1: ornek((ms) => sik((ms - VURUS) / 1000)),
    p2: ornek((ms) => sik((ms - KIRIK) / 1600)),
    cekirdekOlcek: ornek((ms) => (ms < KIRIK ? 0.2 : 0.2 + 1.4 * cikis(sik((ms - KIRIK) / 1400)))),
    cekirdekOp: ornek((ms) => (ms < KIRIK ? 0 : ms < KIRIK + 60 ? 1 : sik(1 - (ms - KIRIK - 60) / 1300))),
    parcaOp: ornek((ms) => (ms < KIRIK ? 0 : ms < 5000 ? 1 : sik(1 - (ms - 5000) / 1000))),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 10 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 8 * sarsinti(ms)),
    flas: ornek(flas),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const sabitKok = (x: number, y: number, aci?: string): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: x }, { translateY: y }, ...(aci ? [{ rotate: aci }] : [])],
});

const NATIVE = Platform.OS !== 'web';

export default function AlderaanYokOlusu({ aktif }: { aktif: boolean }) {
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
    Animated.timing(gorun, { toValue: 1, duration: 200, useNativeDriver: NATIVE }).start();
    if (azalt) {
      t.setValue(2920 / D); // hareket istemeyen kullanıcıya durağan kare: ışın gezegene değmiş
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const psz = s.R * 2.4; // gezegen çiziminin kutusu (atmosfer dahil)
    // ışının vurduğu nokta: gezegen merkezinden Ölüm Yıldızı yönüne, yarıçap kadar
  const hx = 120 + ((s.ip.x - s.px) / s.R) * 100;
  const hy = 120 + ((s.ip.y - s.py) / s.R) * 100;
  const topBoy = s.Rds * 0.3;
  const cukurBoy = s.Rds * 0.55;
  const cekirdekBoy = s.R * 4;
  const mutlak = StyleSheet.absoluteFill;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* şarj sırasında sağ kenardan yayılan yeşil ışık */}
      <Animated.View style={[mutlak, { opacity: s.yesilTint }]}>
        <LinearGradient
          colors={['rgba(60,255,130,0)', 'rgba(60,255,130,0.22)']}
          start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* Ölüm Yıldızı */}
        <Animated.View
          style={{
            position: 'absolute', left: s.dsx - s.SZ / 2, top: s.dsy - s.SZ / 2, width: s.SZ, height: s.SZ,
            opacity: s.giris, transform: [{ translateX: s.dsKayma }],
          }}
        >
          <OlumYildizi boyut={s.SZ} />
        </Animated.View>

        {/* çanağın parıltısı */}
        <Animated.View style={[sabitKok(s.dishX, s.dishY), { opacity: s.cukurOp }]}>
          <View style={{ position: 'absolute', left: -cukurBoy / 2, top: -cukurBoy / 2 }}>
            <Parilti boyut={cukurBoy} id="cukur-parilti" renkler={['#eafff0', '#3dff7a', '#0a5a2a']} />
          </View>
        </Animated.View>

        {/* şarj ışınları: kenardan odağa doğru uzar */}
        {s.kollar.map((k, i) => (
          <View key={i} style={sabitKok(k.x, k.y, k.aci)}>
            <Animated.View
              style={{
                position: 'absolute', left: 0, top: -4, width: k.l, height: 8, opacity: s.sarjOp,
                transform: [
                  { translateX: s.carg.interpolate({ inputRange: [0, 1], outputRange: [-k.l / 2, 0] }) },
                  { scaleX: s.cargOlcek },
                ],
              }}
            >
              <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 8, borderRadius: 4, backgroundColor: '#2dff7a', opacity: 0.28 }} />
              <View style={{ position: 'absolute', left: 0, right: 0, top: 2.5, height: 3, borderRadius: 2, backgroundColor: '#b8ffd0' }} />
            </Animated.View>
          </View>
        ))}

        {/* enerji topu */}
        <Animated.View style={[sabitKok(s.fx, s.fy), { opacity: s.sarjOp, transform: [{ translateX: s.fx }, { translateY: s.fy }, { scale: s.topOlcek }] }]}>
          <View style={{ position: 'absolute', left: -topBoy / 2, top: -topBoy / 2 }}>
            <Parilti boyut={topBoy} id="enerji-topu" renkler={['#ffffff', '#7dffa8', '#1fb85a']} />
          </View>
        </Animated.View>

        {/* ana ışın */}
        <View style={sabitKok(s.dishX, s.dishY, `${s.aci}deg`)}>
          <Animated.View
            style={{
              position: 'absolute', left: 0, top: -s.BH / 2, width: s.LB, height: s.BH, opacity: s.isinOp,
              transform: [{ translateX: s.isinKayma }, { scaleX: s.isinOlcek }],
            }}
          >
            <Isin L={s.LB} BH={s.BH} />
          </Animated.View>
        </View>

        {/* Alderaan */}
        <Animated.View
          style={{
            position: 'absolute', left: s.px - psz / 2, top: s.py - psz / 2, width: psz, height: psz,
            opacity: s.planetOp, transform: [{ translateX: s.pjx }, { translateY: s.pjy }, { scale: s.pOlcek }],
          }}
        >
          <Alderaan boyut={psz} />
          <Animated.View style={[mutlak, { opacity: s.isiOp }]}>
            <AlderaanCatlak boyut={psz} hx={hx} hy={hy} mod="isi" />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.catA }]}>
            <AlderaanCatlak boyut={psz} hx={hx} hy={hy} mod="kisa" />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.catB }]}>
            <AlderaanCatlak boyut={psz} hx={hx} hy={hy} mod="tam" />
          </Animated.View>
        </Animated.View>

        {/* ilk vuruşun patlaması */}
        <CarpismaPatlamasi x={s.ip.x} y={s.ip.y} p={s.p1} boyut={s.R * 2.6} />

        {/* parçalanma: ateş topu, parçalar, kayalar ve büyük patlama */}
        <Animated.View style={[sabitKok(s.px, s.py), { opacity: s.cekirdekOp, transform: [{ translateX: s.px }, { translateY: s.py }, { scale: s.cekirdekOlcek }] }]}>
          <View style={{ position: 'absolute', left: -cekirdekBoy / 2, top: -cekirdekBoy / 2 }}>
            <Parilti boyut={cekirdekBoy} id="ates-topu" renkler={['#ffffff', '#ffc866', '#ff5a1a']} />
          </View>
        </Animated.View>

        {s.parcalar.map((p, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: s.parcaOp,
              transform: [{ translateX: p.tx }, { translateY: p.ty }, { rotate: p.rot }, { scale: p.sc }],
            }}
          >
            <View style={{ position: 'absolute', left: -s.SS / 2, top: -s.SS / 2 }}>
              <Svg width={s.SS} height={s.SS} viewBox={`${-s.SS / 2} ${-s.SS / 2} ${s.SS} ${s.SS}`}>
                <Path d={p.d} fill="none" stroke="#ff7a1a" strokeWidth={7} strokeOpacity={0.35} strokeLinejoin="round" />
                <Path d={p.d} fill={p.renk} stroke="#ffb15a" strokeWidth={2} strokeLinejoin="round" />
                <Path d={p.ic} fill="#c2410c" fillOpacity={0.35} />
              </Svg>
            </View>
          </Animated.View>
        ))}

        {s.kayalar.map((k, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -k.boy / 2, top: -k.boy / 2, width: k.boy, height: k.boy,
              borderRadius: k.boy / 2, backgroundColor: k.renk, opacity: s.parcaOp,
              transform: [{ translateX: k.tx }, { translateY: k.ty }],
            }}
          />
        ))}

        <CarpismaPatlamasi x={s.px} y={s.py} p={s.p2} boyut={s.R * 6} />
      </Animated.View>

      {/* vuruş ve parçalanma anlarında ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#f4fff7', opacity: s.flas }]} />
    </Animated.View>
  );
}