import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { afisler } from '../src/data/afisler';
import type { Icerik } from '../src/data/icerikler';
import { colors, fonts, radius, space } from '../constants/theme';

type Props = { icerik: Icerik; onPress?: () => void };

export default function IcerikKarti({ icerik, onPress }: Props) {
  const afis = afisler[icerik.id];

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${icerik.baslik}, ${icerik.yil}`}
      style={stil.kart}
    >
      <View style={stil.afis}>
        {afis ? (
          <Image source={afis} style={stil.gorsel} accessibilityLabel={`${icerik.baslik} afişi`} />
        ) : (
          <LinearGradient colors={[colors.surfaceHi, colors.surface]} style={[StyleSheet.absoluteFill, stil.yer]}>
            <Text style={stil.yerYazi}>{icerik.baslik.charAt(0)}</Text>
          </LinearGradient>
        )}
      </View>

      <View style={stil.alt}>
        <Text style={stil.baslik} numberOfLines={2}>{icerik.baslik}</Text>
        <Text style={stil.meta}>{icerik.grup} · {icerik.yil}</Text>
      </View>
    </Pressable>
  );
}

const stil = StyleSheet.create({
  kart: { flex: 1, gap: space.s },
  afis: {
    aspectRatio: 2 / 3,
    borderRadius: radius.m,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  // resizeMode burada, style içinde: görsel kutuya kesilmeden sığar
  gorsel: { width: '100%', height: '100%', resizeMode: 'contain' },
  yer: { alignItems: 'center', justifyContent: 'center' },
  yerYazi: { color: colors.imperial, fontFamily: fonts.display, fontSize: 96, opacity: 0.35 },
  alt: { gap: 2, paddingHorizontal: space.xs },
  baslik: { color: colors.text, fontFamily: fonts.display, fontSize: 18 },
  meta: { color: colors.textDim, fontFamily: fonts.bodyMedium, fontSize: 14 },
});