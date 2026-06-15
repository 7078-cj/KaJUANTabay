import { Text, View } from "react-native";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";
import type { MaterialIcons } from "@expo/vector-icons";

type StatCardProps = {
  label: string;
  value: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconColor?: string;
};

export function StatCard({ label, value, icon, iconColor = colors.primary }: StatCardProps) {
  return (
    <View className="bg-surface-container-high rounded-2xl border border-outline-variant/20 p-5 flex-1 min-w-[45%] min-h-[108px]">
      <Icon name={icon} color={iconColor} size={22} />
      <Text className="text-white text-2xl font-black mt-3">{value}</Text>
      <Text className="text-on-surface-variant text-xs font-bold uppercase tracking-wider mt-1.5">
        {label}
      </Text>
    </View>
  );
}
