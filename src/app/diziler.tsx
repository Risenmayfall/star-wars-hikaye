import { useState } from 'react';
import { View } from 'react-native';
import AramaKutusu from '../../components/AramaKutusu';
import Chip from '../../components/Chip';
import IcerikListesi from '../../components/IcerikListesi';
import { icerikler } from '../data/icerikler';
import { space } from '../../constants/theme';

export default function Diziler() {
  const [arama, setArama] = useState('');
  const [yeniOnce, setYeniOnce] = useState(true);

  const aranan = arama.trim().toLocaleLowerCase('tr-TR');
  const veri = icerikler
    .filter((i) => i.tur === 'dizi' && i.baslik.toLocaleLowerCase('tr-TR').includes(aranan))
    .sort((a, b) => (yeniOnce ? b.yil - a.yil : a.yil - b.yil));

  return (
    <IcerikListesi
      veri={veri}
      baslik="Diziler"
      aciklama="Live-action Star Wars dizileri."
      filtreler={
        <View style={{ gap: space.m }}>
          <AramaKutusu deger={arama} onChange={setArama} ipucu="Dizi ara" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.s }}>
            <Chip etiket="Yeniden eskiye" secili={yeniOnce} onPress={() => setYeniOnce(true)} />
            <Chip etiket="Eskiden yeniye" secili={!yeniOnce} onPress={() => setYeniOnce(false)} />
          </View>
        </View>
      }
    />
  );
}