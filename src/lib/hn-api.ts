import type {
  AlgoliaSearchResponse,
  AlgoliaItem,
  Story,
  Comment,
  StoryDetail,
} from '@/types';
import { dateToEpochRange } from '@/lib/date-utils';

const BASE_URL = process.env.ALGOLIA_HN_BASE_URL ?? 'https://hn.algolia.com/api/v1';

function extractDomain(url: string | undefined | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function mapAlgoliaItem(item: AlgoliaItem): Comment | StoryDetail {
  if (item.type === 'story') {
    return {
      id: item.id,
      type: 'story',
      title: item.title ?? '',
      url: item.url ?? null,
      author: item.author ?? '',
      points: item.points,
      createdAt: item.created_at,
      createdAtUnix: item.created_at_i,
      children: item.children.map((c) => mapAlgoliaItem(c) as Comment),
    } satisfies StoryDetail;
  }
  return {
    id: item.id,
    type: 'comment',
    author: item.author,
    text: item.text,
    createdAt: item.created_at,
    createdAtUnix: item.created_at_i,
    parentId: item.parent_id,
    storyId: item.story_id,
    children: item.children.map((c) => mapAlgoliaItem(c) as Comment),
  } satisfies Comment;
}

export async function fetchStoriesByDate(date: string): Promise<Story[]> {
  const { start, end } = dateToEpochRange(date);
  const params = new URLSearchParams({
    tags: 'story',
    numericFilters: `created_at_i>${start},created_at_i<${end}`,
    hitsPerPage: '30',
  });
  const res = await fetch(`${BASE_URL}/search_by_date?${params}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Algolia responded with ${res.status}`);
  const data: AlgoliaSearchResponse = await res.json();
  const stories: Story[] = data.hits.map((hit) => ({
    id: hit.objectID,
    title: hit.title,
    url: hit.url ?? null,
    author: hit.author,
    points: hit.points ?? 0,
    numComments: hit.num_comments ?? 0,
    createdAt: hit.created_at,
    createdAtUnix: hit.created_at_i,
    domain: extractDomain(hit.url),
  }));
  return stories.sort((a, b) => b.points - a.points);
}

export async function fetchItem(id: string): Promise<StoryDetail> {
  const res = await fetch(`${BASE_URL}/items/${id}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Algolia responded with ${res.status}`);
  const data: AlgoliaItem = await res.json();
  return mapAlgoliaItem(data) as StoryDetail;
}
