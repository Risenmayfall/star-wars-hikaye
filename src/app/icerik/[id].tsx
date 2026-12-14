import { useRef, useState } from 'react';
import {
  Image, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView,
  StyleSheet, Text, useWindowDimensions, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BosDurum from '../../../components/BosDurum';
import HikayeArkaPlan from '../../../components/HikayeArkaPlan';
import { afisler } from '../../data/afisler';
import { hikayeler } from '../../data/hikayeler';
import { icerikler } from '../../data/icerikler';
import { colors, fonts, radius, space, type } from '../../../constants/theme';

// Statik yayında (GitHub Pages) her içerik için sayfa üretilir; yenilemede boş sayfa çıkmaz
export function generateStaticParams() {
  return icerikler.map((i) => ({ id: i.id }));
}

export default function Detay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [aktifBolum, setAktifBolum] = useState(-1);
  const kutuY = useRef(0); // hikâye kutusunun kaydırma alanındaki konumu
  const bolumY = useRef<number[]>([]); // her bölümün kutu içindeki konumu

  const icerik = icerikler.find((i) => i.id === id);
  const bolumler = hikayeler[id ?? ''] ?? [];
  const yatay = width >= 760;
  const afisGenislik = yatay ? 320 : Math.min(width - space.m * 2, 360);

  // Ekranın ortasındaki çizgiyi geçen son bölüm aktif sayılır
  const kaydirma = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const merkez = e.nativeEvent.contentOffset.y + height * 0.5;
    let idx = -1;
    bolumY.current.forEach((y, i) => {
      if (kutuY.current + y <= merkez) idx = i;
    });
    setAktifBolum((onceki) => (onceki === idx ? onceki : idx));
  };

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

  return (
    <View style={{ flex: 1 }}>
      {bolumler.length > 0 && (
        <HikayeArkaPlan key={icerik.id} icerikId={icerik.id} bolumler={bolumler} aktif={aktifBolum} />
      )}

      <ScrollView
        style={{ flex: 1, backgroundColor: 'transparent' }}
        contentContainerStyle={[stil.icerik, { paddingTop: insets.top + space.l }]}
        onScroll={kaydirma}
        scrollEventThrottle={16}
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

            {bolumler.length === 0 && (
              <View style={stil.panel}>
                <Text style={stil.panelBaslik}>Hikâye</Text>
                <Text style={stil.panelYazi}>Bu içeriğin hikâyesi yakında eklenecek.</Text>
              </View>
            )}
            {bolumler.length > 0 && (
              <Text style={stil.ipucu}>Hikâyeyi okumak için aşağı kaydır ↓</Text>
            )}
          </View>
        </View>

        {bolumler.length > 0 && (
          <View onLayout={(e) => { kutuY.current = e.nativeEvent.layout.y; }}>
            {bolumler.map((b, i) => (
              <View
                key={b.id}
                onLayout={(e) => { bolumY.current[i] = e.nativeEvent.layout.y; }}
                style={[stil.bolum, { minHeight: height * 0.75 }]}
              >
                <View style={[stil.panel, aktifBolum === i ? stil.panelAktif : stil.panelPasif]}>
                  <Text style={stil.bolumNo}>BÖLÜM {i + 1}</Text>
                  <Text accessibilityRole="header" style={stil.panelBaslik}>{b.baslik}</Text>
                  <Text style={stil.panelYazi}>{b.metin}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const stil = StyleSheet.create({
  kap: { flex: 1, paddingHorizontal: space.m },
  icerik: { paddingHorizontal: space.m, paddingBottom: 140, maxWidth: 1000, width: '100%', alignSelf: 'center', gap: space.l },
  geri: {
    flexDirection: 'row', alignItems: 'center', gap: space.s, alignSelf: 'flex-start',
    minHeight: 44, paddingHorizontal: space.m, borderRadius: radius.pill,
    borderWidth: 1, borderColor: colors.line, backgroundColor: 'rgba(11,16,32,0.7)',
  },
  geriYazi: { color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 15 },
  govde: { gap: space.l },
  afis: {
    aspectRatio: 2 / 3, alignSelf: 'center', borderRadius: radius.m, overflow: 'hidden',
    borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface,
  },
  yer: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceHi },
  yerYazi: { color: colors.imperial, fontFamily: fonts.display, fontSize: 120, opacity: 0.35 },
  bilgi: { flex: 1, gap: space.m },
  etiketler: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  etiket: {
    color: colors.imperial, fontFamily: fonts.bodyMedium, fontSize: 14,
    paddingHorizontal: space.m - 4, paddingVertical: 4, borderRadius: radius.pill,
    borderWidth: 1, borderColor: colors.line, backgroundColor: 'rgba(11,16,32,0.6)',
  },
  baslik: { color: colors.text, fontFamily: fonts.display, fontSize: type.h1 + 6 },
  ozet: { color: colors.text, fontFamily: fonts.body, fontSize: 19, lineHeight: 30, maxWidth: 560 },
  ipucu: { color: colors.textDim, fontFamily: fonts.bodyMedium, fontSize: 15 },
  bolum: { justifyContent: 'center', paddingVertical: space.l },
  panel: {
    gap: space.s, padding: space.m, borderRadius: radius.m, maxWidth: 620,
    borderWidth: 1, borderColor: colors.line, backgroundColor: 'rgba(11,16,32,0.78)',
  },
  panelAktif: { opacity: 1, borderColor: colors.imperial },
  panelPasif: { opacity: 0.5 },
  bolumNo: { color: colors.imperial, fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 2 },
  panelBaslik: { color: colors.text, fontFamily: fonts.displayMedium, fontSize: type.h2 },
  panelYazi: { color: colors.text, fontFamily: fonts.body, fontSize: 18, lineHeight: 28 },
});