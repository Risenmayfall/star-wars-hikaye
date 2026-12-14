import { Text, View } from 'react-native';
import { colors, fonts, space, type } from '../../constants/theme';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: space.l, gap: space.m }}>
      <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: type.hero }}>
        STAR WARS
      </Text>
      <Text style={{ color: colors.imperial, fontFamily: fonts.displayMedium, fontSize: type.h2 }}>
        İmparatorluk mavisi
      </Text>
      <Text style={{ color: colors.rebel, fontFamily: fonts.displayMedium, fontSize: type.h2 }}>
        İsyancı turuncusu
      </Text>
      <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: type.body }}>
        Tema ve yazı tipleri çalışıyor.
      </Text>
    </View>
  );
}