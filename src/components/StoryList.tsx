'use client';

import { StoryCard } from '@/components/StoryCard';
import { StoryCardSkeleton } from '@/components/StoryCardSkeleton';
import { ErrorMessage } from '@/components/ErrorMessage';
import type { Story } from '@/types';

interface StoryListProps {
  stories: Story[] | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  selectedDate: string;
}

export function StoryList({ stories, isLoading, error, onRetry, selectedDate }: StoryListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 15 }).map((_, i) => (
          <StoryCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (stories === null) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
        <p className="text-sm">Select a date above to explore HN history.</p>
      </div>
    );
  }

  if (stories.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
        <p className="text-sm">No stories found for this date yet. Try an earlier date.</p>
      </div>
    );
  }

  return (
    <ol className="space-y-2">
      {stories.map((story, index) => (
        <li key={story.id}>
          <StoryCard story={story} rank={index + 1} selectedDate={selectedDate} />
        </li>
      ))}
    </ol>
  );
}
