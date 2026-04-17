'use client';

import { CommentNode } from '@/components/CommentNode';
import { CommentSkeleton } from '@/components/CommentSkeleton';
import { ErrorMessage } from '@/components/ErrorMessage';
import type { Comment } from '@/types';

interface CommentThreadProps {
  comments: Comment[] | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function CommentThread({ comments, isLoading, error, onRetry }: CommentThreadProps) {
  if (isLoading) {
    return <CommentSkeleton />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!comments || comments.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">No comments yet.</p>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentNode key={comment.id} comment={comment} depth={0} />
      ))}
    </div>
  );
}
