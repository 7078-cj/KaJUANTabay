import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
};

export function AppHeader({
  title,
  subtitle,
  showBack,
  onBack,
  rightAction,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="w-full bg-brand-navy px-6 pb-5 border-b border-outline-variant/20"
      style={{ paddingTop: insets.top + 12 }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3 flex-1">
          {showBack ? (
            <Pressable onPress={onBack} className="p-2">
              <Icon name="arrow-back" color={colors.onSurface} size={26} />
            </Pressable>
          ) : null}
          <View className="flex-1">
            <Text className="text-brand-sun-yellow text-sm font-extrabold tracking-[3px] uppercase">
              KaJUANTabay
            </Text>
            <Text className="text-white text-2xl font-black">{title}</Text>
            {subtitle ? (
              <Text className="text-on-surface-variant text-base mt-1">
                {subtitle}
              </Text>
            ) : null}
          </View>
        </View>
        {rightAction}
      </View>
    </View>
  );
}
