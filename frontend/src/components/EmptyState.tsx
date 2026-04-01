import { Cloud, MapPin, Search } from "lucide-react";

interface Props {
  onExampleClick: (city: string) => void;
}

const EXAMPLE_CITIES = ["New York", "Tokyo", "London", "Sydney", "Paris"];

export default function EmptyState({ onExampleClick }: Props) {
  return (
    <div className="glass-card rounded-3xl p-10 flex flex-col items-center gap-6 text-center animate-fade-in">
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center">
          <Cloud className="w-10 h-10 text-blue-400/60" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
          <Search className="w-4 h-4 text-purple-400" />
        </div>
      </div>

      <div>
        <h2 className="text-white font-semibold text-xl mb-2">Check the weather anywhere</h2>
        <p className="text-white/40 text-sm max-w-xs">
          Search for a city above or use your current location to get live weather data.
        </p>
      </div>

      <div className="flex flex-col items-center gap-2 w-full max-w-xs">
        <p className="text-white/30 text-xs uppercase tracking-widest font-medium">
          Popular cities
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {EXAMPLE_CITIES.map((city) => (
            <button
              key={city}
              onClick={() => onExampleClick(city)}
              className="flex items-center gap-1.5 px-3 py-1.5 glass-card rounded-xl text-white/60 hover:text-white hover:bg-white/10 text-xs font-medium transition-all duration-200"
            >
              <MapPin className="w-3 h-3" />
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
