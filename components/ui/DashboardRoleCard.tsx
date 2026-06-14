import { Pressable, Text, View } from "react-native";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";

type DashboardRoleCardProps = {
  number: string;
  title: string;
  description: string;
  onPress: () => void;
};

export function DashboardRoleCard({ number, title, description, onPress }: DashboardRoleCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="w-full bg-white/10 rounded-2xl p-6 min-h-[108px] flex-row items-center border border-white/10 active:opacity-80"
    >
      <View className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 items-center justify-center shrink-0">
        <Text className="text-brand-sun-yellow text-2xl font-extrabold">{number}</Text>
      </View>
      <View className="flex-1 mx-5 shrink">
        <Text className="text-white font-bold text-xl">{title}</Text>
        <Text className="text-white/50 text-base mt-1.5">{description}</Text>
      </View>
      <Icon name="chevron-right" color={colors.onSurfaceVariant} size={28} />
    </Pressable>
  );
}
