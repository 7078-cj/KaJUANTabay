import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/contexts/LanguageContext";
import { colors } from "@/constants/theme";

type GpsMapPlaceholderProps = {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  message?: string;
  className?: string;
};

export function GpsMapPlaceholder({
  loading,
  error,
  onRetry,
  message,
  className = "flex-1 h-full",
}: GpsMapPlaceholderProps) {
  const { t } = useLanguage();

  return (
    <View className={`rounded-2xl bg-surface-container items-center justify-center border border-outline-variant/15 ${className}`}>
      {loading ? (
        <>
          <ActivityIndicator color={colors.brandOrange} size="large" />
          <Text className="text-on-surface-variant text-sm mt-3">{t("radar.gettingLocation")}</Text>
        </>
      ) : (
        <Pressable onPress={onRetry} className="items-center px-6">
          <Icon name="my-location" color={colors.brandOrange} size={36} />
          <Text className="text-white font-bold mt-3 text-center">{message ?? t("radar.enableGpsMap")}</Text>
          <Text className="text-brand-orange text-sm font-bold mt-2">
            {error ?? t("radar.tapRetry")}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
