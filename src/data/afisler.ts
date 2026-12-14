import { ImageSourcePropType } from 'react-native';

// Afişi assets/images/posters/ klasörüne koyduktan sonra ilgili satırın başındaki // işaretini kaldır.
export const afisler: Record<string, ImageSourcePropType> = {
   'a-new-hope': require('../../assets/images/posters/a-new-hope.jpg'),
   'empire-strikes-back': require('../../assets/images/posters/empire-strikes-back.jpg'),
   'return-of-the-jedi': require('../../assets/images/posters/return-of-the-jedi.jpg'),
};