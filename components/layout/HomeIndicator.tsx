import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function HomeIndicator() {
  const insets = useSafeAreaInsets();

  return (
    <View className="items-center pt-2" style={{ paddingBottom: Math.max(insets.bottom, 8) }}>
      <View className="w-32 h-1.5 bg-white/20 rounded-full" />
    </View>
  );
}
