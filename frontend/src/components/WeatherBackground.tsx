import { WeatherConditionType } from "../types/weather";

interface Props {
  condition: WeatherConditionType;
}

const gradients: Record<WeatherConditionType, string> = {
  "clear-day":
    "from-amber-400 via-orange-500 to-rose-500",
  "clear-night":
    "from-[#0f0c29] via-[#302b63] to-[#24243e]",
  cloudy:
    "from-slate-500 via-slate-600 to-slate-800",
  "partly-cloudy":
    "from-sky-400 via-blue-500 to-indigo-600",
  rain:
    "from-slate-700 via-blue-900 to-slate-900",
  thunderstorm:
    "from-gray-900 via-purple-900 to-gray-900",
  snow:
    "from-sky-100 via-blue-200 to-indigo-300",
  mist:
    "from-gray-400 via-gray-500 to-gray-700",
  default:
    "from-[#0f172a] via-[#1e293b] to-[#0f172a]",
};

const overlays: Record<WeatherConditionType, string> = {
  "clear-day": "opacity-20",
  "clear-night": "opacity-30",
  cloudy: "opacity-10",
  "partly-cloudy": "opacity-15",
  rain: "opacity-25",
  thunderstorm: "opacity-30",
  snow: "opacity-10",
  mist: "opacity-10",
  default: "opacity-20",
};

export default function WeatherBackground({ condition }: Props) {
  return (
    <div className="fixed inset-0 -z-10 transition-all duration-1000">
      {/* Main gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradients[condition]} transition-all duration-1000`}
      />

      {/* Subtle noise overlay for depth */}
      <div
        className={`absolute inset-0 ${overlays[condition]}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Stars for night */}
      {condition === "clear-night" && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(80)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                top: `${Math.random() * 70}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
            />
          ))}
        </div>
      )}

      {/* Rain drops */}
      {(condition === "rain" || condition === "thunderstorm") && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-blue-300 opacity-20"
              style={{
                height: `${Math.random() * 20 + 10}px`,
                top: `-20px`,
                left: `${Math.random() * 100}%`,
                animation: `rain ${Math.random() * 0.8 + 0.5}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Snow flakes */}
      {condition === "snow" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white opacity-60"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                top: `-10px`,
                left: `${Math.random() * 100}%`,
                animation: `snow ${Math.random() * 4 + 4}s linear infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Dark overlay to keep content readable */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
