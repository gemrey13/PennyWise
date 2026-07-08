import { Skeleton } from "@/components/ui/skeleton";

export default function LeaderboardLoading() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4">
      <Skeleton className="h-9 w-48" />

      {/* Podium skeleton */}
      <div className="flex items-end justify-center gap-4 py-8">
        <Skeleton className="h-48 w-28 rounded-lg sm:w-36" />
        <Skeleton className="h-56 w-28 rounded-lg sm:w-36" />
        <Skeleton className="h-40 w-28 rounded-lg sm:w-36" />
      </div>

      {/* Table skeleton */}
      <div className="rounded-md border">
        <div className="flex gap-4 border-b p-4">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex gap-4 border-b p-4 last:border-b-0">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
