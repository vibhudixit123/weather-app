import { useState, useCallback } from "react";
import { CurrentWeather, Forecast, TemperatureUnit } from "../types/weather";
import {
  fetchCurrentWeatherByCity,
  fetchCurrentWeatherByCoords,
  fetchForecastByCity,
  fetchForecastByCoords,
} from "../services/api";

interface WeatherState {
  current: CurrentWeather | null;
  forecast: Forecast | null;
  loading: boolean;
  error: string | null;
  unit: TemperatureUnit;
}

export const useWeather = () => {
  const [state, setState] = useState<WeatherState>({
    current: null,
    forecast: null,
    loading: false,
    error: null,
    unit: "C",
  });

  const setLoading = () =>
    setState((s) => ({ ...s, loading: true, error: null }));

  const setError = (error: string) =>
    setState((s) => ({ ...s, loading: false, error }));

  const loadByCity = useCallback(async (city: string) => {
    setLoading();
    try {
      const [current, forecast] = await Promise.all([
        fetchCurrentWeatherByCity(city),
        fetchForecastByCity(city),
      ]);
      setState((s) => ({ ...s, current, forecast, loading: false, error: null }));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? (err as { response?: { data?: { error?: { message?: string } } } }).response?.data?.error?.message || err.message
          : "Failed to fetch weather data.";
      setError(msg);
    }
  }, []);

  const loadByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading();
    try {
      const [current, forecast] = await Promise.all([
        fetchCurrentWeatherByCoords(lat, lon),
        fetchForecastByCoords(lat, lon),
      ]);
      setState((s) => ({ ...s, current, forecast, loading: false, error: null }));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? (err as { response?: { data?: { error?: { message?: string } } } }).response?.data?.error?.message || err.message
          : "Failed to fetch weather data.";
      setError(msg);
    }
  }, []);

  const toggleUnit = useCallback(() => {
    setState((s) => ({ ...s, unit: s.unit === "C" ? "F" : "C" }));
  }, []);

  const convertTemp = useCallback(
    (tempC: number): number => {
      if (state.unit === "F") return Math.round((tempC * 9) / 5 + 32);
      return Math.round(tempC);
    },
    [state.unit]
  );

  return { ...state, loadByCity, loadByCoords, toggleUnit, convertTemp };
};
