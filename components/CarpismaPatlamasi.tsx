import { memo, useMemo } from 'react';
import { Animated, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

type Props = { x: number; y: number; p: any; boyut: number }; // p: 0..1 arası ilerleme

const RENKLER = ['#fff6d8', '#ffd27a', '#ff9a4a', '#bcd8ff', '#ff6a5a', '#ffffff'];
const ADET = 26;

// Sabit tohumlu rastgelelik: her çalıştırmada aynı kıvılcımlar çıkar
const r = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function CarpismaPatlamasi({ x, y, p, boyut }: Props) {
  const kivilcimlar = useMemo(
    () =>
      Array.from({ length: ADET }, (_, i) => ({
        aci: (360 / ADET) * i + (r(i, 1) - 0.5) * 14,
        mesafe: boyut * (0.22 + 0.42 * r(i, 2)) * (i % 5 === 0 ? 1.25 : 1),
        uzun: 16 + 30 * r(i, 3),
        kalin: i % 4 === 0 ? 3.2 : 2,
        omur: 0.4 + 0.5 * r(i, 4),
        renk: RENKLER[i % RENKLER.length],
      })),
    [boyut]
  );

  const halka = boyut * 0.5;
  const cekirdek = boyut * 0.3;
  const flasGen = boyut * 1.5;

  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      {/* büyük ışık hâlesi: sahneyi aydınlatır */}
      <Animated.View
        style={{
          position: 'absolute', left: -boyut / 2, top: -boyut / 2, width: boyut, height: boyut,
          opacity: p.interpolate({ inputRange: [0, 0.06, 0.3, 1], outputRange: [0, 1, 0.35, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0.3, 1, 1.3] }) }],
        }}
      >
        <Svg width={boyut} height={boyut}>
          <Defs>
            <RadialGradient id="hale" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
              <Stop offset="0.12" stopColor="#ffeec2" stopOpacity="0.75" />
              <Stop offset="0.35" stopColor="#b9a7ff" stopOpacity="0.3" />
              <Stop offset="1" stopColor="#b9a7ff" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={boyut / 2} cy={boyut / 2} r={boyut / 2} fill="url(#hale)" />
        </Svg>
      </Animated.View>

      {/* sıcak çekirdek */}
      <Animated.View
        style={{
          position: 'absolute', left: -cekirdek / 2, top: -cekirdek / 2, width: cekirdek, height: cekirdek,
          opacity: p.interpolate({ inputRange: [0, 0.04, 0.22, 1], outputRange: [0, 1, 0, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 0.22, 1], outputRange: [0.5, 1.1, 1.2] }) }],
        }}
      >
        <Svg width={cekirdek} height={cekirdek}>
          <Defs>
            <RadialGradient id="cekirdek" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <Stop offset="0.4" stopColor="#fff3cf" stopOpacity="0.8" />
              <Stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={cekirdek / 2} cy={cekirdek / 2} r={cekirdek / 2} fill="url(#cekirdek)" />
        </Svg>
      </Animated.View>

      {/* mercek flaşı: yatay ve dikey ışık çizgisi */}
      {[0, 90].map((donus) => (
        <Animated.View
          key={donus}
          style={{
            position: 'absolute', left: -flasGen / 2, top: -7, width: flasGen, height: 14,
            opacity: p.interpolate({ inputRange: [0, 0.05, 0.3, 1], outputRange: [0, donus ? 0.6 : 1, 0, 0] }),
            transform: [
              { rotate: `${donus}deg` },
              { scaleX: p.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.2, donus ? 0.5 : 1, 1.1] }) },
            ],
          }}
        >
          <Svg width={flasGen} height={14}>
            <Defs>
              <LinearGradient id="flas" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#bcd8ff" stopOpacity="0" />
                <Stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
                <Stop offset="1" stopColor="#ffb4b4" stopOpacity="0" />
              </LinearGradient>
            </Defs>
            <Rect x={0} y={5} width={flasGen} height={4} rx={2} fill="url(#flas)" />
          </Svg>
        </Animated.View>
      ))}

      {/* iki şok halkası */}
      <Animated.View
        style={{
          position: 'absolute', left: -halka / 2, top: -halka / 2, width: halka, height: halka,
          borderRadius: halka / 2, borderWidth: 2, borderColor: 'rgba(200,225,255,0.9)',
          opacity: p.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, 0.9, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.15, 1.7] }) }],
        }}
      />
      <Animated.View
        style={{
          position: 'absolute', left: -halka / 2, top: -halka / 2, width: halka, height: halka,
          borderRadius: halka / 2, borderWidth: 1.5, borderColor: 'rgba(255,190,150,0.8)',
          opacity: p.interpolate({ inputRange: [0, 0.12, 0.2, 1], outputRange: [0, 0, 0.7, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 0.12, 1], outputRange: [0.1, 0.1, 2.1] }) }],
        }}
      />

      {/* kıvılcımlar: hızlı çıkar, yavaşlar, hafif aşağı düşer */}
      <Animated.View
        style={{
          position: 'absolute', left: 0, top: 0,
          transform: [{ translateY: p.interpolate({ inputRange: [0, 1], outputRange: [0, boyut * 0.07] }) }],
        }}
      >
        {kivilcimlar.map((k, i) => (
          <View
            key={i}
            style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: [{ rotate: `${k.aci}deg` }] }}
          >
            <Animated.View
              style={{
                position: 'absolute', left: 0, top: -k.kalin / 2, width: k.uzun, height: k.kalin,
                borderRadius: k.kalin, backgroundColor: k.renk,
                opacity: p.interpolate({
                  inputRange: [0, 0.04, k.omur * 0.6, k.omur, 1],
                  outputRange: [0, 1, 0.85, 0, 0],
                }),
                transform: [
                  {
                    translateX: p.interpolate({
                      inputRange: [0, 0.25, 0.6, 1],
                      outputRange: [0, k.mesafe * 0.6, k.mesafe * 0.88, k.mesafe],
                    }),
                  },
                  { scaleX: p.interpolate({ inputRange: [0, 0.1, 1], outputRange: [0.3, 1, 0.35] }) },
                ],
              }}
            />
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

export default memo(CarpismaPatlamasi);