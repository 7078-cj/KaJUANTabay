import locations from "@/data/locations.json";

export const MAPUA_MAKATI = locations.anchor;

export const DEFAULT_MAP_CENTER = {
  lat: MAPUA_MAKATI.lat,
  lng: MAPUA_MAKATI.lng,
};

export const DEFAULT_USER_LOCATION = {
  latitude: MAPUA_MAKATI.lat,
  longitude: MAPUA_MAKATI.lng,
};
