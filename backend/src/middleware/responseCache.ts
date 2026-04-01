import { Request, Response, NextFunction } from "express";

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

const TTL_MS = {
  current: 10 * 60 * 1000,   // 10 minutes for current weather
  forecast: 30 * 60 * 1000,  // 30 minutes for forecast
  search: 60 * 60 * 1000,    // 1 hour for city search results
};

const getTTL = (path: string): number => {
  if (path.includes("/forecast")) return TTL_MS.forecast;
  if (path.includes("/search")) return TTL_MS.search;
  return TTL_MS.current;
};

export const responseCache = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const key = req.originalUrl;
  const cached = cache.get(key);

  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("X-Cache", "HIT");
    res.json(cached.data);
    return;
  }

  const originalJson = res.json.bind(res);
  res.json = (body: unknown): Response => {
    if (res.statusCode === 200) {
      cache.set(key, { data: body, expiresAt: Date.now() + getTTL(req.path) });
    }
    res.setHeader("X-Cache", "MISS");
    return originalJson(body);
  };

  next();
};

// Prune expired entries every 5 minutes to avoid memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of cache.entries()) {
    if (entry.expiresAt <= now) cache.delete(key);
  }
}, 5 * 60 * 1000);
