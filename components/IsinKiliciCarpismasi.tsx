import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '../hooks/useReducedMotion';

const UZUNLUK = 240; // kılıç uzunluğu
const MESAFE = 110; // kabzaların merkezden uzaklığı
const SAP = 44; // kabza uzunluğu
const KALINLIK = 28;

function Katman({ renk, yukseklik, opaklik }: { renk: string; yukseklik: number; opaklik: number }) {
  return (
    <View
      style={{
        position: 'absolute', left: 0, right: 0,
        top: (KALINLIK - yukseklik) / 2,
        height: yukseklik, borderRadius: yukseklik / 2,
        backgroundColor: renk, opacity: opaklik,
      }}
    />
  );
}

type KilicProps = { renk: string; parlak: string; sagda: boolean; aci: Animated.AnimatedInterpolation<string> };

// Kılıç kabzasından döner: dönüş noktası kılıcın kabza ucudur
function Kilic({ renk, parlak, sagda, aci }: KilicProps) {
  const pivot = sagda ? UZUNLUK / 2 : -UZUNLUK / 2;
  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: -KALINLIK / 2,
        left: sagda ? MESAFE - UZUNLUK : -MESAFE,
        width: UZUNLUK,
        height: KALINLIK,
        flexDirection: sagda ? 'row-reverse' : 'row',
        alignItems: 'center',
        transform: [{ translateX: pivot }, { rotate: aci }, { translateX: -pivot }],
      }}
    >
      <View style={stil.sap} />
      <View style={{ flex: 1, height: KALINLIK }}>
        <Katman renk={renk} yukseklik={KALINLIK} opaklik={0.22} />
        <Katman renk={renk} yukseklik={14} opaklik={0.55} />
        <Katman renk={parlak} yukseklik={5} opaklik={1} />
      </View>
    </Animated.View>
  );
}

export default function IsinKiliciCarpismasi({ aktif }: { aktif: boolean }) {
  const azalt = useReducedMotion();
  const native = Platform.OS !== 'web';
  const gorun = useRef(new Animated.Value(0)).current; // efektin genel görünürlüğü
  const salinim = useRef(new Animated.Value(0)).current; // 0 = kılıçlar açık, 1 = çarpışma
  const kivilcim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(gorun, { toValue: aktif ? 1 : 0, duration: 600, useNativeDriver: native }).start();
    if (!aktif) return undefined;

    if (azalt) {
      // Hareket istemeyen kullanıcıya durağan bir kare gösterilir
      salinim.setValue(1);
      kivilcim.setValue(0.6);
      return undefined;
    }

    const dongu = Animated.loop(
      Animated.sequence([
        Animated.timing(salinim, { toValue: 1, duration: 260, easing: Easing.in(Easing.quad), useNativeDriver: native }),
        Animated.parallel([
          Animated.sequence([
            Animated.timing(kivilcim, { toValue: 1, duration: 70, useNativeDriver: native }),
            Animated.timing(kivilcim, { toValue: 0, duration: 320, useNativeDriver: native }),
          ]),
          Animated.timing(salinim, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: native }),
        ]),
        Animated.delay(280),
      ])
    );
    dongu.start();
    return () => dongu.stop();
  }, [aktif, azalt]);

  const maviAci = salinim.interpolate({ inputRange: [0, 1], outputRange: ['-80deg', '-45deg'] });
  const kirmiziAci = salinim.interpolate({ inputRange: [0, 1], outputRange: ['80deg', '45deg'] });

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[StyleSheet.absoluteFill, { opacity: gorun }]}
    >
      {/* çarpışma anında ekran kısa süre parlar */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: '#9ec5ff', opacity: kivilcim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.16] }) },
        ]}
      />
      <View style={stil.merkez}>
        <Kilic renk="#2f7bff" parlak="#d9ecff" sagda={false} aci={maviAci} />
        <Kilic renk="#ff2a3d" parlak="#ffe0e0" sagda aci={kirmiziAci} />
        <Animated.View
          style={[
            stil.kivilcim,
            {
              opacity: kivilcim,
              transform: [{ scale: kivilcim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1.6] }) }],
            },
          ]}
        />
      </View>
    </Animated.View>
  );
}

const stil = StyleSheet.create({
  merkez: { position: 'absolute', left: '50%', top: '78%', width: 1, height: 1 },
  sap: { width: SAP, height: 12, borderRadius: 3, backgroundColor: '#6b7280' },
  // Kılıçların kesişme noktası: kabzaların MESAFE kadar yukarısı (45 derecede)
  kivilcim: {
    position: 'absolute',
    left: -24,
    top: -MESAFE - 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff7d6',
    borderWidth: 6,
    borderColor: 'rgba(255,200,120,0.5)',
  },
});