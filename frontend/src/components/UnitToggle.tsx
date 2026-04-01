import { TemperatureUnit } from "../types/weather";

interface Props {
  unit: TemperatureUnit;
  onToggle: () => void;
}

export default function UnitToggle({ unit, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to °${unit === "C" ? "F" : "C"}`}
      className="relative flex items-center gap-1 px-3 py-1.5 glass-card rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-white/10 select-none"
    >
      <span className={unit === "C" ? "text-white" : "text-white/30"}>°C</span>
      <span className="text-white/20 mx-0.5">|</span>
      <span className={unit === "F" ? "text-white" : "text-white/30"}>°F</span>
      <span
        className="absolute inset-y-1.5 w-[calc(50%-4px)] rounded-lg bg-white/10 transition-all duration-300"
        style={{ left: unit === "C" ? "4px" : "calc(50%)" }}
      />
    </button>
  );
}
