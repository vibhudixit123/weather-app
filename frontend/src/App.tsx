import { useEffect, useRef } from "react";
import { AlertCircle, CloudOff, Wind } from "lucide-react";
import { WeatherConditionType } from "./types/weather";
import { useWeather } from "./hooks/useWeather";
import { useGeolocation } from "./hooks/useGeolocation";
import WeatherBackground from "./components/WeatherBackground";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherStats from "./components/WeatherStats";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import LoadingSkeleton from "./components/LoadingSkeleton";

const getConditionType = (iconCode: string, weatherId: number): WeatherConditionType => {
  const isNight = iconCode.endsWith("n");

  if (weatherId >= 200 && weatherId < 300) return "thunderstorm";
  if (weatherId >= 300 && weatherId < 600) return "rain";
  if (weatherId >= 600 && weatherId < 700) return "snow";
  if (weatherId >= 700 && weatherId < 800) return "mist";
  if (weatherId === 800) return isNight ? "clear-night" : "clear-day";
  if (weatherId === 801 || weatherId === 802) return "partly-cloudy";
  if (weatherId >= 803) return "cloudy";
  return "default";
};

export default function App() {
  const { current, forecast, loading, error, unit, loadByCity, loadByCoords, toggleUnit, convertTemp } = useWeather();
  const { loading: geoLoading, coords, getLocation } = useGeolocation();
  const lastCityRef = useRef<string | null>(null);

  // Load default city on mount
  useEffect(() => {
    loadByCity("London");
    lastCityRef.current = "London";
  }, [loadByCity]);

  // When geolocation resolves, load weather by coords
  useEffect(() => {
    if (coords) {
      loadByCoords(coords.lat, coords.lon);
    }
  }, [coords, loadByCoords]);

  const handleCitySelect = (city: string) => {
    lastCityRef.current = city;
    loadByCity(city);
  };

  const handleRefresh = () => {
    if (coords) {
      loadByCoords(coords.lat, coords.lon);
    } else if (lastCityRef.current) {
      loadByCity(lastCityRef.current);
    }
  };

  const condition: WeatherConditionType =
    current ? getConditionType(current.weather[0].icon, current.weather[0].id) : "default";

  return (
    <>
      <WeatherBackground condition={condition} />

      <div className="min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 pt-safe">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Wind className="w-6 h-6 text-blue-400" />
                <span className="text-white font-bold text-lg tracking-tight">WeatherSphere</span>
              </div>
            </div>
            <SearchBar
              onCitySelect={handleCitySelect}
              onLocationClick={getLocation}
              locationLoading={geoLoading}
            />
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-4xl mx-auto px-4 pb-12 space-y-4">
          {loading && <LoadingSkeleton />}

          {error && !loading && (
            <div className="glass-card rounded-3xl p-8 flex flex-col items-center gap-4 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                {error.includes("found") ? (
                  <CloudOff className="w-8 h-8 text-red-400" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-red-400" />
                )}
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg mb-1">Something went wrong</h2>
                <p className="text-white/50 text-sm max-w-sm">{error}</p>
              </div>
              <button
                onClick={handleRefresh}
                className="px-6 py-2.5 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-xl text-blue-400 text-sm font-medium transition-all duration-200"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && current && (
            <>
              <CurrentWeather
                data={current}
                unit={unit}
                onToggleUnit={toggleUnit}
                convertTemp={convertTemp}
                onRefresh={handleRefresh}
              />
              <WeatherStats data={current} />
              {forecast && (
                <>
                  <HourlyForecast
                    items={forecast.list}
                    unit={unit}
                    convertTemp={convertTemp}
                  />
                  <DailyForecast
                    items={forecast.list}
                    unit={unit}
                    convertTemp={convertTemp}
                  />
                </>
              )}
            </>
          )}

          {!loading && !current && !error && (
            <div className="glass-card rounded-3xl p-12 flex flex-col items-center gap-4 text-center">
              <Wind className="w-16 h-16 text-white/20" />
              <p className="text-white/40 text-lg">Search for a city to get started</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
