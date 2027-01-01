import { useState } from 'react';
import { View } from 'react-native';
import AramaKutusu from '../../components/AramaKutusu';
import Chip from '../../components/Chip';
import IcerikListesi from '../../components/IcerikListesi';
import { FILM_GRUPLARI, icerikler } from '../data/icerikler';
import { space } from '../../constants/theme';

export default function Filmler() {
  const [arama, setArama] = useState('');
  const [grup, setGrup] = useState('Tümü');

  const aranan = arama.trim().toLocaleLowerCase('tr-TR');
  const veri = icerikler.filter(
    (i) =>
      i.tur === 'film' &&
      (grup === 'Tümü' || i.grup === grup) &&
      i.baslik.toLocaleLowerCase('tr-TR').includes(aranan)
  );

  return (
    <IcerikListesi
      veri={veri}
      baslik="Üçlemeler"
      aciklama="Prequel, Orijinal ve Sequel filmleri."
      maxSutun={3}
      filtreler={
        <View style={{ gap: space.m }}>
          <AramaKutusu deger={arama} onChange={setArama} ipucu="Film ara" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.s }}>
            {['Tümü', ...FILM_GRUPLARI].map((g) => (
              <Chip key={g} etiket={g} secili={grup === g} onPress={() => setGrup(g)} />
            ))}
          </View>
        </View>
      }
    />
  );
}