import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useReducedMotion } from '../hooks/useReducedMotion';

const hero = require('../assets/images/hero.jpg');

const UZAY = '#04060c';
const SIFIR = 'rgba(4,6,12,0)';

const NATIVE = Platform.OS !== 'web';

export default function ShipScene(_: { yukseklik?: number }) {
  const azalt = useReducedMotion();
  const [yakin] = useState(() => new Animated.Value(0));

  // Görsel çok yavaş yaklaşıp uzaklaşır, sahneye derinlik verir
  useEffect(() => {
    if (azalt) return;
    const dongu = Animated.loop(
      Animated.sequence([
        Animated.timing(yakin, { toValue: 1, duration: 22000, easing: Easing.inOut(Easing.quad), useNativeDriver: NATIVE }),
        Animated.timing(yakin, { toValue: 0, duration: 22000, easing: Easing.inOut(Easing.quad), useNativeDriver: NATIVE }),
      ])
    );
    dongu.start();
    return () => dongu.stop();
  }, [azalt, yakin]);

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', backgroundColor: UZAY }]} pointerEvents="none">
      <Animated.Image
        source={hero}
        resizeMode="cover"
        accessibilityLabel="İmparatorluk yıldız destroyeri, isyancı gemisini kovalıyor"
        style={[
          StyleSheet.absoluteFill,
          { width: '100%', height: '100%' },
          { transform: [{ scale: yakin.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) }] },
        ]}
      />

      {/* başlığın okunması için genel karartma */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(4,6,12,0.45)' }]} />

      {/* alt kenar uzay rengine karışır, sonraki bölümlere yumuşak geçiş sağlar */}
      <LinearGradient
        colors={[SIFIR, UZAY]}
        locations={[0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}