import { ComponentProps } from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useHyperspace } from '../context/HyperspaceContext';
import { colors, fonts, radius, space } from '../constants/theme';

type IkonAdi = ComponentProps<typeof Ionicons>['name'];

const OGELER: { rota: string; yol: string; etiket: string; ikon: IkonAdi; aktifIkon: IkonAdi }[] = [
  { rota: 'index', yol: '/', etiket: 'Ana sayfa', ikon: 'home-outline', aktifIkon: 'home' },
  { rota: 'filmler', yol: '/filmler', etiket: 'Üçlemeler', ikon: 'film-outline', aktifIkon: 'film' },
  { rota: 'diziler', yol: '/diziler', etiket: 'Diziler', ikon: 'tv-outline', aktifIkon: 'tv' },
  { rota: 'haberler', yol: '/haberler', etiket: 'Haberler', ikon: 'newspaper-outline', aktifIkon: 'newspaper' },
  { rota: 'listem', yol: '/listem', etiket: 'Listem', ikon: 'bookmark-outline', aktifIkon: 'bookmark' },
];

export default function Dock({ state }: BottomTabBarProps) {
  const router = useRouter();
  const { gec } = useHyperspace();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const genis = width >= 560; // dar ekranda yalnızca seçili ögenin adı görünür
  const aktifRota = state.routes[state.index]?.name;

  return (
    <View style={[stil.kap, { bottom: insets.bottom + space.m }]} pointerEvents="box-none">
      <View style={stil.hap}>
        {OGELER.map((o) => {
          const aktif = aktifRota === o.rota;
          return (
            <Pressable
              key={o.rota}
              accessibilityRole="tab"
              accessibilityLabel={o.etiket}
              accessibilityState={{ selected: aktif }}
              onPress={() => {
                if (!aktif) gec(() => router.navigate(o.yol as any));
              }}
              style={({ hovered }: any) => [stil.oge, aktif && stil.ogeAktif, hovered && !aktif && stil.ogeUzerinde]}
            >
              <Ionicons name={aktif ? o.aktifIkon : o.ikon} size={22} color={aktif ? colors.space : colors.text} />
              {(genis || aktif) && (
                <Text style={[stil.etiket, aktif && { color: colors.space }]}>{o.etiket}</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const stil = StyleSheet.create({
  kap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  hap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    padding: space.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(11,16,32,0.72)',
    borderWidth: 1,
    borderColor: colors.line,
    ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(16px)' } as any) : null),
  },
  oge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s,
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: space.m - 2,
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  ogeAktif: { backgroundColor: colors.imperial },
  ogeUzerinde: { backgroundColor: 'rgba(255,255,255,0.08)' },
  etiket: { color: colors.text, fontFamily: fonts.bodyBold, fontSize: 15 },
});