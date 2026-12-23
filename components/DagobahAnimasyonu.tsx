import React, { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Path, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LukeSilueti, YODA_KOL, YODA_OMUZ, YodaKolu, YodaSilueti } from './DagobahKarakterleri';
import XWingYan from './XWingYan';
import Parilti from './Parilti';
import { cikis, dogru, Kare, lerp, rnd, sik, trap, yolBul, yumusat } from './animasyonYardimcilari';

const D = 7200; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı (aşağıdaki zamanlar ADIM'ın katıdır)
const GIRIS = 920; // sahne belirir
const EL0 = 2200; // Yoda elini kaldırmaya başlar
const EL1 = 2920; // el kalkmış
const KALK0 = 3320; // gemi sudan çıkmaya başlar
const KALK1 = 4320; // gemi havada
const SWAP = 5240; // gemi kıyıya inerken sudan sonra gelen kopyaya geçilir
const INIS0 = 5200; // iniş başlar
const INIS1 = 6000; // gemi konar
const SON = 6480; // sönüş başlar

const NATIVE = Platform.OS !== 'web';
const EL_ACI = -26; // kalkık elin yönü (derece)
const EL_DINLEN = 84; // inik elin yönü (derece)

const kok = (x: any, y: any, aci?: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: x }, { translateY: y }, ...(aci ? [{ rotate: aci }] : [])],
});

// Arka plandaki devasa bataklık ağaçları: gövde, sarkan dallar, kökler ve sarmaşık
function Agaclar({ W, H, base, n, tohum, dolgu, op, kalin, yuksek }: any) {
  const agaclar = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const x = (W * (i + 0.5)) / n + (rnd(i, tohum) - 0.5) * (W / n) * 0.7;
        const h = H * (yuksek + 0.28 * rnd(i, tohum + 1));
        const w = H * (0.028 + 0.022 * rnd(i, tohum + 2)) * kalin;
        const lean = (rnd(i, tohum + 3) - 0.5) * H * 0.1;
        const gov = `M${x - w / 2} ${base + H * 0.03} Q${x - w * 0.4 + lean * 0.3} ${base - h * 0.5} ${x - w * 0.2 + lean} ${base - h} L${x + w * 0.2 + lean} ${base - h} Q${x + w * 0.4 + lean * 0.3} ${base - h * 0.5} ${x + w / 2} ${base + H * 0.03} Z`;
        const dallar = [-1, 0.2, 1].map((yon, j) => {
          const dx = yon * H * (0.1 + 0.08 * rnd(i * 5 + j, tohum + 4));
          return `M${x + lean} ${base - h} Q${x + lean + dx * 0.6} ${base - h - H * 0.05} ${x + lean + dx} ${base - h + H * (0.1 + 0.06 * rnd(i + j, tohum + 5))}`;
        });
        const kokler = [-1, 0, 1].map((yon, j) => {
          const dx = (yon || 0.4) * H * 0.04;
          return `M${x + yon * w * 0.2} ${base - H * 0.02} Q${x + dx} ${base + H * 0.01} ${x + dx * 2.4} ${base + H * 0.04 + j * 2}`;
        });
        const sarmasik = Array.from({ length: 4 }, (_, j) => {
          const vx = x + lean + (rnd(i * 7 + j, tohum + 6) - 0.5) * H * 0.2;
          const vy = base - h + H * 0.06;
          return `M${vx} ${vy} L${vx + (rnd(i * 7 + j, tohum + 7) - 0.5) * 8} ${vy + H * (0.12 + 0.12 * rnd(i * 7 + j, tohum + 8))}`;
        });
        return { gov, w, dallar, kokler, sarmasik };
      }),
    [W, H, base, n, tohum, yuksek, kalin]
  );
  return (
    <Svg width={W} height={H} style={StyleSheet.absoluteFill} opacity={op}>
      {agaclar.map((a, i) => (
        <React.Fragment key={i}>
          <Path d={a.gov} fill={dolgu} />
          {a.dallar.map((d, j) => (
            <Path key={`d${j}`} d={d} stroke={dolgu} strokeWidth={a.w * 0.16} strokeLinecap="round" fill="none" />
          ))}
          {a.kokler.map((d, j) => (
            <Path key={`k${j}`} d={d} stroke={dolgu} strokeWidth={a.w * 0.2} strokeLinecap="round" fill="none" />
          ))}
          {a.sarmasik.map((d, j) => (
            <Path key={`s${j}`} d={d} stroke={dolgu} strokeWidth={1.4} strokeLinecap="round" fill="none" />
          ))}
        </React.Fragment>
      ))}
    </Svg>
  );
}

// Gemi: sudan sonra gelen (aura ve damlalı) ve sudan önce gelen iki kopya aynı yolu izler
type GemiProps = { g: any; xw: number; hS: number; op: any; arka?: ReactNode; on?: ReactNode };
function Gemi({ g, xw, hS, op, arka, on }: GemiProps) {
  return (
    <Animated.View pointerEvents="none" style={[kok(g.x, g.y, g.r), { opacity: op }]}>
      <Animated.View
        style={{
          position: 'absolute', left: -xw / 2, top: -hS / 2, width: xw, height: hS,
          transform: [{ translateX: g.jx }, { translateY: g.jy }],
        }}
      >
        {arka}
        <XWingYan w={xw} />
        {on}
      </Animated.View>
    </Animated.View>
  );
}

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
  // Zarf: a'ya kadar 0, b'de tam, c'ye kadar sabit, d'de sönük; nabız > 0 ise hafifçe atar
  const zarf = (a: number, b: number, c: number, d: number, v = 1, nabiz = 0) =>
    ornek((ms) => trap(ms, a, b, c, d) * v * (1 - nabiz + nabiz * (0.5 + 0.5 * Math.sin(ms / 240))));

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne kutunun sağındaki alanda
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;
  const waterY = H * 0.7; // su yüzeyi
  const groundY = H * 0.8;
  const feetY = groundY - H * 0.01; // karakterlerin ayak çizgisi
  const topL = groundY - H * 0.015; // kıyının üst çizgisi

  const LH = Math.min(H * 0.36, 300);
  const LW = (LH * 120) / 260;
  const YH = LH * 0.4;
  const YW = YH * 0.8;
  const lukeX = ax0 + aw * 0.17;
  const yodaX = ax0 + aw * 0.35;

  const xw = Math.min(aw * 0.34, H * 0.46, 420);
  const hS = (xw * 140) / 360;
  const Xs = Math.min(ax0 + aw * 0.82, W - xw * 0.55);
  const Xl = ax0 + aw * 0.62;
  const Y0 = waterY + hS * 0.02;
  const Yup = Math.min(waterY - hS * 0.7, H * 0.46);
  const Yland = topL - H * 0.0067 - hS * 0.47;

  // Yoda'nın serbest kolu: omuz noktası ve el ucu
  const AW = YH * 0.36;
  const AH = (AW * YODA_KOL.vh) / YODA_KOL.vw;
  const pvx = yodaX - YW / 2 + YODA_OMUZ.x * YW;
  const pvy = feetY - YH + YODA_OMUZ.y * YH;
  const elUzun = (AW * YODA_KOL.uzunluk) / YODA_KOL.vw;
  const handX = pvx + elUzun * Math.cos((EL_ACI * Math.PI) / 180);
  const handY = pvy + elUzun * Math.sin((EL_ACI * Math.PI) / 180);

  // Geminin yolu: sudan çıkar, havada süzülür, kıyıya iner
  const kf: Kare[] = [
    { ms: 0, x: Xs, y: Y0, s: 1, r: 12, e: dogru },
    { ms: KALK0, x: Xs, y: Y0, s: 1, r: 12, e: dogru },
    { ms: KALK1, x: Xs - aw * 0.03, y: Yup, s: 1, r: 4, e: yumusat },
    { ms: INIS0, x: lerp(Xs, Xl, 0.45), y: Yup - H * 0.02, s: 1, r: -4, e: yumusat },
    { ms: INIS1, x: Xl, y: Yland, s: 1, r: 0, e: yumusat },
    { ms: D, x: Xl, y: Yland, s: 1, r: 0, e: dogru },
  ];
  const titre = (ms: number) => trap(ms, 2900, 3300, 3900, 4300);
  const gemiYol = {
    x: ornek((ms) => yolBul(kf, ms).x),
    y: ornek((ms) => yolBul(kf, ms).y),
    r: ornekAci((ms) => yolBul(kf, ms).r),
    jx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 11) - 0.5) * 8 * titre(ms)),
    jy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 12) - 0.5) * 6 * titre(ms)),
  };

  // Güç hattı: elden gemiye uzanan ince ışık
  const Lmax = Math.hypot(Xs - handX, Y0 - handY) * 1.2;
  const bDist = (ms: number) => {
    const p = yolBul(kf, ms);
    return Math.hypot(p.x - handX, p.y - handY);
  };

  // Hava ve ışık
  const ates = Array.from({ length: 14 }, (_, i) => {
    const ph = rnd(i, 104) * Math.PI * 2;
    const hiz = 0.0007 + rnd(i, 105) * 0.0006;
    return {
      x: ax0 + rnd(i, 101) * aw,
      y: H * (0.28 + 0.5 * rnd(i, 102)),
      boy: 3 + rnd(i, 103) * 3,
      dx: ornek((ms) => Math.sin(ms * hiz * 2 + ph) * aw * 0.025),
      dy: ornek((ms) => Math.sin(ms * hiz * 3 + ph * 2) * H * 0.02),
      op: ornek((ms) => sik(ms / GIRIS) * (0.25 + 0.75 * Math.max(0, Math.sin(ms * hiz * 5 + ph)))),
    };
  });
  const sis = [
    { y: waterY - H * 0.06, w: W * 1.7, h: H * 0.5, ph: 0, op: 0.2 },
    { y: waterY + H * 0.03, w: W * 1.5, h: H * 0.4, ph: 2, op: 0.22 },
    { y: H * 0.44, w: W * 1.8, h: H * 0.6, ph: 4, op: 0.14 },
  ].map((b) => ({ ...b, dx: ornek((ms) => Math.sin(ms / 2600 + b.ph) * W * 0.06) }));

  // Gemiden akan su damlaları
  const damla = Array.from({ length: 12 }, (_, i) => {
    const per = 900 + rnd(i, 121) * 500;
    const ofs = rnd(i, 122) * per;
    return {
      x: xw * (0.12 + 0.76 * rnd(i, 123)),
      boy: hS * (0.12 + 0.18 * rnd(i, 124)),
      y: ornek((ms) => hS * 0.55 + (((ms + ofs) % per) / per) * hS * 1.6),
      op: ornek((ms) => Math.sin(Math.PI * (((ms + ofs) % per) / per)) * 0.8 * trap(ms, 3450, 3900, 5000, 5350)),
    };
  });
  // Su yüzeyindeki halkalar
  const dalga = [0, 1, 2].map((i) => ({
    sc: ornek((ms) => 0.2 + 1.5 * (((ms + i * 500) % 1500) / 1500)),
    op: ornek((ms) => (1 - ((ms + i * 500) % 1500) / 1500) * 0.6 * trap(ms, 2900, 3400, 4800, 5400)),
  }));
  // Elden yayılan Güç halkaları
  const halka = [0, 1, 2].map((i) => ({
    sc: ornek((ms) => 0.2 + 1.5 * (((ms + i * 420) % 1260) / 1260)),
    op: ornek((ms) => (1 - ((ms + i * 420) % 1260) / 1260) * 0.7 * trap(ms, 2500, 2950, 5600, 6200)),
  }));

  const sarsinti = (ms: number) => Math.max(0.12 * trap(ms, KALK0, KALK0 + 200, KALK1 - 200, KALK1), ms >= INIS1 && ms < INIS1 + 500 ? 0.6 * (1 - (ms - INIS1) / 500) : 0);

  return {
    ax0, aw, waterY, groundY, feetY, topL, LH, LW, YH, YW, lukeX, yodaX, xw, hS, Xs, Xl,
    AW, AH, pvx, pvy, handX, handY, Lmax, ates, sis, damla, dalga, halka,
    gemi: gemiYol,
    zarf: ornek((ms) => sik(ms / GIRIS)),
    c1: ornek((ms) => (ms < SWAP ? 1 : 0)),
    c2: ornek((ms) => (ms < SWAP ? 0 : 1)),
    aura: zarf(3000, 3500, 5700, 6400, 0.8, 0.25),
    elHale: zarf(2400, 2900, 5700, 6400, 0.9, 0.3),
    elAci: ornekAci((ms) => {
      if (ms < EL0) return EL_DINLEN;
      if (ms < EL1) return lerp(EL_DINLEN, EL_ACI, yumusat((ms - EL0) / (EL1 - EL0)));
      return EL_ACI + Math.sin(ms / 170) * 1.2 * trap(ms, EL1, EL1 + 200, 5600, 6200);
    }),
    lukeKay: ornek((ms) => -LW * 0.06 * cikis(sik((ms - 3600) / 800))),
    huzmeOp: ornek((ms) => sik(ms / GIRIS) * (0.75 + 0.25 * Math.sin(ms / 1400))),
    hatAci: ornekAci((ms) => {
      const p = yolBul(kf, ms);
      return (Math.atan2(p.y - handY, p.x - handX) * 180) / Math.PI;
    }),
    hatOlcek: ornek((ms) => Math.min(1.2, bDist(ms) / Lmax)),
    hatKay: ornek((ms) => -(Lmax / 2) * (1 - Math.min(1.2, bDist(ms) / Lmax))),
    hatOp: zarf(3000, 3400, 5400, 6000, 0.5, 0.25),
    tozOp: zarf(5900, 6050, 6300, 6700, 0.6),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 12 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 9 * sarsinti(ms)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function DagobahAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(4200 / D); // hareket istemeyen kullanıcıya durağan kare: gemi havada süzülüyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const aur = s.xw * 1.3;
  const auraKatmani = (
    <Animated.View style={{ position: 'absolute', left: s.xw / 2 - aur / 2, top: s.hS / 2 - aur / 2, opacity: s.aura }}>
      <Parilti boyut={aur} id="dg-aura" renkler={['#e8fff6', '#8fe8cf', '#2a6a5a']} />
    </Animated.View>
  );
  const damlalar = s.damla.map((d, i) => (
    <Animated.View
      key={i}
      style={{
        position: 'absolute', left: d.x, top: 0, width: 2, height: d.boy, borderRadius: 1,
        backgroundColor: 'rgba(200,245,235,0.85)', opacity: d.op, transform: [{ translateY: d.y }],
      }}
    />
  ));
  const ripBoy = s.xw * 0.9;
  const yodaSol = s.yodaX - s.YW / 2;
  const yodaUst = s.feetY - s.YH;

  return (
    <Animated.View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}>
      {/* yeşilimsi bataklık havası */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient colors={['rgba(10,40,34,0.35)', 'rgba(4,16,14,0.5)']} style={mutlak} />
      </Animated.View>

      {/* ağaç tepelerinden süzülen ışık huzmeleri */}
      <Animated.View style={[mutlak, { opacity: s.huzmeOp }]}>
        <Svg width={W} height={H}>
          <Defs>
            <SvgGradyan id="dg-huzme" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#d4fff0" stopOpacity="0.18" />
              <Stop offset="1" stopColor="#d4fff0" stopOpacity="0" />
            </SvgGradyan>
          </Defs>
          {[0.55, 0.72, 0.88].map((k, i) => (
            <Path
              key={i}
              d={`M${W * k} 0 L${W * k + W * 0.07} 0 L${W * k - W * 0.12 + W * 0.07} ${H * 0.8} L${W * k - W * 0.12} ${H * 0.8} Z`}
              fill="url(#dg-huzme)"
            />
          ))}
        </Svg>
      </Animated.View>

      {/* uzak ağaçlar */}
      <Agaclar W={W} H={H} base={s.waterY - H * 0.02} n={7} tohum={7} dolgu="#0a1f1a" op={0.4} kalin={1} yuksek={0.5} />

      {/* arka sis */}
      {s.sis.slice(0, 2).map((b, i) => (
        <Animated.View
          key={`sb${i}`}
          style={{ position: 'absolute', left: W / 2 - b.w / 2, top: b.y - b.h / 2, opacity: b.op, transform: [{ translateX: b.dx }, { scaleY: 0.25 }] }}
        >
          <Parilti boyut={b.w} id="dg-sis" renkler={['#b8e6d8', '#7fb8a8', '#3a6a60']} />
        </Animated.View>
      ))}

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* gemi: suya batmış hâli, aura ve damlalarla birlikte */}
        <Gemi g={s.gemi} xw={s.xw} hS={s.hS} op={s.c1} arka={auraKatmani} on={damlalar} />

        {/* su: gemi suyun altındayken yarı saydam örtü olarak görünür */}
        <View style={{ position: 'absolute', left: 0, top: s.waterY, width: W, height: H - s.waterY }}>
          <LinearGradient colors={['rgba(8,34,30,0.72)', 'rgba(3,12,12,0.88)']} style={StyleSheet.absoluteFill} />
          <Svg width={W} height={H - s.waterY} style={StyleSheet.absoluteFill}>
            {[0.04, 0.09, 0.15, 0.22, 0.3].map((k, i) => (
              <Rect key={i} x={W * (0.1 + 0.15 * i)} y={(H - s.waterY) * k} width={W * (0.12 + 0.03 * i)} height={1.4} fill="#9fe8d0" opacity={0.12 + 0.03 * i} />
            ))}
          </Svg>
        </View>

        {/* gemi çıkarken su yüzeyinde yayılan halkalar */}
        {s.dalga.map((d, i) => (
          <Animated.View
            key={`dl${i}`}
            style={[
              kok(s.Xs, s.waterY + s.hS * 0.2),
              { opacity: d.op },
            ]}
          >
            <Animated.View
              style={{
                position: 'absolute', left: -ripBoy / 2, top: -ripBoy * 0.09, width: ripBoy, height: ripBoy * 0.18,
                borderRadius: ripBoy, borderWidth: 1.5, borderColor: 'rgba(180,255,230,0.8)', transform: [{ scale: d.sc }],
              }}
            />
          </Animated.View>
        ))}

        {/* kıyı */}
        <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
          <Defs>
            <SvgGradyan id="dg-kiyi" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#0d1c17" />
              <Stop offset="1" stopColor="#020605" />
            </SvgGradyan>
          </Defs>
          <Path
            d={`M${s.ax0 - 60} ${H} L${s.ax0 - 60} ${s.topL} L${s.ax0 + s.aw * 0.5} ${s.topL} C${s.ax0 + s.aw * 0.66} ${s.topL} ${s.ax0 + s.aw * 0.74} ${s.groundY + H * 0.012} ${s.ax0 + s.aw * 0.88} ${s.groundY + H * 0.012} L${s.ax0 + s.aw * 0.92} ${H} Z`}
            fill="url(#dg-kiyi)"
          />
          <Path
            d={`M${s.ax0 - 60} ${s.topL} L${s.ax0 + s.aw * 0.5} ${s.topL} C${s.ax0 + s.aw * 0.66} ${s.topL} ${s.ax0 + s.aw * 0.74} ${s.groundY + H * 0.012} ${s.ax0 + s.aw * 0.88} ${s.groundY + H * 0.012}`}
            stroke="#8fe8c8" strokeOpacity={0.22} strokeWidth={1.4} fill="none"
          />
        </Svg>

        {/* Luke: arkasını dönmüş, umutsuz; gemi kalkınca bir adım geri çekilir */}
                <Animated.View
          style={{
            position: 'absolute', left: 0, top: 0, width: 0, height: 0,
            transform: [{ translateX: Animated.add(s.lukeKay, s.lukeX) }, { translateY: s.feetY }],
          }}
        >
          <View style={{ position: 'absolute', left: -s.LW / 2, top: -s.LH }}>
            <LukeSilueti w={s.LW} h={s.LH} />
          </View>
        </Animated.View>

        {/* Yoda ve kolu */}
        <View style={{ position: 'absolute', left: yodaSol, top: yodaUst, width: s.YW, height: s.YH }}>
          <YodaSilueti w={s.YW} h={s.YH} />
        </View>
        <Animated.View style={kok(s.pvx, s.pvy, s.elAci)}>
          <View style={{ position: 'absolute', left: -(YODA_KOL.px / YODA_KOL.vw) * s.AW, top: -s.AH / 2 }}>
            <YodaKolu w={s.AW} />
          </View>
        </Animated.View>

        {/* elden gemiye uzanan Güç hattı */}
        <Animated.View style={[kok(s.handX, s.handY, s.hatAci), { opacity: s.hatOp }]}>
          <Animated.View
            style={{
              position: 'absolute', left: 0, top: -3, width: s.Lmax, height: 6,
              transform: [{ translateX: s.hatKay }, { scaleX: s.hatOlcek }],
            }}
          >
            <Svg width={s.Lmax} height={6}>
              <Defs>
                <SvgGradyan id="dg-hat" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#e8fff6" stopOpacity="0.9" />
                  <Stop offset="1" stopColor="#8fe8cf" stopOpacity="0.1" />
                </SvgGradyan>
              </Defs>
              <Rect x={0} y={1.5} width={s.Lmax} height={3} rx={1.5} fill="url(#dg-hat)" />
            </Svg>
          </Animated.View>
        </Animated.View>

        {/* elin çevresinde parıltı ve genişleyen Güç halkaları */}
        <Animated.View style={[kok(s.handX, s.handY), { opacity: s.elHale }]}>
          <View style={{ position: 'absolute', left: -s.YH * 0.4, top: -s.YH * 0.4 }}>
            <Parilti boyut={s.YH * 0.8} id="dg-el" renkler={['#e8fff6', '#8fe8cf', '#2a6a5a']} />
          </View>
        </Animated.View>
        {s.halka.map((h, i) => (
          <Animated.View key={`h${i}`} style={[kok(s.handX, s.handY), { opacity: h.op }]}>
            <Animated.View
              style={{
                position: 'absolute', left: -s.YH * 0.3, top: -s.YH * 0.3, width: s.YH * 0.6, height: s.YH * 0.6,
                borderRadius: s.YH, borderWidth: 1.6, borderColor: 'rgba(190,255,235,0.85)', transform: [{ scale: h.sc }],
              }}
            />
          </Animated.View>
        ))}

        {/* gemi: suyun üstüne çıktıktan sonra kıyıya inen kopya */}
        <Gemi g={s.gemi} xw={s.xw} hS={s.hS} op={s.c2} arka={auraKatmani} />

        {/* iniş tozu */}
        <Animated.View style={[kok(s.Xl, s.topL), { opacity: s.tozOp }]}>
          <View style={{ position: 'absolute', left: -s.xw * 0.6, top: -s.xw * 0.6, transform: [{ scaleY: 0.2 }] }}>
            <Parilti boyut={s.xw * 1.2} id="dg-toz" renkler={['#cfe8dc', '#7fa89a', '#2a4a40']} />
          </View>
        </Animated.View>

        {/* ateşböcekleri */}
        {s.ates.map((f, i) => (
          <Animated.View
            key={`f${i}`}
            style={{ position: 'absolute', left: f.x, top: f.y, opacity: f.op, transform: [{ translateX: f.dx }, { translateY: f.dy }] }}
          >
            <View style={{ position: 'absolute', left: -f.boy * 2.5, top: -f.boy * 2.5, width: f.boy * 5, height: f.boy * 5, borderRadius: f.boy * 3, backgroundColor: 'rgba(214,255,160,0.18)' }} />
            <View style={{ position: 'absolute', left: -f.boy / 2, top: -f.boy / 2, width: f.boy, height: f.boy, borderRadius: f.boy, backgroundColor: '#e4ffb4' }} />
          </Animated.View>
        ))}
      </Animated.View>

      {/* ön plan: kenarlardaki karanlık ağaçlar ve alçak sis */}
      <Agaclar W={W} H={H} base={H * 0.98} n={3} tohum={19} dolgu="#020807" op={0.92} kalin={2.2} yuksek={0.8} />
      <Animated.View style={[{ position: 'absolute', left: W / 2 - W * 0.8, top: H * 0.86 - H * 0.3, opacity: s.sis[2].op * 1.6, transform: [{ translateX: s.sis[2].dx }, { scaleY: 0.22 }] }]}>
        <Parilti boyut={W * 1.6} id="dg-sis-on" renkler={['#b8e6d8', '#7fb8a8', '#3a6a60']} />
      </Animated.View>

      {/* kenarlara doğru kararma */}
      <LinearGradient colors={['rgba(2,8,7,0.7)', 'rgba(2,8,7,0)', 'rgba(2,8,7,0.7)']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={mutlak} />
    </Animated.View>
  );
}