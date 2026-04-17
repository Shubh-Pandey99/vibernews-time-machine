// ============================================================
// Algolia HN Search API raw shapes
// ============================================================

export interface AlgoliaHit {
  objectID: string;
  title: string;
  url?: string;
  author: string;
  points: number;
  num_comments: number;
  created_at: string;
  created_at_i: number;
  _tags: string[];
}

export interface AlgoliaSearchResponse {
  hits: AlgoliaHit[];
  nbHits: number;
  page: number;
  hitsPerPage: number;
  exhaustiveNbHits: boolean;
}

export interface AlgoliaItem {
  id: number;
  type: 'story' | 'comment' | 'poll' | 'pollopt' | 'job';
  title?: string;
  url?: string;
  author: string | null;
  text: string | null;
  points: number | null;
  parent_id: number | null;
  story_id: number;
  created_at: string;
  created_at_i: number;
  children: AlgoliaItem[];
  options: unknown[];
}

// ============================================================
// Domain models
// ============================================================

export interface Story {
  id: string;
  title: string;
  url: string | null;
  author: string;
  points: number;
  numComments: number;
  createdAt: string;
  createdAtUnix: number;
  domain: string | null;
}

export interface Comment {
  id: number;
  type: 'comment';
  author: string | null;
  text: string | null;
  createdAt: string;
  createdAtUnix: number;
  parentId: number | null;
  storyId: number;
  children: Comment[];
}

export interface StoryDetail {
  id: number;
  type: 'story';
  title: string;
  url: string | null;
  author: string;
  points: number | null;
  createdAt: string;
  createdAtUnix: number;
  children: Comment[];
}

export interface Bookmark {
  date: string; // YYYY-MM-DD
  savedAt: string; // ISO 8601
  label?: string;
}

export interface Milestone {
  id: string;
  label: string;
  date: string; // YYYY-MM-DD
  description?: string;
}

// ============================================================
// API response shapes (Next.js routes)
// ============================================================

export interface StoriesResponse {
  stories: Story[];
  date: string;
  totalFound: number;
}

export interface ItemResponse {
  item: StoryDetail;
}

export interface ApiError {
  error: string;
}
