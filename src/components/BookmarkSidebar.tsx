'use client';

import { Bookmark, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatDisplayDate } from '@/lib/date-utils';
import type { Bookmark as BookmarkType } from '@/types';

interface BookmarkSidebarProps {
  bookmarks: BookmarkType[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onRemove: (date: string) => void;
}

export function BookmarkSidebar({
  bookmarks,
  selectedDate,
  onSelectDate,
  onRemove,
}: BookmarkSidebarProps) {
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <Bookmark className="h-4 w-4" />
          Bookmarks
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        {bookmarks.length === 0 ? (
          <p className="text-xs text-muted-foreground">No bookmarks saved yet.</p>
        ) : (
          <ul className="space-y-1">
            {bookmarks.map((bm) => (
              <li key={bm.date} className="flex items-center gap-1">
                <button
                  onClick={() => onSelectDate(bm.date)}
                  className={`flex-1 truncate rounded px-2 py-1 text-left text-xs hover:bg-accent ${
                    selectedDate === bm.date ? 'bg-accent font-medium' : ''
                  }`}
                >
                  {formatDisplayDate(bm.date)}
                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => onRemove(bm.date)}
                  aria-label={`Remove bookmark for ${bm.date}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
