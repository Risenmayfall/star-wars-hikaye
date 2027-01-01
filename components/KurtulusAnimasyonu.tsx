import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  KurtulusKoprusu,
  KurtulusReaktor,
  KurtulusYildirim,
  KurtulusYukariYildirim,
} from './KurtulusMekan';
import { DetayliLuke, DetayliPalpatine, DetayliVader } from './KurtulusKarakterleri';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import { cikis, kare, lerp, rnd, sik, trap } from './animasyonYardimcilari';

const D = 8800; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const KALDIR = 3900; // Vader Palpatine'i başının üstüne kaldırır
const FIRLAT = 4850; // Vader çitlerin arkasından Palpatine'i şafta fırlatır
const PATLA = 6250; // reaktörde mavi enerji patlaması
const SON = 7900; // sönüş başlar

const NATIVE = Platform.OS !== 'web';

const sarsinti = (ms: number) => {
  if (ms >= 1200 && ms < 3800) return 0.2;
  if (ms >= PATLA && ms < PATLA + 850) return 1 - (ms - PATLA) / 850;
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

  const kopruY = genis ? H * 0.72 : H * 0.75;
  const kopruH = H - kopruY;
  const saftW = Math.min(aw * 0.25, 162);
  const saftX = W - saftW;
  const kopruW = saftX - ax0 + 18;

  // Köprü güvertesinin tam üst yüzeyi (TahtKoprusu viewBox 420x120 içinde y ≈ 84)
  const zeminY = kopruY + kopruH * 0.7;
  // Korkuluğun bittiği yer (TahtKoprusu içinde x = 342) — Vader ASLA bu çizgiyi geçmez!
  const citSonX = ax0 + kopruW * (342 / 420);

  // 3 detaylı karakterin boyutları
  const vaderH = genis ? Math.min(H * 0.43, aw * 0.48, 305) : Math.min(H * 0.33, 235);
  const vaderW = (vaderH * 210) / 295;
  const palpH = vaderH * 0.88;
  const palpW = (palpH * 180) / 260;

  // Luke yerde sırtüstü yatıyor (viewBox 220x120)
  const lukeW = genis ? Math.min(aw * 0.34, 215) : Math.min(aw * 0.44, 180);
  const lukeH = (lukeW * 120) / 220;
  const lukeX = ax0 + aw * 0.04;
  const lukeY = zeminY - lukeH * (108 / 120); // gövdesi tam köprü zemininde

  // Palpatine ayakta (alt tabanı y ≈ 250 / 260 tam zeminde)
  const palpDurusX = Math.min(citSonX - vaderW * 0.82, ax0 + aw * 0.5);
  const palpDurusY = zeminY - palpH * (250 / 260);

  // Vader ayakta (bot tabanı y ≈ 284 / 295 tam zeminde — HİÇ havada durmaz!)
  const vaderY = zeminY - vaderH * (284 / 295);
  const vaderBasX = citSonX - vaderW * 0.55; // korkuluktan güvenli uzaklıkta arkada
  const vaderTutX = palpDurusX - vaderW * 0.12;
  const vaderAtisX = citSonX - vaderW * 0.58; // çitlerin GERİSİNDE durup fırlatır

  const vaderX = (ms: number) => {
    if (ms < 3200) return vaderBasX;
    if (ms < KALDIR) return lerp(vaderBasX, vaderTutX, cikis((ms - 3200) / (KALDIR - 3200)));
    if (ms < FIRLAT) return lerp(vaderTutX, vaderAtisX, cikis((ms - KALDIR) / (FIRLAT - KALDIR)));
    return vaderAtisX;
  };

  // Palpatine: ayakta -> Vader'ın ellerinde baş üstünde -> korkuluğun ÜSTÜNDEN şafta düşer
  const palpX = (ms: number) => {
    if (ms < KALDIR) return palpDurusX;
    if (ms < FIRLAT) return vaderX(ms) + vaderW * 0.5;
    return lerp(vaderAtisX + vaderW * 0.52, saftX + saftW * 0.56, cikis(sik((ms - FIRLAT) / 860)));
  };
  const palpY = (ms: number) => {
    if (ms < KALDIR) return palpDurusY;
    if (ms < KALDIR + 420) return lerp(palpDurusY, vaderY - palpH * 0.5, cikis((ms - KALDIR) / 420));
    if (ms < FIRLAT) return vaderY - palpH * 0.5 + Math.sin(ms / 140) * 3;
    const k = kare(sik((ms - FIRLAT) / (PATLA - FIRLAT)));
    // önce hafif yukarı yay çizip çitlerin üstünden şafta düşer
    const yay = Math.sin(sik((ms - FIRLAT) / 550) * Math.PI) * 32;
    return lerp(vaderY - palpH * 0.5, H + palpH * 0.4, k) - yay;
  };
  const palpRot = (ms: number) => {
    if (ms < KALDIR) return 0;
    if (ms < FIRLAT) return lerp(0, 74, cikis((ms - KALDIR) / 420));
    return 74 + sik((ms - FIRLAT) / (PATLA - FIRLAT)) * 220;
  };
  const palpScale = (ms: number) => (ms < FIRLAT ? 1 : lerp(1, 0.34, sik((ms - FIRLAT) / (PATLA - FIRLAT))));

  // Yıldırım Palpatine'in ellerinden yerde yatan Luke'un eline doğru iner
  const elX = palpDurusX - palpW * 0.42;
  const elY = palpDurusY + palpH * 0.44;
  const lukeElX = lukeX + lukeW * (178 / 220);
  const lukeElY = lukeY + lukeH * (20 / 120);
  const boltW = Math.max(110, elX - lukeElX + 36);
  const boltH = (boltW * 120) / 220;

  const saldiri = (ms: number) => (ms < 1050 || ms >= KALDIR - 40 ? 0 : 0.72 + 0.28 * Math.abs(Math.sin(ms / 55)));
  const yildirimFrame = (hedef: 0 | 1 | 2) =>
    ornek((ms) => (Math.floor(ms / 75) % 3 === hedef ? saldiri(ms) : 0));

  return {
    ax0, aw, kopruY, kopruH, kopruW, saftX, saftW,
    lukeX, lukeY, lukeW, lukeH,
    palpW, palpH, vaderW, vaderH,
    boltW, boltH,
    boltX: lukeElX - 18,
    boltY: (elY + lukeElY) / 2 - boltH * 0.52,
    zarf: ornek((ms) => trap(ms, 0, 820, SON, D)),
    lukeTitremeX: ornek((ms) => (ms >= 1050 && ms < KALDIR ? Math.sin(ms / 24) * 2.5 : 0)),
    lukeTitremeY: ornek((ms) => (ms >= 1050 && ms < KALDIR ? Math.cos(ms / 28) * 1.5 : 0)),
    palpX: ornek(palpX),
    palpY: ornek(palpY),
    palpRot: ornekAci(palpRot),
    palpScale: ornek(palpScale),
    palpOp: ornek((ms) => (ms < PATLA ? trap(ms, 0, 750, PATLA - 120, PATLA) : 0)),
    palpNormalOp: ornek((ms) => (ms < KALDIR ? 1 : 0)),
    palpKalkikOp: ornek((ms) => (ms >= KALDIR ? 1 : 0)),
    vaderX: ornek(vaderX),
    vaderY,
    vaderDurusOp: ornek((ms) => (ms < KALDIR ? 1 : 0)),
    vaderKaldirOp: ornek((ms) => (ms >= KALDIR ? 1 : 0)),
    yildirim0: yildirimFrame(0),
    yildirim1: yildirimFrame(1),
    yildirim2: yildirimFrame(2),
    yukariYildirimOp: ornek((ms) => (ms >= KALDIR && ms < FIRLAT + 450 ? 0.65 + 0.35 * Math.sin(ms / 42) : 0)),
    pPat: ornek((ms) => sik((ms - PATLA) / 1400)),
    patlamaSutunOp: ornek((ms) => (ms < PATLA ? 0 : ms < PATLA + 160 ? (ms - PATLA) / 160 : sik(1 - (ms - PATLA - 160) / 1300))),
    patlamaSutunSc: ornek((ms) => (ms < PATLA ? 0.2 : lerp(0.4, 1.5, cikis(sik((ms - PATLA) / 1100))))),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 41) - 0.5) * 2 * 12 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 42) - 0.5) * 2 * 8 * sarsinti(ms)),
    flas: ornek((ms) => {
      const fY = ms >= 1050 && ms < KALDIR ? 0.07 + 0.05 * Math.abs(Math.sin(ms / 75)) : 0;
      const fP = ms < PATLA ? 0 : ms < PATLA + 60 ? (0.62 * (ms - PATLA)) / 60 : ms < PATLA + 750 ? 0.62 * (1 - (ms - PATLA - 60) / 690) : 0;
      return Math.max(fY, fP);
    }),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function KurtulusAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(4450 / D); // durağan kare: Vader köprüde sağlam durarak Palpatine'i kaldırmış
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const yukW = s.palpW * 0.95;
  const yukH = (yukW * 160) / 170;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* karanlık mavi-mor taht odası atmosferi */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(12,18,40,0)', 'rgba(20,28,68,0.45)', 'rgba(6,10,24,0.72)']}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* sağdaki parlak mavi reaktör şaftı */}
        <Animated.View style={{ position: 'absolute', left: s.saftX, top: 0, width: s.saftW, height: H, opacity: s.zarf }}>
          <KurtulusReaktor w={s.saftW} h={H} />
        </Animated.View>

        {/* reaktörden yükselen enerji patlama sütunu */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.saftX + s.saftW * 0.08,
            top: 0,
            width: s.saftW * 0.84,
            height: H,
            opacity: s.patlamaSutunOp,
            transform: [{ scaleX: s.patlamaSutunSc }],
          }}
        >
          <LinearGradient
            colors={['rgba(120,215,255,0)', 'rgba(130,225,255,0.68)', '#ffffff']}
            locations={[0, 0.55, 1]}
            style={mutlak}
          />
        </Animated.View>

        {/* çelik yürüme köprüsü ve korkuluk (karakterlerin arkasında değil, altında) */}
        <Animated.View style={{ position: 'absolute', left: s.ax0, top: s.kopruY, width: s.kopruW, height: s.kopruH, opacity: s.zarf }}>
          <KurtulusKoprusu w={s.kopruW} h={s.kopruH} />
        </Animated.View>

        {/* Darth Vader (botları tam köprü zeminine basar, çitlerin gerisinde kalır) */}
        <Animated.View
          style={{
            position: 'absolute',
            left: 0,
            top: s.vaderY,
            width: s.vaderW,
            height: s.vaderH,
            opacity: s.zarf,
            transform: [{ translateX: s.vaderX }],
          }}
        >
          <Animated.View style={[mutlak, { opacity: s.vaderDurusOp }]}>
            <DetayliVader w={s.vaderW} h={s.vaderH} poz="durus" />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.vaderKaldirOp }]}>
            <DetayliVader w={s.vaderW} h={s.vaderH} poz="kaldir" />
          </Animated.View>
        </Animated.View>

        {/* İmparator Palpatine (ayakta -> kaldırılış -> çitlerin üstünden şafta düşüş) */}
        <Animated.View
          style={{
            position: 'absolute',
            left: -s.palpW / 2,
            top: 0,
            width: s.palpW,
            height: s.palpH,
            opacity: s.palpOp,
            transform: [
              { translateX: s.palpX },
              { translateY: s.palpY },
              { rotate: s.palpRot },
              { scale: s.palpScale },
            ],
          }}
        >
          <Animated.View style={[mutlak, { opacity: s.palpNormalOp }]}>
            <DetayliPalpatine w={s.palpW} h={s.palpH} />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.palpKalkikOp }]}>
            <DetayliPalpatine w={s.palpW} h={s.palpH} ellerKalkik />
          </Animated.View>
        </Animated.View>

        {/* Luke Skywalker (köprü zemininde sırtüstü yatıyor) */}
        <Animated.View
          style={{
            position: 'absolute',
            left: s.lukeX,
            top: s.lukeY,
            width: s.lukeW,
            height: s.lukeH,
            opacity: s.zarf,
            transform: [{ translateX: s.lukeTitremeX }, { translateY: s.lukeTitremeY }],
          }}
        >
          <DetayliLuke w={s.lukeW} h={s.lukeH} />
        </Animated.View>

        {/* Palpatine -> yerde yatan Luke dallanan Güç yıldırımı (3 hızlı kare) */}
        <Animated.View style={{ position: 'absolute', left: s.boltX, top: s.boltY, width: s.boltW, height: s.boltH, opacity: s.yildirim0 }}>
          <KurtulusYildirim w={s.boltW} h={s.boltH} kare={0} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.boltX, top: s.boltY, width: s.boltW, height: s.boltH, opacity: s.yildirim1 }}>
          <KurtulusYildirim w={s.boltW} h={s.boltH} kare={1} />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', left: s.boltX, top: s.boltY, width: s.boltW, height: s.boltH, opacity: s.yildirim2 }}>
          <KurtulusYildirim w={s.boltW} h={s.boltH} kare={2} />
        </Animated.View>

        {/* kaldırılırken tavana doğru çakan başıboş yıldırım */}
        <Animated.View
          style={{
            position: 'absolute',
            left: -yukW / 2,
            top: -yukH * 0.72,
            width: yukW,
            height: yukH,
            opacity: s.yukariYildirimOp,
            transform: [{ translateX: s.palpX }, { translateY: s.palpY }],
          }}
        >
          <KurtulusYukariYildirim w={yukW} h={yukH} />
        </Animated.View>

        {/* reaktör şaftındaki büyük enerji patlaması */}
        <CarpismaPatlamasi x={s.saftX + s.saftW * 0.5} y={H * 0.84} p={s.pPat} boyut={s.saftW * 2.8} />
      </Animated.View>

      {/* yıldırım ve reaktör patlaması flaşı */}
      <Animated.View style={[mutlak, { backgroundColor: '#c9e6ff', opacity: s.flas }]} />
    </Animated.View>
  );
}
