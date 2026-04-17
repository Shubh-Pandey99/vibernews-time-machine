'use client';

import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

export default function StoryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
      <h2 className="text-xl font-semibold">Could not load this story</h2>
      <p className="text-sm text-muted-foreground">
        The story may have been deleted or there was a network error.
      </p>
      <div className="flex gap-2">
        <button onClick={reset} className={buttonVariants({ variant: 'outline' })}>
          Try again
        </button>
        <Link href="/" className={cn(buttonVariants({ variant: 'ghost' }), 'gap-1')}>
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
