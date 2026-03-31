import { Thermometer, RefreshCw } from "lucide-react";
import { CurrentWeather as ICurrentWeather, TemperatureUnit } from "../types/weather";

interface Props {
  data: ICurrentWeather;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  convertTemp: (c: number) => number;
  onRefresh: () => void;
}

export default function CurrentWeather({ data, unit, onToggleUnit, convertTemp, onRefresh }: Props) {
  const weather = data.weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 animate-fade-in">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
            <span>{dateStr}</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>{timeStr}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {data.name}
            <span className="text-white/40 font-normal">, {data.sys.country}</span>
          </h1>
        </div>
        <button
          onClick={onRefresh}
          title="Refresh"
          className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
        {/* Temperature */}
        <div className="flex items-center gap-4">
          <img
            src={iconUrl}
            alt={weather.description}
            className="w-24 h-24 md:w-28 md:h-28 drop-shadow-2xl -ml-3"
          />
          <div>
            <div className="flex items-start">
              <span className="text-7xl md:text-8xl font-black text-white leading-none">
                {convertTemp(data.main.temp)}
              </span>
              <button
                onClick={onToggleUnit}
                className="mt-2 ml-1 text-3xl font-semibold text-white/60 hover:text-white transition-colors flex items-center gap-0.5"
                title="Toggle °C / °F"
              >
                <span>°</span>
                <span className="text-xl">{unit}</span>
              </button>
            </div>
            <p className="text-white/60 text-lg capitalize mt-1">{weather.description}</p>
            <div className="flex items-center gap-1 mt-1 text-white/40 text-sm">
              <Thermometer className="w-3.5 h-3.5" />
              <span>
                Feels like {convertTemp(data.main.feels_like)}°{unit}
              </span>
            </div>
          </div>
        </div>

        {/* High / Low */}
        <div className="flex gap-6 sm:flex-col sm:gap-2 sm:text-right">
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider">High</p>
            <p className="text-white font-semibold text-lg">
              {convertTemp(data.main.temp_max)}°{unit}
            </p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider">Low</p>
            <p className="text-white font-semibold text-lg">
              {convertTemp(data.main.temp_min)}°{unit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
