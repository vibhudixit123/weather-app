import { Droplets } from "lucide-react";
import { ForecastItem, DailyForecast as IDailyForecast, TemperatureUnit } from "../types/weather";

interface Props {
  items: ForecastItem[];
  unit: TemperatureUnit;
  convertTemp: (c: number) => number;
}

const groupByDay = (items: ForecastItem[]): IDailyForecast[] => {
  const map = new Map<string, ForecastItem[]>();

  items.forEach((item) => {
    const day = item.dt_txt.slice(0, 10);
    if (!map.has(day)) map.set(day, []);
    map.get(day)!.push(item);
  });

  const today = new Date().toISOString().slice(0, 10);

  return Array.from(map.entries())
    .filter(([date]) => date !== today)
    .slice(0, 7)
    .map(([date, dayItems]) => {
      const temps = dayItems.map((i) => i.main.temp);
      const pops = dayItems.map((i) => i.pop);
      // Pick the noon item or middle item for representative weather icon
      const noon = dayItems.find((i) => i.dt_txt.includes("12:00")) || dayItems[Math.floor(dayItems.length / 2)];
      const d = new Date(date + "T12:00:00");

      return {
        date,
        dayName: d.toLocaleDateString([], { weekday: "short" }),
        tempMin: Math.min(...temps),
        tempMax: Math.max(...temps),
        weather: noon.weather[0],
        pop: Math.max(...pops),
      };
    });
};

export default function DailyForecast({ items, unit, convertTemp }: Props) {
  const days = groupByDay(items);

  const allMaxTemps = days.map((d) => d.tempMax);
  const allMinTemps = days.map((d) => d.tempMin);
  const globalMax = Math.max(...allMaxTemps);
  const globalMin = Math.min(...allMinTemps);
  const range = globalMax - globalMin || 1;

  return (
    <div className="glass-card rounded-3xl p-6 animate-fade-in">
      <h2 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-5">
        7-Day Forecast
      </h2>
      <div className="space-y-1">
        {days.map((day, i) => {
          const lowOffset = ((day.tempMin - globalMin) / range) * 100;
          const barWidth = ((day.tempMax - day.tempMin) / range) * 100;

          return (
            <div
              key={day.date}
              className="flex items-center gap-4 py-2.5 px-2 rounded-xl hover:bg-white/5 transition-all duration-150 group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Day name */}
              <span className="text-white/70 text-sm font-medium w-10 flex-shrink-0">
                {day.dayName}
              </span>

              {/* Icon + pop */}
              <div className="flex items-center gap-1 w-14 flex-shrink-0">
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
                  alt={day.weather.description}
                  className="w-9 h-9"
                />
                {day.pop > 0.1 && (
                  <div className="flex items-center gap-0.5 text-blue-400 text-xs">
                    <Droplets className="w-2.5 h-2.5" />
                    <span>{Math.round(day.pop * 100)}%</span>
                  </div>
                )}
              </div>

              {/* Temp range bar */}
              <div className="flex-1 flex items-center gap-2">
                <span className="text-white/40 text-xs w-10 text-right">
                  {convertTemp(day.tempMin)}°
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-white/10 relative overflow-hidden">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 to-orange-400 group-hover:from-blue-300 group-hover:to-orange-300 transition-colors"
                    style={{
                      left: `${lowOffset}%`,
                      width: `${Math.max(barWidth, 5)}%`,
                    }}
                  />
                </div>
                <span className="text-white text-sm font-semibold w-10">
                  {convertTemp(day.tempMax)}°{unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
