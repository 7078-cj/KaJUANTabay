import { Pressable, Text, View } from "react-native";
import { RouteLegMeta } from "@/components/route-planner/RouteLegMeta";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";
import type { RouteLeg } from "@/components/route-planner/types";

type RouteLegCardProps = {
  leg: RouteLeg;
  active: boolean;
  onPress: () => void;
};

export function RouteLegCard({ leg, active, onPress }: RouteLegCardProps) {
  const iconName = (leg.legIcon ?? "star-outline") as "star-outline";

  return (
    <Pressable
      onPress={onPress}
      className={`rounded-2xl p-4 mb-3 border w-full ${
        active ? "bg-surface-container-high border-brand-orange/50" : "bg-surface-container border-outline-variant/15"
      }`}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className={`self-start px-2.5 py-1 rounded-md ${active ? "bg-brand-orange" : "bg-surface-container-highest"}`}>
          <Text className={`text-xs font-black ${active ? "text-white" : "text-on-surface-variant"}`}>{leg.tag}</Text>
        </View>
        <Icon name={iconName} color={colors.onSurfaceVariant} size={20} />
      </View>
      <Text className="text-white font-bold text-base">{leg.route}</Text>
      <Text className="text-on-surface-variant text-sm mt-1">{leg.detail}</Text>
      <RouteLegMeta duration={leg.duration} location={leg.location} crowd={leg.crowd} />
    </Pressable>
  );
}
