import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import walletData from "@/data/wallet-superjuan.json";
import { colors } from "@/constants/theme";

export default function SuperJuanWalletScreen() {
  const [visible, setVisible] = useState(true);

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <View className="bg-surface-container-high rounded-2xl p-5 mb-4 border border-outline-variant/15">
          <View className="flex-row justify-between items-start">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">Total Balance</Text>
            <View className="bg-primary-container/40 px-2.5 py-1 rounded-full flex-row items-center gap-1">
              <Icon name="verified" color={colors.primary} size={12} />
              <Text className="text-primary text-[10px] font-black uppercase">Verified</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-3 mt-2">
            <Text className="text-white text-4xl font-black flex-1">
              {visible ? `₱${walletData.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "••••••"}
            </Text>
            <Pressable onPress={() => setVisible((v) => !v)} hitSlop={8}>
              <Icon name={visible ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
            </Pressable>
          </View>
          <Button title="Withdraw" variant="outline" icon="arrow-downward" className="w-full mt-5 bg-surface-container border-outline-variant/30" />
        </View>

        <View className="flex-row gap-3 mb-4">
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">Save Points</Text>
            <Text className="text-primary text-2xl font-black mt-2">{walletData.savePoints.toLocaleString()} PTS</Text>
            <View className="h-1.5 bg-surface-container rounded-full mt-3 overflow-hidden">
              <View className="h-full bg-primary rounded-full" style={{ width: "72%" }} />
            </View>
            <Text className="text-on-surface-variant text-xs mt-2">{walletData.savePointsNote}</Text>
          </View>
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">GasolinaJuan</Text>
            <Text className="text-brand-orange text-2xl font-black mt-2">{walletData.gasolinaPoints.toLocaleString()} PTS</Text>
            <View className="flex-row items-center gap-1 mt-3 bg-brand-orange/15 self-start px-2 py-1 rounded-full">
              <Icon name="local-fire-department" color={colors.brandOrange} size={12} />
              <Text className="text-brand-orange text-[10px] font-black">{walletData.gasolinaTier}</Text>
            </View>
            <View className="h-1.5 bg-surface-container rounded-full mt-2 overflow-hidden">
              <View className="h-full bg-brand-orange rounded-full" style={{ width: `${walletData.rewardsProgress}%` }} />
            </View>
            <Text className="text-on-surface-variant text-xs mt-2">1 pt per liter</Text>
          </View>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/15">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white font-black text-base">Fuel Rewards Progress</Text>
            <Pressable>
              <Text className="text-primary text-sm font-bold">Redeem</Text>
            </Pressable>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-brand-orange text-xs font-bold">CURRENT TIER: {walletData.rewardsFrom}</Text>
            <Text className="text-on-surface-variant text-xs font-bold">NEXT: {walletData.rewardsTo}</Text>
          </View>
          <View className="h-3 bg-surface-container rounded-full overflow-hidden">
            <View className="h-full bg-brand-sun-yellow rounded-full" style={{ width: `${walletData.rewardsProgress}%` }} />
          </View>
          <View className="flex-row justify-between mt-1.5">
            <Text className="text-on-surface-variant text-[10px]">Gold 4,000</Text>
            <Text className="text-on-surface-variant text-[10px]">Platinum 5,000</Text>
          </View>
          <View className="flex-row gap-2 mt-4">
            {walletData.metrics.map((m) => (
              <View key={m.label} className="flex-1 bg-surface-container rounded-xl py-3 items-center">
                <Text className="text-white font-black text-lg">{m.value}</Text>
                <Text className="text-on-surface-variant text-[10px] uppercase mt-0.5">{m.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScreenContent>
    </ScreenContainer>
  );
}
