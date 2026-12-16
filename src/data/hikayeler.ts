export type Efekt = 'yok' | 'isinKilici' | 'ikiGunes' | 'leiaHologram' | 'alderaan';

export type Bolum = {
  id: string;
  baslik: string;
  metin: string;
  renk: string; // sahne görseli yokken arka planın rengi
  efekt: Efekt;
};

export const hikayeler: Record<string, Bolum[]> = {
  'a-new-hope': [
    {
      id: 'tatooine',
      baslik: 'Çölün Çocuğu',
      renk: '#4a3418',
      efekt: 'ikiGunes',
      metin:
        'Tatooine’de çift güneşin altında nem çiftliğinde sıkılan genç Luke Skywalker, galaksideki savaştan çok uzakta olduğunu sanır. Oysa İmparatorluk, Prenses Leia’nın taşıdığı gizli planların peşindedir. Leia yakalanmadan önce planları droid R2-D2’nin belleğine saklar ve onu Tatooine’e gönderir.',
    },
    {
      id: 'obi-wan',
      baslik: 'Eski Bir Jedi',
      renk: '#2a3347',
      efekt: 'leiaHologram',
      metin:
        'Luke, R2-D2’nin içindeki mesajı izler ve yaşlı Ben Kenobi’yle tanışır. Bu kişi aslında Jedi ustası Obi-Wan Kenobi’dir. Obi-Wan ona babasının ışın kılıcını verir ve Güç’ten söz eder. Çiftliğine dönen Luke, yaşadığı yerin yok edildiğini görür ve Obi-Wan’la gitmeye karar verir. Mos Eisley’de ödül avcısı Han Solo ve Chewbacca’nın gemisi Millennium Falcon’u kiralarlar.',
    },
    {
      id: 'olum-yildizi',
      baslik: 'Ölüm Yıldızı',
      renk: '#243044',
      efekt: 'alderaan',
      metin:
        'İmparatorluk, Alderaan gezegenini dev silahı Ölüm Yıldızı ile yok eder. Falcon, gezegenin enkazına vardığında bu uzay istasyonunun çekim ışınına yakalanır. Luke, Han ve Chewbacca, Leia’yı kurtarmak için istasyonun içine sızar. Kaçışın tek yolu çekim ışınını kapatmaktır ve bu görevi Obi-Wan üstlenir.',
    },
    {
      id: 'obi-wan-vader',
      baslik: 'Obi-Wan ve Vader',
      renk: '#3b1a28',
      efekt: 'isinKilici',
      metin:
        'Obi-Wan, geçmişte öğrencisi olan Darth Vader ile karşılaşır. İki ışın kılıcı çarpışır. Obi-Wan, Luke’un ve arkadaşlarının kaçabilmesi için kendini feda eder. Luke, kaçarken kulağında Obi-Wan’ın sesini duyar.',
    },
    {
      id: 'yavin',
      baslik: 'Yavin Savaşı',
      renk: '#14284a',
      efekt: 'yok',
      metin:
        'İsyancılar, planları Yavin 4 üssüne ulaştırır. Planlar, Ölüm Yıldızı’nın tek bir zayıf noktası olduğunu gösterir. X-wing filosu saldırıya geçer. Luke, hedef bilgisayarını kapatıp Güç’e güvenir. Han Solo son anda geri dönüp Vader’ı savurur, Luke de nişan alıp atışı yapar ve Ölüm Yıldızı patlar.',
    },
  ],
};