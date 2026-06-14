import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import walletData from "@/data/wallet-commuter.json";
import { colors } from "@/constants/theme";

export default function CommuterWalletScreen() {
  const [visible, setVisible] = useState(true);
  const [overlay, setOverlay] = useState(false);

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-4 pb-6 w-full">
        <View className="w-full bg-surface-container-high rounded-2xl p-5 border border-outline-variant/20 overflow-hidden">
          <Text className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Total Balance</Text>
          <View className="flex-row items-center gap-2 mt-1 mb-6">
            <Text className="text-white text-5xl font-black flex-1">
              {visible ? `₱${walletData.balance.toLocaleString()}.00` : "••••••"}
            </Text>
            <Pressable onPress={() => setVisible((v) => !v)} hitSlop={8}>
              <Icon name={visible ? "visibility" : "visibility-off"} color={colors.primary} size={22} />
            </Pressable>
          </View>
          <View className="flex-row gap-3">
            <Button title="Cash In" variant="lavender" className="flex-1 py-3.5" onPress={() => setOverlay(true)} />
            <Button title="Withdraw" variant="outline" className="flex-1 py-3.5" onPress={() => setOverlay(true)} />
          </View>
        </View>

        <View className="flex-row gap-4 mt-6">
          <View className="flex-1 bg-surface-container rounded-2xl border border-outline-variant/20 p-5">
            <Text className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Save Points</Text>
            <Text className="text-2xl font-black text-primary mt-1">{walletData.points.toLocaleString()}</Text>
            <View className="h-1.5 bg-surface-container-highest rounded-full mt-4 overflow-hidden">
              <View className="bg-primary h-full rounded-full" style={{ width: `${walletData.pointsProgress}%` }} />
            </View>
          </View>
          <View className="flex-1 bg-surface-container rounded-2xl border border-outline-variant/20 p-5">
            <Text className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Rewards</Text>
            <Text className="text-2xl font-black text-tertiary mt-1">{walletData.rewards.toLocaleString()}</Text>
            <View className="h-1.5 bg-surface-container-highest rounded-full mt-4 overflow-hidden">
              <View className="bg-tertiary h-full rounded-full" style={{ width: `${walletData.rewardsProgress}%` }} />
            </View>
          </View>
        </View>

        <Text className="font-black text-lg mt-8 mb-4 text-white">Recent Transactions</Text>
        {walletData.transactions.map((tx) => (
          <View key={tx.id} className="flex-row items-center justify-between py-4 border-b border-outline-variant/10">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="bg-surface-container-highest w-10 h-10 rounded-xl items-center justify-center">
                <Icon name="receipt" color={colors.primary} size={20} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-white">{tx.title}</Text>
                <Text className="text-sm text-on-surface-variant mt-1">{tx.date}</Text>
              </View>
            </View>
            <Text className="font-bold" style={{ color: tx.amount > 0 ? colors.primary : colors.brandRed }}>
              {tx.amount > 0 ? "+" : ""}₱{Math.abs(tx.amount).toLocaleString()}.00
            </Text>
          </View>
        ))}
      </ScreenContent>

      <Modal visible={overlay} transparent animationType="fade">
        <View className="flex-1 bg-black/80 items-center justify-center px-8">
          <View className="bg-surface-container-high rounded-3xl p-8 w-full items-center border border-outline-variant/20">
            <View className="w-16 h-16 rounded-full bg-brand-navy items-center justify-center mb-2">
              <Icon name="hourglass-empty" color={colors.primary} size={36} />
            </View>
            <Text className="text-white text-xl font-black mt-3">Redirecting...</Text>
            <Text className="text-on-surface-variant text-center mt-2 leading-5 px-2">
              We&apos;re opening the secure payment gateway for your transaction.
            </Text>
            <Button title="Close" variant="lavender" className="mt-6 w-full py-3.5" onPress={() => setOverlay(false)} />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
