import { Text, View } from "react-native";

type LegendItem = { label: string; color: string };

type MapLegendProps = {
  items: LegendItem[];
  className?: string;
};

export function MapLegend({ items, className = "" }: MapLegendProps) {
  return (
    <View className={`absolute bottom-3 left-3 bg-black/70 rounded-xl px-3 py-2.5 border border-white/10 ${className}`}>
      {items.map((item) => (
        <View key={item.label} className="flex-row items-center gap-2 mb-1 last:mb-0">
          <View className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
          <Text className="text-white text-[10px] font-semibold">{item.label}</Text>
        </View>
      ))}
    </View>
  );
}
