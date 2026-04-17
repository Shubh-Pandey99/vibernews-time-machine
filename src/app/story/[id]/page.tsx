'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink, ArrowUp, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CommentThread } from '@/components/CommentThread';
import { formatDisplayDate, formatRelativeTime } from '@/lib/date-utils';
import type { StoryDetail } from '@/types';

export default function StoryPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const date = searchParams.get('date') ?? '';

  const [item, setItem] = useState<StoryDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItem = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/items/${params.id}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Failed to load story.');
      } else {
        setItem(data.item);
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchItem();
  }, [fetchItem]);

  function handleBack() {
    router.push(date ? `/?date=${date}` : '/');
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6">
      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={handleBack} className="mb-4 -ml-2 gap-1">
        <ArrowLeft className="h-4 w-4" />
        {date ? `Back to ${formatDisplayDate(date)}` : 'Back'}
      </Button>

      {/* Story header skeleton */}
      {isLoading && !item && (
        <div className="mb-6 space-y-3">
          <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
          <div className="flex gap-3">
            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          </div>
        </div>
      )}

      {/* Story header */}
      {item && (
        <header className="mb-6 space-y-2">
          <div className="flex flex-wrap items-start gap-2">
            <h1 className="text-xl font-bold leading-snug sm:text-2xl">{item.title}</h1>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 shrink-0 text-muted-foreground hover:text-primary"
                aria-label="Open story link"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-xs text-muted-foreground hover:underline"
            >
              {item.url}
            </a>
          )}
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {item.points !== null && (
              <span className="flex items-center gap-1">
                <ArrowUp className="h-3 w-3" />
                {item.points} points
              </span>
            )}
            <span>by {item.author}</span>
            <span>{formatRelativeTime(item.createdAt)}</span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {item.children.length} top-level comments
            </span>
            {date && (
              <Badge variant="secondary" className="text-xs">
                {formatDisplayDate(date)}
              </Badge>
            )}
          </div>
        </header>
      )}

      {/* Comments */}
      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Comments
        </h2>
        <CommentThread
          comments={item?.children ?? null}
          isLoading={isLoading}
          error={error}
          onRetry={fetchItem}
        />
      </section>
    </div>
  );
}
