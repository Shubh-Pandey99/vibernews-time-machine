import { format, parseISO, fromUnixTime } from 'date-fns';

const HN_START = new Date('2007-01-01T00:00:00Z');

export function dateToEpochRange(date: string): { start: number; end: number } {
  const [year, month, day] = date.split('-').map(Number);
  const start = Date.UTC(year, month - 1, day) / 1000;
  return { start, end: start + 86400 };
}

export function getRandomDate(): string {
  const startMs = HN_START.getTime();
  const endMs = Date.now();
  const randomMs = startMs + Math.random() * (endMs - startMs);
  return format(new Date(randomMs), 'yyyy-MM-dd');
}

export function formatDisplayDate(date: string): string {
  return format(parseISO(date), 'MMMM d, yyyy');
}

export function formatRelativeTime(isoOrUnix: string | number): string {
  const d = typeof isoOrUnix === 'number' ? fromUnixTime(isoOrUnix) : parseISO(isoOrUnix);
  const diffMs = Date.now() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  if (diffSecs < 60) return `${diffSecs}s ago`;
  const diffMins = Math.floor(diffSecs / 60);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 365) return `${diffDays}d ago`;
  return format(d, 'MMM d, yyyy');
}

export function isDateInRange(date: string): boolean {
  const d = parseISO(date);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return d >= HN_START && d <= today;
}
