import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/lib/i18n/translations";
import { colors } from "@/constants/theme";

type LanguageToggleProps = {
  compact?: boolean;
};

export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { language, setLanguage, t } = useLanguage();

  const options: { id: Language; label: string }[] = [
    { id: "en", label: t("profile.english") },
    { id: "tl", label: t("profile.tagalog") },
  ];

  if (compact) {
    return (
      <View className="flex-row bg-surface-container rounded-2xl p-1 border border-outline-variant/10">
        {options.map((option) => (
          <Pressable
            key={option.id}
            onPress={() => setLanguage(option.id)}
            className={`flex-1 py-2.5 rounded-xl items-center ${language === option.id ? "bg-brand-orange" : ""}`}
          >
            <Text className={`text-xs font-black uppercase ${language === option.id ? "text-white" : "text-on-surface-variant"}`}>
              {option.id === "en" ? "EN" : "TL"}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  return (
    <View className="gap-2">
      {options.map((option) => (
        <Pressable
          key={option.id}
          onPress={() => setLanguage(option.id)}
          className={`flex-row items-center justify-between rounded-2xl p-4 border ${language === option.id ? "bg-brand-orange/15 border-brand-orange/40" : "bg-surface-container border-outline-variant/10"}`}
        >
          <View className="flex-row items-center gap-3">
            <Icon name="language" color={language === option.id ? colors.brandOrange : colors.onSurfaceVariant} size={22} />
            <Text className={`font-bold ${language === option.id ? "text-white" : "text-on-surface-variant"}`}>{option.label}</Text>
          </View>
          {language === option.id ? <Icon name="check-circle" color={colors.brandOrange} size={20} /> : null}
        </Pressable>
      ))}
    </View>
  );
}
