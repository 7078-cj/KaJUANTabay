import { Pressable, Text, TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type RouteInputCardProps = {
  departureLabel: string;
  departureTitle: string;
  destinationTitle: string;
  destinationPlaceholder: string;
  destQuery: string;
  onDestChange: (value: string) => void;
  onDestSubmit: () => void;
  onSwap: () => void;
  swapDisabled: boolean;
};

export function RouteInputCard({
  departureLabel,
  departureTitle,
  destinationTitle,
  destinationPlaceholder,
  destQuery,
  onDestChange,
  onDestSubmit,
  onSwap,
  swapDisabled,
}: RouteInputCardProps) {
  return (
    <View className="mt-5 relative w-full">
      <View className="bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
        <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">
          {departureTitle}
        </Text>
        <View className="bg-surface-container rounded-xl px-4 min-h-[56px] flex-row items-center gap-3 mb-4 border border-outline-variant/10">
          <Icon name="trip-origin" color={colors.brandOrange} size={22} />
          <Text className="text-on-surface flex-1 text-base font-semibold" numberOfLines={2}>
            {departureLabel}
          </Text>
        </View>

        <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">
          {destinationTitle}
        </Text>
        <View className="bg-surface-container rounded-xl px-4 min-h-[56px] flex-row items-center gap-3 border border-outline-variant/10">
          <Icon name="flag" color={colors.brandOrange} size={22} />
          <TextInput
            placeholder={destinationPlaceholder}
            placeholderTextColor={colors.onSurfaceVariant}
            value={destQuery}
            onChangeText={onDestChange}
            onSubmitEditing={onDestSubmit}
            returnKeyType="search"
            className="flex-1 text-on-surface text-base py-3"
          />
        </View>
      </View>

      <Pressable
        onPress={onSwap}
        disabled={swapDisabled}
        className={`absolute right-4 top-[46%] z-10 w-11 h-11 rounded-full bg-brand-orange items-center justify-center shadow-md ${swapDisabled ? "opacity-40" : ""}`}
      >
        <Icon name="swap-vert" color="#fff" size={22} />
      </Pressable>
    </View>
  );
}
