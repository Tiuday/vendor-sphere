interface SkeletonProps {
  className?: string;
  rounded?: string;
}

export function Skeleton({ className = '', rounded = 'rounded-xl' }: SkeletonProps) {
  return (
    <div className={`animate-pulse bg-gradient-to-r from-[#F5EDE6] via-[#FFF4EC] to-[#F5EDE6] bg-[length:200%_100%] ${rounded} ${className}`}
      style={{ animation: 'shimmer 1.5s ease-in-out infinite', backgroundSize: '200% 100%' }}
    />
  );
}

export function VendorCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card border border-[rgba(255,107,0,0.08)]">
      <Skeleton className="h-32 w-full mb-4" rounded="rounded-xl" />
      <Skeleton className="h-5 w-3/4 mb-2" rounded="rounded-lg" />
      <Skeleton className="h-4 w-1/2 mb-3" rounded="rounded-lg" />
      <div className="flex gap-2 mb-3">
        <Skeleton className="h-6 w-16" rounded="rounded-full" />
        <Skeleton className="h-6 w-20" rounded="rounded-full" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-9 flex-1" rounded="rounded-xl" />
        <Skeleton className="h-9 flex-1" rounded="rounded-xl" />
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <Skeleton className="h-48 w-full" rounded="rounded-none" />
      <div className="p-4">
        <Skeleton className="h-4 w-3/4 mb-2" rounded="rounded-lg" />
        <Skeleton className="h-3 w-1/2 mb-3" rounded="rounded-lg" />
        <Skeleton className="h-6 w-1/3 mb-3" rounded="rounded-lg" />
        <Skeleton className="h-9 w-full" rounded="rounded-xl" />
      </div>
    </div>
  );
}
