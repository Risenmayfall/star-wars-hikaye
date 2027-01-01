import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useEventListener } from 'expo';
import { useFocusEffect } from 'expo-router';
import { useVideoPlayer, VideoPlayer, VideoView } from 'expo-video';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { colors, radius, space } from '../constants/theme';

const introVideo = require('../assets/images/intro.mp4');

// Videonun toplam süresi ~153.6 sn. Logoları atlamak için BASLANGIC değerini,
// son sahnedeki döngü aralığını ise DONGU_BASLANGIC / DONGU_BITIS değerlerini değiştirebilirsin.
const BASLANGIC = 26;
const DONGU_BASLANGIC = 148;
const DONGU_BITIS = 153.2;

const UZAY = '#04060c';
const SIFIR = 'rgba(4,6,12,0)';

const zamanaGit = (p: VideoPlayer, saniye: number) => {
  p.currentTime = saniye;
};
const sessizAyarla = (p: VideoPlayer, deger: boolean) => {
  p.muted = deger;
};

export default function IntroVideo() {
  const azalt = useReducedMotion();
  const insets = useSafeAreaInsets();
  const [sessiz, setSessiz] = useState(true);
  const baslangicaAtlandi = useRef(false);

  const player = useVideoPlayer(introVideo, (p) => {
    p.loop = false;
    p.muted = true; // tarayıcılar sessiz otomatik oynatmaya izin verir
    p.timeUpdateEventInterval = 0.2;
    if (azalt) {
      p.currentTime = DONGU_BASLANGIC;
    } else {
      p.currentTime = BASLANGIC;
      p.play();
    }
  });

  const donguyeDon = useCallback(() => {
    const bitis = player.duration > 1 ? Math.min(DONGU_BITIS, player.duration - 0.25) : DONGU_BITIS;
    const baslangic = Math.min(DONGU_BASLANGIC, Math.max(0, bitis - 4));
    zamanaGit(player, baslangic);
    player.play();
  }, [player]);

  // Web'de metadata yüklenmeden currentTime atanması yok sayılabilir;
  // readyToPlay olduğunda logoları kesin olarak atla.
  useEventListener(player, 'statusChange', ({ status }) => {
    if (status === 'readyToPlay' && !baslangicaAtlandi.current) {
      baslangicaAtlandi.current = true;
      if (azalt) {
        zamanaGit(player, DONGU_BASLANGIC);
        player.pause();
      } else {
        zamanaGit(player, BASLANGIC);
        player.play();
      }
    }
  });

  // Son saniyelere gelince son bölümü sürekli döngüye al
  useEventListener(player, 'timeUpdate', ({ currentTime }) => {
    const bitis = player.duration > 1 ? Math.min(DONGU_BITIS, player.duration - 0.25) : DONGU_BITIS;
    if (currentTime >= bitis) {
      donguyeDon();
    }
  });

  // Olası gecikmede video sonuna ulaşırsa yine son sahneden devam et
  useEventListener(player, 'playToEnd', () => {
    donguyeDon();
  });

  // Kullanıcı başka sekmeden ana menüye döndüğünde videoyu baştan başlat, ayrıldığında duraklat
  useFocusEffect(
    useCallback(() => {
      if (azalt) {
        zamanaGit(player, DONGU_BASLANGIC);
        player.pause();
        return undefined;
      }
      zamanaGit(player, BASLANGIC);
      player.play();
      return () => {
        player.pause();
      };
    }, [azalt, player])
  );

  const sesDegistir = () => {
    const yeni = !sessiz;
    setSessiz(yeni);
    sessizAyarla(player, yeni);
  };

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', backgroundColor: UZAY }]}>
      <VideoView
        player={player}
        style={stil.video}
        contentFit="contain"
        nativeControls={false}
        accessibilityLabel="LEGO Star Wars The Skywalker Saga tanıtım videosu"
      />

      {/* başlığın okunaklı kalması için hafif karartma */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(4,6,12,0.36)' }]} pointerEvents="none" />
      <LinearGradient
        colors={[SIFIR, UZAY]}
        locations={[0.62, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      {/* isteğe bağlı ses aç/kapa düğmesi */}
      <Pressable
        onPress={sesDegistir}
        accessibilityRole="button"
        accessibilityLabel={sessiz ? 'Sesi aç' : 'Sesi kapat'}
        style={[stil.sesDugme, { top: insets.top + space.m, right: space.m }]}
      >
        <Ionicons name={sessiz ? 'volume-mute' : 'volume-high'} size={20} color={colors.text} />
      </Pressable>
    </View>
  );
}

const stil = StyleSheet.create({
  video: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  sesDugme: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(11,16,32,0.68)',
  },
});
