'use client';

import { useState, useEffect } from 'react';
import type { Bookmark } from '@/types';

const STORAGE_KEY = 'hn-time-machine-bookmarks';

function readFromStorage(): Bookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Bookmark[];
  } catch {
    return [];
  }
}

function writeToStorage(bookmarks: Bookmark[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch (err) {
    console.warn('[useBookmarks] localStorage write failed:', err);
    throw err;
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    setBookmarks(readFromStorage());
  }, []);

  function isBookmarked(date: string): boolean {
    return bookmarks.some((b) => b.date === date);
  }

  function addBookmark(date: string): void {
    if (isBookmarked(date)) return;
    const next: Bookmark[] = [
      ...bookmarks,
      { date, savedAt: new Date().toISOString() },
    ];
    try {
      writeToStorage(next);
      setBookmarks(next);
    } catch {
      // storage failure — state unchanged; caller should surface warning
    }
  }

  function removeBookmark(date: string): void {
    const next = bookmarks.filter((b) => b.date !== date);
    try {
      writeToStorage(next);
      setBookmarks(next);
    } catch {
      // storage failure — state unchanged
    }
  }

  return { bookmarks, isBookmarked, addBookmark, removeBookmark };
}
