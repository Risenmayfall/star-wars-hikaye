import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Oxanium_600SemiBold, Oxanium_700Bold } from '@expo-google-fonts/oxanium';
import { Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold } from '@expo-google-fonts/barlow';
import { colors } from '../../constants/theme';

export default function RootLayout() {
  const [yuklendi, hata] = useFonts({
    Oxanium_600SemiBold,
    Oxanium_700Bold,
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
  });

  // Yazı tipleri gelene kadar uzay rengi bir boş ekran göster
  if (!yuklendi && !hata) {
    return <View style={{ flex: 1, backgroundColor: colors.space }} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.space },
        }}
      />
    </>
  );
}