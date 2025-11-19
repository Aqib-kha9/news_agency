import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  className?: string;
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ className, count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "bg-gradient-to-r from-muted via-muted to-muted-foreground/10 rounded-lg animate-shimmer bg-[length:1000px_100%]",
            className
          )}
        />
      ))}
    </>
  );
};

export const ArticleCardSkeleton: React.FC = () => (
  <div className="flex flex-col gap-4 p-4 rounded-lg border border-border/50">
    <SkeletonLoader className="h-48 w-full rounded-md" />
    <SkeletonLoader className="h-4 w-3/4" />
    <SkeletonLoader className="h-4 w-full" />
    <SkeletonLoader className="h-3 w-1/2" />
  </div>
);

export const HeroSkeleton: React.FC = () => (
  <div className="space-y-6">
    <SkeletonLoader className="h-96 w-full rounded-lg" />
    <div className="space-y-2 p-4">
      <SkeletonLoader className="h-6 w-3/4" />
      <SkeletonLoader className="h-4 w-full" />
      <SkeletonLoader className="h-4 w-2/3" />
    </div>
  </div>
);
