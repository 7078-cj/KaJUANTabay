import { useMemo, useState } from "react";
import { Alert, Modal, Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { QrScannerModal } from "@/components/scanner/QrScannerModal";
import { WalletQuickActions, walletActionColors } from "@/components/wallet/WalletQuickActions";
import { WalletTransactionList } from "@/components/wallet/WalletTransactionList";
import type { WalletTransaction } from "@/components/wallet/transactionUtils";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import walletData from "@/data/wallet-superjuan.json";
import { colors } from "@/constants/theme";

export default function SuperJuanWalletScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [paymentOverlay, setPaymentOverlay] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const tierProgress = useMemo(() => {
    const { points, rangeMin, rangeMax } = walletData.tier;
    const span = rangeMax - rangeMin;
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((points - rangeMin) / span) * 100));
  }, []);

  const transactions = walletData.transactions as WalletTransaction[];

  const openPayment = () => setPaymentOverlay(true);

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <View className="bg-surface-container-high rounded-3xl p-5 mb-4 border border-outline-variant/15">
          <Text className="text-on-surface-variant text-[11px] font-bold uppercase tracking-[0.2em]">
            Total Balance
          </Text>
          <View className="flex-row items-center gap-3 mt-2 mb-5">
            <Text className="text-white text-[44px] font-black tracking-tight flex-1">
              {balanceVisible
                ? `₱${walletData.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : "••••••"}
            </Text>
            <Pressable onPress={() => setBalanceVisible((v) => !v)} hitSlop={10}>
              <Icon name={balanceVisible ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
            </Pressable>
          </View>
          <Pressable
            onPress={openPayment}
            className="w-full min-h-[52px] rounded-2xl border border-outline-variant/30 bg-surface-container flex-row items-center justify-center gap-2 active:opacity-90"
          >
            <Icon name="south" color={colors.onSurface} size={22} />
            <Text className="text-white font-black text-sm tracking-wide">Withdraw</Text>
          </Pressable>
        </View>

        <View className="flex-row gap-3 mb-4">
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
            <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Save Points</Text>
            <Text className="text-primary text-2xl font-black mt-1">{walletData.savePoints.toLocaleString()} PTS</Text>
            <View className="h-1 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
              <View className="h-full bg-primary rounded-full" style={{ width: `${walletData.savePointsProgress}%` }} />
            </View>
            <Text className="text-on-surface-variant text-[11px] mt-2">{walletData.savePointsNote}</Text>
          </View>
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
            <View className="flex-row items-center justify-between gap-1">
              <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest shrink">
                GasolinaJuan
              </Text>
              <View className="flex-row items-center gap-0.5 bg-brand-gold/15 border border-brand-gold/30 rounded-full px-1.5 py-0.5 shrink-0">
                <Icon name="workspace-premium" color={colors.brandGold} size={11} />
                <Text className="text-brand-gold text-[9px] font-black">{walletData.gasolinaTier}</Text>
              </View>
            </View>
            <Text className="text-brand-orange text-2xl font-black mt-1">
              {walletData.gasolinaPoints.toLocaleString()} PTS
            </Text>
            <View className="h-1 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
              <View className="h-full bg-brand-orange rounded-full" style={{ width: `${walletData.gasolinaProgress}%` }} />
            </View>
            <Text className="text-on-surface-variant text-[11px] mt-2">{walletData.gasolinaNote}</Text>
          </View>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-outline-variant/15">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white font-black text-base">Fuel Rewards Progress</Text>
            <Pressable hitSlop={8}>
              <Text className="text-primary font-bold text-sm">Redeem</Text>
            </Pressable>
          </View>
          <View className="flex-row items-center gap-2 mb-1">
            <Icon name="star" color={colors.brandGold} size={16} />
            <Text className="text-white font-bold text-sm">
              CURRENT TIER: {walletData.tier.current} — {walletData.tier.points.toLocaleString()} pts
            </Text>
          </View>
          <Text className="text-on-surface-variant text-xs font-bold uppercase tracking-wider mb-3">
            NEXT: {walletData.tier.next.toUpperCase()}: {walletData.tier.pointsAway} pts away
          </Text>
          <View className="h-2.5 bg-surface-container-highest rounded-full overflow-hidden">
            <View className="h-full bg-brand-gold rounded-full" style={{ width: `${tierProgress}%` }} />
          </View>
          <View className="flex-row justify-between mt-1.5">
            <Text className="text-on-surface-variant text-[10px] font-semibold">
              {walletData.tier.current} {walletData.tier.rangeMin.toLocaleString()}
            </Text>
            <Text className="text-on-surface-variant text-[10px] font-semibold">
              {walletData.tier.next} {walletData.tier.rangeMax.toLocaleString()}
            </Text>
          </View>
          <View className="flex-row gap-2 mt-4">
            {walletData.metrics.map((m) => (
              <View
                key={m.label}
                className="flex-1 bg-surface-container rounded-xl p-3 border border-outline-variant/10 items-center"
              >
                <Text className="text-white text-xl font-black">{m.value}</Text>
                <Text className="text-on-surface-variant text-[10px] text-center mt-1 leading-4">{m.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <WalletQuickActions
          actions={[
            { key: "transfer", label: "Transfer", icon: "send", iconColor: walletActionColors.transfer, onPress: openPayment },
            { key: "vouchers", label: "Vouchers", icon: "confirmation-number", iconColor: walletActionColors.vouchers, onPress: openPayment },
            { key: "qr", label: "Show QR", icon: "qr-code-2", iconColor: walletActionColors.qr, onPress: () => setScannerOpen(true) },
          ]}
        />

        <View className="mt-6">
          <WalletTransactionList transactions={transactions} />
        </View>
      </ScreenContent>

      <Modal visible={paymentOverlay} transparent animationType="fade">
        <View className="flex-1 bg-black/80 items-center justify-center px-8">
          <View className="bg-surface-container-high rounded-3xl p-8 w-full items-center border border-outline-variant/20">
            <Icon name="hourglass-empty" color={colors.primary} size={36} />
            <Text className="text-white text-xl font-black mt-3">Redirecting...</Text>
            <Text className="text-on-surface-variant text-center mt-2 leading-5 px-2">
              We&apos;re opening the secure payment gateway for your transaction.
            </Text>
            <Button title="Close" variant="lavender" className="mt-6 w-full py-3.5" onPress={() => setPaymentOverlay(false)} />
          </View>
        </View>
      </Modal>

      <QrScannerModal
        visible={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onScan={(data) => Alert.alert("QR Code", data, [{ text: "OK" }])}
        title="Show Payment QR"
        hint="Display or scan your SuperJuan wallet QR"
      />
    </ScreenContainer>
  );
}
