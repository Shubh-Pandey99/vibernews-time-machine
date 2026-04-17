import { NextRequest, NextResponse } from 'next/server';
import { fetchStoriesByDate } from '@/lib/hn-api';
import { isDateInRange } from '@/lib/date-utils';
import type { StoriesResponse, ApiError } from '@/types';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: NextRequest): Promise<NextResponse<StoriesResponse | ApiError>> {
  const date = request.nextUrl.searchParams.get('date');

  if (!date || !DATE_RE.test(date)) {
    return NextResponse.json({ error: 'Invalid date format. Expected YYYY-MM-DD.' }, { status: 400 });
  }

  if (!isDateInRange(date)) {
    return NextResponse.json(
      { error: 'Date out of range. Valid range: 2007-01-01 to today.' },
      { status: 400 }
    );
  }

  try {
    const stories = await fetchStoriesByDate(date);
    return NextResponse.json({ stories, date, totalFound: stories.length });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch stories from HN API.' }, { status: 502 });
  }
}
