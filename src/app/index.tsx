import { useEffect, useState } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import ShipScene from '../../components/ShipScene';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { colors, fonts, space } from '../../constants/theme';

export default function Index() {
  const { width, height } = useWindowDimensions();
  const yukseklik = Math.max(height, 640);
  const baslikBoyu = Math.min(96, width * 0.11);

  const azalt = useReducedMotion();
  const [gorun] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (azalt) return gorun.setValue(1);
    Animated.timing(gorun, {
      toValue: 1, duration: 1800, delay: 700,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [azalt, gorun]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.space }}>
      <View style={{ height: yukseklik }}>
        <ShipScene yukseklik={yukseklik} />

        <Animated.View style={[stil.baslikAlani, { opacity: gorun }]} pointerEvents="none">
          <Text style={stil.giris}>Çok uzun zaman önce, çok uzak bir galakside…</Text>
          <Text
            accessibilityRole="header"
            style={[stil.baslik, { fontSize: baslikBoyu, letterSpacing: baslikBoyu * 0.1 }]}
          >
            STAR WARS
          </Text>
          <Text style={stil.alt}>Galaksinin hikâyeleri: üçlemeler, diziler ve son haberler.</Text>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const stil = StyleSheet.create({
  baslikAlani: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.l,
    gap: space.m,
  },
  giris: { color: colors.gold, fontFamily: fonts.bodyMedium, fontSize: 16, textAlign: 'center' },
  baslik: {
    color: colors.text,
    fontFamily: fonts.display,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 24,
  },
  alt: {
    color: colors.textDim,
    fontFamily: fonts.body,
    fontSize: 18,
    textAlign: 'center',
    maxWidth: 480,
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowRadius: 12,
  },
});