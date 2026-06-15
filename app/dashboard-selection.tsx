import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, type Href } from "expo-router";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { DashboardRoleCard } from "@/components/ui/DashboardRoleCard";
import dashboardData from "@/data/dashboard-selection.json";
import { useLanguage } from "@/contexts/LanguageContext";

const roleKeys = ["commuter", "superjuan", "operator"] as const;
const accents = ["orange", "yellow", "gold"] as const;

export default function DashboardSelectionScreen() {
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  return (
    <AuthScreenShell scroll fill bottomPadding={0}>
      <BrandHeader />
      <ScreenContent className="flex-1 px-1 py-6 justify-between">
        <View className="w-full gap-7">
          <View className="w-full">
            <Text className="text-white text-[34px] font-extrabold leading-tight tracking-tight">
              {t("dashboard.greeting")}
            </Text>
            <Text className="text-white/65 text-base mt-4 leading-7">{t("dashboard.description")}</Text>
          </View>

          <View className="flex-row items-center justify-center gap-3 py-1">
            <Text className="text-brand-orange text-sm font-extrabold tracking-[0.2em]">|</Text>
            <Text className="text-white/55 text-[11px] font-extrabold tracking-[0.22em] uppercase">
              {t("dashboard.sectionTitle")}
            </Text>
            <Text className="text-brand-orange text-sm font-extrabold tracking-[0.2em]">|</Text>
          </View>

          <View className="w-full gap-4">
            {dashboardData.roles.map((role, index) => {
              const key = roleKeys[index] ?? "commuter";
              return (
                <DashboardRoleCard
                  key={role.id}
                  number={role.number}
                  title={t(`dashboard.roles.${key}.title`)}
                  description={t(`dashboard.roles.${key}.description`)}
                  accent={accents[index] ?? "orange"}
                  onPress={() => router.push(role.route as Href)}
                />
              );
            })}
          </View>
        </View>

        <View className="w-full pt-4" style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
          <Pressable className="w-full py-2">
            <Text className="text-white/45 text-base text-center">
              {t("dashboard.supportPrefix")}{" "}
              <Text className="text-brand-orange font-bold">{t("dashboard.supportLink")}</Text>
            </Text>
          </Pressable>
        </View>
      </ScreenContent>
    </AuthScreenShell>
  );
}
