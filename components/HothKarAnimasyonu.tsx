import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradyan, Path, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import LukeHoth from './LukeHoth';
import SondaDroid from './SondaDroid';
import { WampaEl, WampaKol } from './WampaKolu';
import Parilti from './Parilti';

const D = 6400; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı (aşağıdaki zamanlar ADIM'ın katıdır)
const GIRIS = 800; // kar, Luke ve sonda belirir
const KOL0 = 2800; // kol karanlıktan sızmaya başlar
const HAZIR = 3120; // kol savrulmaya hazır
const VURUS = 3280; // darbe
const INIS = 3880; // Luke yere çarpar
const CEKIL0 = 3720; // kol çekilmeye başlar
const CEKIL1 = 4600; // kol kaybolur
const DROID_GIT = 4400; // sonda kaçar
const SON = 5600; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const hizlan = (k: number) => k * k * k;
const yumusat = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const sarsinti = (ms: number) =>
  ms >= VURUS && ms < VURUS + 700 ? 1 - (ms - VURUS) / 700 : ms >= INIS && ms < INIS + 300 ? 0.35 * (1 - (ms - INIS) / 300) : 0;
const flas = (ms: number) =>
  ms < VURUS ? 0 : ms < VURUS + 40 ? (0.3 * (ms - VURUS)) / 40 : ms < VURUS + 360 ? 0.3 * (1 - (ms - VURUS - 40) / 320) : 0;

// Bir kar katmanı: tek SVG, kendini tekrar eden desen; aşağı doğru kayarak döngü yapar
function KarKatman({ W, H, n, b0, b1, tohum, deger, op }: any) {
  const taneler = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        x: rnd(i, tohum) * W * 1.3,
        y: rnd(i, tohum + 1) * H,
        r: b0 + rnd(i, tohum + 2) * (b1 - b0),
        o: 0.45 + rnd(i, tohum + 3) * 0.5,
      })),
    [n, W, H, b0, b1, tohum]
  );
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left: -W * 0.15, top: 0, width: W * 1.3, height: H * 2, opacity: op,
        transform: [{ translateY: deger.interpolate({ inputRange: [0, 1], outputRange: [-H, 0] }) }],
      }}
    >
      <Svg width={W * 1.3} height={H * 2}>
        {taneler.map((k, i) => (
          <Circle key={`a${i}`} cx={k.x} cy={k.y} r={k.r} fill="#ffffff" fillOpacity={k.o} />
        ))}
        {taneler.map((k, i) => (
          <Circle key={`b${i}`} cx={k.x} cy={k.y + H} r={k.r} fill="#ffffff" fillOpacity={k.o} />
        ))}
      </Svg>
    </Animated.View>
  );
}

// Luke'un dürbününden sonda droidine odaklanan zarif nişangâh
function HedefCercesi({ boyut }: { boyut: number }) {
  const k = boyut * 0.18;
  const p = 6;
  const d = [
    `M${p} ${p + k} L${p} ${p} L${p + k} ${p}`,
    `M${boyut - p - k} ${p} L${boyut - p} ${p} L${boyut - p} ${p + k}`,
    `M${p} ${boyut - p - k} L${p} ${boyut - p} L${p + k} ${boyut - p}`,
    `M${boyut - p - k} ${boyut - p} L${boyut - p} ${boyut - p} L${boyut - p} ${boyut - p - k}`,
  ].join(' ');
  return (
    <Svg width={boyut} height={boyut}>
      <Path d={d} stroke="#7be0ff" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={boyut / 2} cy={boyut / 2} r={boyut * 0.36} stroke="#7be0ff" strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="6 6" fill="none" />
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
  const ornekAci = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: string[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(`${f(ms)}deg`); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  // Yerleşim: hikâye bilgi kutusu solda (maxWidth 620, maxWidth 1000 konteyner içinde).
  // Geniş ekranda tüm sahne kutunun sağındaki açık alana yerleştirilir.
  const genis = W >= H * 1.05;
  const yer = genis ? H * 0.82 : H * 0.85; // kar zemin çizgisi
  const LH = genis ? Math.min(H * 0.38, 300) : Math.min(H * 0.32, 260); // Luke yüksekliği
  const LW = (LH * 180) / 260; // LukeHoth viewBox 180x260
  const DS = genis ? Math.min(H * 0.25, W * 0.19, 208) : Math.min(H * 0.22, W * 0.34, 175); // droid boyutu

  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const lx = genis
    ? Math.min(W - DS * 1.05, Math.max(panelSag + LW * 0.45, W * 0.67))
    : W * 0.34;
  const tx = lx; // darbenin hedefi: Luke'un gövdesi
  const ty = yer - LH * 0.54;

  // Droid sağ üstte süzülür, araziyi tarar (Luke'a değil!)
  const hx0 = genis ? Math.min(W - DS * 0.55, Math.max(lx + LW * 0.88, W * 0.88)) : W * 0.77;
  const hy0 = genis ? H * 0.25 : H * 0.2;

  // Luke'un dürbün ön mercek koordinatı (180x260 viewBox'ta ≈ (136, 44))
  const durbunX = lx - LW / 2 + (136 / 180) * LW;
  const durbunY = yer - LH + (44 / 260) * LH;

  // Droid'in yolu: sağ üstten süzülerek girer, havada devriye gezer, sonda yukarı kaçar
  const droid = (ms: number) => {
    if (ms < GIRIS) {
      const e = cikis(ms / GIRIS);
      return { x: lerp(W + DS, hx0, e), y: lerp(-DS * 0.4, hy0, e), r: -10 * (1 - e) };
    }
    const bx = Math.sin(ms / 750) * W * 0.008;
    const by = Math.sin(ms / 540) * H * 0.01;
    if (ms < DROID_GIT) return { x: hx0 + bx, y: hy0 + by, r: Math.sin(ms / 950) * 2.5 };
    const k = Math.pow(sik((ms - DROID_GIT) / 1000), 2);
    return { x: hx0 + bx + W * 0.22 * k, y: hy0 + by - (hy0 + DS * 1.4) * k, r: -8 * k };
  };

  // Luke'un dürbününden droide uzanan gözlem konisi
  const gozMesafe = Math.hypot(hx0 - durbunX, hy0 - durbunY) * 0.96;
  const gozH = Math.max(36, DS * 0.48);

  // Droid'in kendi sensör ışığı: Luke'tan uzağa, aşağı-sağa doğru Hoth zeminini tarar
  const droidTarama = genis ? Math.min(H * 0.44, 300) : Math.min(H * 0.36, 240);
  const droidTaramaH = droidTarama * 0.2;

  // Luke: dürbünle droidi gözler, darbeyle sola-geriye savrulur ve yığılır (dönüş ekseni ayakları)
  const lukeDx = -LH * 0.24;
  const lukeX = (ms: number) => lx + lukeDx * cikis(sik((ms - VURUS) / 800));
  const lukeY = (ms: number) =>
    yer - Math.sin(Math.PI * sik((ms - VURUS) / 500)) * LH * 0.13 + (1 - cikis(sik(ms / 700))) * 22;
  const lukeRot = (ms: number) =>
    ms < VURUS ? Math.sin(ms / 780) * 1.1 * sik(ms / GIRIS) : -76 * cikis(sik((ms - VURUS) / 650));

  // Wampa kolu: sağ kenarın ortasından Luke'a doğru savrulur (droidin altından geçer)
  const px = W * 1.12;
  const py = genis ? yer - LH * 0.48 : H * 0.56;
  const AH = Math.max(82, Math.min(H * 0.2, 175)); // kol kalınlığı
  const CH = AH * 1.1;
  const CW = CH * 1.2; // el boyutu
  const mesafe = Math.hypot(tx - px, ty - py);
  const LA = mesafe + CW * 0.15; // kolun tamamı
  const rS = (Math.atan2(ty - py, tx - px) * 180) / Math.PI - 180; // darbe açısı
  const rW = rS + 30; // geri çekilmiş açı
  const rE = rS + 52; // sonda kaçış açısı
  const kolRot = (ms: number) => {
    if (ms < KOL0) return rW + 10;
    if (ms < HAZIR) return lerp(rW + 10, rW, yumusat((ms - KOL0) / (HAZIR - KOL0)));
    if (ms < VURUS) return lerp(rW, rS, hizlan((ms - HAZIR) / (VURUS - HAZIR)));
    if (ms < CEKIL0) return rS;
    if (ms < CEKIL1) return lerp(rS, rE, cikis((ms - CEKIL0) / (CEKIL1 - CEKIL0)));
    return rE;
  };
  const uzanim = (ms: number) => {
    if (ms < KOL0) return 0.35;
    if (ms < HAZIR) return lerp(0.35, 0.6, (ms - KOL0) / (HAZIR - KOL0));
    if (ms < VURUS) return lerp(0.6, 1, hizlan((ms - HAZIR) / (VURUS - HAZIR)));
    if (ms < CEKIL0) return 1;
    if (ms < CEKIL1) return lerp(1, 0.15, cikis((ms - CEKIL0) / (CEKIL1 - CEKIL0)));
    return 0.15;
  };

  // Darbe sonrası kar tozu: darbe noktasından dışa; yere çarpmada yukarı sıçrayıp düşen toz
  const pD = ornek((ms) => sik((ms - VURUS) / 1000));
  const darbeToz = Array.from({ length: 14 }, (_, i) => {
    const a = rnd(i, 91) * Math.PI * 2;
    const m = LH * (0.45 + 0.85 * rnd(i, 92));
    return {
      boy: 6 + rnd(i, 93) * 12,
      x: pD.interpolate({ inputRange: [0, 1], outputRange: [tx, tx + Math.cos(a) * m] }),
      y: pD.interpolate({ inputRange: [0, 1], outputRange: [ty, ty + Math.sin(a) * m + LH * 0.18] }),
    };
  });
  const pI = ornek((ms) => sik((ms - INIS) / 1100));
  const ix = lx + lukeDx - LH * 0.44;
  const iy = yer - LH * 0.06;
  const inisToz = Array.from({ length: 12 }, (_, i) => {
    const sx = (rnd(i, 95) - 0.5) * LH * 1.1;
    const h = LH * (0.18 + 0.28 * rnd(i, 96));
    return {
      boy: 7 + rnd(i, 97) * 13,
      x: pI.interpolate({ inputRange: [0, 1], outputRange: [ix, ix + sx] }),
      y: pI.interpolate({ inputRange: [0, 0.4, 1], outputRange: [iy, iy - h, iy + LH * 0.05] }),
    };
  });

  // Droid'in göz ofseti (240x240 viewBox'ta merkez (120, 120), göz (136, 98))
  const gozOfsetX = ((136 - 120) / 240) * DS;
  const gozOfsetY = ((98 - 120) / 240) * DS;

  return {
    LH, LW, DS, hx0, hy0, tx, ty, px, py, AH, CH, CW, LA, yer, lx, genis,
    durbunX, durbunY, gozMesafe, gozH, droidTarama, droidTaramaH, gozOfsetX, gozOfsetY,
    darbeToz, inisToz, pD, pI,
    zarf: ornek((ms) => sik(ms / GIRIS)),
    lukeX: ornek(lukeX), lukeY: ornek(lukeY), lukeRot: ornekAci(lukeRot),
    lukeOp: ornek((ms) => sik(ms / 600)),
    dx: ornek((ms) => droid(ms).x), dy: ornek((ms) => droid(ms).y), dr: ornekAci((ms) => droid(ms).r),
    gozOp: ornek((ms) => (ms < GIRIS ? 0 : 0.45 + 0.55 * (Math.sin(ms / 160) > 0.15 ? 1 : 0.35))),
    // Luke -> Droid dürbün gözlem hattı ve hedef halkası (darbeden önce aktif)
    gozlemX: durbunX,
    gozlemY: durbunY,
    gozlemAci: ornekAci((ms) => {
      const d = droid(ms);
      return (Math.atan2(d.y - durbunY, d.x - durbunX) * 180) / Math.PI;
    }),
    gozlemOp: ornek((ms) =>
      ms < GIRIS + 120
        ? 0
        : ms < GIRIS + 650
          ? (ms - GIRIS - 120) / 530
          : ms < VURUS - 40
            ? 0.72 + 0.18 * Math.sin(ms / 240)
            : ms < VURUS + 140
              ? 0.7 * (1 - (ms - VURUS + 40) / 180)
              : 0
    ),
    hedefOlcek: ornek((ms) => (ms < GIRIS + 200 ? 1.35 : ms < GIRIS + 800 ? lerp(1.35, 1, cikis((ms - GIRIS - 200) / 600)) : 1 + 0.03 * Math.sin(ms / 280))),
    // Droid'in kendi zemin taraması (Luke'tan uzağa, aşağı-sağa)
    droidTarAci: ornekAci((ms) => 76 + Math.sin(ms / 620) * 14),
    droidTarOp: ornek((ms) => (ms < GIRIS + 100 ? 0 : ms < DROID_GIT ? 0.28 + 0.14 * Math.sin(ms / 190) : 0)),
    kolRot: ornekAci(kolRot),
    kolKay: ornek((ms) => LA * 0.55 * (1 - uzanim(ms))),
    kolOp: ornek((ms) => (ms < KOL0 - 20 ? 0 : ms < KOL0 + 100 ? (ms - KOL0 + 20) / 120 : ms < 4500 ? 1 : ms < 4700 ? 1 - (ms - 4500) / 200 : 0)),
    iz: ornek((ms) => sik((ms - VURUS) / 110)),
    izOp: ornek((ms) => (ms < VURUS ? 0 : ms < VURUS + 500 ? 1 : ms < VURUS + 900 ? 1 - (ms - VURUS - 500) / 400 : 0)),
    darbeOp: ornek((ms) => (ms < VURUS ? 0 : ms < INIS + 400 ? 1 : sik(1 - (ms - INIS - 400) / 600))),
    inisOp: ornek((ms) => (ms < INIS ? 0 : sik(1 - (ms - INIS) / 1100))),
    gerilim: ornek((ms) => (ms < 2300 ? 0 : ms < 2900 ? (0.9 * (ms - 2300)) / 600 : ms < 3300 ? 0.9 : ms < 3900 ? 0.9 * (1 - (ms - 3300) / 600) : 0)),
    karart: ornek((ms) => sik((ms - 4000) / 1600) * 0.4),
    kar: ornek((ms) => sik(ms / 700)),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 14 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 10 * sarsinti(ms)),
    flas: ornek(flas),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (x: any, y: any, aci?: any): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: x }, { translateY: y }, ...(aci ? [{ rotate: aci }] : [])],
});

export default function HothKarAnimasyonu({ aktif }: { aktif: boolean }) {
  const { width: W, height: H } = useWindowDimensions();
  const azalt = useReducedMotion();
  const [t] = useState(() => new Animated.Value(0));
  const [gorun] = useState(() => new Animated.Value(0));
  const [kar] = useState(() => [new Animated.Value(0.3), new Animated.Value(0.3), new Animated.Value(0.3)]);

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
      t.setValue(2400 / D); // hareket istemeyen kullanıcıya durağan kare: Luke dürbünle droidi gözlüyor
      return undefined;
    }
    const sureler = [9000, 6500, 4200];
    const donguler = kar.map((v, i) =>
      Animated.loop(Animated.timing(v, { toValue: 1, duration: sureler[i], easing: Easing.linear, useNativeDriver: NATIVE }))
    );
    kar.forEach((v) => v.setValue(0));
    donguler.forEach((d) => d.start());
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => {
      anim.stop();
      donguler.forEach((d) => d.stop());
    };
  }, [aktif, azalt, gorun, kar, t]);

  const mutlak = StyleSheet.absoluteFill;
  const slashGap = s.LH * 0.07;
  const hedefBoy = s.DS * 1.12;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* soğuk mavi hava */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient colors={['rgba(120,170,230,0.2)', 'rgba(120,170,230,0)']} style={mutlak} />
      </Animated.View>

      {/* uzak ve orta kar katmanları: sahnenin arkasında */}
      <KarKatman W={W} H={H} n={70} b0={1} b1={2.2} tohum={11} deger={kar[0]} op={Animated.multiply(s.kar, 0.55)} />
      <KarKatman W={W} H={H} n={46} b0={2} b1={3.4} tohum={21} deger={kar[1]} op={Animated.multiply(s.kar, 0.8)} />

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* sağ tarafta Luke'un bastığı hafif kar tepesi */}
        <Animated.View style={[mutlak, { opacity: s.zarf }]}>
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <Defs>
              <SvgGradyan id="hk-tepe" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#8fb4dc" stopOpacity="0" />
                <Stop offset="0.35" stopColor="#9ec2e8" stopOpacity="0.16" />
                <Stop offset="1" stopColor="#d8e9ff" stopOpacity="0.28" />
              </SvgGradyan>
            </Defs>
            <Path
              d={`M${W * (s.genis ? 0.45 : 0)} ${H} Q${s.lx - s.LW * 0.4} ${s.yer - 12} ${s.lx + s.LW * 0.3} ${s.yer - 4} T${W} ${s.yer - 18} L${W} ${H} Z`}
              fill="url(#hk-tepe)"
            />
          </Svg>
        </Animated.View>

        {/* Luke'un dürbününden sonda droidine uzanan gözlem ışığı */}
        <Animated.View style={[kok(s.gozlemX, s.gozlemY, s.gozlemAci), { opacity: s.gozlemOp }]}>
          <View style={{ position: 'absolute', left: 0, top: -s.gozH, width: s.gozMesafe, height: s.gozH * 2 }}>
            <Svg width={s.gozMesafe} height={s.gozH * 2}>
              <Defs>
                <SvgGradyan id="hk-gozlem" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#7ee4ff" stopOpacity="0.38" />
                  <Stop offset="0.45" stopColor="#5cc9ff" stopOpacity="0.16" />
                  <Stop offset="1" stopColor="#5cc9ff" stopOpacity="0.02" />
                </SvgGradyan>
              </Defs>
              <Path d={`M0 ${s.gozH} L${s.gozMesafe} 0 L${s.gozMesafe} ${s.gozH * 2} Z`} fill="url(#hk-gozlem)" />
            </Svg>
          </View>
        </Animated.View>

        {/* Luke Skywalker (dürbünle sağ üstteki droidi gözlüyor) */}
        <Animated.View style={[kok(s.lukeX, s.lukeY, s.lukeRot), { opacity: s.lukeOp }]}>
          <View style={{ position: 'absolute', left: -s.LW / 2, top: -s.LH }}>
            <LukeHoth w={s.LW} h={s.LH} />
          </View>
        </Animated.View>

        {/* sonda droidi (Luke'tan bağımsız olarak sağ-aşağı araziyi tarar) */}
        <Animated.View style={[kok(s.dx, s.dy, s.dr), { opacity: s.zarf }]}>
          {/* droidin kendi kırmızı zemin taraması (Luke'a dönük değil) */}
          <Animated.View
            style={[
              kok(s.gozOfsetX, s.gozOfsetY, s.droidTarAci),
              { opacity: s.droidTarOp },
            ]}
          >
            <View style={{ position: 'absolute', left: 0, top: -s.droidTaramaH, width: s.droidTarama, height: s.droidTaramaH * 2 }}>
              <Svg width={s.droidTarama} height={s.droidTaramaH * 2}>
                <Defs>
                  <SvgGradyan id="hk-droid-tarama" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#ff4d5e" stopOpacity="0.55" />
                    <Stop offset="1" stopColor="#ff4d5e" stopOpacity="0.02" />
                  </SvgGradyan>
                </Defs>
                <Path d={`M0 ${s.droidTaramaH} L${s.droidTarama} 0 L${s.droidTarama} ${s.droidTaramaH * 2} Z`} fill="url(#hk-droid-tarama)" />
              </Svg>
            </View>
          </Animated.View>

          <View style={{ position: 'absolute', left: -s.DS / 2, top: -s.DS / 2 }}>
            <SondaDroid boyut={s.DS} />
            <Animated.View
              style={{
                position: 'absolute',
                left: s.DS / 2 + s.gozOfsetX - s.DS * 0.17,
                top: s.DS / 2 + s.gozOfsetY - s.DS * 0.17,
                opacity: s.gozOp,
              }}
            >
              <Parilti boyut={s.DS * 0.34} id="hk-goz" renkler={['#ffffff', '#ff6a5a', '#ff2a3d']} />
            </Animated.View>
          </View>

          {/* Luke'un dürbün odağını gösteren ince mavi nişangâh */}
          <Animated.View
            style={{
              position: 'absolute',
              left: -hedefBoy / 2,
              top: -hedefBoy / 2,
              width: hedefBoy,
              height: hedefBoy,
              opacity: s.gozlemOp,
              transform: [{ scale: s.hedefOlcek }],
            }}
          >
            <HedefCercesi boyut={hedefBoy} />
          </Animated.View>
        </Animated.View>

        {/* wampa kolu: sağ kenarın ortasından Luke'a doğru savrulur */}
        <Animated.View
          style={{
            position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: s.kolOp,
            transform: [{ translateX: s.px }, { translateY: s.py }, { rotate: s.kolRot }, { translateX: s.kolKay }],
          }}
        >
          <View style={{ position: 'absolute', left: -s.LA + s.CW * 0.8, top: -s.AH / 2 }}>
            <WampaKol w={s.LA - s.CW * 0.8} h={s.AH} />
          </View>
          <View style={{ position: 'absolute', left: -s.LA, top: -s.CH / 2 }}>
            <WampaEl w={s.CW} h={s.CH} />
          </View>
        </Animated.View>

        {/* pençe izleri */}
        <Animated.View style={[kok(s.tx, s.ty, '-30deg'), { opacity: s.izOp }]}>
          {[-1, 0, 1].map((k) => (
            <Animated.View
              key={k}
              style={{
                position: 'absolute', left: -s.LH * 0.45, top: k * slashGap - 3, width: s.LH * 0.9, height: 6,
                transform: [{ scaleX: s.iz }],
              }}
            >
              <View style={{ position: 'absolute', left: 0, right: 0, top: -4, height: 14, borderRadius: 7, backgroundColor: '#ffffff', opacity: 0.25 }} />
              <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 6, borderRadius: 3, backgroundColor: '#ffffff' }} />
            </Animated.View>
          ))}
        </Animated.View>

        {/* darbe ve yere çarpma kar tozu */}
        {s.darbeToz.map((p, i) => (
          <Animated.View
            key={`d${i}`}
            style={{
              position: 'absolute', left: -p.boy / 2, top: -p.boy / 2, width: p.boy, height: p.boy, borderRadius: p.boy,
              backgroundColor: i % 2 ? '#ffffff' : '#cfe4ff', opacity: s.darbeOp.interpolate({ inputRange: [0, 1], outputRange: [0, 0.85] }),
              transform: [{ translateX: p.x }, { translateY: p.y }],
            }}
          />
        ))}
        {s.inisToz.map((p, i) => (
          <Animated.View
            key={`i${i}`}
            style={{
              position: 'absolute', left: -p.boy / 2, top: -p.boy / 2, width: p.boy, height: p.boy, borderRadius: p.boy,
              backgroundColor: '#e8f2ff', opacity: s.inisOp,
              transform: [{ translateX: p.x }, { translateY: p.y }],
            }}
          />
        ))}
      </Animated.View>

      {/* yakın kar katmanı: sahnenin önünde */}
      <KarKatman W={W} H={H} n={26} b0={3.4} b1={6} tohum={31} deger={kar[2]} op={s.kar} />

      {/* karanlıktan yaklaşan tehdit */}
      <Animated.View style={[mutlak, { opacity: s.gerilim }]}>
        <LinearGradient
          colors={['rgba(2,6,14,0)', 'rgba(2,6,14,0.7)']}
          start={{ x: 0.45, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={mutlak}
        />
      </Animated.View>
      <Animated.View style={[mutlak, { backgroundColor: '#0a1424', opacity: s.karart }]} />

      {/* darbe anında ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#f4f8ff', opacity: s.flas }]} />
    </Animated.View>
  );
}
