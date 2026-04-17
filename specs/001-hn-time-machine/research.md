# Research: ViberNews Time Machine

**Phase**: 0 — Outline & Research  
**Branch**: `001-hn-time-machine`

---

## 1. HN Algolia API

### Decision
Use the [Algolia HN Search API](https://hn.algolia.com/api) directly — no API key required, public and free.

### Key Endpoints

| Endpoint | Purpose | Notes |
|----------|---------|-------|
| `GET https://hn.algolia.com/api/v1/search_by_date` | Fetch stories in a date window sorted by date | Use `numericFilters=created_at_i>{epoch_start},created_at_i<{epoch_end}` and `tags=story` |
| `GET https://hn.algolia.com/api/v1/items/{id}` | Fetch story with full recursive comment tree | Children nested inline; no pagination needed |

### Date Filtering Pattern

To fetch stories for a calendar date (UTC):
```
numericFilters=created_at_i>1498694400,created_at_i<1498780800
```
- Compute `epoch_start = Date.UTC(year, month-1, day) / 1000`
- Compute `epoch_end = epoch_start + 86400`
- Set `hitsPerPage=30`, `tags=story`
- Sort result client-side by `points DESC` (search_by_date returns chronological order)

### Search Response Shape
```json
{
  "hits": [{
    "objectID": "14667766",
    "title": "...",
    "url": "https://...",
    "author": "flukus",
    "points": 14,
    "num_comments": 2,
    "created_at": "2017-06-29T23:54:33Z",
    "created_at_i": 1498780473,
    "_tags": ["story", "author_flukus", "story_14667766"]
  }],
  "nbHits": 30,
  "page": 0,
  "hitsPerPage": 30
}
```

### Items Response Shape (with nested comments)
```json
{
  "id": 1,
  "type": "story",
  "title": "Y Combinator",
  "url": "http://ycombinator.com",
  "author": "pg",
  "points": 57,
  "created_at": "2006-10-09T18:21:51.000Z",
  "created_at_i": 1160418111,
  "children": [{
    "id": 15,
    "type": "comment",
    "author": "sama",
    "text": "...",
    "parent_id": 1,
    "story_id": 1,
    "created_at": "...",
    "children": [...]
  }]
}
```

### Rationale
The Algolia HN API is the official third-party search API for HN (maintained by Algolia, endorsed by YC). It does not require authentication, has no rate limits published for reasonable usage, and supports numeric filtering by Unix timestamp making date-range queries straightforward.

### Alternatives Considered
- **Official Firebase HN API** (`https://hacker-news.firebaseio.com/v0`): No date-range search; would require fetching thousands of items and filtering client-side. Rejected.
- **Scraping HN directly**: Terms of service risk, brittle. Rejected.

---

## 2. Next.js API Route Proxy

### Decision
Create thin Next.js API routes (`/api/stories` and `/api/items/[id]`) that forward requests to the HN Algolia API.

### Rationale
- Avoids CORS issues if Algolia ever restricts browser origins
- Provides a stable internal contract between UI and data (UI never imports Algolia URLs directly)
- Keeps API base URL in one server-side location

### Implementation Pattern
```typescript
// src/app/api/stories/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date'); // 'YYYY-MM-DD'
  // compute epoch range, call Algolia, sort by points, return JSON
}
```

### Alternatives Considered
- **Direct browser fetch to Algolia**: Simpler but CORS-fragile; couples UI to third-party URL. Rejected per spec guidance.

---

## 3. Component Library

### Decision
Use **shadcn/ui** with **Radix UI** primitives for the date picker and card components.

### Rationale
- shadcn/ui provides a `<Calendar>` and `<Popover>` combination that yields a polished date picker with built-in min/max date support (maps to FR-014).
- Components are copied into the repo (`src/components/ui/`) — no runtime dependency bloat (aligns with Principle I).
- Tailwind-native; no CSS-in-JS overhead.

### Alternatives Considered
- **react-datepicker**: Popular but adds CSS bundle weight and React-18 compatibility concerns. Rejected.
- **Custom date input**: Too much effort for a polished result. Rejected.

---

## 4. Date Utilities

### Decision
Use **date-fns** for date arithmetic and formatting.

### Rationale
- Tree-shakeable; only imported functions are bundled (aligns with Principle I).
- Provides `format`, `parseISO`, `fromUnixTime`, `getUnixTime`, `startOfDay`, `endOfDay` — all needed for epoch range computation and display.
- Actively maintained with TypeScript types built-in.

### Alternatives Considered
- **dayjs**: Lighter but plugin ecosystem needed for UTC handling. date-fns is already functional/tree-shakeable.
- **Native Intl API**: Verbose for multi-format display. date-fns is cleaner here.

---

## 5. Bookmark Persistence

### Decision
`useBookmarks` custom React hook backed exclusively by `localStorage`, conforming to the service-interface pattern required by Principle II.

### Implementation Pattern
```typescript
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  // load from localStorage on mount
  // write-through on every mutation
  // expose: add(date), remove(date), bookmarks, isBookmarked(date)
}
```

### Failure Handling
- Wrap all `localStorage` calls in try/catch
- On failure: surface a toast/warning, keep in-memory state intact, degrade gracefully (FR per edge cases section)

---

## 6. Recursive Comment Rendering

### Decision
Server-fetches the full item tree from `/api/items/[id]`; client renders it with a `<CommentNode>` recursive component with CSS `padding-left` indentation (cap at 8 levels to avoid extreme nesting).

### Rationale
The Algolia `/v1/items/{id}` endpoint returns the entire comment tree inline (depth-first). No additional fetches needed per comment.

---

## 7. Skeleton Loaders

### Decision
Implement skeleton components (`StoryCardSkeleton`, `CommentSkeleton`) using Tailwind's `animate-pulse` utility — no extra library.

### Rationale
- Zero additional dependencies (Principle I)
- Visually consistent with the rest of the Tailwind design

---

## 8. Notable Tech Dates (Constants)

Curated milestone dates for `src/constants/milestones.ts`:

| Label | Date |
|-------|------|
| Hacker News Launches | 2007-02-19 |
| iPhone Announced | 2007-01-09 |
| iPhone Launched | 2007-06-29 |
| Twitter Launches | 2006-07-15 |
| App Store Opens | 2008-07-10 |
| Bitcoin Whitepaper | 2008-10-31 |
| GitHub Launches | 2008-04-10 |
| Instagram Launches | 2010-10-06 |
| Raspberry Pi Released | 2012-02-29 |
| Docker Launches | 2013-03-20 |
| GitHub Acquired by Microsoft | 2018-06-04 |
| GPT-3 Released | 2020-06-11 |
| ChatGPT Released | 2022-11-30 |
| GPT-4 Released | 2023-03-14 |

---

## Resolved Clarifications

All Technical Context items fully resolved. No NEEDS CLARIFICATION items remain.
