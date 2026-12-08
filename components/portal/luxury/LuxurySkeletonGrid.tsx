"use client";

type LuxurySkeletonGridProps = {
  count?: number;
  columns?: 1 | 2 | 3;
};

export default function LuxurySkeletonGrid({ count = 6, columns = 3 }: LuxurySkeletonGridProps) {
  const colClass = columns === 1 ? "grid-cols-1" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-3";

  return (
    <div className={`grid gap-5 ${colClass}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="lux-card overflow-hidden p-6" style={{ animationDelay: `${i * 0.08}s` }}>
          <div className="lux-skeleton h-4 w-1/3 rounded-lg" />
          <div className="lux-skeleton mt-4 h-6 w-2/3 rounded-lg" />
          <div className="lux-skeleton mt-3 h-3 w-full rounded-lg" />
          <div className="lux-skeleton mt-2 h-3 w-4/5 rounded-lg" />
          <div className="lux-skeleton mt-6 h-2 w-full rounded-full" />
        </div>
      ))}
    </div>
  );
}
