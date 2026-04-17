export function CommentSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 16, 32, 16, 48].map((indent, i) => (
        <div key={i} style={{ paddingLeft: `${indent}px` }} className="space-y-1.5">
          <div className="flex gap-2">
            <div className="h-3 w-20 animate-pulse rounded bg-muted" />
            <div className="h-3 w-12 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-3 w-full animate-pulse rounded bg-muted" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}
