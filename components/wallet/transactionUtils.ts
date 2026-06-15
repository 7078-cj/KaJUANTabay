import { colors } from "@/constants/theme";

export type WalletTxKind = "fare" | "credit" | "pass" | "reward" | "fuel" | "load" | "qr";

export type WalletTransaction = {
  id: string;
  title: string;
  date: string;
  kind: WalletTxKind;
  amount: number;
};

export const walletTxMeta: Record<
  WalletTxKind,
  { icon: keyof typeof import("@expo/vector-icons").MaterialIcons.glyphMap; bg: string; iconColor: string }
> = {
  fare: { icon: "directions-bus", bg: "rgba(255,190,26,0.15)", iconColor: colors.brandGold },
  credit: { icon: "account-balance-wallet", bg: "rgba(193,195,242,0.15)", iconColor: colors.primary },
  pass: { icon: "train", bg: "rgba(211,47,47,0.15)", iconColor: colors.brandRed },
  reward: { icon: "card-giftcard", bg: "rgba(255,190,26,0.15)", iconColor: colors.brandGold },
  fuel: { icon: "local-gas-station", bg: "rgba(255,190,26,0.15)", iconColor: colors.brandGold },
  load: { icon: "phone-android", bg: "rgba(211,47,47,0.15)", iconColor: colors.brandRed },
  qr: { icon: "qr-code", bg: "rgba(193,195,242,0.15)", iconColor: colors.primary },
};

export function formatWalletTxAmount(kind: WalletTxKind, amount: number) {
  if (kind === "reward") return `${amount} PTS`;
  const prefix = amount > 0 ? "+" : "-";
  return `${prefix}₱${Math.abs(amount).toLocaleString()}.00`;
}

export function walletTxAmountColor(kind: WalletTxKind, amount: number) {
  if (kind === "reward") return colors.brandGold;
  if (amount > 0) return colors.primary;
  return "#f28b82";
}
