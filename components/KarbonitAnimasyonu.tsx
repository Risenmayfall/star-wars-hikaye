import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Path, Rect, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  BobaSilueti, ChewbaccaSilueti, HanSilueti, LeiaSilueti, StormtrooperSilueti, VaderSilueti,
} from './KarbonitKarakterleri';
import KarbonitBlok from './KarbonitBlok';
import Parilti from './Parilti';
import { cikis, rnd, sik, trap, yumusat } from './animasyonYardimcilari';

const D = 7200; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const GIRIS = 960; // oda belirir
const PLAT0 = 1440; // platform inmeye başlar
const PLAT1 = 2360; // Han çukurda
const BLOK0 = 3240; // karbonit yükselmeye başlar
const BLOK1 = 4360; // karbonit yerine oturur
const BOBA0 = 5000; // Boba Fett belirir
const SON = 6400; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

type KisiProps = { x: number; w: number; h: number; yer: number; dx: any; aci: any; op: any; ayna?: boolean; children: ReactNode };

// Ayakları yerde duran bir karakter: eğilme ayaklardan döner; ayna=true ise yatayda çevrilir
function Kisi({ x, w, h, yer, dx, aci, op, ayna, children }: KisiProps) {
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left: x - w / 2, top: yer - h, width: w, height: h, opacity: op,
        transform: [{ translateX: dx }, { translateY: h / 2 }, { rotate: aci }, { translateY: -h / 2 }, { scaleX: ayna ? -1 : 1 }],
      }}
    >
      {children}
    </Animated.View>
  );
}

type OdaProps = { W: number; H: number; floorY: number; px: number; pw: number };

function Oda({ W, H, floorY, px, pw }: OdaProps) {
  const sol = px - pw / 2;
  const sag = px + pw / 2;
  const ust = H * 0.08;
  const kolonlar = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        x: (W * (i + 0.3 + 0.4 * rnd(i, 3))) / 8,
        w: W * (0.018 + 0.016 * rnd(i, 4)),
      })),
    [W]
  );
  const dikey = useMemo(() => Array.from({ length: Math.ceil(W / 90) }, (_, i) => i * 90 + 20), [W]);
  const izgara = useMemo(() => Array.from({ length: Math.ceil(W / 26) }, (_, i) => i * 26), [W]);
  const seritler = useMemo(() => Array.from({ length: 7 }, (_, i) => i * 12), []);
  const yatay = [0.22, 0.34, 0.5, 0.64];
  const borular = [0.135, 0.17];
  return (
    <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
      <Defs>
        <SvgGradyan id="ko-arka" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#05080d" />
          <Stop offset="1" stopColor="#0d141e" />
        </SvgGradyan>
        <SvgGradyan id="ko-kolon" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#04060a" />
          <Stop offset="0.7" stopColor="#10161f" />
          <Stop offset="1" stopColor="#1b2431" />
        </SvgGradyan>
        <SvgGradyan id="ko-boru" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#1b2531" />
          <Stop offset="0.5" stopColor="#0b1119" />
          <Stop offset="1" stopColor="#05080d" />
        </SvgGradyan>
        <SvgGradyan id="ko-zemin" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#101722" />
          <Stop offset="1" stopColor="#030508" />
        </SvgGradyan>
      </Defs>

      {/* arka duvar ve panel dikişleri */}
      <Rect x={0} y={ust} width={W} height={floorY - ust} fill="url(#ko-arka)" />
      {dikey.map((x) => (
        <Rect key={`v${x}`} x={x} y={H * 0.12} width={1.2} height={floorY - H * 0.12} fill="#000000" opacity={0.35} />
      ))}
      {yatay.map((k) => (
        <Rect key={`h${k}`} x={0} y={H * k} width={W} height={1.4} fill="#000000" opacity={0.4} />
      ))}
      {yatay.map((k) => (
        <Rect key={`hl${k}`} x={0} y={H * k + 1.4} width={W} height={1} fill="#ffb070" opacity={0.05} />
      ))}

      {/* tavan kirişi ve borular */}
      <Rect x={0} y={ust} width={W} height={H * 0.022} fill="#0a0e15" />
      <Rect x={0} y={H * 0.102} width={W} height={1.5} fill="#ffb070" opacity={0.18} />
      {borular.map((k) => (
        <Rect key={`b${k}`} x={0} y={H * k} width={W} height={H * 0.018} fill="url(#ko-boru)" />
      ))}
      {borular.map((k) => (
        <Rect key={`bl${k}`} x={0} y={H * k + 2} width={W} height={1.2} fill="#ffffff" opacity={0.08} />
      ))}

      {/* kolonlar: panel çizgisi ve turuncu ışık yarığı */}
      {kolonlar.map((k, i) => (
        <Rect key={`k${i}`} x={k.x} y={ust} width={k.w} height={floorY - ust} fill="url(#ko-kolon)" />
      ))}
      {kolonlar.map((k, i) => (
        <Rect key={`ky${i}`} x={k.x + k.w * 0.42} y={ust + H * 0.04} width={k.w * 0.16} height={floorY - ust - H * 0.08} fill="#ffb070" opacity={0.1} />
      ))}
      {kolonlar.map((k, i) => (
        <Rect key={`kr${i}`} x={k.x + k.w - 1.5} y={ust} width={1.5} height={floorY - ust} fill="#ffb070" opacity={0.2} />
      ))}

      {/* zemin ve çukur kenarı */}
      <Path d={`M-40 ${floorY} L${sol} ${floorY} L${sol} ${H} L-40 ${H} Z`} fill="url(#ko-zemin)" />
      <Path d={`M${sag} ${floorY} L${W + 40} ${floorY} L${W + 40} ${H} L${sag} ${H} Z`} fill="url(#ko-zemin)" />
      <Path d={`M-40 ${floorY} L${sol} ${floorY} M${sag} ${floorY} L${W + 40} ${floorY}`} stroke="#ffb070" strokeOpacity={0.5} strokeWidth={1.8} />
      {izgara.map((x) =>
        x < sol - 4 || x > sag + 4 ? (
          <Rect key={`z${x}`} x={x} y={floorY + 4} width={1} height={H - floorY} fill="#ffb070" opacity={0.07} />
        ) : null
      )}
      <Rect x={0} y={floorY + 16} width={W} height={1.2} fill="#000000" opacity={0.5} />
      {seritler.map((i) => (
        <Path key={`ts${i}`} d={`M${sol - 84 + i} ${floorY + 2} l8 0 l-4 9 l-8 0 Z`} fill="#ffb070" opacity={0.2} />
      ))}
      {seritler.map((i) => (
        <Path key={`tg${i}`} d={`M${sag + 4 + i} ${floorY + 2} l8 0 l-4 9 l-8 0 Z`} fill="#ffb070" opacity={0.2} />
      ))}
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

  // Yerleşim: hikâye kutusu solda; geniş ekranda sahne kutunun sağındaki alanda
  const genis = W >= H * 1.05;
  const panelSag = (W - Math.min(W, 1000)) / 2 + 620;
  const ax0 = genis ? Math.min(panelSag, W * 0.5) : 0;
  const aw = W - ax0;
  const floorY = H * 0.8;

  const LH = Math.min(H * 0.34, 290);
  const bh = LH * 1.32; // karbonit bloğu
  const bw = bh * 0.4;
  const u = bw / 120;
  const pw = bw * 1.5; // çukurun genişliği
  const clipH = bh + 30;
  const drop = bh + 34; // platformun tamamen gizlendiği derinlik
  const px = ax0 + aw * 0.54;

  const K = {
    han: { h: LH, w: (LH * 100) / 260 },
    leia: { h: LH * 0.96, w: (LH * 0.96 * 100) / 260 },
    chew: { h: LH * 1.3, w: (LH * 1.3 * 140) / 300 },
    vader: { h: LH * 1.22, w: (LH * 1.22 * 130) / 300 },
    troop: { h: LH * 1.02, w: (LH * 1.02 * 100) / 260 },
    boba: { h: LH * 0.78, w: (LH * 0.78 * 90) / 260 },
  };
  const yerlestir = (oran: number, genislik: number) =>
    Math.min(W - genislik / 2 - 4, Math.max(genislik / 2 + 4, ax0 + aw * oran));
    const pos = {
    chew: yerlestir(0.2, K.chew.w),
    leia: yerlestir(0.34, K.leia.w),
    troop1: yerlestir(0.755, K.troop.w),
    vader: yerlestir(0.865, K.vader.w),
    troop2: yerlestir(0.965, K.troop.w),
    boba: yerlestir(0.62, K.boba.w),
  };
  const bobaYer = floorY - H * 0.055;

  // Platformun çukura göre kayması: Han'la iner, sonra karbonitle çıkar
  const platDy = (ms: number) => {
    if (ms < PLAT0) return 0;
    if (ms < PLAT1) return drop * yumusat((ms - PLAT0) / (PLAT1 - PLAT0));
    if (ms < BLOK0) return drop;
    if (ms < BLOK1) return drop * (1 - cikis((ms - BLOK0) / (BLOK1 - BLOK0)));
    return 0;
  };

  // Buhar: hidrolik patlama ve soğuk buhar
  const env = (ms: number) =>
    Math.max(trap(ms, 1320, 1600, 2300, 3000) * 0.8, trap(ms, 3120, 3500, 5700, 6400) * 0.55);
  const puffs = Array.from({ length: 7 }, (_, i) => {
    const per = 1700 + rnd(i, 201) * 900;
    const ofs = rnd(i, 202) * per;
    const fr = (ms: number) => ((ms + ofs) % per) / per;
    return {
      boy: pw * (1.3 + 0.9 * rnd(i, 203)),
      x: px + (rnd(i, 204) - 0.5) * pw * 1.1,
      y: ornek((ms) => floorY - fr(ms) * H * 0.42),
      sc: ornek((ms) => 0.5 + fr(ms)),
      op: ornek((ms) => Math.sin(Math.PI * fr(ms)) * env(ms) * 0.7),
    };
  });

  // Zeminden fırlayan kıvılcımlar
  const kivilcim = Array.from({ length: 16 }, (_, i) => {
    const s0 = 1320 + rnd(i, 211) * 1000;
    const dur = 700 + rnd(i, 212) * 500;
    const vx = (rnd(i, 213) - 0.5) * pw * 1.6;
    const vy = H * (0.1 + 0.18 * rnd(i, 214));
    const p = (ms: number) => sik((ms - s0) / dur);
    return {
      x: ornek((ms) => px + vx * p(ms)),
      y: ornek((ms) => floorY - vy * p(ms) + H * 0.2 * p(ms) * p(ms)),
      op: ornek((ms) => (ms < s0 || ms > s0 + dur ? 0 : 1 - p(ms))),
    };
  });

  // Bloğun çevresinde parıldayan kristaller
  const kristal = Array.from({ length: 10 }, (_, i) => {
    const hz = 0.004 + 0.003 * rnd(i, 224);
    const ph = rnd(i, 225) * 6.28;
    return {
      x: px + (rnd(i, 221) - 0.5) * bw * 2.6,
      y: floorY - bh * (0.08 + 0.9 * rnd(i, 222)) - 8,
      boy: 5 + 5 * rnd(i, 223),
      op: ornek((ms) => trap(ms, 4380, 4700, 6000, 6500) * Math.max(0, Math.sin(ms * hz + ph)) * 0.9),
    };
  });

  const sarsinti = (ms: number) =>
    Math.max(
      0.12 * trap(ms, PLAT0, PLAT0 + 120, PLAT0 + 500, PLAT0 + 700),
      0.08 * trap(ms, BLOK0, BLOK0 + 200, BLOK1 - 200, BLOK1),
      ms >= BLOK1 && ms < BLOK1 + 500 ? 0.7 * (1 - (ms - BLOK1) / 500) : 0
    );
  const bobaIn = (ms: number) => sik((ms - BOBA0) / 700);

  return {
    ax0, aw, floorY, LH, bh, bw, u, pw, clipH, px, K, pos, bobaYer, puffs, kivilcim, kristal,
    giris: ornek((ms) => sik(ms / GIRIS)),
    karart: ornek((ms) => sik(ms / GIRIS) * 0.8),
    sicak: ornek((ms) => sik(ms / GIRIS) * (1 - 0.9 * sik((ms - 2300) / 1100))),
    soguk: ornek((ms) => sik((ms - 2300) / 1200)),
    kirag: ornek((ms) => sik((ms - 2500) / 1500)),
    plat: ornek(platDy),
    hanOp: ornek((ms) => (ms < PLAT1 + 40 ? 1 : 0)),
    blokOp: ornek((ms) => (ms < BLOK0 ? 0 : 1)),
    aura: ornek((ms) => trap(ms, 3400, 4200, 6000, 6600) * (0.8 - 0.2 * (0.5 + 0.5 * Math.sin(ms / 240)))),
    zero: ornek(() => 0),
    zeroAci: ornekAci(() => 0),
    chewAci: ornekAci((ms) => 6 * trap(ms, 4400, 4800, 5600, 6200)),
    leiaAci: ornekAci((ms) => 4 * trap(ms, 4400, 4800, 5600, 6200)),
    leiaDx: ornek((ms) => LH * 0.03 * trap(ms, 4400, 4800, 5600, 6200)),
    bobaOp: ornek(bobaIn),
    bobaDx: ornek((ms) => -K.boba.w * 0.12 * (1 - bobaIn(ms))),
    kapi: ornek((ms) => bobaIn(ms) * 0.7),
    flas: ornek((ms) => (ms >= BLOK1 && ms < BLOK1 + 320 ? 0.18 * (1 - (ms - BLOK1) / 320) : 0)),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 12 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 9 * sarsinti(ms)),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function KarbonitAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(4800 / D); // hareket istemeyen kullanıcıya durağan kare: karbonit yükselmiş
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const glowBoy = s.pw * 3.2;
  const auraBoy = s.bh * 2.2;
  const kapiW = s.K.boba.w * 1.7;
  const kapiH = s.K.boba.h * 1.5;
  const hanW = s.K.han.w;
  const platTop = s.clipH - 8;

  return (
    <Animated.View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}>
      {/* arka plan görselini karartan oda atmosferi */}
      <Animated.View style={[mutlak, { backgroundColor: '#05070b', opacity: s.karart }]} />

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        <Animated.View style={[mutlak, { opacity: s.giris }]}>
          <Oda W={W} H={H} floorY={s.floorY} px={s.px} pw={s.pw} />
        </Animated.View>

        {/* çukurun içi: önce sıcak, sonra soğuk ışık */}
        <Animated.View style={{ position: 'absolute', left: s.px - s.pw / 2, top: s.floorY, width: s.pw, height: H - s.floorY, opacity: s.sicak }}>
          <LinearGradient colors={['rgba(255,150,60,0.85)', 'rgba(70,20,6,0.95)']} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.px - s.pw / 2, top: s.floorY, width: s.pw, height: H - s.floorY, opacity: s.soguk }}>
          <LinearGradient colors={['rgba(190,235,255,0.8)', 'rgba(14,40,66,0.95)']} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.px - glowBoy / 2, top: s.floorY - glowBoy / 2, opacity: Animated.multiply(s.sicak, 0.9), transform: [{ scaleY: 0.55 }] }}>
          <Parilti boyut={glowBoy} id="ko-sicak" renkler={['#fff2d0', '#ff9a3c', '#8a2a08']} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.px - glowBoy / 2, top: s.floorY - glowBoy / 2, opacity: Animated.multiply(s.soguk, 0.9), transform: [{ scaleY: 0.55 }] }}>
          <Parilti boyut={glowBoy} id="ko-soguk" renkler={['#e8f8ff', '#7fc4ee', '#1c4a74']} />
        </Animated.View>

        {/* Boba Fett: arka kapıda */}
        <Animated.View style={{ position: 'absolute', left: s.pos.boba - kapiW / 2, top: s.bobaYer - kapiH, width: kapiW, height: kapiH, opacity: s.kapi }}>
          <LinearGradient colors={['rgba(255,214,150,0)', 'rgba(255,214,150,0.38)']} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Kisi x={s.pos.boba} w={s.K.boba.w} h={s.K.boba.h} yer={s.bobaYer} dx={s.bobaDx} aci={s.zeroAci} op={s.bobaOp}>
          <BobaSilueti w={s.K.boba.w} h={s.K.boba.h} />
        </Kisi>

        {/* sağ taraf: Vader ve stormtrooper'lar */}
        <Kisi x={s.pos.vader} w={s.K.vader.w} h={s.K.vader.h} yer={s.floorY} dx={s.zero} aci={s.zeroAci} op={s.giris} ayna>
          <VaderSilueti w={s.K.vader.w} h={s.K.vader.h} />
        </Kisi>
        <Kisi x={s.pos.troop1} w={s.K.troop.w} h={s.K.troop.h} yer={s.floorY} dx={s.zero} aci={s.zeroAci} op={s.giris} ayna>
          <StormtrooperSilueti w={s.K.troop.w} h={s.K.troop.h} />
        </Kisi>
        <Kisi x={s.pos.troop2} w={s.K.troop.w} h={s.K.troop.h} yer={s.floorY} dx={s.zero} aci={s.zeroAci} op={s.giris} ayna>
          <StormtrooperSilueti w={s.K.troop.w} h={s.K.troop.h} />
        </Kisi>

        {/* sol taraf: Chewbacca ve Leia bloğa doğru eğilir */}
        <Kisi x={s.pos.chew} w={s.K.chew.w} h={s.K.chew.h} yer={s.floorY} dx={s.zero} aci={s.chewAci} op={s.giris}>
          <ChewbaccaSilueti w={s.K.chew.w} h={s.K.chew.h} />
        </Kisi>
        <Kisi x={s.pos.leia} w={s.K.leia.w} h={s.K.leia.h} yer={s.floorY} dx={s.leiaDx} aci={s.leiaAci} op={s.giris}>
          <LeiaSilueti w={s.K.leia.w} h={s.K.leia.h} />
        </Kisi>

        {/* çukur: platform, Han ve karbonit; zemin çizgisinin altına inen her şey kırpılır */}
        <View style={{ position: 'absolute', left: s.px - s.pw / 2, top: s.floorY - s.clipH, width: s.pw, height: s.clipH, overflow: 'hidden' }}>
          <Animated.View
            style={{
              position: 'absolute', left: s.pw * 0.04, top: platTop, width: s.pw * 0.92, height: 8,
              backgroundColor: '#1b2430', borderTopWidth: 1.5, borderTopColor: 'rgba(255,176,112,0.7)',
              transform: [{ translateY: s.plat }],
            }}
          />
          <Animated.View
            style={{
              position: 'absolute', left: s.pw / 2 - hanW / 2, top: platTop - s.K.han.h, width: hanW, height: s.K.han.h,
              opacity: s.hanOp, transform: [{ translateY: s.plat }],
            }}
          >
            <HanSilueti w={hanW} h={s.K.han.h} />
          </Animated.View>
          <Animated.View
            style={{
              position: 'absolute', left: s.pw / 2 - s.bw / 2, top: platTop - s.bh, width: s.bw, height: s.bh,
              opacity: s.blokOp, transform: [{ translateY: s.plat }],
            }}
          >
            <View style={{ position: 'absolute', left: 21.5 * s.u, top: 44 * s.u, width: 77 * s.u, height: 200 * s.u, opacity: 0.85 }}>
              <HanSilueti w={77 * s.u} h={200 * s.u} />
            </View>
            <KarbonitBlok w={s.bw} h={s.bh} />
          </Animated.View>
        </View>

        {/* karbonit yerine oturunca bloğun çevresindeki mavi hale */}
        <Animated.View style={{ position: 'absolute', left: s.px - auraBoy / 2, top: s.floorY - s.bh / 2 - auraBoy / 2, opacity: s.aura }}>
          <Parilti boyut={auraBoy} id="ko-aura" renkler={['#e8f8ff', '#7fc4ee', '#1c4a74']} />
        </Animated.View>
        {s.kristal.map((k, i) => (
          <Animated.View
            key={`k${i}`}
            style={{
              position: 'absolute', left: k.x - k.boy / 2, top: k.y - k.boy / 2, width: k.boy, height: k.boy,
              backgroundColor: '#e8f8ff', opacity: k.op, transform: [{ rotate: '45deg' }],
            }}
          />
        ))}

        {/* buhar */}
        {s.puffs.map((p, i) => (
          <Animated.View
            key={`p${i}`}
            style={{ position: 'absolute', left: p.x - p.boy / 2, top: -p.boy / 2, opacity: p.op, transform: [{ translateY: p.y }, { scale: p.sc }] }}
          >
            <Parilti boyut={p.boy} id="ko-buhar" renkler={['#e6ebf0', '#aab4bf', '#5a6470']} />
          </Animated.View>
        ))}

        {/* zeminden fırlayan kıvılcımlar */}
        {s.kivilcim.map((k, i) => (
          <Animated.View
            key={`s${i}`}
            style={{
              position: 'absolute', left: -2, top: -2, width: 4, height: 4, borderRadius: 2,
              backgroundColor: '#ffc27a', opacity: k.op, transform: [{ translateX: k.x }, { translateY: k.y }],
            }}
          />
        ))}
      </Animated.View>

      {/* renk katmanları: sıcak ışık söner, soğuk ışık yükselir */}
      <Animated.View style={[mutlak, { opacity: s.sicak }]}>
        <LinearGradient colors={['rgba(255,130,50,0)', 'rgba(255,130,50,0.32)']} style={mutlak} />
      </Animated.View>
      <Animated.View style={[mutlak, { opacity: s.soguk }]}>
        <LinearGradient colors={['rgba(120,190,255,0)', 'rgba(120,190,255,0.3)']} style={mutlak} />
      </Animated.View>

      {/* kenarlardan yayılan kırağı */}
      <Animated.View style={[mutlak, { opacity: s.kirag }]}>
        <LinearGradient
          colors={['rgba(210,240,255,0.55)', 'rgba(210,240,255,0)']}
          start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: W * 0.2 }}
        />
        <LinearGradient
          colors={['rgba(210,240,255,0)', 'rgba(210,240,255,0.55)']}
          start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: W * 0.2 }}
        />
        <LinearGradient
          colors={['rgba(210,240,255,0.5)', 'rgba(210,240,255,0)']}
          start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }}
          style={{ position: 'absolute', left: 0, right: 0, top: 0, height: H * 0.22 }}
        />
      </Animated.View>

      {/* karbonit oturunca kısa mavi parlama */}
      <Animated.View style={[mutlak, { backgroundColor: '#d8f0ff', opacity: s.flas }]} />

      {/* kenarlara doğru kararma */}
      <LinearGradient
        colors={['rgba(2,4,8,0.65)', 'rgba(2,4,8,0)', 'rgba(2,4,8,0.65)']}
        start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
        style={mutlak}
      />
    </Animated.View>
  );
}