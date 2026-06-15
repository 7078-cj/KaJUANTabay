import { Text, View } from "react-native";

type PlannerHeaderProps = {
  networkLabel: string;
  title: string;
  description: string;
};

export function PlannerHeader({ networkLabel, title, description }: PlannerHeaderProps) {
  return (
    <View className="w-full">
      <Text className="text-on-surface-variant text-[11px] font-extrabold tracking-[0.2em] uppercase">
        {networkLabel}
      </Text>
      <Text className="text-white text-[32px] font-black mt-2 tracking-tight">{title}</Text>
      <Text className="text-on-surface-variant text-sm mt-2 leading-6">{description}</Text>
    </View>
  );
}
