import { useEffect, useState } from "react";
import * as Location from "expo-location";

import type { UserLocation } from "@/hooks/useUserLocation";
import { nearestPlaceName } from "@/lib/geo";

export function useLocationLabel(location: UserLocation | null) {
  const [label, setLabel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!location) {
      setLabel(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const results = await Location.reverseGeocodeAsync({
          latitude: location.latitude,
          longitude: location.longitude,
        });

        if (cancelled) return;

        const place = results[0];
        const geocoded =
          place?.district ||
          place?.subregion ||
          place?.city ||
          place?.region ||
          place?.name ||
          null;

        const nearest = nearestPlaceName(location.latitude, location.longitude);
        setLabel(geocoded ?? nearest ?? "Current Location");
      } catch {
        if (!cancelled) {
          setLabel(nearestPlaceName(location.latitude, location.longitude) ?? "Current Location");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [location?.latitude, location?.longitude]);

  return { label, loading };
}
