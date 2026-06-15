import { Pressable, Text } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type StartJourneyButtonProps = {
  onPress: () => void;
};

export function StartJourneyButton({ onPress }: StartJourneyButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="w-full mt-6 min-h-[60px] rounded-2xl bg-white flex-row items-center justify-center gap-3 active:opacity-90"
    >
      <Icon name="navigation" color={colors.brandNavy} size={22} />
      <Text className="text-brand-navy font-black text-base tracking-[0.14em] uppercase">Start Journey</Text>
    </Pressable>
  );
}
