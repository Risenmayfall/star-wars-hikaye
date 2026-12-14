import { ImageSourcePropType } from 'react-native';

// Görselleri assets/images/scenes/ klasörüne koyduktan sonra ilgili satırları açın.
// Dosya yokken require satırı açık kalırsa uygulama derlenmez.
export const sahneler: Record<string, ImageSourcePropType[]> = {
   'a-new-hope': [
     require('../../assets/images/scenes/a-new-hope-1.jpg'),
     require('../../assets/images/scenes/a-new-hope-2.jpg'),
     require('../../assets/images/scenes/a-new-hope-3.jpg'),
   ],
};