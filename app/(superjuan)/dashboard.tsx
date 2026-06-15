import { useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { GpsMapPlaceholder } from "@/components/map/GpsMapPlaceholder";
import { LeafletMap, type LeafletMapHandle } from "@/components/map/LeafletMap";
import { MapLegend } from "@/components/map/MapLegend";
import { Icon } from "@/components/ui/Icon";
import dashboardData from "@/data/superjuan-dashboard.json";
import { useUserLocation } from "@/hooks/useUserLocation";
import { scatterNearUser } from "@/lib/geo";
import { userMapMarker, toLatLng } from "@/lib/mapMarkers";
import { colors } from "@/constants/theme";

export default function SuperJuanDashboardScreen() {
  const { location, isGps, loading, error, refresh } = useUserLocation();
  const [isOnline, setIsOnline] = useState(dashboardData.isOnline);
  const mapRef = useRef<LeafletMapHandle>(null);

  const center = location ? toLatLng(location) : null;

  const mapMarkers = useMemo(() => {
    if (!location) return [];
    const user = toLatLng(location);
    const passengers = scatterNearUser(
      Array.from({ length: dashboardData.passengerCount }, (_, i) => ({
        id: `p${i}`,
        lat: user.lat,
        lng: user.lng,
      })),
      user,
      0.003,
    );
    const pwdPassengers = scatterNearUser(
      Array.from({ length: dashboardData.pwdCount }, (_, i) => ({
        id: `pwd${i}`,
        lat: user.lat,
        lng: user.lng,
      })),
      user,
      0.0025,
    );

    return [
      ...userMapMarker(location),
      ...passengers.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, type: "passenger" as const })),
      ...pwdPassengers.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, type: "pwd" as const })),
    ];
  }, [location]);

  const passengers = dashboardData.metrics.find((m) => m.label === "Active Passengers");
  const traffic = dashboardData.metrics.find((m) => m.label === "Traffic Status");
  const earnings = dashboardData.metrics.find((m) => m.label === "Earnings Today");
  const rides = dashboardData.metrics.find((m) => m.label === "Total Rides");
  const score = dashboardData.metrics.find((m) => m.label === "Acceptance");

  return (
    <ScreenContainer scroll={false} bottomPadding={0}>
      <TabHeader />
      <ScreenContent padded={false} className="flex-1 pt-1">
        <View className="self-center bg-surface-container-lowest/90 rounded-full p-1 flex-row border border-outline-variant/30 mt-1 mx-4">
          {(["online", "offline"] as const).map((status) => {
            const active = isOnline === (status === "online");
            return (
              <Pressable
                key={status}
                onPress={() => setIsOnline(status === "online")}
                className={`px-6 py-2.5 rounded-full ${active ? "bg-brand-orange" : ""}`}
              >
                <Text className={`text-xs font-black uppercase tracking-wider ${active ? "text-white" : "text-on-surface-variant"}`}>
                  {status}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View className="flex-1 min-h-[220px] mx-4 mt-3 mb-3 relative">
          {isGps && center ? (
            <>
              <LeafletMap
                ref={mapRef}
                className="flex-1 h-full"
                center={center}
                markers={mapMarkers}
                zoom={14}
                userMarkerStyle="driver"
              />
              <MapLegend items={dashboardData.legend} />
              <View className="absolute right-3 top-3 gap-2">
                <Pressable
                  onPress={() => mapRef.current?.zoomIn()}
                  className="w-9 h-9 rounded-lg bg-black/60 border border-white/10 items-center justify-center"
                >
                  <Icon name="add" color="#fff" size={20} />
                </Pressable>
                <Pressable
                  onPress={() => mapRef.current?.zoomOut()}
                  className="w-9 h-9 rounded-lg bg-black/60 border border-white/10 items-center justify-center"
                >
                  <Icon name="remove" color="#fff" size={20} />
                </Pressable>
              </View>
              <Pressable
                onPress={() => {
                  if (center) mapRef.current?.recenter(center, 14);
                  else refresh();
                }}
                className="absolute bottom-3 right-3 w-11 h-11 rounded-xl bg-brand-orange items-center justify-center"
              >
                <Icon name="my-location" color="#fff" size={22} />
              </Pressable>
            </>
          ) : (
            <GpsMapPlaceholder loading={loading} error={error} onRetry={refresh} className="flex-1 h-full" />
          )}
        </View>

        <View className="px-4 gap-3 pb-3">
          <View className="bg-surface-container-high rounded-2xl p-4 border border-outline-variant/10 flex-row">
            <View className="flex-1 border-r border-outline-variant/20 pr-3">
              <Text className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">{passengers?.label}</Text>
              <View className="flex-row items-center gap-2 mt-1.5">
                <Icon name="groups" color={colors.primary} size={20} />
                <Text className="text-white text-2xl font-black">{passengers?.value}</Text>
              </View>
            </View>
            <View className="flex-1 pl-4">
              <Text className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">{traffic?.label}</Text>
              <View className="flex-row items-center gap-2 mt-1.5">
                <Icon name="traffic" color={colors.brandOrange} size={20} />
                <Text className="text-brand-orange text-xl font-black">{traffic?.value}</Text>
              </View>
            </View>
          </View>

          <View className="flex-row gap-2">
            <View className="flex-1 bg-brand-orange rounded-2xl p-4 min-h-[88px] justify-between">
              <Text className="text-xs text-white/80 uppercase font-bold tracking-wide">{earnings?.label}</Text>
              <Text className="text-xl font-black text-white">{earnings?.value}</Text>
            </View>
            <View className="flex-1 bg-surface-container-high rounded-2xl p-4 min-h-[88px] justify-between border border-outline-variant/10">
              <Text className="text-xs text-on-surface-variant uppercase font-bold tracking-wide">{rides?.label}</Text>
              <Text className="text-xl font-black text-white">{rides?.value}</Text>
            </View>
            <View className="flex-1 bg-surface-container-high rounded-2xl p-4 min-h-[88px] justify-between border border-outline-variant/10">
              <Text className="text-xs text-on-surface-variant uppercase font-bold tracking-wide">{score?.label}</Text>
              <Text className="text-xl font-black text-brand-green">{score?.value}</Text>
            </View>
          </View>
        </View>
      </ScreenContent>
    </ScreenContainer>
  );
}
