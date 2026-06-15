import { Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import type { FareMatrix } from "@/components/route-planner/types";
import { colors } from "@/constants/theme";

type FareMatrixCardProps = {
  fare: FareMatrix;
};

function formatFare(amount: number) {
  return `₱${amount.toFixed(2)}`;
}

function FareColumn({
  label,
  amount,
  amountColor,
  subtitle,
}: {
  label: string;
  amount: string;
  amountColor: string;
  subtitle: string;
}) {
  return (
    <View className="flex-1 bg-surface-container rounded-xl p-4 border border-outline-variant/10">
      <Text className="text-white text-[10px] font-bold uppercase tracking-wider">{label}</Text>
      <Text className="text-3xl font-black mt-2" style={{ color: amountColor }}>
        {amount}
      </Text>
      <Text className="text-on-surface-variant text-xs mt-1">{subtitle}</Text>
    </View>
  );
}

export function FareMatrixCard({ fare }: FareMatrixCardProps) {
  return (
    <View className="bg-surface-container-high rounded-2xl p-4 mt-3 border border-outline-variant/15 w-full">
      <View className="self-start flex-row items-center gap-2 bg-surface-container rounded-full px-3 py-2 mb-4 border border-outline-variant/20">
        <View className="w-5 h-5 rounded-full bg-brand-gold items-center justify-center">
          <Icon name="check" color="#fff" size={12} />
        </View>
        <Text className="text-white text-[10px] font-black tracking-wider uppercase">{fare.matrixLabel}</Text>
      </View>

      <View className="flex-row gap-3">
        <FareColumn
          label="Standard Fare"
          amount={formatFare(fare.standard)}
          amountColor="#ffffff"
          subtitle={fare.standardLabel}
        />
        <FareColumn
          label="Discounted"
          amount={formatFare(fare.discounted)}
          amountColor={colors.brandGold}
          subtitle={fare.discountedLabel}
        />
      </View>

      <View className="flex-row justify-between items-center mt-4 pt-3 border-t border-outline-variant/15">
        <View className="flex-row items-center gap-1.5">
          <Icon name="refresh" color={colors.onSurfaceVariant} size={14} />
          <Text className="text-on-surface-variant text-xs">{fare.updatedAgo}</Text>
        </View>
        <View className="flex-row items-center gap-1.5">
          <View className="w-2 h-2 rounded-full bg-brand-green" />
          <Text className="text-white text-[10px] font-black uppercase tracking-wider">Live</Text>
        </View>
      </View>
    </View>
  );
}
