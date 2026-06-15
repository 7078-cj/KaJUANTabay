import { Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type OptimalRouteHeaderProps = {
  title: string;
  totalDuration: string;
};

export function OptimalRouteHeader({ title, totalDuration }: OptimalRouteHeaderProps) {
  return (
    <View className="flex-row justify-between items-center mt-6 mb-3 w-full">
      <Text className="text-white font-black text-lg">{title}</Text>
      <View className="flex-row items-center gap-1.5">
        <Icon name="schedule" color={colors.brandOrange} size={15} />
        <Text className="text-brand-orange text-sm font-bold">{totalDuration}</Text>
      </View>
    </View>
  );
}
