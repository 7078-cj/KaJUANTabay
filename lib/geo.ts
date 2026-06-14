import locations from "@/data/locations.json";
import destinations from "@/data/destinations.json";

export type LatLng = { lat: number; lng: number };
export type RegionId = "metro_manila" | "central_luzon";

const EARTH_RADIUS_KM = 6371;

export function haversineKm(a: LatLng, b: LatLng): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

export function formatDistanceKm(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function detectRegion(lat: number, lng: number): RegionId {
  const metro = { lat: locations.anchor.lat, lng: locations.anchor.lng };
  const central = {
    lat: locations.centralLuzon.anchor.lat,
    lng: locations.centralLuzon.anchor.lng,
  };
  return haversineKm({ lat, lng }, metro) <= haversineKm({ lat, lng }, central)
    ? "metro_manila"
    : "central_luzon";
}

export function offsetFromAnchor(
  point: LatLng,
  anchor: LatLng,
  user: LatLng,
): LatLng {
  return {
    lat: point.lat + (user.lat - anchor.lat),
    lng: point.lng + (user.lng - anchor.lng),
  };
}

export function scatterNearUser<T extends LatLng>(
  items: T[],
  user: LatLng,
  radiusDeg = 0.004,
): T[] {
  return items.map((item, index) => {
    const angle = (index / Math.max(items.length, 1)) * Math.PI * 2;
    const ring = radiusDeg * (0.6 + (index % 3) * 0.2);
    return {
      ...item,
      lat: user.lat + Math.sin(angle) * ring,
      lng: user.lng + Math.cos(angle) * ring * 1.15,
    };
  });
}

export function nearestPlaceName(lat: number, lng: number, maxKm = 8): string | null {
  const points = [
    { name: locations.anchor.name, lat: locations.anchor.lat, lng: locations.anchor.lng },
    {
      name: locations.centralLuzon.anchor.name,
      lat: locations.centralLuzon.anchor.lat,
      lng: locations.centralLuzon.anchor.lng,
    },
    ...locations.centralLuzon.hubs.map((hub) => ({
      name: hub.name,
      lat: hub.lat,
      lng: hub.lng,
    })),
    ...destinations.map((d) => ({ name: d.name, lat: d.lat, lng: d.lng })),
  ];

  const sorted = points
    .map((point) => ({ ...point, km: haversineKm({ lat, lng }, point) }))
    .sort((a, b) => a.km - b.km);

  const nearest = sorted[0];
  if (!nearest || nearest.km > maxKm) {
    const shortName = nearest?.name.split(",")[0].split(" ")[0];
    return shortName ?? null;
  }

  return nearest.name.split(",")[0];
}

export function offsetMarkersNearUser<T extends LatLng>(
  items: T[],
  user: LatLng,
  anchor: LatLng = { lat: locations.anchor.lat, lng: locations.anchor.lng },
): T[] {
  return items.map((item) => ({
    ...item,
    ...offsetFromAnchor(item, anchor, user),
  }));
}

const DESTINATION_ALIASES: Record<string, string> = {
  "Apalit Market": "Apalit Public Market",
  "San Fernando": "SM City San Fernando",
  "Angeles City": "Angeles City Terminal (Swagman)",
  "Mapua Makati": "Mapua University Makati",
  "Clark Airport": "Clark International Airport",
  "Tarlac City": "Tarlac City Terminal",
  Cabanatuan: "Cabanatuan Grand Terminal",
  "SM Clark, Pampanga": "Angeles City Terminal (Swagman)",
};

export function findDestination(name: string) {
  const alias = DESTINATION_ALIASES[name] ?? name;
  return (
    destinations.find((d) => d.name === alias) ??
    destinations.find(
      (d) =>
        d.name.toLowerCase().includes(alias.toLowerCase()) ||
        alias.toLowerCase().includes(d.name.toLowerCase()),
    )
  );
}

export function distanceFromUser(
  user: LatLng | null,
  point: LatLng,
): string | null {
  if (!user) return null;
  return formatDistanceKm(haversineKm(user, point));
}
