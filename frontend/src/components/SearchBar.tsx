import { useState, useRef, useEffect, useCallback } from "react";
import { Search, MapPin, X, Loader2 } from "lucide-react";
import { GeocodingResult } from "../types/weather";
import { searchCities } from "../services/api";

interface Props {
  onCitySelect: (city: string) => void;
  onLocationClick: () => void;
  locationLoading: boolean;
}

export default function SearchBar({ onCitySelect, onLocationClick, locationLoading }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    setSearching(true);
    try {
      const data = await searchCities(q);
      setResults(data);
      setShowResults(true);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(query), 350);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, search]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (result: GeocodingResult) => {
    const label = result.state
      ? `${result.name}, ${result.state}, ${result.country}`
      : `${result.name}, ${result.country}`;
    setQuery(label);
    setShowResults(false);
    onCitySelect(result.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowResults(false);
      onCitySelect(query.trim());
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setShowResults(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setShowResults(true)}
            placeholder="Search city..."
            className="w-full pl-12 pr-10 py-4 glass-card rounded-2xl text-white placeholder-white/30 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200 text-sm font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onLocationClick}
          disabled={locationLoading}
          title="Use my location"
          className="px-4 py-4 glass-card rounded-2xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {locationLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <MapPin className="w-5 h-5" />
          )}
        </button>
      </form>

      {/* Autocomplete results */}
      {showResults && (results.length > 0 || searching) && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card rounded-2xl overflow-hidden z-50 shadow-2xl">
          {searching && (
            <div className="flex items-center gap-3 px-4 py-3 text-white/50 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              Searching...
            </div>
          )}
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => handleSelect(r)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/10 transition-colors duration-150 border-b border-white/5 last:border-0"
            >
              <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <div>
                <span className="text-white text-sm font-medium">{r.name}</span>
                <span className="text-white/40 text-xs ml-2">
                  {r.state ? `${r.state}, ` : ""}
                  {r.country}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
