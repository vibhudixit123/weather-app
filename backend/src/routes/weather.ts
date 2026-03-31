import { Router, Request, Response } from "express";
import {
  getCurrentWeatherByCity,
  getCurrentWeatherByCoords,
  getForecastByCity,
  getForecastByCoords,
  searchCities,
} from "../services/weatherService";
import { asyncHandler, createError } from "../middleware/errorHandler";

const router = Router();

// GET /api/weather/current?city={city} or ?lat={lat}&lon={lon}
router.get(
  "/current",
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { city, lat, lon } = req.query;

    if (city) {
      if (typeof city !== "string" || city.trim().length === 0) {
        throw createError("City name must be a non-empty string", 400);
      }
      const data = await getCurrentWeatherByCity(city.trim());
      res.json({ success: true, data });
      return;
    }

    if (lat !== undefined && lon !== undefined) {
      const latNum = parseFloat(lat as string);
      const lonNum = parseFloat(lon as string);

      if (isNaN(latNum) || isNaN(lonNum)) {
        throw createError("Latitude and longitude must be valid numbers", 400);
      }
      if (latNum < -90 || latNum > 90) {
        throw createError("Latitude must be between -90 and 90", 400);
      }
      if (lonNum < -180 || lonNum > 180) {
        throw createError("Longitude must be between -180 and 180", 400);
      }

      const data = await getCurrentWeatherByCoords(latNum, lonNum);
      res.json({ success: true, data });
      return;
    }

    throw createError(
      "Please provide either 'city' or 'lat' and 'lon' query parameters",
      400
    );
  })
);

// GET /api/weather/forecast?city={city} or ?lat={lat}&lon={lon}
router.get(
  "/forecast",
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { city, lat, lon } = req.query;

    if (city) {
      if (typeof city !== "string" || city.trim().length === 0) {
        throw createError("City name must be a non-empty string", 400);
      }
      const data = await getForecastByCity(city.trim());
      res.json({ success: true, data });
      return;
    }

    if (lat !== undefined && lon !== undefined) {
      const latNum = parseFloat(lat as string);
      const lonNum = parseFloat(lon as string);

      if (isNaN(latNum) || isNaN(lonNum)) {
        throw createError("Latitude and longitude must be valid numbers", 400);
      }
      if (latNum < -90 || latNum > 90) {
        throw createError("Latitude must be between -90 and 90", 400);
      }
      if (lonNum < -180 || lonNum > 180) {
        throw createError("Longitude must be between -180 and 180", 400);
      }

      const data = await getForecastByCoords(latNum, lonNum);
      res.json({ success: true, data });
      return;
    }

    throw createError(
      "Please provide either 'city' or 'lat' and 'lon' query parameters",
      400
    );
  })
);

// GET /api/weather/search?q={query}
router.get(
  "/search",
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { q } = req.query;

    if (!q || typeof q !== "string" || q.trim().length === 0) {
      throw createError("Search query 'q' must be a non-empty string", 400);
    }

    if (q.trim().length < 2) {
      throw createError("Search query must be at least 2 characters long", 400);
    }

    const data = await searchCities(q.trim());
    res.json({ success: true, data });
  })
);

export default router;
