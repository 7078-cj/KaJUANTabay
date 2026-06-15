import { Pressable, Text, View } from "react-native";
import { OperatorLineChart } from "@/components/wallet/OperatorLineChart";

type ChartSlice = {
  labels: string[];
  revenue: number[];
  fuel: number[];
  highlightDay?: string;
  highlightIndex?: number;
};

type OperatorFinancialInsightsProps = {
  period: "WEEKLY" | "MONTHLY";
  periods: string[];
  chart: ChartSlice;
  onPeriodChange: (period: "WEEKLY" | "MONTHLY") => void;
};

export function OperatorFinancialInsights({
  period,
  periods,
  chart,
  onPeriodChange,
}: OperatorFinancialInsightsProps) {
  return (
    <View className="bg-surface-container-high rounded-2xl p-5 mb-4 border border-outline-variant/15">
      <View className="flex-row justify-between items-start gap-3">
        <View className="flex-1">
          <Text className="text-white font-black text-lg">Financial Insights</Text>
          <Text className="text-on-surface-variant text-sm mt-1">Monitoring operational spend efficiency</Text>
        </View>
        <View className="flex-row bg-[#1a1c1c] rounded-full p-1 border border-white/10">
          {periods.map((p) => {
            const active = period === p;
            return (
              <Pressable
                key={p}
                onPress={() => onPeriodChange(p as "WEEKLY" | "MONTHLY")}
                className="px-4 py-2.5 rounded-full min-h-[40px] justify-center"
                style={{ backgroundColor: active ? "#3a3d42" : "transparent" }}
              >
                <Text
                  className={`text-xs font-black uppercase tracking-wider ${active ? "text-white" : "text-on-surface-variant"}`}
                >
                  {p}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View className="mt-5">
        <OperatorLineChart
          labels={chart.labels}
          revenue={chart.revenue}
          fuel={chart.fuel}
          highlightIndex={chart.highlightIndex}
          highlightDay={chart.highlightDay}
        />
      </View>
    </View>
  );
}
