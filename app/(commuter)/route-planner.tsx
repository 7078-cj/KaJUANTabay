import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { FareMatrixCard } from "@/components/route-planner/FareMatrixCard";
import { OptimalRouteHeader } from "@/components/route-planner/OptimalRouteHeader";
import { PlannerHeader } from "@/components/route-planner/PlannerHeader";
import { RouteInputCard } from "@/components/route-planner/RouteInputCard";
import { RouteLegList } from "@/components/route-planner/RouteLegList";
import { StartJourneyButton } from "@/components/route-planner/StartJourneyButton";
import { useRoutePlanner } from "@/hooks/useRoutePlanner";

export default function RoutePlannerScreen() {
  const planner = useRoutePlanner();

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-8 w-full">
        <PlannerHeader
          networkLabel={planner.networkLabel}
          title={planner.title}
          description={planner.description}
        />
        <RouteInputCard
          departureLabel={planner.departureLabel}
          destinationPlaceholder={planner.destinationPlaceholder}
          destQuery={planner.destQuery}
          onDestChange={planner.setDestQuery}
          onDestSubmit={planner.handleSearch}
          onSwap={planner.handleSwap}
          swapDisabled={planner.swapDisabled}
        />
        <OptimalRouteHeader title={planner.plan.sectionTitle} totalDuration={planner.plan.totalDuration} />
        <RouteLegList
          legs={planner.plan.legs}
          activeLeg={planner.activeLeg}
          onSelectLeg={planner.setActiveLeg}
        />
        <FareMatrixCard fare={planner.plan.fare} />
        <StartJourneyButton onPress={planner.handleStartJourney} />
      </ScreenContent>
    </ScreenContainer>
  );
}
