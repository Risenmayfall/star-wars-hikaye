import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, type } from '../constants/theme';

type Props = { tur?: 'bos' | 'yukleniyor' | 'hata'; baslik: string; mesaj?: string };

export default function BosDurum({ tur = 'bos', baslik, mesaj }: Props) {
  return (
    <View style={stil.kutu} accessibilityLiveRegion="polite">
      {tur === 'yukleniyor' && <ActivityIndicator color={colors.imperial} size="large" />}
      <Text style={[stil.baslik, tur === 'hata' && { color: colors.danger }]}>{baslik}</Text>
      {mesaj ? <Text style={stil.mesaj}>{mesaj}</Text> : null}
    </View>
  );
}

const stil = StyleSheet.create({
  kutu: { alignItems: 'center', padding: space.xl, gap: space.s },
  baslik: { color: colors.text, fontFamily: fonts.displayMedium, fontSize: type.h2, textAlign: 'center' },
  mesaj: { color: colors.textDim, fontFamily: fonts.body, fontSize: type.body, textAlign: 'center', maxWidth: 420 },
});