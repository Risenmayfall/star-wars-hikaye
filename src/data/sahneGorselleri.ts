import { ImageSourcePropType } from 'react-native';

// Anahtar: 'icerik-id/bolum-id'. Görseli assets/images/scenes/ klasörüne koyduktan sonra satırı aç.
// Dosya yokken require satırı açık kalırsa uygulama derlenmez.
export const sahneGorselleri: Record<string, ImageSourcePropType> = {
  'a-new-hope/tatooine': require('../../assets/images/scenes/a-new-hope-luke.jpg'),
  'a-new-hope/obi-wan': require('../../assets/images/scenes/a-new-hope-obi-wan-luke.webp'),
  'a-new-hope/olum-yildizi': require('../../assets/images/scenes/a-new-hope-alderaan.webp'),
  'a-new-hope/obi-wan-vader': require('../../assets/images/scenes/a-new-hope-obi-wan-vader.jpg'),
  'a-new-hope/yavin': require('../../assets/images/scenes/a-new-hope-yavin.jpg'),
  'empire-strikes-back/hoth-us': require('../../assets/images/scenes/empire-hoth-us.webp'),
  'empire-strikes-back/hoth-savasi': require('../../assets/images/scenes/empire-hoth-savasi.webp'),
  'empire-strikes-back/dagobah': require('../../assets/images/scenes/empire-dagobah.webp'),
  'empire-strikes-back/bulut-sehri': require('../../assets/images/scenes/empire-bulut-sehri.webp'),
  'empire-strikes-back/luke-vader': require('../../assets/images/scenes/empire-luke-vader.webp'),
    'return-of-the-jedi/jabba': require('../../assets/images/scenes/jedi-jabba.webp'),
  'return-of-the-jedi/endor': require('../../assets/images/scenes/jedi-endor.webp'),
  'return-of-the-jedi/imparator': require('../../assets/images/scenes/jedi-imparator.webp'),
  'return-of-the-jedi/luke-vader': require('../../assets/images/scenes/jedi-luke-vader.webp'),
  'return-of-the-jedi/endor-savasi': require('../../assets/images/scenes/jedi-endor-savasi.webp'),
  'phantom-menace/naboo-kusatmasi': require('../../assets/images/scenes/phantom-naboo.webp'),
  'phantom-menace/anakin-ve-pod': require('../../assets/images/scenes/phantom-pod.webp'),
  'phantom-menace/coruscant': require('../../assets/images/scenes/phantom-coruscant.webp'),
  'phantom-menace/kaderlerin-duellosu': require('../../assets/images/scenes/phantom-maul.webp'),
  'phantom-menace/naboo-zaferi': require('../../assets/images/scenes/phantom-naboo-zaferi.webp'),
};