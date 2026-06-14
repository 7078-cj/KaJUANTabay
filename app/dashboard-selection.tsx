import { Pressable, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { HomeIndicator } from "@/components/layout/HomeIndicator";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { DashboardRoleCard } from "@/components/ui/DashboardRoleCard";
import dashboardData from "@/data/dashboard-selection.json";
import { useLanguage } from "@/contexts/LanguageContext";

const roleKeys = ["commuter", "superjuan", "operator"] as const;

export default function DashboardSelectionScreen() {
  const { t } = useLanguage();

  return (
    <ScreenContainer scroll fill className="bg-brand-navy" bottomPadding={0}>
      <BrandHeader />
      <ScreenContent className="flex-1 py-8 justify-between">
        <View className="w-full gap-8">
          <View className="w-full">
            <Text className="text-white text-4xl font-extrabold leading-tight">{t("dashboard.greeting")}</Text>
            <Text className="text-white/70 text-lg mt-5 leading-8">{t("dashboard.description")}</Text>
          </View>

          <View className="flex-row items-center justify-center gap-4 py-2">
            <View className="w-1.5 h-6 bg-brand-vermilion rounded-full" />
            <Text className="text-white/60 text-base font-extrabold tracking-widest uppercase">{t("dashboard.sectionTitle")}</Text>
            <View className="w-1.5 h-6 bg-brand-vermilion rounded-full" />
          </View>

          <View className="w-full gap-6">
            {dashboardData.roles.map((role, index) => {
              const key = roleKeys[index] ?? "commuter";
              return (
                <DashboardRoleCard
                  key={role.id}
                  number={role.number}
                  title={t(`dashboard.roles.${key}.title`)}
                  description={t(`dashboard.roles.${key}.description`)}
                  onPress={() => router.push(role.route as Href)}
                />
              );
            })}
          </View>
        </View>

        <View className="w-full pt-8">
          <Pressable className="w-full py-4">
            <Text className="text-white/50 text-lg text-center">
              {t("dashboard.supportPrefix")}{" "}
              <Text className="text-brand-sun-yellow font-bold">{t("dashboard.supportLink")}</Text>
            </Text>
          </Pressable>
          <HomeIndicator />
        </View>
      </ScreenContent>
    </ScreenContainer>
  );
}
