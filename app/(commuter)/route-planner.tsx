import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { GpsMapPlaceholder } from "@/components/map/GpsMapPlaceholder";
import { LeafletMap } from "@/components/map/LeafletMap";
import { Icon } from "@/components/ui/Icon";
import routeData from "@/data/route-planner.json";
import { useLocationLabel } from "@/hooks/useLocationLabel";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion, findDestination, haversineKm } from "@/lib/geo";
import { userMapMarker } from "@/lib/mapMarkers";
import { colors } from "@/constants/theme";

type RoutePoint = { lat: number; lng: number; name: string };

export default function RoutePlannerScreen() {
  const { location, isGps, loading, error, refresh } = useUserLocation();
  const { label: locationLabel, loading: labelLoading } = useLocationLabel(location);

  const [destQuery, setDestQuery] = useState("");
  const [origin, setOrigin] = useState<RoutePoint | null>(null);
  const [destination, setDestination] = useState<RoutePoint | null>(null);
  const [activeLeg, setActiveLeg] = useState<string | number>(1);
  const [isGpsOrigin, setIsGpsOrigin] = useState(true);

  useEffect(() => {
    if (!location || !locationLabel || !isGpsOrigin) return;
    setOrigin({ lat: location.latitude, lng: location.longitude, name: locationLabel });
  }, [location, locationLabel, isGpsOrigin]);

  useEffect(() => {
    if (destination) return;
    const defaultDest = findDestination("SM Clark, Pampanga") ?? findDestination("Mapua University Makati");
    if (defaultDest) {
      setDestination({ lat: defaultDest.lat, lng: defaultDest.lng, name: defaultDest.name });
      setDestQuery(defaultDest.name);
    }
  }, [destination]);

  const regionId = origin ? detectRegion(origin.lat, origin.lng) : "metro_manila";
  const networkLabel = regionId === "central_luzon" ? "Region III Network" : routeData.networkLabel;
  const isLocalRoute =
    origin &&
    destination &&
    regionId === "central_luzon" &&
    haversineKm(origin, destination) <= 25;

  const legs = isLocalRoute ? routeData.intraApalit : routeData.legs;
  const totalDuration = isLocalRoute ? "~45 min total" : routeData.totalDuration;

  const quickDestinations = useMemo(() => {
    const names =
      regionId === "central_luzon"
        ? ["Apalit Public Market", "San Fernando", "Angeles City Terminal (Swagman)", "Tarlac City Terminal"]
        : ["Mapua University Makati", "Ayala Avenue", "Cubao", "BGC"];
    const seen = new Set<string>();
    return names
      .map((name) => findDestination(name))
      .filter((d): d is NonNullable<typeof d> => Boolean(d))
      .filter((d) => {
        if (seen.has(d.name)) return false;
        seen.add(d.name);
        return true;
      });
  }, [regionId]);

  const route = useMemo(
    () =>
      origin && destination
        ? [
            { lat: origin.lat, lng: origin.lng },
            { lat: destination.lat, lng: destination.lng },
          ]
        : [],
    [origin, destination],
  );

  const markers = useMemo(() => {
    const userMarkers = location ? userMapMarker(location) : [];
    const destMarker = destination
      ? [{ id: "dest", lat: destination.lat, lng: destination.lng, type: "destination" as const }]
      : [];
    return [...userMarkers, ...destMarker];
  }, [location, destination]);

  const handleSearch = () => {
    const dest = findDestination(destQuery);
    if (!dest) return;
    const nextDest = { lat: dest.lat, lng: dest.lng, name: dest.name };
    setDestination(nextDest);
    const local =
      origin &&
      detectRegion(origin.lat, origin.lng) === "central_luzon" &&
      haversineKm(origin, nextDest) <= 25;
    setActiveLeg(local ? "A1" : 1);
  };

  const handleSwap = () => {
    if (!origin || !destination) return;
    setOrigin(destination);
    setDestination(origin);
    setDestQuery(origin.name);
    setIsGpsOrigin(false);
  };

  const departureLabel = origin?.name ?? (labelLoading ? "Locating…" : "Waiting for location…");

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <Text className="text-brand-orange text-xs font-extrabold tracking-[3px] uppercase">{networkLabel}</Text>
        <Text className="text-white text-3xl font-black mt-2">{routeData.title}</Text>
        <Text className="text-on-surface-variant text-sm mt-2 leading-6">
          Seamless multi-modal transitions for the Central Luzon transport corridor.
        </Text>

        <View className="mt-5 relative">
          <View className="bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15">
            <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">Departure</Text>
            <View className="flex-row items-center gap-3 mb-4">
              <Icon name="trip-origin" color={colors.brandOrange} size={20} />
              <Text className="text-on-surface flex-1 text-base">{departureLabel}</Text>
            </View>
            <View className="h-px bg-outline-variant/20 mb-4" />
            <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-2">Destination</Text>
            <View className="flex-row items-center gap-3">
              <Icon name="flag" color={colors.onSurfaceVariant} size={20} />
              <TextInput
                placeholder={routeData.destinationPlaceholder}
                placeholderTextColor={colors.onSurfaceVariant}
                value={destQuery}
                onChangeText={setDestQuery}
                onSubmitEditing={handleSearch}
                className="flex-1 text-on-surface text-base py-1"
              />
            </View>
          </View>
          <Pressable
            onPress={handleSwap}
            disabled={!origin || !destination}
            className="absolute right-4 top-[44%] z-10 w-10 h-10 rounded-full bg-brand-orange items-center justify-center"
          >
            <Icon name="swap-vert" color="#fff" size={20} />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3 max-h-10">
          {quickDestinations.map((dest) => (
            <Pressable
              key={`${dest.lat}-${dest.lng}`}
              onPress={() => {
                setDestination({ lat: dest.lat, lng: dest.lng, name: dest.name });
                setDestQuery(dest.name);
                setActiveLeg(isLocalRoute ? "A1" : 1);
              }}
              className="bg-surface-container-high rounded-full px-4 py-2.5 mr-2 border border-outline-variant/15"
            >
              <Text className="text-on-surface text-sm font-semibold">{dest.name.split(",")[0]}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View className="flex-row justify-between items-center mt-5 mb-3">
          <Text className="text-white font-black text-lg">{isLocalRoute ? "Local Routes" : "Optimal Route"}</Text>
          <Text className="text-brand-orange text-sm font-bold">{totalDuration}</Text>
        </View>

        {legs.map((leg, index) => (
          <View key={leg.id}>
            {String(leg.tag).startsWith("TRANSFER") ? (
              <View className="flex-row items-center gap-2 my-3">
                <View className="flex-1 h-px bg-outline-variant/30" />
                <Text className="text-on-surface-variant text-[10px] font-bold tracking-widest">{leg.route}</Text>
                <View className="flex-1 h-px bg-outline-variant/30" />
              </View>
            ) : (
              <Pressable
                onPress={() => setActiveLeg(leg.id)}
                className={`rounded-2xl p-4 mb-3 border ${activeLeg === leg.id ? "bg-surface-container-high border-brand-orange/50" : "bg-surface-container border-outline-variant/15"}`}
              >
                <View className="flex-row justify-between items-start mb-2">
                  <View className="bg-brand-orange self-start px-2.5 py-1 rounded-md">
                    <Text className="text-white text-xs font-black">{leg.tag}</Text>
                  </View>
                  <Icon name="star-outline" color={colors.onSurfaceVariant} size={20} />
                </View>
                <Text className="text-white font-bold">{leg.route}</Text>
                <Text className="text-on-surface-variant text-sm mt-1">{leg.detail}</Text>
                <View className="flex-row flex-wrap gap-x-4 gap-y-1 mt-3">
                  <Text className="text-on-surface-variant text-xs">⏱ {leg.duration}</Text>
                  {"location" in leg && leg.location ? (
                    <Text className="text-on-surface-variant text-xs">📍 {leg.location}</Text>
                  ) : null}
                  <Text className="text-on-surface-variant text-xs">👥 {leg.crowd}</Text>
                  {"fare" in leg && leg.fare ? (
                    <Text className="text-brand-orange text-xs font-bold">₱{leg.fare}</Text>
                  ) : null}
                </View>
              </Pressable>
            )}
            {index < legs.length - 1 && !String(legs[index + 1]?.tag).startsWith("TRANSFER") && String(leg.tag).startsWith("TRANSFER") ? null : null}
          </View>
        ))}

        {isGps && origin ? (
          <LeafletMap
            className="w-full h-44 mt-2 rounded-2xl"
            center={{ lat: origin.lat, lng: origin.lng }}
            markers={markers}
            route={route}
          />
        ) : (
          <GpsMapPlaceholder
            loading={loading}
            error={error}
            onRetry={refresh}
            className="w-full h-44 mt-2"
            message="Location required to preview route"
          />
        )}
      </ScreenContent>
    </ScreenContainer>
  );
}
