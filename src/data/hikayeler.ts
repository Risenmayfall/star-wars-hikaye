export type Efekt = 'yok' | 'isinKilici' | 'ikiGunes' | 'leiaHologram' | 'alderaan' | 'olumYildiziPatlama' | 'hothKar' | 'hothSavas' | 'dagobah' | 'karbonit' | 'jabba' | 'endor' | 'imparator' | 'kurtulus' | 'nabooKusatmasi' | 'podYarisi' | 'coruscantSenato' | 'kaderlerinDuellosu' | 'nabooSavasi';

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
    'return-of-the-jedi': [
    {
      id: 'jabba',
      baslik: 'Jabba’nın Sarayı',
      renk: '#5a3a1a',
      efekt: 'jabba',
      metin:
        'Han Solo hâlâ karbonit içindedir ve Jabba’nın sarayında bir süs gibi sergilenmektedir. Leia, kılık değiştirip saraya sızar ve Han’ı çözer. Jabba onu da esir alır. Luke gelir, ama o da yakalanır ve Sarlacc çukuruna atılmak üzere çöle götürülür. Çukurun üstündeki mavnada çıkan çatışmada Luke dostlarını kurtarır, Leia ise Jabba’yı kendi zinciriyle boğar. Boba Fett karışıklıkta çukurun içine düşer.',
    },
    {
      id: 'endor',
      baslik: 'Endor Ormanı',
      renk: '#1f3a22',
      efekt: 'endor',
      metin:
        'İsyancılar, yeni Ölüm Yıldızı’nın koruyucu kalkanını kapatmak için Endor’un ormanına iner. Leia, İmparatorluk devriyelerinden kaçarken hız motoruyla ağaçların arasında kovalamacaya girer. Düştüğü yerde Wicket adında küçük bir ewok’la tanışır. Ewok’lar önce şüphelenir, sonra isyancıları kabilelerine kabul eder.',
    },
    {
      id: 'imparator',
      baslik: 'İmparator’un Taht Odası',
      renk: '#2a1a3a',
      efekt: 'imparator',
      metin:
        'Luke, babasının içinde hâlâ iyilik olduğuna inanır. İsyancıların planı da bu yüzden onun için bir tuzaktır. Kendini teslim eder ve Vader onu ikinci Ölüm Yıldızı’na, İmparator Palpatine’in karşısına çıkarır. İmparator, Luke’u öfkeye ve korkuya itmek ister. Dışarıda isyancı filosunun gelmekte olduğunu ve her şeyin bir tuzak olduğunu söyler.',
    },
    {
      id: 'luke-vader',
      baslik: 'Luke ve Vader',
      renk: '#3a1a2a',
      efekt: 'kurtulus',
      metin:
        'Vader, Luke’un bir kız kardeşi olduğunu fark eder ve onu da Karanlık Taraf’a çekmekten söz eder. Luke öfkeyle saldırır ve Vader’ı yener. Vader’ın elini kestiği an kendi eline ve babasının makine elinin içindeki insana bakar. Kılıcını bırakır ve Karanlık Taraf’a geçmeyi reddeder. İmparator, Luke’a Güç yıldırımları fırlatır. Vader oğlunu acı içinde görünce İmparator’u kaldırıp boşluğa atar.',
    },
    {
      id: 'endor-savasi',
      baslik: 'Endor Savaşı',
      renk: '#14284a',
      efekt: 'olumYildiziPatlama',
      metin:
        'Endor’da isyancılar kalkan jeneratörünü yok eder. Yukarıda Lando, Falcon’la ikinci Ölüm Yıldızı’nın içine dalar ve reaktörü vurur. Falcon istasyondan son anda çıkar, Ölüm Yıldızı patlar. Zafer, Endor’da ve galaksinin dört bir yanında kutlanır.',
    },
  ],
  'phantom-menace': [
    {
      id: 'naboo-kusatmasi',
      baslik: 'Naboo Kuşatması',
      renk: '#2a3a4a',
      efekt: 'nabooKusatmasi',
      metin:
        'Ticaret Federasyonu, barışçıl Naboo gezegenini kuşatır. Jedi ustası Qui-Gon Jinn ve çırağı Obi-Wan Kenobi, durumu çözmek için gönderilir ama tuzağa düşerler. Gezegenin genç kraliçesi Padmé Amidala’yı kurtarıp ablukayı yararak kaçarlar. Hasarlı gemileri onları çöl gezegeni Tatooine’e inmeye zorlar.',
    },
    {
      id: 'anakin-ve-pod',
      baslik: 'Tatooine ve Pod Yarışı',
      renk: '#5a3a1e',
      efekt: 'podYarisi',
      metin:
        'Tatooine’de Qui-Gon, Güç’ün olağanüstü yoğun olduğu küçük bir köle çocukla tanışır: Anakin Skywalker. Gemiyi onarmak için gereken parçaları kazanmanın tek yolu tehlikeli pod yarışıdır. Anakin yarışı kazanır ve özgürlüğüne kavuşur. Ayrılırlarken kırmızı yüzlü gizemli bir Sith savaşçısı olan Darth Maul, Qui-Gon’a saldırır.',
    },
    {
      id: 'coruscant',
      baslik: 'Galaktik Senato',
      renk: '#2b2f45',
      efekt: 'coruscantSenato',
      metin:
        'Grup, galaksinin başkenti Coruscant’a ulaşır. Padmé, Senato’dan yardım ister ama bürokrasi yüzünden sonuç alamaz; bunun üzerine senatör Palpatine’in desteğiyle güvensizlik oylaması başlatır. Qui-Gon, Anakin’in Jedi olarak eğitilmesini ister ama Konsey çocuğun içinde korku ve öfke sezer. Kraliçe ise halkını kurtarmak için Naboo’ya dönmeye karar verir.',
    },
    {
      id: 'kaderlerin-duellosu',
      baslik: 'Kaderlerin Düellosu',
      renk: '#3b1824',
      efekt: 'kaderlerinDuellosu',
      metin:
        'Naboo sarayında Qui-Gon ve Obi-Wan, çift taraflı kırmızı ışın kılıcını kullanan Darth Maul’la karşılaşır. Enerji kapıları üçünü ayırdığında Maul, Qui-Gon’u ölümcül şekilde yaralar. Öfkelenen Obi-Wan ustasının kılıcıyla Maul’u yener. Qui-Gon son nefesinde Obi-Wan’dan Anakin’i eğitmesini ister.',
    },
    {
      id: 'naboo-zaferi',
      baslik: 'Naboo Savaşı',
      renk: '#1f3a2a',
      efekt: 'nabooSavasi',
      metin:
        'Aşağıda Gungan ordusu Federasyon droidlerine karşı savaşırken yukarıda Naboo pilotları kontrol gemisine saldırır. Yanlışlıkla bir yıldız savaşçısının içine giren Anakin, droid gemisinin reaktörünü patlatır ve savaş kazanılır. Palpatine Yüce Şansölye seçilir; Obi-Wan ise Anakin’i çırağı olarak kabul eder.',
    },
  ],
  'attack-of-the-clones': [
    {
      id: 'suikast-girisi',
      baslik: 'Coruscant Takibi',
      renk: '#2a2a4a',
      efekt: 'yok',
      metin:
        'Naboo olaylarından on yıl sonra galaksi bölünmenin eşiğindedir. Eski kraliçe, şimdiki senatör Padmé Amidala’ya suikast girişiminde bulunulur. Obi-Wan ve artık yetişkin bir Jedi çırağı olan Anakin, Coruscant’ın gökyüzü trafiğinde suikastçıyı kovalar. İpucu onları gizemli bir okyanus gezegenine götürür.',
    },
    {
      id: 'kamino',
      baslik: 'Kamino ve Klon Ordusu',
      renk: '#1e3a4c',
      efekt: 'yok',
      metin:
        'Obi-Wan, yağmurlu Kamino gezegenine ulaşır ve Jedi arşivlerinden silinmiş büyük bir sırla karşılaşır: Cumhuriyet için hazırlanmış dev bir klon ordusu. Klonların kaynağı ödül avcısı Jango Fett’tir. Obi-Wan onunla çarpışır ve kaçan gemisinin peşine takılıp Geonosis’e kadar gider.',
    },
    {
      id: 'naboo-ve-tatooine',
      baslik: 'Yasak Aşk ve Kayıp',
      renk: '#5a3a1e',
      efekt: 'yok',
      metin:
        'Padmé’yi korumakla görevlendirilen Anakin, onunla Naboo’ya gider ve aralarında yasak bir aşk doğar. Ancak annesinin tehlikede olduğuna dair kâbuslar gören Anakin, Tatooine’e döner. Annesini çok geç bulur; öfke ve acı içinde kontrolünü kaybederek içindeki karanlığı ilk kez dışa vurur.',
    },
    {
      id: 'geonosis-arenasi',
      baslik: 'Geonosis Arenası',
      renk: '#5c311a',
      efekt: 'yok',
      metin:
        'Obi-Wan, ayrılıkçı lider Kont Dooku’nun gizli droid ordusunu keşfeder ama yakalanır. Onu kurtarmaya gelen Anakin ve Padmé de tutsak düşer. Üçü dev yaratıkların önüne atıldığı anda Mace Windu ve Jedi ordusu arenaya iner; hemen ardından Yoda’nın getirdiği klon askerleri gökyüzünü doldurur.',
    },
    {
      id: 'klon-savaslari',
      baslik: 'Klon Savaşları Başlıyor',
      renk: '#3a1d1f',
      efekt: 'yok',
      metin:
        'Anakin ve Obi-Wan, kaçmaya çalışan Kont Dooku’nun peşine düşer. Düelloda Anakin sağ kolunu kaybeder; ardından gelen Yoda, Dooku’yu geri püskürtmeyi başarır ama Dooku kaçar. Klon Savaşları resmen başlamıştır. Film, Anakin ve Padmé’nin Naboo’daki gizli düğünüyle sona erer.',
    },
  ],
};