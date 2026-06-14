import type { MapMarker } from "@/components/map/LeafletMap";
import type { UserLocation } from "@/hooks/useUserLocation";

export function userMapMarker(location: UserLocation | null): MapMarker[] {
  if (!location) return [];
  return [
    {
      id: "user",
      lat: location.latitude,
      lng: location.longitude,
      type: "user",
    },
  ];
}

export function toLatLng(location: UserLocation) {
  return { lat: location.latitude, lng: location.longitude };
}
