import { NextRequest, NextResponse } from 'next/server';
import { fetchItem } from '@/lib/hn-api';
import type { ItemResponse, ApiError } from '@/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ItemResponse | ApiError>> {
  const { id } = await params;

  if (!id || !/^\d+$/.test(id) || parseInt(id, 10) <= 0) {
    return NextResponse.json({ error: 'Invalid item ID.' }, { status: 400 });
  }

  try {
    const item = await fetchItem(id);
    if (!item) {
      return NextResponse.json({ error: 'Item not found.' }, { status: 404 });
    }
    return NextResponse.json({ item });
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.includes('404')) {
      return NextResponse.json({ error: 'Item not found.' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to fetch item from HN API.' }, { status: 502 });
  }
}
