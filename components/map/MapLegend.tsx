import { Text, View } from "react-native";

type LegendItem = { label: string; color: string };

type MapLegendProps = {
  items: LegendItem[];
  className?: string;
};

export function MapLegend({ items, className = "" }: MapLegendProps) {
  return (
    <View className={`absolute bottom-3 left-3 bg-black/70 rounded-xl px-4 py-3 border border-white/10 ${className}`}>
      {items.map((item) => (
        <View key={item.label} className="flex-row items-center gap-2.5 mb-1.5 last:mb-0">
          <View className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
          <Text className="text-white text-xs font-semibold">{item.label}</Text>
        </View>
      ))}
    </View>
  );
}
