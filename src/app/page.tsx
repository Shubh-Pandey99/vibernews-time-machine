'use client';

import { useState, useEffect, useCallback } from 'react';
import { Star } from 'lucide-react';
import { DateNavigator } from '@/components/DateNavigator';
import { StoryList } from '@/components/StoryList';
import { RankingDisclaimer } from '@/components/RankingDisclaimer';
import { BookmarkSidebar } from '@/components/BookmarkSidebar';
import { Button } from '@/components/ui/button';
import { useBookmarks } from '@/hooks/useBookmarks';
import { getRandomDate, formatDisplayDate } from '@/lib/date-utils';
import { MILESTONES } from '@/constants/milestones';
import type { Story } from '@/types';

export default function HomePage() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [stories, setStories] = useState<Story[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { bookmarks, isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  const fetchStories = useCallback(async (date: string) => {
    setIsLoading(true);
    setError(null);
    setStories(null);
    try {
      const res = await fetch(`/api/stories?date=${date}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Failed to load stories.');
      } else {
        setStories(data.stories);
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate) {
      fetchStories(selectedDate);
    }
  }, [selectedDate, fetchStories]);

  function handleDateChange(date: string) {
    setSelectedDate(date);
  }

  function handleRandomDay() {
    setSelectedDate(getRandomDate());
  }

  function handleRetry() {
    if (selectedDate) fetchStories(selectedDate);
  }

  function handleBookmarkToggle() {
    if (!selectedDate) return;
    if (isBookmarked(selectedDate)) {
      removeBookmark(selectedDate);
    } else {
      addBookmark(selectedDate);
    }
  }

  const bookmarked = selectedDate ? isBookmarked(selectedDate) : false;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          ViberNews Time Machine
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Explore what was trending on Hacker News on any date since 2007.
        </p>
      </header>

      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        {/* Main content */}
        <div className="min-w-0 flex-1 space-y-4">
          {/* Date navigation */}
          <DateNavigator
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            onRandomDay={handleRandomDay}
            milestones={MILESTONES}
          />

          {/* Bookmark + disclaimer row */}
          {selectedDate && (
            <div className="flex items-center gap-3">
              <Button
                variant={bookmarked ? 'default' : 'outline'}
                size="sm"
                onClick={handleBookmarkToggle}
                className="gap-1.5"
              >
                <Star className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                {bookmarked ? 'Bookmarked' : 'Bookmark this date'}
              </Button>
              <RankingDisclaimer />
            </div>
          )}

          {/* Stories */}
          <StoryList
            stories={stories}
            isLoading={isLoading}
            error={error}
            onRetry={handleRetry}
            selectedDate={selectedDate}
          />
        </div>

        {/* Sidebar — hidden on mobile */}
        <aside className="hidden w-56 shrink-0 md:block">
          <BookmarkSidebar
            bookmarks={bookmarks}
            selectedDate={selectedDate}
            onSelectDate={handleDateChange}
            onRemove={removeBookmark}
          />
        </aside>
      </div>
    </div>
  );
}
