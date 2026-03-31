const Shimmer = ({ className }: { className: string }) => (
  <div className={`relative overflow-hidden rounded-xl bg-white/5 ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  </div>
);

export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 animate-fade-in">
      {/* Current weather card skeleton */}
      <div className="glass-card rounded-3xl p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3">
            <Shimmer className="h-4 w-32" />
            <Shimmer className="h-16 w-48" />
            <Shimmer className="h-5 w-36" />
            <Shimmer className="h-4 w-28" />
          </div>
          <Shimmer className="h-32 w-32 rounded-2xl" />
        </div>
      </div>

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-4">
            <Shimmer className="h-4 w-20 mb-2" />
            <Shimmer className="h-7 w-16" />
          </div>
        ))}
      </div>

      {/* Hourly forecast skeleton */}
      <div className="glass-card rounded-3xl p-6 mb-6">
        <Shimmer className="h-5 w-32 mb-4" />
        <div className="flex gap-4 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2">
              <Shimmer className="h-4 w-12" />
              <Shimmer className="h-10 w-10 rounded-full" />
              <Shimmer className="h-4 w-10" />
            </div>
          ))}
        </div>
      </div>

      {/* Daily forecast skeleton */}
      <div className="glass-card rounded-3xl p-6">
        <Shimmer className="h-5 w-32 mb-4" />
        <div className="space-y-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <Shimmer className="h-4 w-20" />
              <Shimmer className="h-8 w-8 rounded-full" />
              <Shimmer className="h-4 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
