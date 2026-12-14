import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BosDurum from '../../../components/BosDurum';
import SahneArkaPlan from '../../../components/SahneArkaPlan';
import { afisler } from '../../data/afisler';
import { sahneler } from '../../data/sahneler';
import { icerikler } from '../../data/icerikler';
import { colors, fonts, radius, space, type } from '../../../constants/theme';

// Statik yayında (GitHub Pages) her içerik için sayfa üretilir; yenilemede boş sayfa çıkmaz
export function generateStaticParams() {
  return icerikler.map((i) => ({ id: i.id }));
}

export default function Detay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const icerik = icerikler.find((i) => i.id === id);
  const yatay = width >= 760;
  const afisGenislik = yatay ? 320 : Math.min(width - space.m * 2, 360);

  // Sayfa doğrudan adresten açıldıysa geri gidecek bir geçmiş yoktur: ana sayfaya dön
  const geri = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const geriDugmesi = (
    <Pressable onPress={geri} accessibilityRole="button" accessibilityLabel="Geri dön" style={stil.geri}>
      <Ionicons name="arrow-back" size={20} color={colors.text} />
      <Text style={stil.geriYazi}>Geri</Text>
    </Pressable>
  );

  if (!icerik) {
    return (
      <View style={[stil.kap, { paddingTop: insets.top + space.l }]}>
        {geriDugmesi}
        <BosDurum tur="hata" baslik="İçerik bulunamadı" mesaj="Bu bağlantı geçersiz olabilir. Listeden bir içerik seçmeyi dene." />
      </View>
    );
  }

  const afis = afisler[icerik.id];
  const sahneGorselleri = sahneler[icerik.id] ?? [];

  return (
    <View style={{ flex: 1 }}>
      {sahneGorselleri.length > 0 && <SahneArkaPlan key={icerik.id} gorseller={sahneGorselleri} />}

      <ScrollView
        style={{ flex: 1, backgroundColor: 'transparent' }}
        contentContainerStyle={[stil.icerik, { paddingTop: insets.top + space.l }]}
      >
        {geriDugmesi}

        <View style={[stil.govde, { flexDirection: yatay ? 'row' : 'column' }]}>
          <View style={[stil.afis, { width: afisGenislik }]}>
            {afis ? (
              <Image
                source={afis}
                style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
                accessibilityLabel={`${icerik.baslik} afişi`}
              />
            ) : (
              <View style={[StyleSheet.absoluteFill, stil.yer]}>
                <Text style={stil.yerYazi}>{icerik.baslik.charAt(0)}</Text>
              </View>
            )}
          </View>

          <View style={stil.bilgi}>
            <View style={stil.etiketler}>
              <Text style={stil.etiket}>{icerik.tur === 'film' ? 'Film' : 'Dizi'}</Text>
              <Text style={stil.etiket}>{icerik.grup}</Text>
              <Text style={stil.etiket}>{icerik.yil}</Text>
            </View>

            <Text accessibilityRole="header" style={stil.baslik}>{icerik.baslik}</Text>
            <Text style={stil.ozet}>{icerik.ozet}</Text>

            <View style={stil.hikaye}>
              <Text style={stil.hikayeBaslik}>Hikâye</Text>
              <Text style={stil.hikayeYazi}>Bu bölümün ayrıntılı hikâyesi yakında eklenecek.</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const stil = StyleSheet.create({
  kap: { flex: 1, paddingHorizontal: space.m },
  icerik: { paddingHorizontal: space.m, paddingBottom: 140, maxWidth: 1000, width: '100%', alignSelf: 'center', gap: space.l },
  geri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s,
    alignSelf: 'flex-start',
    minHeight: 44,
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(11,16,32,0.7)',
  },
  geriYazi: { color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 15 },
  govde: { gap: space.l },
  afis: {
    aspectRatio: 2 / 3,
    alignSelf: 'center',
    borderRadius: radius.m,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  yer: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceHi },
  yerYazi: { color: colors.imperial, fontFamily: fonts.display, fontSize: 120, opacity: 0.35 },
  bilgi: { flex: 1, gap: space.m },
  etiketler: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  etiket: {
    color: colors.imperial,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    paddingHorizontal: space.m - 4,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(11,16,32,0.6)',
  },
  baslik: { color: colors.text, fontFamily: fonts.display, fontSize: type.h1 + 6 },
  ozet: { color: colors.text, fontFamily: fonts.body, fontSize: 19, lineHeight: 30, maxWidth: 560 },
  hikaye: {
    gap: space.s,
    padding: space.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(11,16,32,0.75)',
  },
  hikayeBaslik: { color: colors.text, fontFamily: fonts.displayMedium, fontSize: type.h2 },
  hikayeYazi: { color: colors.textDim, fontFamily: fonts.body, fontSize: type.body },
});