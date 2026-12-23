import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { colors } from '../constants/theme';

type Baglam = { gec: (hedef: () => void) => void };
const HyperspaceContext = createContext<Baglam>({ gec: (hedef) => hedef() });

export const useHyperspace = () => useContext(HyperspaceContext);

// Her çizginin açısı ve uzaklığı sabit: görüntü her seferinde aynı olur
const cizgiler = Array.from({ length: 36 }, (_, i) => ({
  aci: (360 / 36) * i + (i % 2 ? 3 : 0),
  mesafe: 60 + ((i * 37) % 90),
  mavi: i % 3 === 0,
}));

const NATIVE = Platform.OS !== 'web';

export function HyperspaceProvider({ children }: { children: ReactNode }) {
  const azalt = useReducedMotion();
  const [ilerleme] = useState(() => new Animated.Value(0));
  const mesgul = useRef(false);

  // Önce ekran hiperuzaya girer, tepe noktasında sayfa değişir, sonra ekran açılır
  const gec = useCallback(
    (hedef: () => void) => {
      if (azalt || mesgul.current) {
        hedef();
        return;
      }
      mesgul.current = true;
      Animated.timing(ilerleme, {
        toValue: 1, duration: 380, easing: Easing.in(Easing.cubic), useNativeDriver: NATIVE,
      }).start(() => {
        hedef();
        Animated.timing(ilerleme, {
          toValue: 0, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: NATIVE,
        }).start(() => {
          mesgul.current = false;
        });
      });
    },
    [azalt, ilerleme]
  );

  const deger = useMemo(() => ({ gec }), [gec]);

  return (
    <HyperspaceContext.Provider value={deger}>
      {children}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: colors.space,
              opacity: ilerleme.interpolate({ inputRange: [0, 1], outputRange: [0, 0.9] }),
            },
          ]}
        />
        <View style={stil.merkez}>
          {cizgiler.map((c, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                width: 220,
                height: 2,
                borderRadius: 1,
                backgroundColor: c.mavi ? colors.imperial : '#ffffff',
                opacity: ilerleme.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 0.9, 1] }),
                transform: [
                  { rotate: `${c.aci}deg` },
                  { translateX: ilerleme.interpolate({ inputRange: [0, 1], outputRange: [c.mesafe, c.mesafe + 700] }) },
                  { scaleX: ilerleme.interpolate({ inputRange: [0, 1], outputRange: [0.1, 1.4] }) },
                ],
              }}
            />
          ))}
        </View>
      </View>
    </HyperspaceContext.Provider>
  );
}

const stil = StyleSheet.create({
  merkez: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});