import { Text, View } from "react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type Driver = {
  id: number;
  name: string;
  plate: string;
  status: string;
  company: string;
  conductor: string;
  eta: string;
  dist: number;
  rating: number;
};

type DriverDetailsSheetProps = {
  driver: Driver | null | undefined;
  onClose: () => void;
};

export function DriverDetailsSheet({ driver, onClose }: DriverDetailsSheetProps) {
  return (
    <BottomSheet
      index={driver ? 0 : -1}
      snapPoints={["48%"]}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={{ backgroundColor: colors.surfaceContainerHigh }}
      handleIndicatorStyle={{ backgroundColor: colors.onSurfaceVariant }}
    >
      <BottomSheetView className="px-5 pb-8">
        {driver ? (
          <>
            <View className="flex-row items-start justify-between mb-4">
              <View className="flex-1">
                <Text className="text-white text-2xl font-black">{driver.name}</Text>
                <Text className="text-on-surface-variant text-base mt-1">{driver.company}</Text>
              </View>
              <View className="bg-brand-green/20 px-3 py-1.5 rounded-full">
                <Text className="text-brand-green text-xs font-black uppercase">{driver.status}</Text>
              </View>
            </View>

            <View className="flex-row gap-3 mb-4">
              <View className="flex-1 bg-surface-container rounded-2xl p-4 border border-outline-variant/10">
                <Text className="text-on-surface-variant text-xs font-bold uppercase">Plate</Text>
                <Text className="text-white font-black text-lg mt-1">{driver.plate}</Text>
              </View>
              <View className="flex-1 bg-surface-container rounded-2xl p-4 border border-outline-variant/10">
                <Text className="text-on-surface-variant text-xs font-bold uppercase">Rating</Text>
                <Text className="text-tertiary font-black text-lg mt-1">★ {driver.rating}</Text>
              </View>
            </View>

            <View className="bg-surface-container rounded-2xl p-4 mb-4 border border-outline-variant/10">
              <View className="flex-row items-center gap-3 mb-3">
                <Icon name="person" color={colors.primary} size={20} />
                <View>
                  <Text className="text-on-surface-variant text-xs uppercase font-bold">Conductor</Text>
                  <Text className="text-white font-bold">{driver.conductor}</Text>
                </View>
              </View>
              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="text-on-surface-variant text-xs uppercase font-bold">ETA</Text>
                  <Text className="font-black text-lg mt-1" style={{ color: colors.brandOrange }}>{driver.eta}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-on-surface-variant text-xs uppercase font-bold">Distance</Text>
                  <Text className="text-white font-black text-lg mt-1">{driver.dist} km</Text>
                </View>
              </View>
            </View>

            <View className="flex-row items-center gap-2 bg-brand-orange/10 rounded-xl px-4 py-3 border border-brand-orange/20">
              <Icon name="directions-bus" color={colors.brandOrange} size={22} />
              <Text className="text-white text-sm font-semibold flex-1">
                Tap this car ping on the map to view driver details anytime.
              </Text>
            </View>
          </>
        ) : null}
      </BottomSheetView>
    </BottomSheet>
  );
}
