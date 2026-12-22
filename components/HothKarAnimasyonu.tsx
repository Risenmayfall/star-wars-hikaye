import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradyan, Path, Rect, Stop } from 'react-native-svg';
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

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const cikis2 = (k: number) => 1 - Math.pow(1 - k, 2);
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
    [n, W, H]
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

  // Yerleşim
  const genis = W >= H * 1.05;
  const yer = H * 0.8; // kar zemin çizgisi
  const LH = Math.min(H * 0.36, 320); // Luke yüksekliği
  const LW = (LH * 120) / 260;
  const lx = genis ? W * 0.3 : W * 0.36;
  const tx = lx; // darbenin hedefi: Luke'un gövdesi
  const ty = yer - LH * 0.58;
  const DS = Math.min(H * 0.22, W * 0.22, 190); // droid boyutu
  const hx0 = genis ? W * 0.56 : W * 0.64;
  const hy0 = H * 0.26;

  // Droid'in yolu: sağ üstten girer, havada sallanır, sonda yukarı kaçar
  const droid = (ms: number) => {
    if (ms < GIRIS) {
      const e = cikis(ms / GIRIS);
      return { x: lerp(W + DS, hx0, e), y: lerp(-DS, hy0, e), r: -14 * (1 - e) };
    }
    const bx = Math.sin(ms / 700) * W * 0.01;
    const by = Math.sin(ms / 520) * H * 0.008;
    if (ms < DROID_GIT) return { x: hx0 + bx, y: hy0 + by, r: Math.sin(ms / 900) * 3 };
    const k = Math.pow(sik((ms - DROID_GIT) / 1000), 2);
    return { x: hx0 + bx + W * 0.25 * k, y: hy0 + by - (hy0 + DS * 1.6) * k, r: -10 * k };
  };
  const tarama = Math.hypot(tx - hx0, ty - hy0) * 0.95; // tarama ışığının uzunluğu
  const taramaH = tarama * 0.14;

  // Luke: sallanır, darbeyle geriye savrulur ve yığılır (dönüş ekseni ayakları)
  const lukeDx = -LH * 0.35;
  const lukeX = (ms: number) => lx + lukeDx * cikis(sik((ms - VURUS) / 800));
  const lukeY = (ms: number) =>
    yer - Math.sin(Math.PI * sik((ms - VURUS) / 500)) * LH * 0.14 + (1 - cikis(sik(ms / 700))) * 22;
  const lukeRot = (ms: number) =>
    ms < VURUS ? Math.sin(ms / 700) * 1.2 * sik(ms / GIRIS) : -82 * cikis(sik((ms - VURUS) / 650));

  // Wampa kolu: ekranın sağ üstündeki omuzdan, Luke'a doğru savrulur
  const px = W * 1.1;
  const py = H * 0.02;
  const AH = Math.max(90, Math.min(H * 0.22, 190)); // kol kalınlığı
  const CH = AH * 1.1;
  const CW = CH * 1.2; // el boyutu
  const mesafe = Math.hypot(tx - px, ty - py);
  const LA = mesafe + CW * 0.15; // kolun tamamı
  const rS = (Math.atan2(ty - py, tx - px) * 180) / Math.PI - 180; // darbe açısı
  const rW = rS + 50; // geri çekilmiş açı
  const rE = rS + 75; // sonda kaçış açısı
  const kolRot = (ms: number) => {
    if (ms < KOL0) return rW + 12;
    if (ms < HAZIR) return lerp(rW + 12, rW, yumusat((ms - KOL0) / (HAZIR - KOL0)));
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
    const m = LH * (0.5 + 0.9 * rnd(i, 92));
    return {
      boy: 6 + rnd(i, 93) * 12,
      x: pD.interpolate({ inputRange: [0, 1], outputRange: [tx, tx + Math.cos(a) * m] }),
      y: pD.interpolate({ inputRange: [0, 1], outputRange: [ty, ty + Math.sin(a) * m + LH * 0.2] }),
    };
  });
  const pI = ornek((ms) => sik((ms - INIS) / 1100));
  const ix = lx + lukeDx - LH * 0.5;
  const iy = yer - LH * 0.06;
  const inisToz = Array.from({ length: 12 }, (_, i) => {
    const sx = (rnd(i, 95) - 0.5) * LH * 1.2;
    const h = LH * (0.2 + 0.3 * rnd(i, 96));
    return {
      boy: 7 + rnd(i, 97) * 13,
      x: pI.interpolate({ inputRange: [0, 1], outputRange: [ix, ix + sx] }),
      y: pI.interpolate({ inputRange: [0, 0.4, 1], outputRange: [iy, iy - h, iy + LH * 0.05] }),
    };
  });

  return {
    LH, LW, DS, hx0, hy0, tx, ty, px, py, AH, CH, CW, LA, tarama, taramaH, yer,
    darbeToz, inisToz, pD, pI,
    zarf: ornek((ms) => sik(ms / GIRIS)),
    lukeX: ornek(lukeX), lukeY: ornek(lukeY), lukeRot: ornekAci(lukeRot),
    lukeOp: ornek((ms) => sik(ms / 600)),
    dx: ornek((ms) => droid(ms).x), dy: ornek((ms) => droid(ms).y), dr: ornekAci((ms) => droid(ms).r),
    gozOp: ornek((ms) => (ms < GIRIS ? 0 : 0.45 + 0.55 * (Math.sin(ms / 110) > 0.2 ? 1 : 0.3))),
    tarX: ornek((ms) => droid(ms).x), tarY: ornek((ms) => droid(ms).y),
    tarAci: ornekAci((ms) => {
      const d = droid(ms);
      return (Math.atan2(ty - d.y, tx - d.x) * 180) / Math.PI + Math.sin(ms / 450) * 3;
    }),
    tarOp: ornek((ms) => (ms < GIRIS + 100 ? 0 : ms < 4300 ? 0.3 + 0.25 * Math.sin(ms / 160) : ms < 4400 ? (0.3 * (4400 - ms)) / 100 : 0)),
    kolRot: ornekAci(kolRot),
    kolKay: ornek((ms) => LA * 0.55 * (1 - uzanim(ms))),
    kolOp: ornek((ms) => (ms < KOL0 - 20 ? 0 : ms < KOL0 + 100 ? (ms - KOL0 + 20) / 120 : ms < 4500 ? 1 : ms < 4700 ? 1 - (ms - 4500) / 200 : 0)),
    iz: ornek((ms) => sik((ms - VURUS) / 110)),
    izOp: ornek((ms) => (ms < VURUS ? 0 : ms < VURUS + 500 ? 1 : ms < VURUS + 900 ? 1 - (ms - VURUS - 500) / 400 : 0)),
    darbeOp: ornek((ms) => (ms < VURUS ? 0 : ms < INIS + 400 ? sik((VURUS + 160 - ms) / 160) * 0 + 1 : sik(1 - (ms - INIS - 400) / 600))),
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
  const native = Platform.OS !== 'web';
  const t = useRef(new Animated.Value(0)).current;
  const gorun = useRef(new Animated.Value(0)).current;
  const kar = useRef([new Animated.Value(0.3), new Animated.Value(0.3), new Animated.Value(0.3)]).current;

  const s = useMemo(() => kurSahne(W, H, t), [W, H]);
  const opaklik = useMemo(() => Animated.multiply(gorun, s.sonuk), [s]);

  // Bölüm aktif olunca bir kez oynar; çıkıp yeniden girilirse baştan oynar
  useEffect(() => {
    if (!aktif) {
      Animated.timing(gorun, { toValue: 0, duration: 300, useNativeDriver: native }).start(({ finished }) => {
        if (finished) t.setValue(0);
      });
      return undefined;
    }
    t.setValue(0);
    Animated.timing(gorun, { toValue: 1, duration: 200, useNativeDriver: native }).start();
    if (azalt) {
      t.setValue(2400 / D); // hareket istemeyen kullanıcıya durağan kare: Luke gözetliyor
      return undefined;
    }
    const sureler = [9000, 6500, 4200];
    const donguler = kar.map((v, i) =>
      Animated.loop(Animated.timing(v, { toValue: 1, duration: sureler[i], easing: Easing.linear, useNativeDriver: native }))
    );
    kar.forEach((v) => v.setValue(0));
    donguler.forEach((d) => d.start());
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: native });
    anim.start();
    return () => {
      anim.stop();
      donguler.forEach((d) => d.stop());
    };
  }, [aktif, azalt]);

  const mutlak = StyleSheet.absoluteFill;
  const slashGap = s.LH * 0.07;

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
        {/* Luke'un altındaki gölge ve Luke */}
        <Animated.View style={[kok(s.lukeX, s.lukeY, s.lukeRot), { opacity: s.lukeOp }]}>
          <View style={{ position: 'absolute', left: -s.LW / 2, top: -s.LH }}>
            <LukeHoth w={s.LW} h={s.LH} />
          </View>
        </Animated.View>

        {/* sonda droid ve tarama ışığı */}
        <Animated.View style={[kok(s.tarX, s.tarY, s.tarAci), { opacity: s.tarOp }]}>
          <View style={{ position: 'absolute', left: 0, top: -s.taramaH, width: s.tarama, height: s.taramaH * 2 }}>
            <Svg width={s.tarama} height={s.taramaH * 2}>
              <Defs>
                <SvgGradyan id="hk-tarama" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#ff4d5e" stopOpacity="0.8" />
                  <Stop offset="1" stopColor="#ff4d5e" stopOpacity="0.04" />
                </SvgGradyan>
              </Defs>
              <Path d={`M0 ${s.taramaH} L${s.tarama} 0 L${s.tarama} ${s.taramaH * 2} Z`} fill="url(#hk-tarama)" />
            </Svg>
          </View>
        </Animated.View>
        <Animated.View style={[kok(s.dx, s.dy, s.dr), { opacity: s.zarf }]}>
          <View style={{ position: 'absolute', left: -s.DS / 2, top: -s.DS / 2 }}>
            <SondaDroid boyut={s.DS} />
            <Animated.View style={{ position: 'absolute', left: s.DS * 0.3, top: s.DS * 0.34, opacity: s.gozOp }}>
              <Parilti boyut={s.DS * 0.4} id="hk-goz" renkler={['#ffffff', '#ff6a5a', '#ff2a3d']} />
            </Animated.View>
          </View>
        </Animated.View>

        {/* wampa kolu: omuzdan Luke'a doğru savrulur */}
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
          start={{ x: 0.35, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={mutlak}
        />
      </Animated.View>
      <Animated.View style={[mutlak, { backgroundColor: '#0a1424', opacity: s.karart }]} />

      {/* darbe anında ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#f4f8ff', opacity: s.flas }]} />
    </Animated.View>
  );
}