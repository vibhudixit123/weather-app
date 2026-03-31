import { useState } from "react";

interface GeolocationState {
  loading: boolean;
  error: string | null;
  coords: { lat: number; lon: number } | null;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    loading: false,
    error: null,
    coords: null,
  });

  const getLocation = () => {
    if (!navigator.geolocation) {
      setState((s) => ({ ...s, error: "Geolocation is not supported by your browser." }));
      return;
    }

    setState({ loading: true, error: null, coords: null });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          loading: false,
          error: null,
          coords: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
        });
      },
      (err) => {
        const messages: Record<number, string> = {
          1: "Location access denied. Please allow location access.",
          2: "Location unavailable. Please try again.",
          3: "Location request timed out. Please try again.",
        };
        setState({
          loading: false,
          error: messages[err.code] || "Unable to get your location.",
          coords: null,
        });
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  return { ...state, getLocation };
};
