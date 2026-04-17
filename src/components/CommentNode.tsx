'use client';

import { useState } from 'react';
import DOMPurify from 'dompurify';
import { formatRelativeTime } from '@/lib/date-utils';
import type { Comment } from '@/types';

interface CommentNodeProps {
  comment: Comment;
  depth: number;
}

const INDENT_PX = 16;
const MAX_DEPTH = 8;

export function CommentNode({ comment, depth }: CommentNodeProps) {
  const [collapsed, setCollapsed] = useState(false);
  const isDeleted = !comment.author && !comment.text;
  const effectiveDepth = Math.min(depth, MAX_DEPTH);
  const paddingLeft = effectiveDepth * INDENT_PX;

  return (
    <div style={{ paddingLeft: `${paddingLeft}px` }} className="border-l border-border/40 pl-3">
      {/* Comment header */}
      <div className="flex items-baseline gap-2 text-xs text-muted-foreground">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="font-medium text-foreground hover:underline"
          aria-label={collapsed ? 'Expand comment' : 'Collapse comment'}
        >
          {isDeleted ? '[deleted]' : comment.author}
        </button>
        {!isDeleted && <span>{formatRelativeTime(comment.createdAt)}</span>}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="text-muted-foreground/60 hover:text-muted-foreground"
        >
          {collapsed ? '[+]' : '[–]'}
        </button>
      </div>

      {/* Comment body */}
      {!collapsed && (
        <>
          {isDeleted ? (
            <p className="mt-1 text-sm italic text-muted-foreground">[deleted]</p>
          ) : comment.text ? (
            <div
              className="prose prose-sm mt-1 max-w-none text-sm [&_a]:text-primary [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-muted [&_pre]:p-2 [&_pre]:text-xs"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.text) }}
            />
          ) : null}

          {/* Replies */}
          {comment.children.length > 0 && (
            <div className="mt-2 space-y-3">
              {comment.children.map((child) => (
                <CommentNode key={child.id} comment={child} depth={depth + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
