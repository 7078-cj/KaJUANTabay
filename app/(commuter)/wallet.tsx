import { useMemo, useState } from "react";
import { Alert, Modal, Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { QrScannerModal } from "@/components/scanner/QrScannerModal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import walletData from "@/data/wallet-commuter.json";
import { colors } from "@/constants/theme";

type TxKind = "fare" | "credit" | "pass" | "reward";

const txMeta: Record<
  TxKind,
  { icon: keyof typeof import("@expo/vector-icons").MaterialIcons.glyphMap; bg: string; iconColor: string }
> = {
  fare: { icon: "directions-bus", bg: "rgba(255,190,26,0.15)", iconColor: colors.brandGold },
  credit: { icon: "account-balance-wallet", bg: "rgba(193,195,242,0.15)", iconColor: colors.primary },
  pass: { icon: "train", bg: "rgba(211,47,47,0.15)", iconColor: colors.brandRed },
  reward: { icon: "card-giftcard", bg: "rgba(255,190,26,0.15)", iconColor: colors.brandGold },
};

function formatTxAmount(kind: TxKind, amount: number) {
  if (kind === "reward") return `${amount} PTS`;
  const prefix = amount > 0 ? "+" : "-";
  return `${prefix}₱${Math.abs(amount).toLocaleString()}.00`;
}

function txAmountColor(kind: TxKind, amount: number) {
  if (kind === "reward") return colors.brandGold;
  if (amount > 0) return colors.primary;
  return "#f28b82";
}

export default function CommuterWalletScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [paymentOverlay, setPaymentOverlay] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const tierProgress = useMemo(() => {
    const { points, rangeMin, rangeMax } = walletData.tier;
    const span = rangeMax - rangeMin;
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((points - rangeMin) / span) * 100));
  }, []);

  const handleScan = (data: string) => {
    Alert.alert("Fare Payment", `SuperJuan fare scan received: ${data}`, [{ text: "OK" }]);
  };

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-4 w-full">
        <View className="w-full bg-surface-container-high rounded-3xl p-5 border border-outline-variant/15">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-on-surface-variant text-[11px] font-bold uppercase tracking-[0.2em]">
              Total Balance
            </Text>
            {walletData.verified ? (
              <View className="flex-row items-center gap-1 bg-brand-green/15 border border-brand-green/30 rounded-full px-2.5 py-1">
                <Icon name="verified" color={colors.brandGreen} size={12} />
                <Text className="text-brand-green text-[10px] font-black uppercase tracking-wider">Verified</Text>
              </View>
            ) : null}
          </View>
          <View className="flex-row items-center gap-3 mt-2 mb-6">
            <Text className="text-white text-[44px] font-black tracking-tight flex-1">
              {balanceVisible ? `₱${walletData.balance.toLocaleString()}.00` : "••••••"}
            </Text>
            <Pressable onPress={() => setBalanceVisible((v) => !v)} hitSlop={10}>
              <Icon name={balanceVisible ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
            </Pressable>
          </View>
          <View className="flex-row gap-3">
            <Pressable
              onPress={() => setPaymentOverlay(true)}
              className="flex-1 min-h-[52px] rounded-2xl bg-primary flex-row items-center justify-center gap-2 active:opacity-90"
            >
              <Icon name="add" color={colors.onPrimary} size={22} />
              <Text className="text-on-primary font-black text-sm tracking-wide">Cash In</Text>
            </Pressable>
            <Pressable
              onPress={() => setPaymentOverlay(true)}
              className="flex-1 min-h-[52px] rounded-2xl bg-surface-container-highest border border-outline-variant/20 flex-row items-center justify-center gap-2 active:opacity-90"
            >
              <Icon name="south" color={colors.onSurface} size={22} />
              <Text className="text-white font-black text-sm tracking-wide">Withdraw</Text>
            </Pressable>
          </View>
        </View>

        <View className="flex-row gap-3 mt-4">
          <View className="flex-1 bg-surface-container-high rounded-2xl border border-outline-variant/15 p-4">
            <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Save Points</Text>
            <Text className="text-primary text-2xl font-black mt-1">{walletData.points.toLocaleString()} PTS</Text>
            <View className="h-1 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
              <View className="h-full bg-primary rounded-full" style={{ width: `${walletData.pointsProgress}%` }} />
            </View>
            <Text className="text-on-surface-variant text-[11px] mt-2">{walletData.pointsFooter}</Text>
          </View>
          <View className="flex-1 bg-surface-container-high rounded-2xl border border-outline-variant/15 p-4">
            <View className="flex-row items-center justify-between gap-1">
              <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest shrink">
                Fare Rewards
              </Text>
              <View className="flex-row items-center gap-0.5 bg-brand-gold/15 border border-brand-gold/30 rounded-full px-1.5 py-0.5 shrink-0">
                <Icon name="workspace-premium" color={colors.brandGold} size={11} />
                <Text className="text-brand-gold text-[9px] font-black">{walletData.tier.current} Tier</Text>
              </View>
            </View>
            <Text className="text-brand-gold text-2xl font-black mt-1">{walletData.rewards.toLocaleString()} PTS</Text>
            <View className="h-1 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
              <View className="h-full bg-brand-gold rounded-full" style={{ width: `${walletData.rewardsProgress}%` }} />
            </View>
            <Text className="text-on-surface-variant text-[11px] mt-2">{walletData.rewardsFooter}</Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center mt-6 mb-3">
          <Text className="text-white font-black text-lg">Fare Rewards Progress</Text>
          <Pressable hitSlop={8}>
            <Text className="text-primary font-bold text-sm">Redeem</Text>
          </Pressable>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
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
            {[
              { value: String(walletData.stats.trips), label: "Trips completed" },
              { value: String(walletData.stats.passes).padStart(2, "0"), label: "Active Passes" },
              { value: `₱${walletData.stats.fareSaved}`, label: "Fare Saved" },
            ].map((stat) => (
              <View
                key={stat.label}
                className="flex-1 bg-surface-container rounded-xl p-3 border border-outline-variant/10 items-center"
              >
                <Text className="text-white text-xl font-black">{stat.value}</Text>
                <Text className="text-on-surface-variant text-[10px] text-center mt-1 leading-4">{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="flex-row gap-3 mt-4">
          <Pressable
            onPress={() => setPaymentOverlay(true)}
            className="flex-1 bg-surface-container-high rounded-2xl border border-outline-variant/15 py-4 items-center gap-2 active:opacity-90"
          >
            <Icon name="send" color={colors.primary} size={24} />
            <Text className="text-white font-bold text-sm">Transfer</Text>
          </Pressable>
          <Pressable
            onPress={() => setPaymentOverlay(true)}
            className="flex-1 bg-surface-container-high rounded-2xl border border-outline-variant/15 py-4 items-center gap-2 active:opacity-90"
          >
            <Icon name="confirmation-number" color={colors.brandGold} size={24} />
            <Text className="text-white font-bold text-sm">Vouchers</Text>
          </Pressable>
        </View>

        <Text className="font-black text-lg mt-7 mb-3 text-white">Recent Transactions</Text>
        {walletData.transactions.map((tx) => {
          const meta = txMeta[tx.kind as TxKind];
          return (
            <View
              key={tx.id}
              className="flex-row items-center justify-between py-3.5 border-b border-outline-variant/10"
            >
              <View className="flex-row items-center gap-3 flex-1 pr-3">
                <View
                  className="w-11 h-11 rounded-xl items-center justify-center"
                  style={{ backgroundColor: meta.bg }}
                >
                  <Icon name={meta.icon} color={meta.iconColor} size={22} />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-sm text-white" numberOfLines={1}>
                    {tx.title}
                  </Text>
                  <Text className="text-xs text-on-surface-variant mt-0.5">{tx.date}</Text>
                </View>
              </View>
              <Text className="font-bold text-sm" style={{ color: txAmountColor(tx.kind as TxKind, tx.amount) }}>
                {formatTxAmount(tx.kind as TxKind, tx.amount)}
              </Text>
            </View>
          );
        })}

        <Pressable
          onPress={() => setScannerOpen(true)}
          className="w-full mt-6 mb-2 min-h-[58px] rounded-2xl bg-brand-orange flex-row items-center justify-center gap-3 active:opacity-90"
        >
          <Icon name="qr-code-scanner" color="#fff" size={24} />
          <Text className="text-white font-black text-sm tracking-[0.12em] uppercase">Scan to Pay SuperJuan Fare</Text>
        </Pressable>
      </ScreenContent>

      <Modal visible={paymentOverlay} transparent animationType="fade">
        <View className="flex-1 bg-black/80 items-center justify-center px-8">
          <View className="bg-surface-container-high rounded-3xl p-8 w-full items-center border border-outline-variant/20">
            <View className="w-16 h-16 rounded-full bg-brand-navy items-center justify-center mb-2">
              <Icon name="hourglass-empty" color={colors.primary} size={36} />
            </View>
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
        onScan={handleScan}
        title="Scan SuperJuan Fare"
        hint="Point your camera at the driver's fare QR code"
      />
    </ScreenContainer>
  );
}
