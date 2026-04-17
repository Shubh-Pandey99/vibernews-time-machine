'use client';

import { ExternalLink, MessageSquare, ArrowUp, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatRelativeTime } from '@/lib/date-utils';
import type { Story } from '@/types';
import Link from 'next/link';

interface StoryCardProps {
  story: Story;
  rank: number;
  selectedDate: string;
}

export function StoryCard({ story, rank, selectedDate }: StoryCardProps) {
  return (
    <Card className="group hover:shadow-md transition-shadow duration-150">
      <CardContent className="flex gap-3 p-3 sm:p-4">
        {/* Rank */}
        <span className="mt-0.5 w-6 shrink-0 text-right text-sm font-medium text-muted-foreground">
          {rank}.
        </span>

        {/* Content */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-start gap-x-2 gap-y-1">
            <Link
              href={`/story/${story.id}?date=${selectedDate}`}
              className="font-medium leading-snug text-foreground hover:text-primary hover:underline"
            >
              {story.title}
            </Link>
            {story.url && (
              <a
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-muted-foreground hover:text-primary"
                aria-label={`Open ${story.title} in new tab`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {story.domain && (
              <span className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                <Badge variant="secondary" className="px-1.5 py-0 text-xs font-normal">
                  {story.domain}
                </Badge>
              </span>
            )}
            <span className="flex items-center gap-1">
              <ArrowUp className="h-3 w-3" />
              {story.points} pts
            </span>
            <span>by {story.author}</span>
            <span>{formatRelativeTime(story.createdAt)}</span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {story.numComments} comments
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
