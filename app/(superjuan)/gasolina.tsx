import { useMemo, useRef, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { GpsMapPlaceholder } from "@/components/map/GpsMapPlaceholder";
import { LeafletMap, type LeafletMapHandle } from "@/components/map/LeafletMap";
import { MapLegend } from "@/components/map/MapLegend";
import { QrScannerModal } from "@/components/scanner/QrScannerModal";
import { Icon } from "@/components/ui/Icon";
import gasolinaData from "@/data/gasolina.json";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion, distanceFromUser, haversineKm, type LatLng } from "@/lib/geo";
import { userMapMarker, toLatLng } from "@/lib/mapMarkers";
import { colors } from "@/constants/theme";

export default function GasolinaScreen() {
  const { location, isGps, loading, error, refresh } = useUserLocation();
  const [scannerOpen, setScannerOpen] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<number | null>(null);
  const mapRef = useRef<LeafletMapHandle>(null);
  const center = location ? toLatLng(location) : null;
  const userPoint: LatLng | null = location ? toLatLng(location) : null;
  const regionId = center ? detectRegion(center.lat, center.lng) : null;
  const regionLabel = regionId === "central_luzon" ? "Central Luzon" : regionId === "metro_manila" ? "Metro Manila" : null;
  const usedPct = Math.round((gasolinaData.fuelCredit.used / gasolinaData.fuelCredit.limit) * 100);

  const stations = useMemo(() => {
    if (!userPoint || !regionLabel) return [];
    return gasolinaData.stations
      .filter((s) => s.region === regionLabel)
      .map((s) => ({
        ...s,
        distanceLabel: distanceFromUser(userPoint, { lat: s.lat, lng: s.lng }) ?? "—",
      }))
      .sort(
        (a, b) =>
          haversineKm(userPoint, { lat: a.lat, lng: a.lng }) -
          haversineKm(userPoint, { lat: b.lat, lng: b.lng }),
      );
  }, [regionLabel, userPoint]);

  const cheapestPrice = stations.length ? Math.min(...stations.map((s) => s.price)) : null;

  const markers = useMemo(
    () => [
      ...userMapMarker(location),
      ...stations.map((s) => ({
        id: s.id,
        lat: s.lat,
        lng: s.lng,
        type: "fuel" as const,
        label: `₱${s.price.toFixed(2)}`,
        highlighted: s.price === cheapestPrice,
      })),
    ],
    [location, stations, cheapestPrice],
  );

  const selectedStation = stations.find((s) => s.id === selectedStationId) ?? stations[0] ?? null;

  const handleScan = (data: string) => {
    Alert.alert("QR Scanned", `Fuel credit applied for station: ${data}`, [{ text: "OK" }]);
  };

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-2 pb-6 w-full">
        <View className="w-full relative mb-4 min-h-[340px]">
          {isGps && center ? (
            <>
              <LeafletMap
                ref={mapRef}
                className="w-full h-[340px]"
                center={center}
                markers={markers}
                zoom={14}
                userMarkerStyle="driver"
                onMarkerPress={(id) => {
                  if (typeof id === "number") setSelectedStationId(id);
                }}
              />
              <MapLegend items={gasolinaData.legend} />
              <View className="absolute right-3 top-3 gap-2 z-10">
                <Pressable
                  onPress={() => mapRef.current?.zoomIn()}
                  className="w-10 h-10 rounded-lg bg-black/65 border border-white/10 items-center justify-center"
                >
                  <Icon name="add" color="#fff" size={22} />
                </Pressable>
                <Pressable
                  onPress={() => mapRef.current?.zoomOut()}
                  className="w-10 h-10 rounded-lg bg-black/65 border border-white/10 items-center justify-center"
                >
                  <Icon name="remove" color="#fff" size={22} />
                </Pressable>
              </View>
              <Pressable
                onPress={() => {
                  if (center) mapRef.current?.recenter(center, 14);
                  else refresh();
                }}
                className="absolute bottom-16 right-3 w-11 h-11 rounded-xl bg-brand-orange items-center justify-center z-10"
              >
                <Icon name="my-location" color="#fff" size={22} />
              </Pressable>
            </>
          ) : (
            <GpsMapPlaceholder loading={loading} error={error} onRetry={refresh} className="w-full h-[340px]" />
          )}
          <Pressable
            onPress={() => setScannerOpen(true)}
            className="absolute self-center bottom-4 bg-white rounded-2xl px-8 py-3.5 flex-row items-center gap-2 shadow-lg z-10"
          >
            <Icon name="qr-code-scanner" color={colors.brandNavy} size={22} />
            <Text className="text-brand-navy font-black text-sm tracking-wide">SCAN QR</Text>
          </Pressable>
        </View>

        {selectedStation ? (
          <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-brand-orange/30">
            <View className="flex-row items-start justify-between gap-3">
              <View className="flex-1">
                <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Station Details</Text>
                <Text className="text-white font-black text-lg mt-1">{selectedStation.name}</Text>
                <Text className="text-on-surface-variant text-sm mt-1">{selectedStation.distanceLabel} away</Text>
                {"municipality" in selectedStation && selectedStation.municipality ? (
                  <Text className="text-on-surface-variant text-xs mt-0.5">{selectedStation.municipality}</Text>
                ) : null}
              </View>
              <View className="items-end">
                <Text
                  className={`font-black text-2xl ${selectedStation.price === cheapestPrice ? "text-brand-orange" : "text-brand-green"}`}
                >
                  ₱{selectedStation.price.toFixed(2)}
                </Text>
                {selectedStation.price === cheapestPrice ? (
                  <View className="bg-brand-orange/20 px-2 py-0.5 rounded-full mt-1">
                    <Text className="text-brand-orange text-[10px] font-black uppercase">Best Price</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>
        ) : null}

        <View className="bg-surface-container-high rounded-2xl p-5 mb-4 border border-outline-variant/15">
          <View className="flex-row items-center gap-2 mb-2">
            <Icon name="local-gas-station" color={colors.primary} size={18} />
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">Company Fuel Credit</Text>
          </View>
          <Text className="text-brand-orange text-4xl font-black">
            ₱{gasolinaData.fuelCredit.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <View className="h-2.5 bg-surface-container rounded-full mt-4 overflow-hidden">
            <View className="h-full bg-brand-orange rounded-full" style={{ width: `${usedPct}%` }} />
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="text-on-surface-variant text-sm">Used: ₱{gasolinaData.fuelCredit.used.toLocaleString()}</Text>
            <Text className="text-on-surface-variant text-sm">Limit: ₱{gasolinaData.fuelCredit.limit.toLocaleString()}</Text>
          </View>
        </View>

        <View className="flex-row gap-3 mb-4">
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15 min-h-[120px]">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">JuanPoints</Text>
            <Text className="text-white text-3xl font-black mt-2">{gasolinaData.juanPoints.toLocaleString()}</Text>
            <View className="bg-primary-container self-start px-2.5 py-1 rounded-full mt-3">
              <Text className="text-primary text-xs font-black uppercase">{gasolinaData.juanPointsTier}</Text>
            </View>
          </View>
          <View className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15 min-h-[120px]">
            <View className="flex-row items-center gap-1.5 mb-2">
              <Icon name="eco" color={colors.brandOrange} size={16} />
              <Text className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">Eco-Tip</Text>
            </View>
            <Text className="text-on-surface text-sm leading-5">
              Maintain 40kph to save <Text className="text-brand-orange font-bold">5% fuel</Text>
            </Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-white font-bold text-base">{gasolinaData.priceWatchLabel}</Text>
          <Pressable>
            <Text className="text-primary text-sm font-bold">View all</Text>
          </Pressable>
        </View>
        {stations.map((station) => (
          <Pressable
            key={station.id}
            onPress={() => setSelectedStationId(station.id)}
            className={`rounded-xl p-4 mb-2 flex-row justify-between items-center border ${
              selectedStationId === station.id
                ? "bg-surface-container-high border-brand-orange/40"
                : "bg-surface-container-high border-outline-variant/15"
            }`}
          >
            <View className="flex-row items-center gap-3 flex-1 pr-3">
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: station.price === cheapestPrice ? colors.brandOrange : colors.brandNavy }}
              >
                <Icon name="local-gas-station" color="#fff" size={18} />
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold">{station.name}</Text>
                <Text className="text-on-surface-variant text-xs mt-1">{station.distanceLabel}</Text>
              </View>
            </View>
            <Text className={`font-black text-lg ${station.price === cheapestPrice ? "text-brand-orange" : "text-brand-green"}`}>
              ₱{station.price.toFixed(2)}
            </Text>
          </Pressable>
        ))}
      </ScreenContent>

      <QrScannerModal visible={scannerOpen} onClose={() => setScannerOpen(false)} onScan={handleScan} />
    </ScreenContainer>
  );
}
