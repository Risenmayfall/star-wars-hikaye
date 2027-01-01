import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { NabooSenatoPodu, SenatoKubbesiMekan, SenatoKursu } from './SenatoMekan';
import { cikis, lerp, sik, trap } from './animasyonYardimcilari';

const D = 7400; // toplam süre (ms)
const ADIM = 40; // örnekleme aralığı
const SON = 6450; // sönüş başlar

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
  const cx = ax0 + aw * 0.52;

  const kubbeBoy = genis ? Math.min(aw * 0.84, H * 0.72, 460) : Math.min(aw * 0.88, H * 0.52, 340);
  const kubbeY = genis ? H * 0.46 : H * 0.38;

  const kursuW = kubbeBoy * 0.28;
  const kursuH = (kursuW * 150) / 110;
  const podW = kubbeBoy * 0.24;
  const podH = (podW * 48) / 90;

  return {
    cx, kubbeBoy, kubbeY, kursuW, kursuH, podW, podH,
    zarf: ornek((ms) => trap(ms, 0, 950, SON, D)),
    // Naboo podu sağ locadan ayrılıp merkezdeki ışığa doğru süzülür
    podX: ornek((ms) => {
      if (ms < 1000) return cx + kubbeBoy * 0.34;
      if (ms < 2850) return lerp(cx + kubbeBoy * 0.34, cx + kubbeBoy * 0.08, cikis((ms - 1000) / 1850));
      return cx + kubbeBoy * 0.08 + Math.sin(ms / 780) * 5;
    }),
    podY: ornek((ms) => {
      if (ms < 1000) return kubbeY - kubbeBoy * 0.06;
      if (ms < 2850) return lerp(kubbeY - kubbeBoy * 0.06, kubbeY + kubbeBoy * 0.06, cikis((ms - 1000) / 1850));
      return kubbeY + kubbeBoy * 0.06 + Math.cos(ms / 620) * 4;
    }),
    // Güvensizlik oylaması sırasında kürsüden yayılan altın-mavi ışık halkası
    halkaSc: ornek((ms) => (ms < 2900 ? 0.2 : lerp(0.2, 2.3, cikis(sik((ms - 2900) / 1900))))),
    halkaOp: ornek((ms) => (ms < 2900 ? 0 : ms < 3250 ? (ms - 2900) / 350 : sik(1 - (ms - 3250) / 1550) * 0.65)),
    kursuY: ornek((ms) => kubbeY + kubbeBoy * 0.14 + Math.sin(ms / 900) * 3),
    sonuk: t.interpolate({ inputRange: [0, SON / D, 1], outputRange: [1, 1, 0] }),
  };
}

export default function CoruscantAnimasyonu({ aktif }: { aktif: boolean }) {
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
      t.setValue(3300 / D); // durağan kare: Naboo podu merkezde oylamayı başlatıyor
      return undefined;
    }
    const anim = Animated.timing(t, { toValue: 1, duration: D, easing: Easing.linear, useNativeDriver: NATIVE });
    anim.start();
    return () => anim.stop();
  }, [aktif, azalt, gorun, t]);

  const mutlak = StyleSheet.absoluteFill;
  const halkaBoy = s.kubbeBoy * 0.36;

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[mutlak, { overflow: 'hidden', opacity: opaklik }]}
    >
      {/* Coruscant Senato altın-lacivert atmosfer */}
      <Animated.View style={[mutlak, { opacity: s.zarf }]}>
        <LinearGradient
          colors={['rgba(28,36,72,0)', 'rgba(32,42,84,0.34)', 'rgba(12,16,32,0.58)']}
          start={{ x: 0.32, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mutlak}
        />
      </Animated.View>

      {/* Galaktik Senato kubbesi */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.kubbeBoy / 2,
          top: s.kubbeY - s.kubbeBoy / 2,
          width: s.kubbeBoy,
          height: s.kubbeBoy,
          opacity: s.zarf,
        }}
      >
        <SenatoKubbesiMekan w={s.kubbeBoy} h={s.kubbeBoy} />
      </Animated.View>

      {/* Güvensizlik oylaması ışık halkası */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - halkaBoy / 2,
          top: s.kubbeY + s.kubbeBoy * 0.08 - halkaBoy / 2,
          width: halkaBoy,
          height: halkaBoy,
          borderRadius: halkaBoy / 2,
          borderWidth: 2.5,
          borderColor: '#ffd47a',
          opacity: s.halkaOp,
          transform: [{ scale: s.halkaSc }],
        }}
      />

      {/* Şansölye kürsüsü */}
      <Animated.View
        style={{
          position: 'absolute',
          left: s.cx - s.kursuW * 0.9,
          top: -s.kursuH * 0.5,
          width: s.kursuW,
          height: s.kursuH,
          opacity: s.zarf,
          transform: [{ translateY: s.kursuY }],
        }}
      >
        <SenatoKursu w={s.kursuW} h={s.kursuH} />
      </Animated.View>

      {/* Naboo podu (Padmé kürsüye doğru ilerliyor) */}
      <Animated.View
        style={{
          position: 'absolute',
          left: -s.podW / 2,
          top: -s.podH / 2,
          width: s.podW,
          height: s.podH,
          opacity: s.zarf,
          transform: [{ translateX: s.podX }, { translateY: s.podY }],
        }}
      >
        <NabooSenatoPodu w={s.podW} h={s.podH} />
      </Animated.View>
    </Animated.View>
  );
}
