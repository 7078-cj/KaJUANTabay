import { Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type OperatorTreasuryCardProps = {
  treasury: number;
  growth: string;
  fiscalPeriod: string;
};

export function OperatorTreasuryCard({ treasury, growth, fiscalPeriod }: OperatorTreasuryCardProps) {
  return (
    <View className="bg-surface-container-high rounded-3xl p-5 mb-4 border border-outline-variant/15">
      <View className="flex-row justify-between items-start">
        <Text className="text-on-surface-variant text-[11px] font-bold uppercase tracking-[0.2em]">Total Treasury</Text>
        <View className="bg-brand-green px-2.5 py-1 rounded-full flex-row items-center gap-1">
          <Icon name="north-east" color="#fff" size={11} />
          <Text className="text-white text-[10px] font-bold">{growth}</Text>
        </View>
      </View>
      <Text className="text-white text-[40px] font-black mt-2 tracking-tight">₱ {treasury.toLocaleString()}</Text>
      <View className="flex-row items-center gap-2 mt-3">
        <Icon name="event" color={colors.onSurfaceVariant} size={14} />
        <Text className="text-on-surface-variant text-xs">{fiscalPeriod}</Text>
      </View>
    </View>
  );
}
