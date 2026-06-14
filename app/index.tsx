import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Href, router } from "expo-router";
import { Logo } from "@/components/brand/Logo";
import { HomeIndicator } from "@/components/layout/HomeIndicator";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import splashData from "@/data/splash.json";
import { useLanguage } from "@/contexts/LanguageContext";
import { colors } from "@/constants/theme";

const statKeys = ["splash.statActiveJuans", "splash.statRoutesToday", "splash.statSafetyScore"] as const;

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  return (
    <ScreenContainer scroll fill className="bg-brand-navy" bottomPadding={0}>
      <ScreenContent className="flex-1 justify-between py-10" style={{ paddingTop: insets.top + 20 }}>
        <View className="w-full items-center py-6">
          <Logo size="lg" showTagline />
        </View>

        <View className="w-full flex-1 justify-center gap-6">
          <Text className="text-white/50 text-sm font-bold tracking-[3px] uppercase text-center">
            {t("splash.analyticsTitle")}
          </Text>
          <View className="w-full gap-5">
            {splashData.stats.map((stat, index) => (
              <View key={stat.label} className="w-full bg-surface-container-low/50 rounded-2xl p-6 min-h-[96px] flex-row items-center justify-between border border-white/10">
                <View>
                  <Text className="text-white text-4xl font-black">{stat.value}</Text>
                  <Text className="text-brand-sun-yellow text-sm font-bold uppercase tracking-widest mt-2">
                    {t(statKeys[index] ?? stat.label)}
                  </Text>
                </View>
                <Icon name={stat.icon as "groups"} color={colors.onSurface} size={32} />
              </View>
            ))}
          </View>
        </View>

        <View className="w-full pt-6">
          <Button title={t("splash.cta")} onPress={() => router.push("/dashboard-selection" as Href)} className="w-full" />
          <Text className="text-white/50 text-lg text-center mt-6 font-medium">{t("splash.footer")}</Text>
          <HomeIndicator />
        </View>
      </ScreenContent>
    </ScreenContainer>
  );
}
