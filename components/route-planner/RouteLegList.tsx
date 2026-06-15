import { View } from "react-native";
import { RouteLegCard } from "@/components/route-planner/RouteLegCard";
import { RouteTransferRow } from "@/components/route-planner/RouteTransferRow";
import type { RouteLeg } from "@/components/route-planner/types";

type RouteLegListProps = {
  legs: RouteLeg[];
  activeLeg: string | number;
  onSelectLeg: (id: string | number) => void;
};

export function RouteLegList({ legs, activeLeg, onSelectLeg }: RouteLegListProps) {
  return (
    <View className="w-full">
      {legs.map((leg) =>
        leg.type === "transfer" ? (
          <RouteTransferRow key={leg.id} label={leg.label ?? ""} />
        ) : (
          <RouteLegCard key={leg.id} leg={leg} active={activeLeg === leg.id} onPress={() => onSelectLeg(leg.id)} />
        ),
      )}
    </View>
  );
}
