import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { TabHeader } from "@/components/layout/TabHeader";
import { DriverDetailsSheet } from "@/components/map/DriverDetailsSheet";
import { GpsMapPlaceholder } from "@/components/map/GpsMapPlaceholder";
import { LeafletMap, type LeafletMapHandle } from "@/components/map/LeafletMap";
import { MapLegend } from "@/components/map/MapLegend";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";
import { useLanguage } from "@/contexts/LanguageContext";
import destinations from "@/data/destinations.json";
import drivers from "@/data/drivers.json";
import radarData from "@/data/radar.json";
import { useLocationLabel } from "@/hooks/useLocationLabel";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion, findDestination, formatDistanceKm, haversineKm, scatterNearUser } from "@/lib/geo";
import { toLatLng, userMapMarker } from "@/lib/mapMarkers";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function MapControlStack({
  mapRef,
  center,
  onRefresh,
  onFullscreen,
}: {
  mapRef: RefObject<LeafletMapHandle | null>;
  center: { lat: number; lng: number } | null;
  onRefresh: () => void;
  onFullscreen?: () => void;
}) {
  return (
    <>
      <View className="absolute top-3 right-3 gap-2 z-10">
        <Pressable
          onPress={() => mapRef.current?.zoomIn()}
          className="w-12 h-12 rounded-lg bg-black/65 border border-white/10 items-center justify-center"
        >
          <Icon name="add" color="#fff" size={22} />
        </Pressable>
        <Pressable
          onPress={() => mapRef.current?.zoomOut()}
          className="w-12 h-12 rounded-lg bg-black/65 border border-white/10 items-center justify-center"
        >
          <Icon name="remove" color="#fff" size={22} />
        </Pressable>
      </View>
      <View className="absolute bottom-3 right-3 gap-2 z-10">
        {onFullscreen ? (
          <Pressable
            onPress={onFullscreen}
            className="w-11 h-11 rounded-full bg-brand-navy/95 border border-white/15 items-center justify-center"
          >
            <Icon name="open-in-full" color={colors.onSurfaceVariant} size={20} />
          </Pressable>
        ) : null}
        <Pressable
          onPress={() => {
            if (center) mapRef.current?.recenter(center, 14);
            else onRefresh();
          }}
          className="w-11 h-11 rounded-full bg-brand-navy/95 border border-white/15 items-center justify-center"
        >
          <Icon name="my-location" color={colors.brandOrange} size={22} />
        </Pressable>
      </View>
    </>
  );
}

export default function RadarScreen() {
  const { t } = useLanguage();
  const params = useLocalSearchParams<{ destination?: string }>();
  const { location, isGps, loading, error, refresh } = useUserLocation();
  const { label: locationLabel, loading: labelLoading } = useLocationLabel(location);
  const [query, setQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<(typeof destinations)[number] | null>(null);
  const [assistanceMode, setAssistanceMode] = useState(false);
  const [selectedDriverId, setSelectedDriverId] = useState<number | null>(null);
  const [mapFullscreen, setMapFullscreen] = useState(false);
  const mapRef = useRef<LeafletMapHandle>(null);
  const fullscreenMapRef = useRef<LeafletMapHandle>(null);

  useEffect(() => {
    if (!params.destination) return;
    const dest = findDestination(String(params.destination));
    if (dest) {
      setSelectedDestination(dest);
      setQuery(dest.name);
    }
  }, [params.destination]);

  const center = location ? toLatLng(location) : null;
  const regionId = center ? detectRegion(center.lat, center.lng) : "metro_manila";
  const region = radarData.regions.find((r) => r.id === regionId) ?? radarData.regions[1];
  const quickDestinations = region.quickDestinations;

  const nearbyDrivers = useMemo(() => {
    if (!location) return [];
    return scatterNearUser(drivers, toLatLng(location));
  }, [location]);

  const activeDrivers = nearbyDrivers.filter((d) => d.status === "Active");

  const markers = useMemo(() => {
    const userPoint = location ? toLatLng(location) : null;
    const userMarkers = userMapMarker(location).map((marker) =>
      assistanceMode ? { ...marker, label: t("radar.youMarker") } : marker,
    );
    const driverMarkers = nearbyDrivers.map((d) => ({
      id: d.id,
      lat: d.lat,
      lng: d.lng,
      type: "driver" as const,
      label: userPoint ? formatDistanceKm(haversineKm(userPoint, { lat: d.lat, lng: d.lng })) : undefined,
    }));
    const destMarker = selectedDestination
      ? [{ id: "dest", lat: selectedDestination.lat, lng: selectedDestination.lng, type: "destination" as const }]
      : [];
    return [...userMarkers, ...driverMarkers, ...destMarker];
  }, [location, nearbyDrivers, selectedDestination, assistanceMode, t]);

  const route =
    location && selectedDestination
      ? [
          { lat: location.latitude, lng: location.longitude },
          { lat: selectedDestination.lat, lng: selectedDestination.lng },
        ]
      : [];

  const legendItems = useMemo(
    () => [
      { label: t("radar.yourLocation"), color: assistanceMode ? colors.primary : "#ffc107" },
      { label: t("radar.puv"), color: colors.brandOrange },
      { label: t("planner.destination"), color: colors.primary },
    ],
    [assistanceMode, t],
  );

  const selectedDriver = nearbyDrivers.find((d) => d.id === selectedDriverId);

  const openFullscreen = () => {
    setMapFullscreen(true);
    setTimeout(() => fullscreenMapRef.current?.fitToContent(), 350);
  };

  const mapBlock = (ref: RefObject<LeafletMapHandle | null>, className: string, showFullscreen = true) =>
    isGps && location && center ? (
      <>
        <LeafletMap
          ref={ref}
          className={className}
          center={center}
          markers={markers}
          route={route}
          assistanceMode={assistanceMode}
          onMarkerPress={(id) => {
            if (typeof id === "number") setSelectedDriverId(id);
          }}
        />
        <MapLegend items={legendItems} />
        <MapControlStack
          mapRef={ref}
          center={center}
          onRefresh={refresh}
          onFullscreen={showFullscreen ? openFullscreen : undefined}
        />
      </>
    ) : (
      <GpsMapPlaceholder loading={loading} error={error} onRetry={refresh} className={className} />
    );

  return (
    <ScreenContainer scroll={false} bottomPadding={0}>
      <TabHeader />
      <ScreenContent padded={false} className="flex-1 pt-2">
        <View className="w-full px-4 shrink-0">
          <View className="flex-row items-center gap-2.5 mb-3">
            <View className="flex-1 bg-surface-container-high rounded-2xl flex-row items-center px-4 border border-outline-variant/15 min-h-[60px]">
              <Icon name="search" color={colors.onSurfaceVariant} size={22} />
              <TextInput
                placeholder={t("radar.searchPlaceholder")}
                placeholderTextColor={colors.onSurfaceVariant}
                value={query}
                onChangeText={setQuery}
                onSubmitEditing={() => {
                  const dest = findDestination(query);
                  if (dest) setSelectedDestination(dest);
                }}
                className="flex-1 py-3.5 px-2 text-base text-on-surface"
              />
            </View>
            <Pressable
              className="bg-brand-orange rounded-full w-[58px] h-[58px] items-center justify-center"
              onPress={() => {
                const dest = findDestination(query);
                if (dest) setSelectedDestination(dest);
              }}
            >
              <Text className="text-white font-black text-base">{t("common.go")}</Text>
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
            {quickDestinations.map((name) => (
              <Pressable
                key={name}
                onPress={() => {
                  const dest = findDestination(name);
                  if (dest) {
                    setSelectedDestination(dest);
                    setQuery(name);
                  }
                }}
                className={`rounded-full px-4 py-3 mr-2 border min-h-[42px] justify-center ${
                  selectedDestination?.name === name
                    ? "bg-brand-orange/20 border-brand-orange"
                    : "bg-surface-container-high border-outline-variant/15"
                }`}
              >
                <Text className="text-on-surface text-sm font-semibold">{name}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View className="flex-row gap-2 mb-2">
            {[
              { label: t("radar.arrival"), value: radarData.stats.arrival, color: colors.brandGreen },
              { label: t("radar.puvsNear"), value: `${activeDrivers.length} ${t("radar.active")}`, color: colors.onSurface },
              { label: t("radar.fareEst"), value: region.fareEst, color: colors.brandOrange },
            ].map((stat) => (
              <View key={stat.label} className="flex-1 bg-surface-container-high rounded-xl p-4 border border-outline-variant/15 min-h-[76px]">
                <Text className="text-on-surface-variant text-xs font-bold uppercase" numberOfLines={1}>
                  {stat.label}
                </Text>
                <Text className="font-black text-base mt-1" style={{ color: stat.color }} numberOfLines={1}>
                  {stat.value}
                </Text>
              </View>
            ))}
          </View>

          {loading ? (
            <View className="flex-row items-center gap-2 mb-2">
              <ActivityIndicator color={colors.brandOrange} size="small" />
              <Text className="text-on-surface-variant text-xs">{t("radar.gettingLocation")}</Text>
            </View>
          ) : null}

          {!loading && !isGps ? (
            <Pressable onPress={refresh} className="mb-2">
              <Text className="text-brand-orange text-xs font-bold">
                {error ?? t("radar.locationUnavailable")} — {t("radar.tapRetry")}
              </Text>
            </Pressable>
          ) : null}

          {isGps && location ? (
            <Text className="text-on-surface-variant text-xs mb-2" numberOfLines={1}>
              {t("radar.yourLocation")}: {labelLoading ? t("radar.locating") : (locationLabel ?? t("radar.locating"))}
              {selectedDestination ? ` → ${selectedDestination.name}` : ""}
            </Text>
          ) : null}
        </View>

        <View className="flex-1 min-h-[300px] mb-3 mx-4 relative">
          {mapBlock(mapRef, "flex-1 h-full w-full")}
        </View>

        <View className="shrink-0 bg-surface-container-high rounded-2xl p-5 mx-4 flex-row items-center justify-between border border-outline-variant/15 mb-3 min-h-[80px]">
          <View className="flex-row items-center gap-3 flex-1 shrink">
            <Icon name="accessible" color={colors.primary} size={26} />
            <View className="flex-1 shrink">
              <Text className="text-white font-bold text-base">{t("radar.assistanceMode")}</Text>
              <Text className="text-on-surface-variant text-sm mt-1" numberOfLines={2}>
                {t("radar.assistanceHint")}
              </Text>
            </View>
          </View>
          <Switch
            value={assistanceMode}
            onValueChange={setAssistanceMode}
            trackColor={{ false: colors.outlineVariant, true: colors.brandOrange }}
            thumbColor="#fff"
          />
        </View>
      </ScreenContent>

      <Modal visible={mapFullscreen} animationType="slide" onRequestClose={() => setMapFullscreen(false)}>
        <SafeAreaView className="flex-1 bg-surface" edges={["top", "bottom"]}>
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-outline-variant/20">
            <Text className="text-white font-black text-base">{t("radar.mapFullscreen")}</Text>
            <Pressable
              onPress={() => setMapFullscreen(false)}
              className="w-12 h-12 rounded-full bg-surface-container-high items-center justify-center"
            >
              <Icon name="close" color="#fff" size={22} />
            </Pressable>
          </View>
          <View className="flex-1 relative">
            {mapBlock(fullscreenMapRef, "flex-1 h-full w-full rounded-none", false)}
          </View>
        </SafeAreaView>
      </Modal>

      <DriverDetailsSheet driver={selectedDriver} onClose={() => setSelectedDriverId(null)} />
    </ScreenContainer>
  );
}
