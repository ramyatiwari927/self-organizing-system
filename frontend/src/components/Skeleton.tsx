export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="card-surface space-y-2 p-4">
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 w-full animate-pulse rounded bg-white/10"
          style={{ width: `${60 + idx * 10}%` }}
        />
      ))}
    </div>
  );
}

