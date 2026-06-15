import { Text, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type RouteLegMetaProps = {
  duration?: string;
  location?: string;
  crowd?: string;
};

function MetaItem({ icon, label }: { icon: "schedule" | "place" | "groups"; label: string }) {
  return (
    <View className="flex-row items-center gap-1.5">
      <Icon name={icon} color={colors.onSurfaceVariant} size={14} />
      <Text className="text-on-surface-variant text-xs">{label}</Text>
    </View>
  );
}

export function RouteLegMeta({ duration, location, crowd }: RouteLegMetaProps) {
  return (
    <View className="flex-row flex-wrap gap-x-5 gap-y-2 mt-3">
      {duration ? <MetaItem icon="schedule" label={duration} /> : null}
      {location ? <MetaItem icon="place" label={location} /> : null}
      {crowd ? <MetaItem icon="groups" label={crowd} /> : null}
    </View>
  );
}
