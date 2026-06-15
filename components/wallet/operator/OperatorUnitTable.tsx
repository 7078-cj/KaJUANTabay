import { Text, View } from "react-native";
import { colors } from "@/constants/theme";

type UnitRow = {
  id: string;
  gross: number;
  expenses: number;
  net: number;
  hub: string;
};

export function OperatorUnitTable({ units }: { units: UnitRow[] }) {
  return (
    <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-outline-variant/15">
      <View className="flex-row pb-2 border-b border-outline-variant/15 mb-1">
        <Text className="flex-[1.35] text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
          Unit Identity
        </Text>
        <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider text-right">
          Gross
        </Text>
        <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider text-right">
          Expenses
        </Text>
        <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider text-right">Net</Text>
      </View>
      {units.map((unit) => (
        <View key={unit.id} className="py-3.5">
          <View className="flex-row items-start">
            <View className="flex-[1.35] pr-2">
              <Text className="text-white font-black text-sm">{unit.id}</Text>
              <Text className="text-on-surface-variant text-[10px] mt-0.5 leading-4">{unit.hub}</Text>
            </View>
            <Text className="flex-1 font-bold text-xs text-right" style={{ color: colors.brandGold }}>
              ₱{(unit.gross / 1000).toFixed(1)}k
            </Text>
            <Text className="flex-1 text-xs text-right" style={{ color: "#f28b82" }}>
              -₱{(unit.expenses / 1000).toFixed(1)}k
            </Text>
            <Text className="flex-1 font-black text-xs text-right" style={{ color: colors.primary }}>
              ₱{(unit.net / 1000).toFixed(1)}k
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
