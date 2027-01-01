import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import IsinKiliciCarpismasi from './IsinKiliciCarpismasi';
import IkiGunesAnimasyonu from './IkiGunesAnimasyonu';
import LeiaHologramAnimasyonu from './LeiaHologramAnimasyonu';
import { sahneGorselleri } from '../src/data/sahneGorselleri';
import type { Bolum } from '../src/data/hikayeler';
import { colors } from '../constants/theme';
import AlderaanYokOlusu from './AlderaanYokOlusu';
import OlumYildiziPatlamasi from './OlumYildiziPatlamasi';
import HothKarAnimasyonu from './HothKarAnimasyonu';
import HothSavasAnimasyonu from './HothSavasAnimasyonu';
import DagobahAnimasyonu from './DagobahAnimasyonu';
import KarbonitAnimasyonu from './KarbonitAnimasyonu';
import JabbaAnimasyonu from './JabbaAnimasyonu';
import EndorAnimasyonu from './EndorAnimasyonu';
import ImparatorAnimasyonu from './ImparatorAnimasyonu';
import KurtulusAnimasyonu from './KurtulusAnimasyonu';
import NabooKusatmasiAnimasyonu from './NabooKusatmasiAnimasyonu';
import PodYarisiAnimasyonu from './PodYarisiAnimasyonu';
import CoruscantAnimasyonu from './CoruscantAnimasyonu';
import KaderlerinDuellosuAnimasyonu from './KaderlerinDuellosuAnimasyonu';
import NabooSavasiAnimasyonu from './NabooSavasiAnimasyonu';

type Props = { icerikId: string; bolumler: Bolum[]; aktif: number }; // aktif -1: henüz bölümlere gelinmedi

const NATIVE = Platform.OS !== 'web';

// Üst bileşen bunu key={icerik.id} ile çağırmalı: içerik değişince yeniden kurulur
export default function HikayeArkaPlan({ icerikId, bolumler, aktif }: Props) {
  const gorunen = Math.max(0, aktif);
  const [opakliklar] = useState(() => bolumler.map((_, i) => new Animated.Value(i === 0 ? 1 : 0)));

  useEffect(() => {
    bolumler.forEach((_, i) => {
      Animated.timing(opakliklar[i], {
        toValue: i === gorunen ? 1 : 0,
        duration: 900,
        useNativeDriver: NATIVE,
      }).start();
    });
  }, [gorunen, bolumler, opakliklar]);

  const efektAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'isinKilici';
  const gunesAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'ikiGunes';
  const hologramAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'leiaHologram';
  const alderaanAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'alderaan';
  const olumYildiziAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'olumYildiziPatlama';
  const hothKarAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'hothKar';
  const hothSavasAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'hothSavas';
  const dagobahAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'dagobah';
  const karbonitAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'karbonit';
  const jabbaAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'jabba';
  const endorAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'endor';
  const imparatorAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'imparator';
  const kurtulusAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'kurtulus';
  const nabooKusatmasiAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'nabooKusatmasi';
  const podYarisiAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'podYarisi';
  const coruscantSenatoAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'coruscantSenato';
  const kaderlerinDuellosuAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'kaderlerinDuellosu';
  const nabooSavasiAcik = aktif >= 0 && bolumler[aktif]?.efekt === 'nabooSavasi';

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.space }]} pointerEvents="none">
      {bolumler.map((b, i) => {
        const gorsel = sahneGorselleri[`${icerikId}/${b.id}`];
        return (
          <Animated.View key={b.id} style={[StyleSheet.absoluteFill, { opacity: opakliklar[i] }]}>
            {gorsel ? (
              <Animated.Image source={gorsel} accessible={false} style={stil.gorsel} />
            ) : (
              <LinearGradient colors={[b.renk, colors.space]} style={StyleSheet.absoluteFill} />
            )}
          </Animated.View>
        );
      })}

      {/* yazıların okunması için karartma */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(4,6,12,0.5)' }]} />
      <LinearGradient
        colors={['rgba(4,6,12,0.15)', 'rgba(4,6,12,0.95)']}
        locations={[0.2, 1]}
        style={StyleSheet.absoluteFill}
      />

      <IsinKiliciCarpismasi aktif={efektAcik} />
      <IkiGunesAnimasyonu aktif={gunesAcik} />
      <LeiaHologramAnimasyonu aktif={hologramAcik} />
      <AlderaanYokOlusu aktif={alderaanAcik} />
      <OlumYildiziPatlamasi aktif={olumYildiziAcik} />
      <HothKarAnimasyonu aktif={hothKarAcik} />
      <HothSavasAnimasyonu aktif={hothSavasAcik} />
      <DagobahAnimasyonu aktif={dagobahAcik} />
      <KarbonitAnimasyonu aktif={karbonitAcik} />
      <JabbaAnimasyonu aktif={jabbaAcik} />
      <EndorAnimasyonu aktif={endorAcik} />
      <ImparatorAnimasyonu aktif={imparatorAcik} />
      <KurtulusAnimasyonu aktif={kurtulusAcik} />
      <NabooKusatmasiAnimasyonu aktif={nabooKusatmasiAcik} />
      <PodYarisiAnimasyonu aktif={podYarisiAcik} />
      <CoruscantAnimasyonu aktif={coruscantSenatoAcik} />
      <KaderlerinDuellosuAnimasyonu aktif={kaderlerinDuellosuAcik} />
      <NabooSavasiAnimasyonu aktif={nabooSavasiAcik} />
    </View>
  );
}

const stil = StyleSheet.create({
  gorsel: { ...StyleSheet.absoluteFill, width: '100%', height: '100%', resizeMode: 'cover' },
});