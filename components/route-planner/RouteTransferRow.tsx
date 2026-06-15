import { Text, View } from "react-native";

type RouteTransferRowProps = {
  label: string;
};

export function RouteTransferRow({ label }: RouteTransferRowProps) {
  const [before, after] = label.split("TRANSFER");

  return (
    <View className="flex-row items-center justify-center my-3 px-2 w-full">
      <Text className="text-[10px] font-bold tracking-[0.18em] uppercase text-on-surface-variant">
        {before}
        <Text className="text-brand-orange">TRANSFER</Text>
        {after}
      </Text>
    </View>
  );
}
