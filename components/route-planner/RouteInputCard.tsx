import { Pressable, Text, TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type RouteInputCardProps = {
  departureLabel: string;
  destinationPlaceholder: string;
  destQuery: string;
  onDestChange: (value: string) => void;
  onDestSubmit: () => void;
  onSwap: () => void;
  swapDisabled: boolean;
};

export function RouteInputCard({
  departureLabel,
  destinationPlaceholder,
  destQuery,
  onDestChange,
  onDestSubmit,
  onSwap,
  swapDisabled,
}: RouteInputCardProps) {
  return (
    <View className="mt-6 relative w-full">
      <View className="bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
        <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">
          Departure
        </Text>
        <View className="bg-surface-container rounded-xl px-4 py-3.5 flex-row items-center gap-3 mb-4 border border-outline-variant/10">
          <Icon name="trip-origin" color={colors.brandOrange} size={20} />
          <Text className="text-on-surface flex-1 text-base font-medium">{departureLabel}</Text>
        </View>

        <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">
          Destination
        </Text>
        <View className="bg-surface-container rounded-xl px-4 py-3.5 flex-row items-center gap-3 border border-outline-variant/10">
          <Icon name="flag" color={colors.onSurfaceVariant} size={20} />
          <TextInput
            placeholder={destinationPlaceholder}
            placeholderTextColor={colors.onSurfaceVariant}
            value={destQuery}
            onChangeText={onDestChange}
            onSubmitEditing={onDestSubmit}
            className="flex-1 text-on-surface text-base py-0"
          />
        </View>
      </View>

      <Pressable
        onPress={onSwap}
        disabled={swapDisabled}
        className={`absolute right-4 top-[44%] z-10 w-10 h-10 rounded-full bg-brand-orange items-center justify-center ${swapDisabled ? "opacity-40" : ""}`}
      >
        <Icon name="swap-vert" color="#fff" size={20} />
      </Pressable>
    </View>
  );
}
