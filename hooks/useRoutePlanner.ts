import { useEffect, useMemo, useState } from "react";
import { router, type Href } from "expo-router";
import routeData from "@/data/route-planner.json";
import { useLocationLabel } from "@/hooks/useLocationLabel";
import { useUserLocation } from "@/hooks/useUserLocation";
import { detectRegion, findDestination, haversineKm } from "@/lib/geo";
import type { RouteLeg, RoutePlan, RoutePoint } from "@/components/route-planner/types";

export function useRoutePlanner() {
  const { location } = useUserLocation();
  const { label: locationLabel, loading: labelLoading } = useLocationLabel(location);

  const [destQuery, setDestQuery] = useState("");
  const [origin, setOrigin] = useState<RoutePoint | null>(null);
  const [destination, setDestination] = useState<RoutePoint | null>(null);
  const [activeLeg, setActiveLeg] = useState<string | number>(1);
  const [isGpsOrigin, setIsGpsOrigin] = useState(true);

  useEffect(() => {
    if (isGpsOrigin && location && locationLabel) {
      setOrigin((prev) => {
        if (
          prev?.lat === location.latitude &&
          prev?.lng === location.longitude &&
          prev?.name === locationLabel
        ) {
          return prev;
        }
        return { lat: location.latitude, lng: location.longitude, name: locationLabel };
      });
      return;
    }
    if (!isGpsOrigin) return;
    setOrigin((prev) => {
      if (prev) return prev;
      const clark = findDestination(routeData.defaultDeparture);
      if (!clark) return prev;
      return { lat: clark.lat, lng: clark.lng, name: routeData.defaultDeparture };
    });
  }, [location, locationLabel, isGpsOrigin]);

  useEffect(() => {
    if (destination?.name && !destQuery) {
      setDestQuery(destination.name);
    }
  }, [destination, destQuery]);

  const regionId = origin ? detectRegion(origin.lat, origin.lng) : "metro_manila";
  const isCentralLuzon = regionId === "central_luzon";
  const networkLabel = isCentralLuzon ? routeData.regionIIILabel : routeData.networkLabel;

  const isLocalRoute =
    Boolean(origin && destination && isCentralLuzon && haversineKm(origin, destination) <= 8);

  const plan: RoutePlan = useMemo(() => {
    if (isLocalRoute) {
      return {
        legs: routeData.intraApalit as RouteLeg[],
        totalDuration: "~30 min total",
        fare: routeData.localFare,
        sectionTitle: "Local Routes",
      };
    }
    if (isCentralLuzon) {
      return {
        legs: routeData.regionIII.legs as RouteLeg[],
        totalDuration: routeData.regionIII.totalDuration,
        fare: routeData.regionIII.fare,
        sectionTitle: "Optimal Route",
      };
    }
    return {
      legs: routeData.legs as RouteLeg[],
      totalDuration: routeData.totalDuration,
      fare: routeData.metroFare,
      sectionTitle: "Optimal Route",
    };
  }, [isLocalRoute, isCentralLuzon]);

  const resolveDestination = () => {
    if (destination) return destination;
    const dest = findDestination(destQuery);
    if (!dest) return null;
    return { lat: dest.lat, lng: dest.lng, name: dest.name };
  };

  const handleSearch = () => {
    const dest = findDestination(destQuery);
    if (!dest) return;
    const nextDest = { lat: dest.lat, lng: dest.lng, name: dest.name };
    setDestination(nextDest);
    setDestQuery(dest.name);
    const local = origin && isCentralLuzon && haversineKm(origin, nextDest) <= 8;
    setActiveLeg(local ? "A1" : 1);
  };

  const handleSwap = () => {
    if (!origin || !destination) return;
    const prevOrigin = origin;
    setOrigin(destination);
    setDestination(prevOrigin);
    setDestQuery(prevOrigin.name);
    setIsGpsOrigin(false);
  };

  const handleStartJourney = () => {
    let dest = resolveDestination();
    if (!dest) {
      const found = findDestination(destQuery);
      if (!found) return;
      dest = { lat: found.lat, lng: found.lng, name: found.name };
      setDestination(dest);
      setDestQuery(found.name);
    }
    router.push({
      pathname: "/(commuter)/radar",
      params: { destination: dest.name },
    } as Href);
  };

  const departureLabel = origin?.name ?? (labelLoading ? "Locating…" : routeData.defaultDeparture);

  return {
    networkLabel,
    title: routeData.title,
    description: routeData.description,
    destQuery,
    setDestQuery,
    departureLabel,
    plan,
    activeLeg,
    setActiveLeg,
    handleSearch,
    handleSwap,
    handleStartJourney,
    swapDisabled: !origin || !destination,
    canStartJourney: Boolean(resolveDestination() || findDestination(destQuery)),
  };
}
