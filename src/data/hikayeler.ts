export type Efekt = 'yok' | 'isinKilici' | 'ikiGunes' | 'leiaHologram' | 'alderaan' | 'olumYildiziPatlama' | 'hothKar' | 'hothSavas' | 'dagobah' | 'karbonit';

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
      efekt: 'olumYildiziPatlama',
      metin:
        'İsyancılar, planları Yavin 4 üssüne ulaştırır. Planlar, Ölüm Yıldızı’nın tek bir zayıf noktası olduğunu gösterir. X-wing filosu saldırıya geçer. Luke, hedef bilgisayarını kapatıp Güç’e güvenir. Han Solo son anda geri dönüp Vader’ı savurur, Luke de nişan alıp atışı yapar ve Ölüm Yıldızı patlar.',
    },
  ],
    'empire-strikes-back': [
    {
      id: 'hoth-us',
      baslik: 'Buzun Altındaki Üs',
      renk: '#2a3a4f',
      efekt: 'hothKar',
      metin:
        'Yavin’deki yenilgiden sonra İmparatorluk, isyancıların peşini bırakmaz. İsyancılar buz gezegeni Hoth’ta gizli bir üs kurmuştur. Devriyedeki Luke, bir wampa tarafından yakalanır. Han Solo, donarak ölmesine ramak kala onu karlı bir fırtınada bulur ve sığınağa götürür. Aynı sırada Darth Vader’ın gönderdiği sondalar gezegene iner, üssün yeri artık bilinmektedir.',
    },
    {
      id: 'hoth-savasi',
      baslik: 'Hoth Savaşı',
      renk: '#3d4a5c',
      efekt: 'hothSavas',
      metin:
        'Vader, devasa AT-AT yürüyücüleriyle üssün üzerine yürür. İsyancılar, snowspeeder’larıyla bu çelik devlere kablolarla dolanıp onları devirmeye çalışır. Savaş kaybedilir ama üs boşaltılır. Luke, X-wing’iyle Dagobah’a gider, Han ve Leia ise Millennium Falcon’la kaçar.',
    },
    {
      id: 'dagobah',
      baslik: 'Yoda’nın Eğitimi',
      renk: '#1f3a2a',
      efekt: 'dagobah',
      metin:
        'Dagobah’ın sisli bataklığında Luke, küçük ve tuhaf bir yaratıkla karşılaşır. Bu kişi, yüzyıllardır yaşayan Jedi Ustası Yoda’dır. Yoda önce tereddüt eder, sonra Luke’un eğitimini kabul eder ve ona Güç’ün gerçek anlamını öğretir. Luke, bir mağarada kendi korkularıyla yüzleşir. Arkadaşlarının tehlikede olduğunu görünce eğitimi yarıda bırakıp onların yardımına gider.',
    },
    {
      id: 'bulut-sehri',
      baslik: 'Bulut Şehri',
      renk: '#5a3a2a',
      efekt: 'karbonit',
      metin:
        'Falcon, imparatorluk filosundan kaçarken eski dostu Lando’nun yönettiği Bulut Şehri’ne sığınır. Ancak Vader, şehre önceden gelmiştir ve Lando’yu anlaşmaya zorlamıştır. Han, Leia ve Chewbacca tuzağa düşer. Vader, Luke’u yakalamak için Han’ı karbonit içinde dondurmaya karar verir. Leia ona duygularını söyler ve Han donar. Boba Fett onu Jabba’ya teslim etmek üzere götürür.',
    },
    {
      id: 'luke-vader',
      baslik: 'Luke ve Vader',
      renk: '#3a1a2a',
      efekt: 'isinKilici',
      metin:
        'Luke, arkadaşlarını kurtarmak için Bulut Şehri’ne gelir ve Vader’la ışın kılıcı düellosuna girer. Düello sırasında Luke’un eli kesilir. Vader, ona gerçeği açıklar: Luke’un babası, kendisidir. Vader ona birlikte yönetmeyi teklif eder. Luke bunu reddedip kendini boşluğa bırakır, Lando ve Leia onu son anda kurtarır.',
    },
  ],
};