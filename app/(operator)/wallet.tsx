import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Icon } from "@/components/ui/Icon";
import { LogoutButton } from "@/components/ui/LogoutButton";
import walletData from "@/data/wallet-operator.json";
import { colors } from "@/constants/theme";

export default function OperatorWalletScreen() {
  const [period, setPeriod] = useState<"Weekly" | "Monthly">("Weekly");
  const chart = walletData.chartData[period];
  const maxVal = Math.max(...chart.revenue, ...chart.fuel);

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <View className="bg-surface-container-high rounded-2xl p-5 mb-4 border border-outline-variant/15">
          <View className="flex-row justify-between items-start">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">Total Treasury</Text>
            <View className="bg-brand-green/20 px-2.5 py-1 rounded-full flex-row items-center gap-1">
              <Icon name="trending-up" color={colors.brandGreen} size={12} />
              <Text className="text-brand-green text-[10px] font-bold">{walletData.growth}</Text>
            </View>
          </View>
          <Text className="text-white text-4xl font-black mt-2">₱ {walletData.treasury.toLocaleString()}</Text>
          <View className="flex-row items-center gap-2 mt-3">
            <Icon name="event" color={colors.onSurfaceVariant} size={14} />
            <Text className="text-on-surface-variant text-xs">{walletData.fiscalPeriod}</Text>
          </View>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-outline-variant/15">
          <View className="flex-row pb-2 border-b border-outline-variant/15 mb-2">
            <Text className="flex-[1.4] text-on-surface-variant text-[10px] font-bold uppercase">Unit Identity</Text>
            <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase text-right">Gross</Text>
            <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase text-right">Expenses</Text>
            <Text className="flex-1 text-on-surface-variant text-[10px] font-bold uppercase text-right">Net</Text>
          </View>
          {walletData.units.map((unit) => (
            <View key={unit.id} className="py-3 border-b border-outline-variant/10 last:border-b-0">
              <View className="flex-row items-start">
                <View className="flex-[1.4]">
                  <Text className="text-white font-black text-sm">{unit.id}</Text>
                  <Text className="text-on-surface-variant text-[10px] mt-0.5">{unit.hub}</Text>
                </View>
                <Text className="flex-1 text-brand-orange font-bold text-xs text-right">₱{(unit.gross / 1000).toFixed(1)}k</Text>
                <Text className="flex-1 text-brand-red text-xs text-right">-₱{(unit.expenses / 1000).toFixed(1)}k</Text>
                <Text className="flex-1 text-primary font-black text-xs text-right">₱{(unit.net / 1000).toFixed(1)}k</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-outline-variant/15">
          <Text className="text-white font-black text-base">Financial Insights</Text>
          <Text className="text-on-surface-variant text-xs mt-1">Monitoring operational spend efficiency</Text>
          <View className="flex-row gap-2 mt-4 mb-4">
            {walletData.chartPeriods.map((p) => (
              <Pressable
                key={p}
                onPress={() => setPeriod(p as "Weekly" | "Monthly")}
                className={`px-4 py-2 rounded-full ${period === p ? "bg-brand-navy border border-primary/30" : "bg-surface-container"}`}
              >
                <Text className={`text-[10px] font-black uppercase ${period === p ? "text-white" : "text-on-surface-variant"}`}>{p}</Text>
              </Pressable>
            ))}
          </View>
          <View className="flex-row items-end justify-between h-32">
            {chart.revenue.map((val, i) => (
              <View key={i} className="items-center flex-1">
                <View className="w-full flex-row items-end justify-center gap-1 h-24">
                  <View className="w-2.5 bg-primary rounded-t-sm" style={{ height: `${(val / maxVal) * 100}%` }} />
                  <View className="w-2.5 bg-brand-orange rounded-t-sm" style={{ height: `${(chart.fuel[i] / maxVal) * 100}%` }} />
                </View>
                <Text className="text-on-surface-variant text-[10px] mt-1">{chart.labels[i]}</Text>
              </View>
            ))}
          </View>
          <View className="flex-row gap-4 mt-3">
            <Text className="text-primary text-xs font-bold">■ Net Revenue</Text>
            <Text className="text-brand-orange text-xs font-bold">■ Fuel Spend</Text>
          </View>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-5 mb-8 border border-outline-variant/15">
          <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">JuanPoints Vault</Text>
          <Text className="text-white text-3xl font-black mt-2">{walletData.juanPointsVault.toLocaleString()}</Text>
        </View>

        <LogoutButton title="Sign Out of Partner Hub" />
      </ScreenContent>
    </ScreenContainer>
  );
}
