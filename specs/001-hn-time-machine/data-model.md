# Data Model: ViberNews Time Machine

**Phase**: 1 — Design & Contracts  
**Branch**: `001-hn-time-machine`

---

## Entities

### Story

Represents a Hacker News submission returned by the Algolia search API.

| Field | Type | Source | Notes |
|-------|------|--------|-------|
| `id` | `string` | `objectID` | Algolia object ID (same as HN item ID) |
| `title` | `string` | `title` | Story headline |
| `url` | `string \| null` | `url` | External link; null for Ask HN / Show HN |
| `author` | `string` | `author` | HN username |
| `points` | `number` | `points` | Current vote tally |
| `numComments` | `number` | `num_comments` | Current comment count |
| `createdAt` | `string` | `created_at` | ISO 8601 timestamp |
| `createdAtUnix` | `number` | `created_at_i` | Unix epoch seconds |
| `domain` | `string \| null` | derived | Hostname extracted from `url`; null for text posts |

**Derived Field**: `domain` is computed by parsing `url` with `new URL()` and extracting `hostname`. Falls back to `null` for internal HN posts.

**Validation Rules**:
- `points` ≥ 0
- `createdAtUnix` must be within valid HN range (≥ 1160000000 / 2006-10-04)

---

### Comment

Represents a single node in the threaded comment tree. Returned recursively from `/v1/items/{id}`.

| Field | Type | Source | Notes |
|-------|------|--------|-------|
| `id` | `number` | `id` | HN item ID |
| `author` | `string \| null` | `author` | Null if user deleted |
| `text` | `string \| null` | `text` | HTML string; null for deleted comments |
| `createdAt` | `string` | `created_at` | ISO 8601 timestamp |
| `createdAtUnix` | `number` | `created_at_i` | Unix epoch seconds |
| `parentId` | `number \| null` | `parent_id` | Parent item ID |
| `storyId` | `number` | `story_id` | Root story ID |
| `children` | `Comment[]` | `children` | Recursive child comments |
| `type` | `'comment'` | `type` | Discriminant |

**Validation Rules**:
- A comment with `text === null` and `author === null` is a deleted comment; render as "[deleted]"
- Children depth is capped at 8 levels in the UI (deeper nodes rendered collapsed)

---

### StoryDetail

Extends `Comment`-tree root for a full story item as returned by `/v1/items/{id}`.

| Field | Type | Source | Notes |
|-------|------|--------|-------|
| `id` | `number` | `id` | HN item ID |
| `type` | `'story'` | `type` | Discriminant |
| `title` | `string` | `title` | Story headline |
| `url` | `string \| null` | `url` | External link |
| `author` | `string` | `author` | HN username |
| `points` | `number \| null` | `points` | Current vote tally |
| `createdAt` | `string` | `created_at` | ISO 8601 timestamp |
| `createdAtUnix` | `number` | `created_at_i` | Unix epoch seconds |
| `children` | `Comment[]` | `children` | Top-level comments |

---

### Bookmark

A user-saved date stored in localStorage.

| Field | Type | Notes |
|-------|------|-------|
| `date` | `string` | ISO date `YYYY-MM-DD` — used as unique key |
| `savedAt` | `string` | ISO 8601 timestamp when bookmark was created |
| `label` | `string \| undefined` | Optional custom label (reserved for future use; not in v1 UI) |

**Storage**: Array of `Bookmark` objects serialised as JSON in `localStorage` under key `hn-time-machine-bookmarks`.

**Validation Rules**:
- `date` must match `/^\d{4}-\d{2}-\d{2}$/`
- `date` must be within valid HN range (2007-01-01 to today)
- Duplicates are rejected on add (deduplicated by `date` key)

---

### Milestone

A predefined notable tech history date. Defined statically in `src/constants/milestones.ts`.

| Field | Type | Notes |
|-------|------|-------|
| `id` | `string` | URL-safe kebab-case identifier |
| `label` | `string` | Human-readable button label (e.g., "ChatGPT Released") |
| `date` | `string` | ISO date `YYYY-MM-DD` |
| `description` | `string \| undefined` | Optional tooltip or sub-label |

---

## API Response Shapes

### SearchResponse (Algolia `/v1/search_by_date`)

```typescript
interface AlgoliaSearchResponse {
  hits: AlgoliaHit[];
  nbHits: number;
  page: number;
  hitsPerPage: number;
  exhaustiveNbHits: boolean;
}

interface AlgoliaHit {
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
```

### AlgoliaItem (`/v1/items/{id}`)

```typescript
interface AlgoliaItem {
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
```

---

## State Transitions

### Date Selection Flow

```
[No Date] → [Date Selected] → [Loading Stories] → [Stories Displayed]
                                                 ↘ [Error State] → [Retry]
```

### Story Detail Flow

```
[Stories Displayed] → [Story Clicked] → [Loading Comments] → [Comments Displayed]
                                                            ↘ [Error State] → [Retry]
[Comments Displayed] → [Back Button] → [Stories Displayed (same date)]
```

### Bookmark Flow

```
[Date Active] → [Bookmark Added] → [Appears in Sidebar]
[Sidebar Item] → [Remove Clicked] → [Removed from Sidebar + localStorage]
[Sidebar Item] → [Item Clicked] → [Date Selected] → [Loading Stories]
```
