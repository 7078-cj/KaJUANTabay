import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { TabHeader } from "@/components/layout/TabHeader";
import { FareMatrixCard } from "@/components/route-planner/FareMatrixCard";
import { OptimalRouteHeader } from "@/components/route-planner/OptimalRouteHeader";
import { PlannerHeader } from "@/components/route-planner/PlannerHeader";
import { RouteInputCard } from "@/components/route-planner/RouteInputCard";
import { RouteLegList } from "@/components/route-planner/RouteLegList";
import { StartJourneyButton } from "@/components/route-planner/StartJourneyButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRoutePlanner } from "@/hooks/useRoutePlanner";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RoutePlannerScreen() {
  const { t } = useLanguage();
  const planner = useRoutePlanner();
  const insets = useSafeAreaInsets();
  const bottomSpacer = 74 + Math.max(insets.bottom, 8) + 80;

  return (
    <ScreenContainer scroll={false} bottomPadding={0}>
      <TabHeader />
      <View className="flex-1 w-full relative">
        <ScrollView
          className="flex-1 w-full"
          contentContainerStyle={{ paddingBottom: bottomSpacer }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenContent className="pt-3 w-full">
            <PlannerHeader
              networkLabel={planner.networkLabel}
              title={planner.title}
              description={planner.description}
            />
            <RouteInputCard
              departureLabel={planner.departureLabel}
              departureTitle={t("planner.departure")}
              destinationTitle={t("planner.destination")}
              destinationPlaceholder={t("planner.destinationPlaceholder")}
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
          </ScreenContent>
        </ScrollView>

        <StartJourneyButton
          label={t("planner.startJourney")}
          onPress={planner.handleStartJourney}
          disabled={!planner.canStartJourney}
        />
      </View>
    </ScreenContainer>
  );
}
