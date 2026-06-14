import { Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Icon } from "@/components/ui/Icon";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { LogoutButton } from "@/components/ui/LogoutButton";
import accountData from "@/data/account-commuter.json";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocationLabel } from "@/hooks/useLocationLabel";
import { useUserLocation } from "@/hooks/useUserLocation";
import { getCurrentUser } from "@/lib/auth";
import { colors } from "@/constants/theme";

export default function CommuterAccountScreen() {
  const user = getCurrentUser();
  const { location, isGps } = useUserLocation();
  const { label: locationLabel, loading: labelLoading } = useLocationLabel(location);
  const { t } = useLanguage();
  const membership = user?.membership ?? t("account.premiumMember");
  const greeting = user?.name
    ? t("account.greetingNamed", { name: user.name.split(" ")[0] })
    : t("account.greeting");

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-4 pb-6 w-full">
        <Text className="text-brand-orange text-xs font-bold uppercase tracking-widest">{membership}</Text>
        <Text className="text-white text-4xl font-black mt-2">{greeting}</Text>
        <Text className="text-on-surface-variant text-sm mt-2 leading-5">{accountData.tagline}</Text>

        {isGps && location ? (
          <View className="flex-row items-center gap-2 mt-3 mb-1">
            <Icon name="my-location" color={colors.brandGreen} size={16} />
            <Text className="text-on-surface-variant text-sm flex-1">
              {t("account.locationLabel")}: {labelLoading ? t("radar.locating") : (locationLabel ?? t("radar.locating"))}
            </Text>
          </View>
        ) : null}

        <View className="w-full flex-row flex-wrap gap-2 mt-5 mb-6">
          {accountData.badges.map((badge) => (
            <View
              key={badge.label}
              className={`flex-row items-center gap-1.5 px-3 py-2 rounded-full border ${
                badge.color === "purple"
                  ? "bg-surface-container-high border-white/5"
                  : "bg-brand-orange/15 border-brand-orange/30"
              }`}
            >
              {badge.icon ? <Icon name={badge.icon as "public"} color={badge.color === "purple" ? colors.primary : colors.brandOrange} size={14} /> : null}
              <Text
                className="text-xs font-bold uppercase"
                style={{ color: badge.color === "purple" ? colors.primary : colors.brandOrange }}
              >
                {badge.label}
              </Text>
            </View>
          ))}
        </View>

        <View className="w-full flex-row bg-surface-container rounded-2xl border border-outline-variant/10 py-5 mb-6">
          {accountData.metrics.map((metric, index) => (
            <View key={metric.label} className={`flex-1 items-center ${index < 2 ? "border-r border-white/5" : ""}`}>
              <Text
                className="text-2xl font-black"
                style={{ color: metric.highlight ? colors.brandOrange : colors.primary }}
              >
                {metric.value}
              </Text>
              <Text className="text-[10px] font-black uppercase text-on-surface-variant mt-1 text-center px-1">{metric.label}</Text>
            </View>
          ))}
        </View>

        <Text className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-2">{accountData.sosTitle}</Text>
        <View className="w-full bg-brand-orange rounded-2xl p-5 mb-6 overflow-hidden">
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-2 h-2 bg-brand-green rounded-full" />
            <Text className="text-xs text-white/90 font-bold uppercase tracking-wide">Live Response Ready</Text>
          </View>
          <Text className="text-xl font-black text-white mb-1">{accountData.emergencyConnect.title}</Text>
          <Text className="text-white/80 text-xs mb-4 leading-5">{accountData.emergencyConnect.description}</Text>
          {accountData.sosContacts.slice(0, 2).map((contact) => (
            <View key={contact.label} className="flex-row items-center justify-between p-3.5 bg-black/15 rounded-xl border border-white/10 mb-2">
              <View>
                <Text className="text-sm font-bold text-white">{contact.label}</Text>
                {contact.sublabel ? (
                  <Text className="text-white/60 text-[10px] uppercase mt-0.5">{contact.sublabel}</Text>
                ) : null}
              </View>
              <Icon name={contact.icon as "shield"} color="#fff" size={22} />
            </View>
          ))}
        </View>

        <View className="w-full bg-surface-container-high rounded-2xl p-5 mb-6 border border-outline-variant/10">
          <Text className="text-white font-bold text-base mb-1">{t("account.languageTitle")}</Text>
          <Text className="text-on-surface-variant text-sm mb-4">{t("account.languageDescription")}</Text>
          <LanguageToggle />
        </View>

        <View className="w-full bg-surface-container rounded-2xl p-6 border border-white/5 items-center mb-8">
          <Text className="italic text-sm text-on-surface-variant text-center leading-6">&quot;{accountData.vision}&quot;</Text>
          <Text className="text-xs font-black tracking-widest text-tertiary uppercase mt-4">{t("account.visionStatement")}</Text>
        </View>

        <LogoutButton className="mt-2" />
      </ScreenContent>
    </ScreenContainer>
  );
}
