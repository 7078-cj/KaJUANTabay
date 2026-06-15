import { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type OperatorFuelBudgetCardProps = {
  dailyCap: number;
  min: number;
  max: number;
};

export function OperatorFuelBudgetCard({ dailyCap, min, max }: OperatorFuelBudgetCardProps) {
  const progress = useMemo(() => {
    const span = max - min;
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((dailyCap - min) / span) * 100));
  }, [dailyCap, min, max]);

  const formatK = (value: number) => `${Math.round(value / 1000)}K`;

  return (
    <View
      className="rounded-2xl p-5 w-full"
      style={{ backgroundColor: colors.brandNavy }}
    >
      <View className="flex-row items-center gap-3 mb-5">
        <View
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: "rgba(193,195,242,0.12)" }}
        >
          <Icon name="local-gas-station" color="#ffffff" size={20} />
        </View>
        <Text className="text-white font-black text-base flex-1">Fuel Budget Control</Text>
      </View>

      <View className="flex-row items-center justify-between gap-2 mb-4">
        <Text className="text-on-surface-variant text-[10px] font-bold uppercase shrink-0">
          Min: {formatK(min)}
        </Text>
        <Text className="text-white text-sm font-black text-center flex-1 px-1" numberOfLines={1}>
          DAILY CAP: ₱ {dailyCap.toLocaleString()}
        </Text>
        <Text className="text-on-surface-variant text-[10px] font-bold uppercase shrink-0">
          Max: {formatK(max)}
        </Text>
      </View>

      <View className="relative h-2.5 rounded-full mb-5" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
        <View
          className="h-full rounded-full"
          style={{ width: `${progress}%`, backgroundColor: "rgba(193,195,242,0.35)" }}
        />
        <View
          className="absolute top-1/2 w-6 h-6 rounded-full border-[3px] border-white"
          style={{
            left: `${progress}%`,
            marginLeft: -12,
            marginTop: -12,
            backgroundColor: colors.brandOrange,
          }}
        />
      </View>

      <Pressable className="mb-5 items-center">
        <Text className="text-white text-[10px] font-bold uppercase tracking-[0.14em]">
          View Detailed Allocation &gt;
        </Text>
      </Pressable>

      <Pressable
        className="w-full min-h-[50px] rounded-2xl items-center justify-center active:opacity-90 px-3"
        style={{ backgroundColor: colors.brandNavy, borderWidth: 1, borderColor: "rgba(255,255,255,0.25)" }}
      >
        <Text className="text-white font-bold text-sm text-center">Assign Specific Unit Budgets</Text>
      </Pressable>
    </View>
  );
}
