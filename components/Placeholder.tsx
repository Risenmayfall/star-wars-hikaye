import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, type } from '../constants/theme';

export default function Placeholder({ baslik, aciklama }: { baslik: string; aciklama: string }) {
  return (
    <View style={stil.kap}>
      <Text accessibilityRole="header" style={stil.baslik}>{baslik}</Text>
      <Text style={stil.aciklama}>{aciklama}</Text>
    </View>
  );
}

const stil = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.l, gap: space.s },
  baslik: { color: colors.text, fontFamily: fonts.display, fontSize: type.h1 },
  aciklama: { color: colors.textDim, fontFamily: fonts.body, fontSize: type.body, textAlign: 'center' },
});