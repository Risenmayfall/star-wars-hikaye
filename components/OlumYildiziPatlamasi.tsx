import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradyan, Path, Rect, Stop } from 'react-native-svg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AlderaanCatlak } from './Alderaan';
import OlumYildizi from './OlumYildizi';
import CarpismaPatlamasi from './CarpismaPatlamasi';
import Parilti from './Parilti';

const D = 7200; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const GIRIS = 800; // Ölüm Yıldızı belirir
const TORP0 = 1400; // torpido yola çıkar
const VURUS = 2200; // torpido bacaya girer
const KIRIK = 4000; // büyük patlama
const SON = 6600; // sönüş başlar
const ERUPT = [2800, 3040, 3280, 3520, 3760]; // zincirleme patlama anları
// Zincirleme patlama noktaları: kürenin merkezine göre, yarıçap biriminde
const NOKTA: [number, number][] = [[-0.3, -0.45], [0.35, -0.3], [-0.5, 0.2], [0.2, 0.45], [0.55, 0.15]];

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const sik = (k: number) => Math.max(0, Math.min(1, k));
const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
const cikis2 = (k: number) => 1 - Math.pow(1 - k, 2);

// Ekran sarsıntısının şiddeti: zincirleme patlamada artar, büyük patlamada en yüksek
const sarsinti = (ms: number) =>
  ms >= 2800 && ms < KIRIK ? 0.2 + (0.5 * (ms - 2800)) / (KIRIK - 2800) : ms >= KIRIK && ms < KIRIK + 1300 ? 1 - (ms - KIRIK) / 1300 : 0;

const flas = (ms: number) => {
  const f1 = ms < VURUS ? 0 : ms < VURUS + 40 ? (0.22 * (ms - VURUS)) / 40 : ms < VURUS + 280 ? 0.22 * (1 - (ms - VURUS - 40) / 240) : 0;
  const f2 =
    ms < KIRIK ? 0
    : ms < KIRIK + 80 ? (0.98 * (ms - KIRIK)) / 80
    : ms < KIRIK + 300 ? 0.98
    : ms < KIRIK + 1300 ? 0.98 * (1 - (ms - KIRIK - 300) / 1000)
    : 0;
  return Math.max(f1, f2);
};

function kurSahne(W: number, H: number, t: Animated.Value) {
  const ornek = (f: (ms: number) => number) => {
    const girdi: number[] = [];
    const cikti: number[] = [];
    for (let ms = 0; ms <= D; ms += ADIM) { girdi.push(ms / D); cikti.push(f(ms)); }
    return t.interpolate({ inputRange: girdi, outputRange: cikti, extrapolate: 'clamp' });
  };

  // Yerleşim: geniş ekranda Ölüm Yıldızı sağ yarıda; dar ekranda ortada
  const genis = W >= H * 1.05;
  const Rds = genis ? Math.min(W * 0.2, H * 0.32) : Math.min(W * 0.3, H * 0.2);
  const dsx = genis ? W * 0.62 : W * 0.5;
  const dsy = genis ? H * 0.48 : H * 0.42;
  const SZ = (Rds * 1000) / 480; // OlumYildizi çiziminin kutusu
  const psz = Rds * 2.4; // çatlak çiziminin kutusu (yarıçap 100/240)
  const port = { x: dsx - Rds * 0.55, y: dsy + Rds * 0.12 }; // egzoz bacası
  const hx = 120 + ((port.x - dsx) / Rds) * 100; // baca, çatlak çiziminin koordinatında
  const hy = 120 + ((port.y - dsy) / Rds) * 100;

  // Torpido: ekranın solundan bacaya
  const bas = { x: -60, y: port.y + H * 0.2 };
  const tdx = port.x - bas.x;
  const tdy = port.y - bas.y;
  const tdist = Math.hypot(tdx, tdy);
  const taci = `${(Math.atan2(tdy, tdx) * 180) / Math.PI}deg`;
  const LT = Math.max(140, Rds * 1.0);

  // X-wing lazer atışları: soldan Ölüm Yıldızı'nın sol kenarına
  const atislar = [0, 1, 2, 3, 4].map((i) => {
    const t0 = 700 + i * 260;
    const fi = Math.PI + (i - 2) * 0.28;
    const hdx = dsx + Math.cos(fi) * Rds * 0.93 - -40;
    const hdy = dsy + Math.sin(fi) * Rds * 0.93 - H * (0.55 + 0.08 * i);
    const dist = Math.hypot(hdx, hdy);
    return {
      x: -40, y: H * (0.55 + 0.08 * i),
      aci: `${(Math.atan2(hdy, hdx) * 180) / Math.PI}deg`,
      ilerle: ornek((ms) => sik((ms - t0) / 450) * dist),
      op: ornek((ms) => (ms < t0 ? 0 : ms < t0 + 450 ? 1 : 0)),
    };
  });

  // Zincirleme patlamalar ve çatlaktan sızan ışık huzmeleri
  const patlamalar = NOKTA.map(([nx, ny], i) => {
    const T = ERUPT[i];
    return {
      x: dsx + nx * Rds,
      y: dsy + ny * Rds,
      aci: `${(Math.atan2(ny, nx) * 180) / Math.PI}deg`,
      p: ornek((ms) => sik((ms - T) / 1000)),
      huzme: ornek((ms) => (ms < T ? 0 : ms < T + 120 ? (ms - T) / 120 : ms < KIRIK ? 0.85 : ms < KIRIK + 500 ? 0.85 * (1 - (ms - KIRIK) / 500) : 0)),
    };
  });

  // Büyük patlamadan sonra savrulan enkaz
  const pD = ornek((ms) => (ms < KIRIK ? 0 : cikis2(sik((ms - KIRIK) / 3000))));
  const enkaz = Array.from({ length: 16 }, (_, i) => {
    const a = rnd(i, 71) * Math.PI * 2;
    const r0 = Rds * 0.6 * Math.sqrt(rnd(i, 72));
    const bx = dsx + Math.cos(a) * r0;
    const by = dsy + Math.sin(a) * r0;
    const m = Rds * (1.4 + 3 * rnd(i, 73));
    const boy = Rds * (0.1 + 0.2 * rnd(i, 74));
    const yon = Math.atan2(Math.sin(a), Math.cos(a));
    const nk = Array.from({ length: 6 }, (_, k) => {
      const ak = (k / 6) * Math.PI * 2 + (rnd(i * 7 + k, 75) - 0.5) * 0.6;
      const rr = (boy / 2) * (0.6 + 0.5 * rnd(i * 7 + k, 76));
      return [Math.cos(ak) * rr, Math.sin(ak) * rr];
    });
    const d = nk.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
    const spin = (rnd(i, 77) - 0.5) * 900;
    return {
      boy, d, sicak: i % 3 === 0,
      tx: pD.interpolate({ inputRange: [0, 1], outputRange: [bx, bx + Math.cos(yon) * m] }),
      ty: pD.interpolate({ inputRange: [0, 1], outputRange: [by, by + Math.sin(yon) * m] }),
      rot: pD.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${spin}deg`] }),
      sc: pD.interpolate({ inputRange: [0, 1], outputRange: [1, 0.5] }),
    };
  });
  const kivilcim = Array.from({ length: 26 }, (_, i) => {
    const a = rnd(i, 81) * Math.PI * 2;
    const m = Rds * (2 + 4 * rnd(i, 82));
    return {
      boy: 2 + rnd(i, 83) * 4,
      renk: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffb15a' : '#ff6a2a',
      tx: pD.interpolate({ inputRange: [0, 1], outputRange: [dsx, dsx + Math.cos(a) * m] }),
      ty: pD.interpolate({ inputRange: [0, 1], outputRange: [dsy, dsy + Math.sin(a) * m] }),
    };
  });

  const halka = (gecikme: number, sure: number) => ornek((ms) => sik((ms - KIRIK - gecikme) / sure));

  return {
    Rds, dsx, dsy, SZ, psz, port, hx, hy, bas, taci, LT, atislar, patlamalar, enkaz, kivilcim,
    // Ölüm Yıldızı: girişte belirir, büyük patlamada kaybolur
    dsOp: ornek((ms) => sik(ms / GIRIS) * (ms < KIRIK ? 1 : ms < KIRIK + 200 ? 1 - (ms - KIRIK) / 200 : 0)),
    // torpido
    torpX: ornek((ms) => sik((ms - TORP0) / (VURUS - TORP0)) * tdist),
    torpOp: ornek((ms) => (ms < TORP0 ? 0 : ms < VURUS ? 1 : 0)),
    // baca parıltısı: yanıp söner, sonra sabit parlar
    bacaOp: ornek((ms) => (ms < GIRIS ? 0 : ms < VURUS ? 0.35 + 0.25 * Math.sin(ms / 160) : ms < KIRIK ? 1 : 0)),
    pBaca: ornek((ms) => sik((ms - VURUS) / 900)),
    // çatlaklar ve iç ısı
    isi: ornek((ms) => (ms < VURUS ? 0 : ms < KIRIK ? 0.15 + 0.55 * sik((ms - VURUS) / 1800) + 0.1 * Math.sin(ms / 90) : 0)),
    catA: ornek((ms) => sik((ms - VURUS) / 200)),
    catB: ornek((ms) => sik((ms - VURUS - 300) / 1400)),
    tint: ornek((ms) => (ms < 2800 ? 0 : ms < KIRIK ? (0.08 * (ms - 2800)) / (KIRIK - 2800) : ms < KIRIK + 1500 ? 0.12 * (1 - (ms - KIRIK) / 1500) : 0)),
    // büyük patlama
    p2: ornek((ms) => sik((ms - KIRIK) / 1800)),
    atesOlcek: ornek((ms) => (ms < KIRIK ? 0.2 : 0.2 + 2.2 * cikis(sik((ms - KIRIK) / 1500)))),
    atesOp: ornek((ms) => (ms < KIRIK ? 0 : ms < KIRIK + 60 ? 1 : sik(1 - (ms - KIRIK - 60) / 1700))),
    r1: halka(0, 1600),
    r2: halka(160, 1900),
    enkazOp: ornek((ms) => (ms < KIRIK ? 0 : ms < 5400 ? 1 : sik(1 - (ms - 5400) / 1000))),
    shx: ornek((ms) => (rnd(Math.floor(ms / ADIM), 61) - 0.5) * 2 * 12 * sarsinti(ms)),
    shy: ornek((ms) => (rnd(Math.floor(ms / ADIM), 62) - 0.5) * 2 * 9 * sarsinti(ms)),
    flas: ornek(flas),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

const kok = (x: number, y: number, aci?: string): any => ({
  position: 'absolute', left: 0, top: 0, width: 0, height: 0,
  transform: [{ translateX: x }, { translateY: y }, ...(aci ? [{ rotate: aci }] : [])],
});

const NATIVE = Platform.OS !== 'web';

export default function OlumYildiziPatlamasi({ aktif }: { aktif: boolean }) {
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
      t.setValue(3400 / D); // hareket istemeyen kullanıcıya durağan kare: küre içeriden kızarmış
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const ateşBoy = s.Rds * 3;
  const halkaBoy = s.Rds * 2;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* zincirleme patlama sırasında sahne turuncuya boyanır */}
      <Animated.View style={[mutlak, { backgroundColor: '#ff8a3c', opacity: s.tint }]} />

      <Animated.View style={[mutlak, { transform: [{ translateX: s.shx }, { translateY: s.shy }] }]}>
        {/* Ölüm Yıldızı, iç ısı ve çatlaklar */}
        <Animated.View
          style={{ position: 'absolute', left: s.dsx - s.SZ / 2, top: s.dsy - s.SZ / 2, width: s.SZ, height: s.SZ, opacity: s.dsOp }}
        >
          <OlumYildizi boyut={s.SZ} />
        </Animated.View>
        <Animated.View
          style={{ position: 'absolute', left: s.dsx - s.psz / 2, top: s.dsy - s.psz / 2, width: s.psz, height: s.psz, opacity: s.dsOp }}
        >
          <Animated.View style={[mutlak, { opacity: s.isi }]}>
            <AlderaanCatlak boyut={s.psz} hx={s.hx} hy={s.hy} mod="isi" />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.catA }]}>
            <AlderaanCatlak boyut={s.psz} hx={s.hx} hy={s.hy} mod="kisa" />
          </Animated.View>
          <Animated.View style={[mutlak, { opacity: s.catB }]}>
            <AlderaanCatlak boyut={s.psz} hx={s.hx} hy={s.hy} mod="tam" />
          </Animated.View>
        </Animated.View>

        {/* egzoz bacasının parıltısı */}
        <Animated.View style={[kok(s.port.x, s.port.y), { opacity: s.bacaOp }]}>
          <View style={{ position: 'absolute', left: -s.Rds * 0.18, top: -s.Rds * 0.18 }}>
            <Parilti boyut={s.Rds * 0.36} id="baca-parilti" renkler={['#ffffff', '#ffcf7a', '#ff6a1a']} />
          </View>
        </Animated.View>

        {/* X-wing lazer atışları */}
        {s.atislar.map((a, i) => (
          <View key={i} style={kok(a.x, a.y, a.aci)}>
            <Animated.View style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: a.op, transform: [{ translateX: a.ilerle }] }}>
              <View style={{ position: 'absolute', left: -72, top: -3, width: 72, height: 6 }}>
                <Svg width={72} height={6}>
                  <Defs>
                    <SvgGradyan id="atis" x1="0" y1="0" x2="1" y2="0">
                      <Stop offset="0" stopColor="#ff2a3d" stopOpacity="0" />
                      <Stop offset="0.7" stopColor="#ff4d5e" stopOpacity="0.9" />
                      <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                    </SvgGradyan>
                  </Defs>
                  <Rect x={0} y={0} width={72} height={6} rx={3} fill="url(#atis)" />
                </Svg>
              </View>
            </Animated.View>
          </View>
        ))}

        {/* proton torpidosu */}
        <View style={kok(s.bas.x, s.bas.y, s.taci)}>
          <Animated.View style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: s.torpOp, transform: [{ translateX: s.torpX }] }}>
            <View style={{ position: 'absolute', left: -s.LT, top: -5, width: s.LT, height: 10 }}>
              <Svg width={s.LT} height={10}>
                <Defs>
                  <SvgGradyan id="torpido-kuyruk" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#2a8cff" stopOpacity="0" />
                    <Stop offset="0.6" stopColor="#7fd0ff" stopOpacity="0.7" />
                    <Stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                  </SvgGradyan>
                </Defs>
                <Rect x={0} y={0} width={s.LT} height={10} rx={5} fill="url(#torpido-kuyruk)" />
                <Rect x={s.LT * 0.3} y={3.5} width={s.LT * 0.7} height={3} rx={1.5} fill="#ffffff" opacity={0.9} />
              </Svg>
            </View>
            <View style={{ position: 'absolute', left: -s.Rds * 0.14, top: -s.Rds * 0.14 }}>
              <Parilti boyut={s.Rds * 0.28} id="torpido-basi" renkler={['#ffffff', '#9fe3ff', '#2a8cff']} />
            </View>
          </Animated.View>
        </View>

        {/* bacadaki ilk patlama */}
        <CarpismaPatlamasi x={s.port.x} y={s.port.y} p={s.pBaca} boyut={s.Rds * 1.2} />

        {/* çatlaklardan sızan ışık huzmeleri ve zincirleme patlamalar */}
        {s.patlamalar.map((p, i) => (
          <View key={i}>
            <Animated.View style={[kok(p.x, p.y, p.aci), { opacity: p.huzme }]}>
              <View style={{ position: 'absolute', left: 0, top: -7, width: s.Rds * 1.1, height: 14 }}>
                <Svg width={s.Rds * 1.1} height={14}>
                  <Defs>
                    <SvgGradyan id="huzme" x1="0" y1="0" x2="1" y2="0">
                      <Stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                      <Stop offset="0.4" stopColor="#ffb15a" stopOpacity="0.6" />
                      <Stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
                    </SvgGradyan>
                  </Defs>
                  <Rect x={0} y={0} width={s.Rds * 1.1} height={14} rx={7} fill="url(#huzme)" />
                </Svg>
              </View>
            </Animated.View>
            <CarpismaPatlamasi x={p.x} y={p.y} p={p.p} boyut={s.Rds * 0.9} />
          </View>
        ))}

        {/* büyük patlama: ateş topu */}
        <Animated.View style={[kok(s.dsx, s.dsy), { opacity: s.atesOp, transform: [{ translateX: s.dsx }, { translateY: s.dsy }, { scale: s.atesOlcek }] }]}>
          <View style={{ position: 'absolute', left: -ateşBoy / 2, top: -ateşBoy / 2 }}>
            <Parilti boyut={ateşBoy} id="ates-topu-ds" renkler={['#ffffff', '#ffc866', '#ff5a1a']} />
          </View>
        </Animated.View>

        {/* şok halkaları */}
        <Animated.View
          style={{
            position: 'absolute', left: s.dsx - halkaBoy / 2, top: s.dsy - halkaBoy / 2, width: halkaBoy, height: halkaBoy,
            borderRadius: halkaBoy / 2, borderWidth: 3, borderColor: 'rgba(255,236,200,0.95)',
            opacity: s.r1.interpolate({ inputRange: [0, 0.08, 1], outputRange: [0, 0.9, 0] }),
            transform: [{ scale: s.r1.interpolate({ inputRange: [0, 1], outputRange: [0.2, 4.4] }) }],
          }}
        />
        <Animated.View
          style={{
            position: 'absolute', left: s.dsx - halkaBoy / 2, top: s.dsy - halkaBoy / 2, width: halkaBoy, height: halkaBoy,
            borderRadius: halkaBoy / 2, borderWidth: 2, borderColor: 'rgba(255,150,90,0.85)',
            opacity: s.r2.interpolate({ inputRange: [0, 0.08, 1], outputRange: [0, 0.8, 0] }),
            transform: [{ scale: s.r2.interpolate({ inputRange: [0, 1], outputRange: [0.2, 3.6] }) }],
          }}
        />

        {/* enkaz parçaları */}
        {s.enkaz.map((e, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: s.enkazOp,
              transform: [{ translateX: e.tx }, { translateY: e.ty }, { rotate: e.rot }, { scale: e.sc }],
            }}
          >
            <View style={{ position: 'absolute', left: -e.boy * 0.7, top: -e.boy * 0.7 }}>
              <Svg width={e.boy * 1.4} height={e.boy * 1.4} viewBox={`${-e.boy * 0.7} ${-e.boy * 0.7} ${e.boy * 1.4} ${e.boy * 1.4}`}>
                <Path d={e.d} fill="none" stroke="#ff7a1a" strokeWidth={5} strokeOpacity={0.35} strokeLinejoin="round" />
                <Path d={e.d} fill={e.sicak ? '#7a3b1a' : '#4a5160'} stroke="#ffb15a" strokeWidth={1.6} strokeLinejoin="round" />
              </Svg>
            </View>
          </Animated.View>
        ))}

        {/* kıvılcımlar */}
        {s.kivilcim.map((k, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', left: -k.boy / 2, top: -k.boy / 2, width: k.boy, height: k.boy,
              borderRadius: k.boy / 2, backgroundColor: k.renk, opacity: s.enkazOp,
              transform: [{ translateX: k.tx }, { translateY: k.ty }],
            }}
          />
        ))}

        {/* büyük patlama: kıvılcım, halka ve mercek flaşı */}
        <CarpismaPatlamasi x={s.dsx} y={s.dsy} p={s.p2} boyut={s.Rds * 5} />
      </Animated.View>

      {/* torpido vuruşunda ve büyük patlamada ekran parlar */}
      <Animated.View style={[mutlak, { backgroundColor: '#fff6e6', opacity: s.flas }]} />
    </Animated.View>
  );
}