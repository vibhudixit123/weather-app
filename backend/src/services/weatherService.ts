import axios, { AxiosError } from "axios";
import {
  CurrentWeatherResponse,
  ForecastResponse,
  GeocodingResult,
} from "../types/weather";
import { createError } from "../middleware/errorHandler";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

const getApiKey = (): string => {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    throw createError("OpenWeatherMap API key is not configured", 500);
  }
  return key;
};

const handleAxiosError = (error: AxiosError): never => {
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data as { message?: string };

    if (status === 404) {
      throw createError("City not found. Please check the city name and try again.", 404);
    } else if (status === 401) {
      throw createError("Invalid API key. Please check your OpenWeatherMap API key.", 401);
    } else if (status === 429) {
      throw createError("API rate limit exceeded. Please try again later.", 429);
    } else {
      throw createError(
        data?.message || "Weather service error. Please try again.",
        status
      );
    }
  } else if (error.request) {
    throw createError("Unable to reach weather service. Please check your internet connection.", 503);
  } else {
    throw createError("An unexpected error occurred.", 500);
  }
};

export const getCurrentWeatherByCity = async (
  city: string
): Promise<CurrentWeatherResponse> => {
  try {
    const response = await axios.get<CurrentWeatherResponse>(
      `${BASE_URL}/weather`,
      {
        params: {
          q: city,
          appid: getApiKey(),
          units: "metric",
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleAxiosError(error);
    }
    throw error;
  }
};

export const getCurrentWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<CurrentWeatherResponse> => {
  try {
    const response = await axios.get<CurrentWeatherResponse>(
      `${BASE_URL}/weather`,
      {
        params: {
          lat,
          lon,
          appid: getApiKey(),
          units: "metric",
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleAxiosError(error);
    }
    throw error;
  }
};

export const getForecastByCity = async (
  city: string
): Promise<ForecastResponse> => {
  try {
    const response = await axios.get<ForecastResponse>(
      `${BASE_URL}/forecast`,
      {
        params: {
          q: city,
          appid: getApiKey(),
          units: "metric",
          cnt: 40,
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleAxiosError(error);
    }
    throw error;
  }
};

export const getForecastByCoords = async (
  lat: number,
  lon: number
): Promise<ForecastResponse> => {
  try {
    const response = await axios.get<ForecastResponse>(
      `${BASE_URL}/forecast`,
      {
        params: {
          lat,
          lon,
          appid: getApiKey(),
          units: "metric",
          cnt: 40,
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleAxiosError(error);
    }
    throw error;
  }
};

export const searchCities = async (
  query: string
): Promise<GeocodingResult[]> => {
  try {
    const response = await axios.get<GeocodingResult[]>(
      `${GEO_URL}/direct`,
      {
        params: {
          q: query,
          limit: 5,
          appid: getApiKey(),
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleAxiosError(error);
    }
    throw error;
  }
};
