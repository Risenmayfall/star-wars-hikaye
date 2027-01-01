import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { colors } from '../constants/theme';

type Baglam = { gec: (hedef: () => void) => void };
const HyperspaceContext = createContext<Baglam>({ gec: (hedef) => hedef() });

export const useHyperspace = () => useContext(HyperspaceContext);

const NATIVE = Platform.OS !== 'web';

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// 64 sabit yıldız çizgisi: iki derinlik katmanı, doğal açı ve kalınlık dağılımı
const cizgiler = Array.from({ length: 64 }, (_, i) => {
  const yakin = i % 3 === 0;
  const ton = i % 5;
  return {
    aci: (360 / 64) * i + (rnd(i, 1) - 0.5) * 4.2,
    mesafe: yakin ? 28 + rnd(i, 2) * 70 : 50 + rnd(i, 2) * 140,
    boy: yakin ? 280 + rnd(i, 3) * 190 : 140 + rnd(i, 3) * 140,
    kalinlik: yakin ? 3.2 : 1.8,
    ucus: yakin ? 860 : 560,
    renk: ton === 0 ? '#7ae4ff' : ton === 1 ? colors.imperial : ton === 2 ? '#c4e6ff' : '#ffffff',
  };
});

export function HyperspaceProvider({ children }: { children: ReactNode }) {
  const azalt = useReducedMotion();
  const [ilerleme] = useState(() => new Animated.Value(0));
  const [flas] = useState(() => new Animated.Value(0));
  const mesgul = useRef(false);

  // Önce güçlü bir ışık hızı sıçraması + merkez parlaması, tepe anında sayfa değişir, sonra süzülerek açılır
  const gec = useCallback(
    (hedef: () => void) => {
      if (azalt || mesgul.current) {
        hedef();
        return;
      }
      mesgul.current = true;
      flas.setValue(0);
      Animated.parallel([
        Animated.timing(ilerleme, {
          toValue: 1,
          duration: 440,
          easing: Easing.in(Easing.exp),
          useNativeDriver: NATIVE,
        }),
        Animated.sequence([
          Animated.delay(250),
          Animated.timing(flas, {
            toValue: 1,
            duration: 190,
            easing: Easing.in(Easing.quad),
            useNativeDriver: NATIVE,
          }),
        ]),
      ]).start(() => {
        hedef();
        Animated.parallel([
          Animated.timing(ilerleme, {
            toValue: 0,
            duration: 560,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: NATIVE,
          }),
          Animated.timing(flas, {
            toValue: 0,
            duration: 340,
            easing: Easing.out(Easing.quad),
            useNativeDriver: NATIVE,
          }),
        ]).start(() => {
          mesgul.current = false;
        });
      });
    },
    [azalt, flas, ilerleme]
  );

  const deger = useMemo(() => ({ gec }), [gec]);

  return (
    <HyperspaceContext.Provider value={deger}>
      {children}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* derin uzay karartması */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: '#020512',
              opacity: ilerleme.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 0.65, 0.96] }),
            },
          ]}
        />

        {/* hiperuzay yıldız çizgileri */}
        <View style={stil.merkez}>
          {cizgiler.map((c, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                width: c.boy,
                height: c.kalinlik,
                borderRadius: c.kalinlik,
                backgroundColor: c.renk,
                opacity: ilerleme.interpolate({ inputRange: [0, 0.18, 0.8, 1], outputRange: [0, 0.92, 1, 1] }),
                transform: [
                  { rotate: `${c.aci}deg` },
                  {
                    translateX: ilerleme.interpolate({
                      inputRange: [0, 1],
                      outputRange: [c.mesafe, c.mesafe + c.ucus],
                    }),
                  },
                  {
                    scaleX: ilerleme.interpolate({
                      inputRange: [0, 0.35, 1],
                      outputRange: [0.06, 0.9, 2.3],
                    }),
                  },
                ],
              }}
            />
          ))}

          {/* merkezdeki parlak tünel halkası */}
          <Animated.View
            style={{
              position: 'absolute',
              width: 240,
              height: 240,
              borderRadius: 120,
              backgroundColor: '#9cebff',
              opacity: flas.interpolate({ inputRange: [0, 1], outputRange: [0, 0.42] }),
              transform: [{ scale: flas.interpolate({ inputRange: [0, 1], outputRange: [0.25, 3.6] }) }],
            }}
          />
        </View>

        {/* tam sıçrama anında kısa parlak mavi-beyaz flaş */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: '#d9f6ff',
              opacity: flas.interpolate({ inputRange: [0, 1], outputRange: [0, 0.58] }),
            },
          ]}
        />
      </View>
    </HyperspaceContext.Provider>
  );
}

const stil = StyleSheet.create({
  merkez: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
