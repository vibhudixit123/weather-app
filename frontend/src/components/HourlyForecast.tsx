import { Droplets } from "lucide-react";
import { ForecastItem, TemperatureUnit } from "../types/weather";

interface Props {
  items: ForecastItem[];
  unit: TemperatureUnit;
  convertTemp: (c: number) => number;
}

export default function HourlyForecast({ items, unit, convertTemp }: Props) {
  const next24 = items.slice(0, 8);

  const getHourLabel = (dtTxt: string, index: number) => {
    if (index === 0) return "Now";
    const date = new Date(dtTxt.replace(" ", "T"));
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  };

  const maxTemp = Math.max(...next24.map((i) => i.main.temp));
  const minTemp = Math.min(...next24.map((i) => i.main.temp));

  return (
    <div className="glass-card rounded-3xl p-6 animate-fade-in">
      <h2 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-5">
        Hourly Forecast
      </h2>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 pb-2" style={{ minWidth: "max-content" }}>
          {next24.map((item, i) => {
            const temp = convertTemp(item.main.temp);
            const tempRange = maxTemp - minTemp || 1;
            const barHeight = ((item.main.temp - minTemp) / tempRange) * 48 + 16;

            return (
              <div
                key={item.dt}
                className="flex flex-col items-center gap-2 px-2 group"
              >
                <span className="text-white/50 text-xs font-medium whitespace-nowrap">
                  {getHourLabel(item.dt_txt, i)}
                </span>
                <img
                  src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                  alt={item.weather[0].description}
                  className="w-10 h-10 drop-shadow-lg"
                />
                {/* Temperature bar */}
                <div className="flex flex-col items-center justify-end" style={{ height: "64px" }}>
                  <div
                    className="w-1.5 rounded-full bg-gradient-to-t from-blue-500 to-purple-400 opacity-60 group-hover:opacity-100 transition-all duration-200"
                    style={{ height: `${barHeight}px` }}
                  />
                </div>
                <span className="text-white font-semibold text-sm">
                  {temp}°{unit}
                </span>
                {item.pop > 0 && (
                  <div className="flex items-center gap-0.5 text-blue-400 text-xs">
                    <Droplets className="w-3 h-3" />
                    <span>{Math.round(item.pop * 100)}%</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
