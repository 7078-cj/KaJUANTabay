import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type StartJourneyButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  tabBarHeight?: number;
};

export function StartJourneyButton({
  label,
  onPress,
  disabled = false,
  tabBarHeight = 74,
}: StartJourneyButtonProps) {
  const insets = useSafeAreaInsets();
  const bottom = tabBarHeight + Math.max(insets.bottom, 8);

  return (
    <View className="absolute left-4 right-4 z-20" style={{ bottom }} pointerEvents="box-none">
      <Pressable
        onPress={onPress}
        disabled={disabled}
        className={`w-full min-h-[64px] rounded-2xl bg-white flex-row items-center justify-center gap-3 shadow-lg active:opacity-90 ${disabled ? "opacity-50" : ""}`}
      >
        <Icon name="navigation" color={colors.brandNavy} size={24} />
        <Text className="text-brand-navy font-black text-lg tracking-[0.14em] uppercase">{label}</Text>
      </Pressable>
    </View>
  );
}
