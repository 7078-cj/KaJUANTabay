import { useCallback, useEffect, useState } from "react";
import * as Location from "expo-location";

export type UserLocation = {
  latitude: number;
  longitude: number;
};

type LocationState = {
  location: UserLocation | null;
  isGps: boolean;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

function toUserLocation(position: Location.LocationObject): UserLocation {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

export function useUserLocation(): LocationState {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Location permission denied.");
        setLocation(null);
        return;
      }

      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled) {
        setError("Location services are disabled.");
        setLocation(null);
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.BestForNavigation,
      });

      setLocation(toUserLocation(current));
    } catch {
      setError("Unable to fetch GPS location.");
      setLocation(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);

      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (cancelled) return;

        if (status !== "granted") {
          setError("Location permission denied.");
          setLocation(null);
          setLoading(false);
          return;
        }

        const servicesEnabled = await Location.hasServicesEnabledAsync();
        if (!servicesEnabled) {
          setError("Location services are disabled.");
          setLocation(null);
          setLoading(false);
          return;
        }

        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.BestForNavigation,
        });
        if (!cancelled) {
          setLocation(toUserLocation(current));
          setLoading(false);
        }

        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.BestForNavigation,
            distanceInterval: 5,
            timeInterval: 3000,
          },
          (pos) => {
            if (cancelled) return;
            setLocation(toUserLocation(pos));
            setLoading(false);
          },
        );
      } catch {
        if (!cancelled) {
          setError("Unable to watch GPS location.");
          setLocation(null);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, []);

  return {
    location,
    isGps: location !== null,
    loading,
    error,
    refresh,
  };
}
