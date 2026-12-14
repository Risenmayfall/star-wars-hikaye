import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts, radius, space } from '../constants/theme';

type Props = { etiket: string; secili: boolean; onPress: () => void };

export default function Chip({ etiket, secili, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: secili }}
      style={[stil.chip, secili && stil.secili]}
    >
      <Text style={[stil.yazi, secili && stil.seciliYazi]}>{etiket}</Text>
    </Pressable>
  );
}

const stil = StyleSheet.create({
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  secili: { backgroundColor: colors.imperial, borderColor: colors.imperial },
  yazi: { color: colors.textDim, fontFamily: fonts.bodyMedium, fontSize: 15 },
  seciliYazi: { color: colors.space, fontFamily: fonts.bodyBold },
});