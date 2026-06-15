import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { GpsMapPlaceholder } from "@/components/map/GpsMapPlaceholder";
import { LeafletMap } from "@/components/map/LeafletMap";
import { MapLegend } from "@/components/map/MapLegend";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import fleetData from "@/data/fleet.json";
import drivers from "@/data/drivers.json";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion, scatterNearUser } from "@/lib/geo";
import { userMapMarker, toLatLng } from "@/lib/mapMarkers";
import { colors } from "@/constants/theme";

const FLEET_LEGEND = [
  { label: "On Road", color: "#4caf50" },
  { label: "Delayed", color: "#ff6b35" },
];

export default function FleetScreen() {
  const { location, isGps, loading, error, refresh } = useUserLocation();
  const [showDriverCard, setShowDriverCard] = useState(true);
  const center = location ? toLatLng(location) : null;
  const regionId = center ? detectRegion(center.lat, center.lng) : "metro_manila";

  const regionFleet = regionId === "central_luzon" ? fleetData.centralLuzonFleet : fleetData;
  const driver = regionFleet.selectedDriver;

  const nearbyDrivers = useMemo(() => {
    if (!location) return [];
    return scatterNearUser(drivers.slice(0, 4), toLatLng(location));
  }, [location]);

  const markers = useMemo(
    () => [
      ...userMapMarker(location),
      ...nearbyDrivers.map((d, i) => ({
        id: d.id,
        lat: d.lat,
        lng: d.lng,
        type: "fleet" as const,
        color: i === 2 ? "delayed" : "onroad",
      })),
    ],
    [location, nearbyDrivers],
  );

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest mb-3">Fleet Overview</Text>

        <View className="flex-row flex-wrap gap-2 mb-4">
          {regionFleet.overview.map((item) => (
            <View
              key={item.label}
              className="rounded-xl px-4 py-4 min-w-[22%] flex-1 bg-surface-container-high border border-outline-variant/15 min-h-[84px]"
              style={{ borderColor: item.color + "55" }}
            >
              <Text className="text-white text-2xl font-black">{item.value}</Text>
              <Text className="text-xs font-bold uppercase mt-1" style={{ color: item.color }}>{item.label}</Text>
            </View>
          ))}
        </View>

        {regionFleet.alerts.slice(0, 1).map((alert) => (
          <View key={alert.id} className="bg-brand-red/15 border border-brand-red/35 rounded-xl p-3 mb-4 flex-row gap-2">
            <Icon name="warning" color={colors.brandRed} size={18} />
            <Text className="text-brand-red text-xs font-semibold flex-1 leading-5">{alert.message}</Text>
          </View>
        ))}

        <View className="relative mb-4">
          {isGps && center ? (
            <>
              <LeafletMap className="w-full min-h-[300px] h-72" center={center} markers={markers} zoom={13} userMarkerStyle="driver" />
              <MapLegend items={FLEET_LEGEND} />
              <View className="absolute top-3 right-3 flex-row items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-full border border-white/10">
                <View className="w-2 h-2 rounded-full bg-brand-red" />
                <Text className="text-white text-xs font-black uppercase">Live</Text>
              </View>
            </>
          ) : (
            <GpsMapPlaceholder loading={loading} error={error} onRetry={refresh} className="w-full min-h-[300px] h-72" />
          )}
        </View>

        {showDriverCard ? (
          <View className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/15">
            <View className="flex-row justify-between items-start mb-3">
              <Text className="text-white text-lg font-black">{driver.id} — {driver.name}</Text>
              <Pressable onPress={() => setShowDriverCard(false)} hitSlop={8}>
                <Icon name="close" color={colors.onSurfaceVariant} size={22} />
              </Pressable>
            </View>
            <View className="flex-row flex-wrap gap-y-2 mb-3">
              {[
                { label: "Status", value: driver.status, color: driver.statusColor },
                { label: "Speed", value: driver.speed },
                { label: "Route", value: driver.route },
                { label: "Passengers", value: driver.passengers },
              ].map((field) => (
                <View key={field.label} className="w-1/2">
                  <Text className="text-on-surface-variant text-xs font-bold uppercase">{field.label}</Text>
                  <Text className="text-white font-bold text-sm mt-0.5" style={field.color ? { color: field.color } : undefined}>
                    {field.value}
                  </Text>
                </View>
              ))}
            </View>
            <Text className="text-on-surface-variant text-xs mb-1">Route Progress — {driver.progress}%</Text>
            <View className="h-2.5 bg-surface-container rounded-full overflow-hidden">
              <View className="h-full bg-brand-green rounded-full" style={{ width: `${driver.progress}%` }} />
            </View>
            <View className="flex-row gap-3 mt-4">
              <Button title="Contact" variant="secondary" icon="phone" className="flex-1 py-3.5 bg-brand-red border-brand-red" />
              <Button title="Reroute" variant="outline" className="flex-1 py-3.5" />
            </View>
          </View>
        ) : (
          <Pressable onPress={() => setShowDriverCard(true)} className="bg-surface-container-high rounded-xl p-3 items-center border border-outline-variant/15">
            <Text className="text-brand-orange font-bold text-sm">Show vehicle details</Text>
          </Pressable>
        )}
      </ScreenContent>
    </ScreenContainer>
  );
}
