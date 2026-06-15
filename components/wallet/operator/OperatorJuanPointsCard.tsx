import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type OperatorJuanPointsCardProps = {
  id: string;
  points: number;
  estimatedValue: number;
};

export function OperatorJuanPointsCard({ id, points, estimatedValue }: OperatorJuanPointsCardProps) {
  return (
    <View className="bg-surface-container-high rounded-2xl p-6 mb-4 border border-outline-variant/15">
      <View className="flex-row items-center justify-between gap-3 mb-5">
        <View className="flex-row items-center gap-3 flex-1 min-w-0">
          <View
            className="w-11 h-11 rounded-full items-center justify-center"
            style={{ backgroundColor: colors.brandOrange }}
          >
            <Icon name="star" color="#ffffff" size={22} />
          </View>
          <Text className="text-white font-black text-lg">JuanPoints Vault</Text>
        </View>
        <Text className="text-on-surface-variant text-xs font-bold shrink-0">ID: {id}</Text>
      </View>

      <Text className="text-white text-[38px] font-black tracking-tight leading-none">
        {points.toLocaleString()} PTS
      </Text>
      <Text className="text-on-surface-variant text-sm mt-2">
        Estimated Value: ₱{estimatedValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </Text>

      <Pressable
        className="w-full mt-5 min-h-[60px] rounded-2xl items-center justify-center active:opacity-90"
        style={{ backgroundColor: colors.brandOrange }}
      >
        <Text className="text-white font-black text-base tracking-wide">Convert to Credits</Text>
      </Pressable>
    </View>
  );
}
