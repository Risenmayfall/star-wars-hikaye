import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Path, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Bicak } from './Kilic';
import { GardiyanSilueti, LukeJedi, LukeKolu } from './JabbaKarakterleri';
import { BobaSilueti } from './KarbonitKarakterleri';
import { JabbaMavna, SarlaccArkaKatman, SarlaccDokunac, SarlaccOnKatman } from './JabbaMekan';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import Parilti from './Parilti';
import { cikis, dogru, kare, Kare, lerp, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 7200; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const GIRIS = 920; // sahne belirir
const ZIPLA0 = 1520; // Luke tahtadan zıplar
const ZIPLA1 = 1920; // havada zirve
const INIS = 2320; // Luke güverteye iner, kılıç yanar
const VUR1 = 2800; // birinci savuruş: gardiyan fırlar
const VUR2 = 3440; // ikinci savuruş: jetpack patlar
const SON = 6400; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

type AktorProps = { a: any; w: number; h: number; children: ReactNode };

// Merkezinden konumlanan, dönen ve küçülen karakter kabı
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

const sabit = (x: number, y: number): any => ({ position: 'absolute', left: x, top: y, width: 0, height: 0 });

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

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne kutunun sağındaki alanda
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;
  const hz = H * 0.6; // ufuk
  const deckY = H * 0.5; // mavna güvertesi
  const sw = aw * 0.56; // mavna genişliği
  const sk = sw / 400;
  const skiffLeft = ax0 + aw * 0.03;
  const xAt = (f: number) => skiffLeft + sw * f;

  const LH = Math.min(H * 0.26, sw * 0.5, 230);
  const LW = (LH * 110) / 260;
  const gH = LH * 1.04;
  const gW = (gH * 100) / 260;
  const bH = LH * 0.98;
  const bW = (bH * 90) / 260;
  const g2x = xAt(0.26);
  const bx = xAt(0.45);
  const g1x = xAt(0.64);
  const xLand = xAt(0.84);

  // Tahta: mavnanın kıç tarafından çukurun üstüne uzanır
  const plankX0 = xAt(0.9);
  const plankEnd = skiffLeft + sw + aw * 0.11;
  const Lp = plankEnd - plankX0;
  const xL0 = plankEnd - LW * 0.4;

  // Çukur: mavnanın altında, güverteden düşen her şey buraya iner
  const pw = aw * 0.5;
  const SH = pw * 0.32;
  const px = xAt(0.8);
  const py = H * 0.86;

  // Tahtanın sallanışı: Luke ağırlığını verir, zıplayınca yaylanır
  const plankAci = (ms: number) => {
    if (ms < ZIPLA0 - 240) return 1.0 * Math.sin(ms / 320) * sik(ms / GIRIS);
    if (ms < ZIPLA0) {
      const b = 1.0 * Math.sin((ZIPLA0 - 240) / 320);
      return lerp(b, 3.4, yumusat((ms - (ZIPLA0 - 240)) / 240));
    }
    const k = ms - ZIPLA0;
    return 3.4 * Math.exp(-k / 260) * Math.cos(k / 70);
  };

  const aktor = (kf: Kare[], h: number, op: (ms: number) => number, ekstraY: (ms: number) => number = () => 0) => ({
    x: ornek((ms) => yolBul(kf, ms).x),
    y: ornek((ms) => yolBul(kf, ms).y - h / 2 + ekstraY(ms)),
    r: ornekAci((ms) => yolBul(kf, ms).r),
    s: ornek((ms) => yolBul(kf, ms).s),
    op: ornek(op),
  });
  const girisOp = (ms: number) => sik(ms / GIRIS);

  // Luke: tahta ucundan takla atarak güverteye iner
  const lukeKf: Kare[] = [
    { ms: 0, x: xL0, y: deckY, s: 1, r: 0, e: dogru },
    { ms: ZIPLA0, x: xL0, y: deckY, s: 1, r: 0, e: dogru },
    { ms: ZIPLA1, x: (xL0 + xLand) / 2, y: deckY - LH * 1.0, s: 1, r: -190, e: cikis },
    { ms: INIS, x: xLand, y: deckY, s: 1, r: -360, e: kare },
    { ms: D, x: xLand, y: deckY, s: 1, r: -360, e: dogru },
  ];
  const luke = aktor(lukeKf, LH, girisOp, (ms) => (ms < ZIPLA0 ? Lp * Math.sin((plankAci(ms) * Math.PI) / 180) : 0));

  // Gardiyan 1: birinci savuruşta havaya fırlar, çukura düşer
  const g1Kf: Kare[] = [
    { ms: 0, x: g1x, y: deckY, s: 1, r: 0, e: dogru },
    { ms: VUR1, x: g1x, y: deckY, s: 1, r: 0, e: dogru },
    { ms: VUR1 + 400, x: g1x - sw * 0.04, y: deckY - LH * 0.55, s: 1, r: -120, e: cikis },
    { ms: 4000, x: px - pw * 0.06, y: py + SH * 0.02, s: 0.55, r: -300, e: kare },
    { ms: D, x: px - pw * 0.06, y: py + SH * 0.02, s: 0.55, r: -300, e: dogru },
  ];
  const g1 = aktor(g1Kf, gH, (ms) => girisOp(ms) * (1 - sik((ms - 3900) / 140)));

  // Gardiyan 2: tehlikeyi görünce geri çekilir
  const g2Kf: Kare[] = [
    { ms: 0, x: g2x, y: deckY, s: 1, r: 0, e: dogru },
    { ms: VUR2, x: g2x, y: deckY, s: 1, r: 0, e: dogru },
    { ms: VUR2 + 260, x: g2x - sw * 0.01, y: deckY, s: 1, r: -6, e: yumusat },
    { ms: D, x: g2x - sw * 0.01, y: deckY, s: 1, r: -6, e: dogru },
  ];
  const g2 = aktor(g2Kf, gH, girisOp);

  // Boba Fett: jetpack patlar, havada kontrolsüz döner ve çukura düşer
  const bobaKf: Kare[] = [
    { ms: 0, x: bx, y: deckY, s: 1, r: 0, e: dogru },
    { ms: VUR2, x: bx, y: deckY, s: 1, r: 0, e: dogru },
    { ms: 3880, x: bx + sw * 0.1, y: deckY - H * 0.16, s: 1, r: 22, e: cikis },
    { ms: 4200, x: bx + sw * 0.17, y: deckY - H * 0.2, s: 1, r: 70, e: yumusat },
    { ms: 5000, x: px - pw * 0.03, y: py + SH * 0.1, s: 0.5, r: 220, e: kare },
    { ms: D, x: px - pw * 0.03, y: py + SH * 0.1, s: 0.5, r: 220, e: dogru },
  ];
  const boba = aktor(bobaKf, bH, (ms) => girisOp(ms) * (1 - sik((ms - 4900) / 140)));

  // Kılıç kolu: 0 derece sola bakar, artı yönü yukarı kaldırır
  const kolKf: Kare[] = [
    { ms: 0, x: 0, y: 0, s: 1, r: -78, e: dogru },
    { ms: INIS, x: 0, y: 0, s: 1, r: -78, e: dogru },
    { ms: INIS + 200, x: 0, y: 0, s: 1, r: 22, e: yumusat },
    { ms: VUR1 - 160, x: 0, y: 0, s: 1, r: 34, e: yumusat },
    { ms: VUR1, x: 0, y: 0, s: 1, r: -42, e: kare },
    { ms: VUR1 + 200, x: 0, y: 0, s: 1, r: -40, e: dogru },
    { ms: VUR1 + 400, x: 0, y: 0, s: 1, r: 34, e: yumusat },
    { ms: VUR2 - 120, x: 0, y: 0, s: 1, r: 36, e: dogru },
    { ms: VUR2, x: 0, y: 0, s: 1, r: -52, e: kare },
    { ms: VUR2 + 300, x: 0, y: 0, s: 1, r: -48, e: dogru },
    { ms: VUR2 + 860, x: 0, y: 0, s: 1, r: -16, e: yumusat },
    { ms: D, x: 0, y: 0, s: 1, r: -16, e: dogru },
  ];
  const Bl = LH * 1.0; // bıçak uzunluğu
  const BH = LH * 0.085; // bıçak kalınlığı
  const AW = LH * 0.4; // kol uzunluğu
  const AHt = (AW * 24) / 80;
  const bicakSc = (ms: number) => sik((ms - INIS) / 160);

  // Tentaküller: çukurun arka kenarında, çeşitli açılarda sallanır
  const TH = H * 0.17;
  const TW = TH * 0.26;
  const dokunaclar = [-0.34, -0.18, 0.12, 0.28, 0.4].map((f, i) => ({
    x: px + pw * f,
    aci: ornekAci(
      (ms) =>
        7 * Math.sin(ms / (600 + i * 90) + i) +
        16 * trap(ms, 3960, 4040, 4200, 4500) * Math.sin(ms / 90 + i) +
        26 * trap(ms, 4980, 5080, 5800, 6300) * Math.sin(ms / 70 + i * 1.3)
    ),
  }));
  const baseY = py - SH * 0.18;

  // Darbe şiddeti: ekran sarsıntısı
  const vur = (ms: number, t0: number, dur: number, v: number) => (ms >= t0 && ms < t0 + dur ? v * (1 - (ms - t0) / dur) : 0);
  const sarsinti = (ms: number) =>
    Math.max(
      vur(ms, INIS, 300, 0.35),
      vur(ms, VUR1, 300, 0.4),
      vur(ms, VUR2, 500, 0.7),
      vur(ms, 3960, 300, 0.2),
      vur(ms, 5000, 400, 0.5),
      vur(ms, 5200, 600, 0.45)
    );

  // Toz parçacıkları: geğirmede çukurdan yükselir
  const tozlar = Array.from({ length: 7 }, (_, i) => {
    const dx = (rnd(i, 301) - 0.5) * pw * 0.6;
    const boy = pw * (0.18 + 0.16 * rnd(i, 302));
    const gec = i * 60;
    const p = (ms: number) => sik((ms - 5200 - gec) / 1400);
    return {
      boy,
      x: ornek((ms) => px + dx * p(ms)),
      y: ornek((ms) => py - SH * 0.1 - p(ms) * H * (0.1 + 0.1 * rnd(i, 303))),
      sc: ornek((ms) => 0.4 + 1.2 * p(ms)),
      op: ornek((ms) => Math.sin(Math.PI * p(ms)) * 0.55),
    };
  });
  // Uçuşan kum taneleri
  const kum = Array.from({ length: 14 }, (_, i) => {
    const hiz = 0.02 + rnd(i, 311) * 0.03;
    const x0 = rnd(i, 312) * aw;
    return {
      y: H * (0.3 + 0.45 * rnd(i, 313)),
      boy: 1.5 + rnd(i, 314) * 2,
      x: ornek((ms) => ax0 + ((x0 + ms * hiz) % aw)),
      op: ornek((ms) => girisOp(ms) * (0.2 + 0.4 * rnd(i, 315))),
    };
  });

  return {
    ax0, aw, hz, deckY, sw, sk, skiffLeft, LH, LW, gH, gW, bH, bW, plankX0, Lp, pw, SH, px, py,
    Bl, BH, AW, AHt, TH, TW, baseY, dokunaclar, tozlar, kum, bx, g1x, xLand,
    luke, g1, g2, boba,
    giris: ornek(girisOp),
    plankAci: ornekAci(plankAci),
    kolAci: ornekAci((ms) => yolBul(kolKf, ms).r),
    bicakSc: ornek(bicakSc),
    bicakKay: ornek((ms) => ((1 - bicakSc(ms)) * Bl) / 2),
    ates: ornek((ms) => trap(ms, VUR2 + 40, VUR2 + 140, 4160, 4300) * (0.75 + 0.25 * Math.sin(ms / 40))),
    pVur1: ornek((ms) => sik((ms - VUR1) / 900)),
    pVur2: ornek((ms) => sik((ms - VUR2) / 1000)),
    pSplash1: ornek((ms) => sik((ms - 3960) / 1100)),
    pSplash2: ornek((ms) => sik((ms - 4980) / 1200)),
    inisToz: ornek((ms) => trap(ms, INIS, INIS + 80, INIS + 200, INIS + 640) * 0.45),
    bogaz: ornek((ms) => trap(ms, 4960, 5120, 5300, 5900) * 0.8),
    halka: ornek((ms) => sik((ms - 5200) / 1300)),
    dudak: ornek((ms) => 1 + 0.05 * trap(ms, 5200, 5300, 5420, 5700)),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 12 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 9 * sarsinti(ms)),
    flas: ornek((ms) => vur(ms, VUR2, 260, 0.2)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function JabbaAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(2900 / D); // hareket istemeyen kullanıcıya durağan kare: Luke güvertede, kılıç yanıyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const skW = s.sw;
  const skH = (skW * 240) / 400;
  const skTop = s.deckY - 120 * s.sk;
  const pitW = s.pw;
  const pitTop = s.py - s.SH / 2;
  const sunBoy = H * 0.5;
  const sunBoy2 = H * 0.32;
  const sun1 = { x: s.ax0 + s.aw * 0.92, y: s.hz - H * 0.02 };
  const sun2 = { x: s.ax0 + s.aw * 0.8, y: s.hz + H * 0.01 };

  return (
    <Animated.View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}>
      {/* gün batımı gökyüzü */}
      <Animated.View style={[mutlak, { opacity: Animated.multiply(s.giris, 0.86) }]}>
        <LinearGradient
          colors={['rgba(22,10,40,1)', 'rgba(96,34,56,1)', 'rgba(220,100,44,1)', 'rgba(255,150,60,1)']}
          locations={[0, 0.32, 0.56, 0.62]}
          style={mutlak}
        />
      </Animated.View>

      {/* iki güneş */}
      <Animated.View style={[mutlak, { opacity: s.giris }]}>
        <View style={{ position: 'absolute', left: sun1.x - sunBoy / 2, top: sun1.y - sunBoy / 2 }}>
          <Parilti boyut={sunBoy} id="jb-gunes1" renkler={['#fff6d6', '#ffb45a', '#a23a12']} />
        </View>
        <View style={{ position: 'absolute', left: sun2.x - sunBoy2 / 2, top: sun2.y - sunBoy2 / 2 }}>
          <Parilti boyut={sunBoy2} id="jb-gunes2" renkler={['#fff0d0', '#ff9a4a', '#a23a12']} />
        </View>
        <View style={{ position: 'absolute', left: sun1.x - H * 0.034, top: sun1.y - H * 0.034, width: H * 0.068, height: H * 0.068, borderRadius: H, backgroundColor: '#fff3c8' }} />
        <View style={{ position: 'absolute', left: sun2.x - H * 0.024, top: sun2.y - H * 0.024, width: H * 0.048, height: H * 0.048, borderRadius: H, backgroundColor: '#ffd9a0' }} />
      </Animated.View>

      {/* uçuşan kum */}
      {s.kum.map((k, i) => (
        <Animated.View
          key={`k${i}`}
          style={{ position: 'absolute', left: -k.boy / 2, top: k.y, width: k.boy, height: k.boy, borderRadius: k.boy, backgroundColor: '#ffd9a0', opacity: k.op, transform: [{ translateX: k.x }] }}
        />
      ))}

      {/* kum tepeleri */}
      <Animated.View style={[mutlak, { opacity: s.giris }]}>
        <Svg width={W} height={H}>
          <Defs>
            <SvgGradyan id="jb-tepe1" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#5a2c1c" />
              <Stop offset="1" stopColor="#2c140d" />
            </SvgGradyan>
            <SvgGradyan id="jb-tepe2" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#3a1c12" />
              <Stop offset="1" stopColor="#170a06" />
            </SvgGradyan>
            <SvgGradyan id="jb-zemin" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#4a2a18" />
              <Stop offset="1" stopColor="#120804" />
            </SvgGradyan>
          </Defs>
          <Path d={`M0 ${s.hz} Q${W * 0.18} ${s.hz - H * 0.05} ${W * 0.36} ${s.hz - H * 0.01} T${W * 0.7} ${s.hz - H * 0.02} T${W} ${s.hz - H * 0.015} L${W} ${H} L0 ${H} Z`} fill="url(#jb-tepe1)" />
          <Path d={`M0 ${s.hz + H * 0.05} Q${W * 0.22} ${s.hz + H * 0.01} ${W * 0.46} ${s.hz + H * 0.05} T${W} ${s.hz + H * 0.03} L${W} ${H} L0 ${H} Z`} fill="url(#jb-tepe2)" />
          <Path d={`M0 ${H * 0.74} Q${W * 0.3} ${H * 0.7} ${W * 0.6} ${H * 0.74} T${W} ${H * 0.72} L${W} ${H} L0 ${H} Z`} fill="url(#jb-zemin)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* Sarlacc: arka katman ve dokunaçlar */}
        <Animated.View style={{ position: 'absolute', left: s.px - pitW / 2, top: pitTop, opacity: s.giris }}>
          <SarlaccArkaKatman w={pitW} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.px - pitW * 0.4, top: s.py - pitW * 0.4, opacity: s.bogaz, transform: [{ scaleY: 0.4 }] }}>
          <View style={{ left: -pitW * 0.2, top: -pitW * 0.1, transform: [{ scaleY: 0.4 }] }}>
            <Parilti boyut={pitW * 0.8} id="jb-bogaz" renkler={['#ffe0a0', '#ff6a2a', '#5a1006']} />
          </View>
        </Animated.View>
        {s.dokunaclar.map((d, i) => (
          <Animated.View
            key={`d${i}`}
            style={{
              position: 'absolute', left: d.x - s.TW / 2, top: s.baseY - s.TH, width: s.TW, height: s.TH, opacity: s.giris,
              transform: [{ translateY: s.TH / 2 }, { rotate: d.aci }, { translateY: -s.TH / 2 }],
            }}
          >
            <SarlaccDokunac w={s.TW} h={s.TH} />
          </Animated.View>
        ))}

        {/* mavna */}
        <Animated.View style={{ position: 'absolute', left: s.skiffLeft, top: skTop, width: skW, height: skH, opacity: s.giris }}>
          <JabbaMavna w={skW} />
        </Animated.View>

        {/* tahta */}
        <Animated.View
          style={{
            position: 'absolute', left: s.plankX0, top: s.deckY, width: s.Lp, height: 8, backgroundColor: '#150d09',
            borderTopWidth: 1.5, borderTopColor: 'rgba(255,176,112,0.6)', borderRadius: 2, opacity: s.giris,
            transform: [{ translateX: s.Lp / 2 }, { rotate: s.plankAci }, { translateX: -s.Lp / 2 }],
          }}
        />

        {/* güvertedeki karakterler */}
        <Aktor a={s.g2} w={s.gW} h={s.gH}>
          <GardiyanSilueti w={s.gW} h={s.gH} />
        </Aktor>
        <Aktor a={s.boba} w={s.bW} h={s.bH}>
          <BobaSilueti w={s.bW} h={s.bH} />
          {/* jetpack ateşi: sırt çantasının altından aşağı */}
          <Animated.View
            style={{
              position: 'absolute', left: s.bW * 0.7 - s.bW * 0.09, top: s.bH * 0.5, width: s.bW * 0.18, height: s.bH * 0.38, opacity: s.ates,
            }}
          >
            <Svg width={s.bW * 0.18} height={s.bH * 0.38}>
              <Defs>
                <SvgGradyan id="jb-alev" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                  <Stop offset="0.4" stopColor="#ffb45a" stopOpacity="0.9" />
                  <Stop offset="1" stopColor="#ff4a1a" stopOpacity="0" />
                </SvgGradyan>
              </Defs>
              <Path d={`M0 0 L${s.bW * 0.18} 0 L${s.bW * 0.09} ${s.bH * 0.38} Z`} fill="url(#jb-alev)" />
            </Svg>
          </Animated.View>
        </Aktor>
        <Aktor a={s.g1} w={s.gW} h={s.gH}>
          <GardiyanSilueti w={s.gW} h={s.gH} />
        </Aktor>

        {/* Luke: gövde ve kılıç kolu */}
        <Aktor a={s.luke} w={s.LW} h={s.LH}>
          <LukeJedi w={s.LW} h={s.LH} />
          <Animated.View
            style={{
              position: 'absolute', left: (s.LW * 72) / 110, top: (s.LH * 82) / 260, width: 0, height: 0,
              transform: [{ rotate: s.kolAci }],
            }}
          >
            <View style={{ position: 'absolute', left: -(s.AW * 76) / 80, top: -s.AHt / 2 }}>
              <LukeKolu w={s.AW} />
            </View>
            <Animated.View
              style={{
                position: 'absolute', left: -(s.AW * 76) / 80 - s.Bl, top: -s.BH / 2, width: s.Bl, height: s.BH,
                transform: [{ translateX: s.bicakKay }, { scaleX: s.bicakSc }],
              }}
            >
              <Bicak L={s.Bl} BH={s.BH} renk="#3dff6a" acik="#d8ffe0" kimlik="jb" />
            </Animated.View>
          </Animated.View>
        </Aktor>

        {/* Sarlacc: ön dudak; düşenler bu katmanın arkasında kalır */}
        <Animated.View
          style={{
            position: 'absolute', left: s.px - pitW / 2, top: pitTop, opacity: s.giris,
            transform: [{ translateY: s.SH / 2 }, { scaleY: s.dudak }, { translateY: -s.SH / 2 }],
          }}
        >
          <SarlaccOnKatman w={pitW} />
        </Animated.View>

        {/* efektler */}
        <Animated.View style={[sabit(s.xLand, s.deckY), { opacity: s.inisToz }]}>
          <View style={{ position: 'absolute', left: -s.LH * 0.7, top: -s.LH * 0.7, transform: [{ scaleY: 0.25 }] }}>
            <Parilti boyut={s.LH * 1.4} id="jb-toz-inis" renkler={['#ffe0b0', '#c98a50', '#6a3a1c']} />
          </View>
        </Animated.View>
        <CarpismaPatlamasi x={s.g1x - s.gW * 0.15} y={s.deckY - s.gH * 0.55} p={s.pVur1} boyut={s.LH * 1.2} />
        <CarpismaPatlamasi x={s.bx + s.bW * 0.2} y={s.deckY - s.bH * 0.5} p={s.pVur2} boyut={s.LH * 1.5} />
        <CarpismaPatlamasi x={s.px - s.pw * 0.06} y={s.py} p={s.pSplash1} boyut={s.pw * 0.3} />
        <CarpismaPatlamasi x={s.px - s.pw * 0.03} y={s.py + s.SH * 0.05} p={s.pSplash2} boyut={s.pw * 0.45} />

        {/* geğirme: toz bulutları ve yayılan halka */}
        {s.tozlar.map((z, i) => (
          <Animated.View
            key={`z${i}`}
            style={{ position: 'absolute', left: -z.boy / 2, top: -z.boy / 2, opacity: z.op, transform: [{ translateX: z.x }, { translateY: z.y }, { scale: z.sc }] }}
          >
            <Parilti boyut={z.boy} id="jb-toz" renkler={['#f2cf9a', '#b57a46', '#5a3218']} />
          </Animated.View>
        ))}
        <Animated.View
          style={{
            position: 'absolute', left: s.px - pitW / 2, top: s.py - s.SH * 0.3, width: pitW, height: s.SH * 0.6,
            borderRadius: pitW, borderWidth: 2, borderColor: 'rgba(255,214,160,0.8)',
            opacity: s.halka.interpolate({ inputRange: [0, 0.08, 1], outputRange: [0, 0.8, 0] }),
            transform: [{ scale: s.halka.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1.7] }) }],
          }}
        />
      </Animated.View>

      {/* jetpack patlarken ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#fff0d0', opacity: s.flas }]} />

      {/* kenarlara doğru kararma */}
      <LinearGradient
        colors={['rgba(12,4,6,0.6)', 'rgba(12,4,6,0)', 'rgba(12,4,6,0.6)']}
        start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
        style={mutlak}
      />
    </Animated.View>
  );
}