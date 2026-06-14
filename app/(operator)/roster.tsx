import { useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Icon } from "@/components/ui/Icon";
import rosterData from "@/data/roster.json";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion } from "@/lib/geo";
import { toLatLng } from "@/lib/mapMarkers";
import { colors } from "@/constants/theme";

export default function RosterScreen() {
  const { location } = useUserLocation();
  const center = location ? toLatLng(location) : null;
  const regionId = center ? detectRegion(center.lat, center.lng) : "metro_manila";
  const activeRoster = regionId === "central_luzon" ? rosterData : rosterData.metroRoster;

  const [filter, setFilter] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const drivers = useMemo(
    () =>
      activeRoster.drivers.filter((d) => {
        const matchesFilter = !filter || d.status === filter;
        const matchesSearch =
          d.name.toLowerCase().includes(search.toLowerCase()) ||
          d.plate.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    [activeRoster.drivers, filter, search],
  );

  const maxChart = Math.max(...activeRoster.attendanceChart.map((d) => d.value));

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <Text className="text-white text-2xl font-black">Roster & Attendance</Text>
        <Text className="text-on-surface-variant text-xs uppercase tracking-widest mt-1">
          {regionId === "central_luzon" ? "Region III Operations" : "Metro Manila Operations"}
        </Text>

        <View className="flex-row flex-wrap gap-2 mt-4 mb-4">
          {activeRoster.summary.map((card) => (
            <Pressable
              key={card.id}
              onPress={() => setFilter(filter === card.filter ? null : card.filter)}
              className={`rounded-2xl p-4 min-w-[47%] flex-1 border ${
                filter === card.filter ? "border-brand-orange bg-surface-container-high" : "border-outline-variant/15 bg-surface-container-high"
              }`}
              style={card.id === "on-road" ? { borderColor: card.accent + "66" } : undefined}
            >
              <View className="flex-row justify-between items-start">
                <Icon name={card.icon as "directions-bus"} color={card.accent} size={20} />
                {card.badge ? (
                  <View className="bg-brand-green/20 px-2 py-0.5 rounded-full">
                    <Text className="text-brand-green text-[10px] font-black">{card.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text className="text-white text-3xl font-black mt-2">{card.value}</Text>
              <Text className="text-on-surface-variant text-xs uppercase mt-1 font-bold tracking-wide">{card.label}</Text>
            </Pressable>
          ))}
        </View>

        <View className="bg-surface-container-high rounded-2xl p-4 mb-4 border border-outline-variant/15">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white font-bold">Attendance Velocity</Text>
            <Text className="text-on-surface-variant text-xs font-bold">6AM – 6PM</Text>
          </View>
          <View className="flex-row items-end justify-between h-28">
            {activeRoster.attendanceChart.map((bar) => (
              <View key={bar.day} className="items-center flex-1 mx-0.5">
                <View className="w-full items-center justify-end h-20">
                  <View className="w-4 rounded-t-md overflow-hidden" style={{ height: `${(bar.value / maxChart) * 100}%` }}>
                    <View style={{ flex: 0.65, backgroundColor: colors.brandGreen }} />
                    <View style={{ flex: 0.25, backgroundColor: colors.brandOrange }} />
                    <View style={{ flex: 0.1, backgroundColor: colors.brandRed }} />
                  </View>
                </View>
                <Text className="text-on-surface-variant text-[10px] mt-1">{bar.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="bg-surface-container-high rounded-xl flex-row items-center px-3 mb-3 border border-outline-variant/15">
          <Icon name="search" color={colors.onSurfaceVariant} size={20} />
          <TextInput
            placeholder="Search drivers..."
            placeholderTextColor={colors.onSurfaceVariant}
            value={search}
            onChangeText={setSearch}
            className="flex-1 py-3 px-2 text-on-surface"
          />
        </View>

        {drivers.map((driver) => (
          <Pressable
            key={driver.id}
            onPress={() => setExpandedId(expandedId === driver.id ? null : driver.id)}
            className="bg-surface-container-high rounded-xl p-4 mb-2 border border-outline-variant/15"
          >
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-white font-bold">{driver.name}</Text>
                <Text className="text-on-surface-variant text-xs mt-1">{driver.plate}</Text>
              </View>
              <Text
                className="text-xs font-bold uppercase"
                style={{
                  color:
                    driver.status === "LATE"
                      ? colors.brandOrange
                      : driver.status === "ABSENT"
                        ? colors.brandRed
                        : colors.brandGreen,
                }}
              >
                {driver.status.replace("_", " ")}
              </Text>
            </View>
            {expandedId === driver.id ? (
              <View className="mt-3 pt-3 border-t border-outline-variant/10">
                <Text className="text-on-surface text-sm">Route: {driver.route}</Text>
                <Text className="text-on-surface text-sm mt-1">Check-in: {driver.checkIn}</Text>
              </View>
            ) : null}
          </Pressable>
        ))}
      </ScreenContent>
    </ScreenContainer>
  );
}
