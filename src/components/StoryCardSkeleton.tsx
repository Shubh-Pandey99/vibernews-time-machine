import { Card, CardContent } from '@/components/ui/card';

export function StoryCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex gap-3 p-3 sm:p-4">
        {/* Rank placeholder */}
        <div className="mt-1 h-4 w-5 shrink-0 animate-pulse rounded bg-muted" />

        {/* Content placeholder */}
        <div className="flex-1 space-y-2">
          {/* Title line */}
          <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          {/* Subtitle / meta line */}
          <div className="flex gap-2">
            <div className="h-3 w-16 animate-pulse rounded bg-muted" />
            <div className="h-3 w-12 animate-pulse rounded bg-muted" />
            <div className="h-3 w-20 animate-pulse rounded bg-muted" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
