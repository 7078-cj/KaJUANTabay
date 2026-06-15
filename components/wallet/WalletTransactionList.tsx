import { Text, View } from "react-native";
import {
  formatWalletTxAmount,
  walletTxAmountColor,
  walletTxMeta,
  type WalletTransaction,
} from "@/components/wallet/transactionUtils";
import { Icon } from "@/components/ui/Icon";

type WalletTransactionListProps = {
  transactions: WalletTransaction[];
};

export function WalletTransactionList({ transactions }: WalletTransactionListProps) {
  return (
    <View className="w-full">
      <Text className="font-black text-lg mb-3 text-white">Recent Transactions</Text>
      {transactions.map((tx) => {
        const meta = walletTxMeta[tx.kind];
        return (
          <View key={tx.id} className="flex-row items-center justify-between py-3.5 border-b border-outline-variant/10">
            <View className="flex-row items-center gap-3 flex-1 pr-3">
              <View className="w-11 h-11 rounded-xl items-center justify-center" style={{ backgroundColor: meta.bg }}>
                <Icon name={meta.icon} color={meta.iconColor} size={22} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-white" numberOfLines={1}>
                  {tx.title}
                </Text>
                <Text className="text-xs text-on-surface-variant mt-0.5">{tx.date}</Text>
              </View>
            </View>
            <Text className="font-bold text-sm" style={{ color: walletTxAmountColor(tx.kind, tx.amount) }}>
              {formatWalletTxAmount(tx.kind, tx.amount)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
