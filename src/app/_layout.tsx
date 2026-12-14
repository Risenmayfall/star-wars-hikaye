import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Oxanium_600SemiBold, Oxanium_700Bold } from '@expo-google-fonts/oxanium';
import { Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold } from '@expo-google-fonts/barlow';
import Dock from '../../components/Dock';
import { HyperspaceProvider } from '../../context/HyperspaceContext';
import { colors } from '../../constants/theme';

export default function RootLayout() {
  const [yuklendi, hata] = useFonts({
    Oxanium_600SemiBold,
    Oxanium_700Bold,
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
  });

  if (!yuklendi && !hata) {
    return <View style={{ flex: 1, backgroundColor: colors.space }} />;
  }

  return (
    <HyperspaceProvider>
      <StatusBar style="light" />
      <Tabs
        tabBar={(props) => <Dock {...props} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.space },
        }}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="filmler" />
        <Tabs.Screen name="diziler" />
        <Tabs.Screen name="haberler" />
        <Tabs.Screen name="listem" />
        <Tabs.Screen name="icerik/[id]" options={{ href: null }} />
      </Tabs>
    </HyperspaceProvider>
  );
}