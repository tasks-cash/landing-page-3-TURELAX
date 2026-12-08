type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className = "" }: SkeletonProps) {
  return <div className={`skeleton ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div className="rounded-[24px] border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-7 w-32" />
      <Skeleton className="mt-3 h-3 w-20" />
    </div>
  );
}

export function StatGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-9 w-64 max-w-full" />
      <Skeleton className="h-4 w-96 max-w-full" />
    </div>
  );
}

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-[24px] border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-4"
        >
          <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
          <Skeleton className="h-8 w-20 rounded-xl" />
        </div>
      ))}
    </div>
  );
}

export function CommsPanelSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[24px] border border-white/[0.07] lg:flex-row lg:min-h-[28rem]">
      <aside className="border-b border-white/[0.06] p-4 lg:w-80 lg:border-b-0 lg:border-r">
        <ListSkeleton rows={5} />
      </aside>
      <section className="flex flex-1 flex-col p-5">
        <Skeleton className="h-10 w-48 rounded-xl" />
        <div className="mt-6 flex-1 space-y-4">
          <Skeleton className="ml-auto h-12 w-2/5 rounded-2xl" />
          <Skeleton className="h-12 w-3/5 rounded-2xl" />
          <Skeleton className="ml-auto h-12 w-1/2 rounded-2xl" />
        </div>
        <Skeleton className="mt-4 h-12 w-full rounded-xl" />
      </section>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85">
      <div className="border-b border-white/[0.07] bg-white/[0.02] px-5 py-4">
        <Skeleton className="h-3 w-48" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-6 border-b border-white/[0.04] px-5 py-4 last:border-0">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-40 flex-1" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}
