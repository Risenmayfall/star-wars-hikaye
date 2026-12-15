import { ImageSourcePropType } from 'react-native';

// Anahtar: 'icerik-id/bolum-id'. Görseli assets/images/scenes/ klasörüne koyduktan sonra satırı aç.
// Dosya yokken require satırı açık kalırsa uygulama derlenmez.
export const sahneGorselleri: Record<string, ImageSourcePropType> = {
  'a-new-hope/tatooine': require('../../assets/images/scenes/a-new-hope-luke.jpg'),
  'a-new-hope/obi-wan': require('../../assets/images/scenes/a-new-hope-obi-wan-luke.webp'),
  'a-new-hope/olum-yildizi': require('../../assets/images/scenes/a-new-hope-alderaan.webp'),
   'a-new-hope/obi-wan-vader': require('../../assets/images/scenes/a-new-hope-obi-wan-vader.jpg'),
  'a-new-hope/yavin': require('../../assets/images/scenes/a-new-hope-yavin.jpg'),
};