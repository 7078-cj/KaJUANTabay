import { Logo } from "@/components/brand/Logo";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";
import { useLanguage } from "@/contexts/LanguageContext";
import splashData from "@/data/splash.json";
import { Href, router } from "expo-router";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const statLabelKeys = ["splash.statSuperJuans", "splash.statKaJuanders", "splash.statImpact"] as const;

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  return (
    <AuthScreenShell scroll fill bottomPadding={0}>
      <ScreenContent className="flex-1 justify-between py-8" style={{ paddingTop: insets.top + 16 }}>
        <View className="w-full items-center py-4">
          <Logo size="lg" showTagline />
        </View>

        <View className="w-full flex-1 justify-center gap-5 px-1">
          <Text className="text-white/45 text-[11px] font-bold tracking-[0.25em] uppercase text-center">
            {t("splash.analyticsTitle")}
          </Text>
          <View className="w-full gap-4">
            {splashData.stats.map((stat, index) => (
              <View
                key={stat.label}
                className="w-full bg-white/[0.04] rounded-2xl p-5 min-h-[88px] flex-row items-center justify-between border border-white/10"
              >
                <View>
                  <Text className="text-white text-4xl font-black tracking-tight">{stat.value}</Text>
                  <Text className="text-white/55 text-[11px] font-bold uppercase tracking-[0.18em] mt-2">
                    {t(statLabelKeys[index] ?? "splash.statSuperJuans")}
                  </Text>
                </View>
                <Icon name={stat.icon as "groups"} color={colors.onSurface} size={30} />
              </View>
            ))}
          </View>
        </View>

        <View className="w-full pt-4" style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
          <Button title={t("splash.cta")} onPress={() => router.push("/dashboard-selection" as Href)} className="w-full" />
          <Text className="text-white/45 text-sm text-center mt-5 font-medium">{t("splash.footer")}</Text>
        </View>
      </ScreenContent>
    </AuthScreenShell>
  );
}
