import { ReactNode } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import IcerikKarti from './IcerikKarti';
import BosDurum from './BosDurum';
import { useHyperspace } from '../context/HyperspaceContext';
import type { Icerik } from '../src/data/icerikler';
import { colors, fonts, space, type } from '../constants/theme';

type Props = { veri: Icerik[]; baslik: string; aciklama: string; filtreler?: ReactNode; maxSutun?: number };

export default function IcerikListesi({ veri, baslik, aciklama, filtreler, maxSutun = 4 }: Props) {
  const router = useRouter();
  const { gec } = useHyperspace();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sutun = Math.min(maxSutun, width >= 1000 ? 4 : width >= 700 ? 3 : 2);

  const ust = (
    <View style={stil.ust}>
      <Text accessibilityRole="header" style={stil.baslik}>{baslik}</Text>
      <Text style={stil.aciklama}>{aciklama}</Text>
      {filtreler}
    </View>
  );

  return (
    <FlatList
      key={sutun} // sütun sayısı değişince FlatList yeniden kurulmalı
      data={veri}
      numColumns={sutun}
      keyExtractor={(i) => i.id}
      ListHeaderComponent={ust}
      ListEmptyComponent={
        <BosDurum baslik="Sonuç bulunamadı" mesaj="Arama kelimesini değiştir ya da filtreyi temizle." />
      }
      columnWrapperStyle={{ gap: space.m }}
      contentContainerStyle={[
        stil.icerik,
        { paddingTop: insets.top + space.l, rowGap: space.m },
      ]}
      renderItem={({ item }) => (
        // Son satırda tek kart kalınca da kart genişliği aynı kalsın
        <View style={{ flex: 1, maxWidth: `${100 / sutun}%` as any }}>
          <IcerikKarti
            icerik={item}
            onPress={() => gec(() => router.push(`/icerik/${item.id}` as any))}
          />
        </View>
      )}
    />
  );
}

const stil = StyleSheet.create({
  icerik: { paddingHorizontal: space.m, paddingBottom: 140, maxWidth: 1200, width: '100%', alignSelf: 'center' },
  ust: { gap: space.m, marginBottom: space.m },
  baslik: { color: colors.text, fontFamily: fonts.display, fontSize: type.h1 },
  aciklama: { color: colors.textDim, fontFamily: fonts.body, fontSize: type.body },
});