export type Tur = 'film' | 'dizi';

export type Icerik = {
  id: string;
  tur: Tur;
  grup: string;
  baslik: string;
  yil: number;
  ozet: string;
};

export const FILM_GRUPLARI = ['Orijinal Üçleme', 'Prequel Üçlemesi', 'Sequel Üçlemesi'];

// Özetleri ve hikâye içeriklerini sonradan zenginleştireceğiz.
export const icerikler: Icerik[] = [
  { id: 'a-new-hope', tur: 'film', grup: 'Orijinal Üçleme', baslik: 'A New Hope', yil: 1977, ozet: 'Luke Skywalker, galaksinin kaderini değiştirecek yolculuğuna başlar.' },
  { id: 'empire-strikes-back', tur: 'film', grup: 'Orijinal Üçleme', baslik: 'The Empire Strikes Back', yil: 1980, ozet: 'İsyancılar kaçarken Luke, Yoda ile eğitimine devam eder.' },
  { id: 'return-of-the-jedi', tur: 'film', grup: 'Orijinal Üçleme', baslik: 'Return of the Jedi', yil: 1983, ozet: 'İmparatorluğa karşı son büyük savaş başlar.' },

  { id: 'phantom-menace', tur: 'film', grup: 'Prequel Üçlemesi', baslik: 'The Phantom Menace', yil: 1999, ozet: 'Genç Anakin Skywalker, Jedi’lerin yoluna çıkar.' },
  { id: 'attack-of-the-clones', tur: 'film', grup: 'Prequel Üçlemesi', baslik: 'Attack of the Clones', yil: 2002, ozet: 'Klon Savaşları’nın fitili ateşlenir.' },
  { id: 'revenge-of-the-sith', tur: 'film', grup: 'Prequel Üçlemesi', baslik: 'Revenge of the Sith', yil: 2005, ozet: 'Anakin’in Karanlık Taraf’a düşüşü tamamlanır.' },

  { id: 'the-force-awakens', tur: 'film', grup: 'Sequel Üçlemesi', baslik: 'The Force Awakens', yil: 2015, ozet: 'Yeni bir nesil, Güç ile tanışır.' },
  { id: 'the-last-jedi', tur: 'film', grup: 'Sequel Üçlemesi', baslik: 'The Last Jedi', yil: 2017, ozet: 'Rey ve Luke’un yolları kesişir.' },
  { id: 'the-rise-of-skywalker', tur: 'film', grup: 'Sequel Üçlemesi', baslik: 'The Rise of Skywalker', yil: 2019, ozet: 'Skywalker destanı sona erer.' },

  { id: 'the-mandalorian', tur: 'dizi', grup: 'Diziler', baslik: 'The Mandalorian', yil: 2019, ozet: 'Yalnız bir ödül avcısı ve gizemli bir çocuk.' },
  { id: 'the-book-of-boba-fett', tur: 'dizi', grup: 'Diziler', baslik: 'The Book of Boba Fett', yil: 2021, ozet: 'Boba Fett, Tatooine’de suç dünyasının başına geçmeye çalışır.' },
  { id: 'obi-wan-kenobi', tur: 'dizi', grup: 'Diziler', baslik: 'Obi-Wan Kenobi', yil: 2022, ozet: 'Sürgündeki Jedi ustası geçmişiyle yüzleşir.' },
  { id: 'andor', tur: 'dizi', grup: 'Diziler', baslik: 'Andor', yil: 2022, ozet: 'Cassian Andor’un isyana giden yolu.' },
  { id: 'ahsoka', tur: 'dizi', grup: 'Diziler', baslik: 'Ahsoka', yil: 2023, ozet: 'Ahsoka Tano, yeni bir tehdidin peşine düşer.' },
  { id: 'the-acolyte', tur: 'dizi', grup: 'Diziler', baslik: 'The Acolyte', yil: 2024, ozet: 'Yüksek Cumhuriyet döneminde bir gizem.' },
  { id: 'skeleton-crew', tur: 'dizi', grup: 'Diziler', baslik: 'Skeleton Crew', yil: 2024, ozet: 'Çocuklar galaksinin bilinmeyen köşelerinde kaybolur.' },
];