import axios from "axios";
import { CurrentWeather, Forecast, GeocodingResult } from "../types/weather";

const BASE_URL = "http://localhost:3001/api/weather";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

export const fetchCurrentWeatherByCity = async (city: string): Promise<CurrentWeather> => {
  const { data } = await api.get<{ success: boolean; data: CurrentWeather }>("/current", {
    params: { city },
  });
  return data.data;
};

export const fetchCurrentWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<CurrentWeather> => {
  const { data } = await api.get<{ success: boolean; data: CurrentWeather }>("/current", {
    params: { lat, lon },
  });
  return data.data;
};

export const fetchForecastByCity = async (city: string): Promise<Forecast> => {
  const { data } = await api.get<{ success: boolean; data: Forecast }>("/forecast", {
    params: { city },
  });
  return data.data;
};

export const fetchForecastByCoords = async (lat: number, lon: number): Promise<Forecast> => {
  const { data } = await api.get<{ success: boolean; data: Forecast }>("/forecast", {
    params: { lat, lon },
  });
  return data.data;
};

export const searchCities = async (query: string): Promise<GeocodingResult[]> => {
  const { data } = await api.get<{ success: boolean; data: GeocodingResult[] }>("/search", {
    params: { q: query },
  });
  return data.data;
};
