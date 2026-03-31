import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset, Cloud, Navigation } from "lucide-react";
import { CurrentWeather } from "../types/weather";

interface Props {
  data: CurrentWeather;
}

const StatCard = ({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) => (
  <div className="glass-card rounded-2xl p-4 flex flex-col gap-2 hover:bg-white/10 transition-all duration-200 group">
    <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider">
      <span className="group-hover:text-blue-400 transition-colors">{icon}</span>
      {label}
    </div>
    <p className="text-white font-semibold text-xl">{value}</p>
    {sub && <p className="text-white/40 text-xs">{sub}</p>}
  </div>
);

const formatTime = (unix: number, timezone: number): string => {
  const date = new Date((unix + timezone) * 1000);
  return date.toUTCString().slice(17, 22);
};

const windDirection = (deg: number): string => {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
};

export default function WeatherStats({ data }: Props) {
  const { main, wind, visibility, clouds, sys, timezone } = data;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in">
      <StatCard
        icon={<Droplets className="w-3.5 h-3.5" />}
        label="Humidity"
        value={`${main.humidity}%`}
        sub={main.humidity > 70 ? "High" : main.humidity > 40 ? "Moderate" : "Low"}
      />
      <StatCard
        icon={<Wind className="w-3.5 h-3.5" />}
        label="Wind"
        value={`${Math.round(wind.speed * 3.6)} km/h`}
        sub={windDirection(wind.deg)}
      />
      <StatCard
        icon={<Gauge className="w-3.5 h-3.5" />}
        label="Pressure"
        value={`${main.pressure} hPa`}
        sub={main.pressure > 1013 ? "High" : "Low"}
      />
      <StatCard
        icon={<Eye className="w-3.5 h-3.5" />}
        label="Visibility"
        value={`${(visibility / 1000).toFixed(1)} km`}
        sub={visibility >= 10000 ? "Clear" : visibility >= 5000 ? "Moderate" : "Poor"}
      />
      <StatCard
        icon={<Cloud className="w-3.5 h-3.5" />}
        label="Cloud Cover"
        value={`${clouds.all}%`}
        sub={clouds.all < 25 ? "Clear sky" : clouds.all < 75 ? "Partly cloudy" : "Overcast"}
      />
      <StatCard
        icon={<Navigation className="w-3.5 h-3.5" />}
        label="Wind Gust"
        value={wind.gust ? `${Math.round(wind.gust * 3.6)} km/h` : "—"}
        sub="Max gust"
      />
      <StatCard
        icon={<Sunrise className="w-3.5 h-3.5" />}
        label="Sunrise"
        value={formatTime(sys.sunrise, timezone)}
      />
      <StatCard
        icon={<Sunset className="w-3.5 h-3.5" />}
        label="Sunset"
        value={formatTime(sys.sunset, timezone)}
      />
    </div>
  );
}
