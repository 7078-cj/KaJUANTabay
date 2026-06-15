import { Pressable, Text, View } from "react-native";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";

type DashboardRoleCardProps = {
  number: string;
  title: string;
  description: string;
  accent?: "orange" | "yellow" | "gold";
  onPress: () => void;
};

const accentColors = {
  orange: colors.brandOrange,
  yellow: colors.brandSunYellow,
  gold: colors.brandGold,
};

export function DashboardRoleCard({ number, title, description, accent = "orange", onPress }: DashboardRoleCardProps) {
  const accentColor = accentColors[accent];

  return (
    <Pressable
      onPress={onPress}
      className="w-full bg-white/[0.06] rounded-2xl p-6 min-h-[116px] flex-row items-center border border-white/10 active:opacity-80"
    >
      <View
        className="w-14 h-14 rounded-2xl bg-white/5 border items-center justify-center shrink-0"
        style={{ borderColor: `${accentColor}55` }}
      >
        <Text className="text-2xl font-black" style={{ color: accentColor }}>
          {number}
        </Text>
      </View>
      <View className="flex-1 mx-4 shrink">
        <Text className="text-white font-bold text-lg">{title}</Text>
        <Text className="text-white/50 text-sm mt-1">{description}</Text>
      </View>
      <Icon name="chevron-right" color={colors.onSurfaceVariant} size={26} />
    </Pressable>
  );
}
