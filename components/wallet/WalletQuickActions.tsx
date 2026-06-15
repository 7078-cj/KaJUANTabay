import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type QuickAction = {
  key: string;
  label: string;
  icon: keyof typeof import("@expo/vector-icons").MaterialIcons.glyphMap;
  iconColor: string;
  onPress: () => void;
};

type WalletQuickActionsProps = {
  actions: QuickAction[];
};

export function WalletQuickActions({ actions }: WalletQuickActionsProps) {
  return (
    <View className="flex-row gap-3 w-full">
      {actions.map((action) => (
        <Pressable
          key={action.key}
          onPress={action.onPress}
          className="flex-1 bg-surface-container-high rounded-2xl border border-outline-variant/15 py-4 items-center gap-2 active:opacity-90"
        >
          <Icon name={action.icon} color={action.iconColor} size={24} />
          <Text className="text-white font-bold text-sm">{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export const walletActionColors = {
  transfer: colors.primary,
  vouchers: colors.brandGold,
  qr: colors.brandRed,
};
