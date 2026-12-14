import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, space } from '../constants/theme';

type Props = { deger: string; onChange: (metin: string) => void; ipucu: string };

export default function AramaKutusu({ deger, onChange, ipucu }: Props) {
  return (
    <View style={stil.kutu}>
      <Ionicons name="search" size={20} color={colors.textDim} />
      <TextInput
        value={deger}
        onChangeText={onChange}
        placeholder={ipucu}
        placeholderTextColor={colors.textDim}
        accessibilityLabel={ipucu}
        style={stil.girdi}
      />
    </View>
  );
}

const stil = StyleSheet.create({
  kutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s,
    minHeight: 48,
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(11,16,32,0.7)',
  },
  girdi: { flex: 1, color: colors.text, fontFamily: fonts.body, fontSize: 16, outlineStyle: 'none' as any },
});