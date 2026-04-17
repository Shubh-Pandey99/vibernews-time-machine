# API Route Contracts: ViberNews Time Machine

**Phase**: 1 — Design & Contracts  
**Branch**: `001-hn-time-machine`

These are the internal Next.js API routes. The UI never calls the HN Algolia API directly.

---

## GET /api/stories

Fetches the top 30 stories posted on a given calendar date, sorted by points descending.

### Request

| Parameter | Location | Type | Required | Notes |
|-----------|----------|------|----------|-------|
| `date` | Query string | `string` | ✅ | ISO date `YYYY-MM-DD`, e.g. `2022-11-30` |

**Example**:
```
GET /api/stories?date=2022-11-30
```

### Success Response — `200 OK`

```typescript
interface StoriesResponse {
  stories: Story[];
  date: string;        // echoed back: 'YYYY-MM-DD'
  totalFound: number;  // nbHits from Algolia (may be less than 30)
}

interface Story {
  id: string;
  title: string;
  url: string | null;
  author: string;
  points: number;
  numComments: number;
  createdAt: string;   // ISO 8601
  createdAtUnix: number;
  domain: string | null;
}
```

**Example body**:
```json
{
  "stories": [
    {
      "id": "33767012",
      "title": "ChatGPT: Optimizing Language Models for Dialogue",
      "url": "https://openai.com/blog/chatgpt",
      "author": "davidbarker",
      "points": 2847,
      "numComments": 1024,
      "createdAt": "2022-11-30T17:00:00Z",
      "createdAtUnix": 1669827600,
      "domain": "openai.com"
    }
  ],
  "date": "2022-11-30",
  "totalFound": 28
}
```

### Error Responses

| Status | Body | Condition |
|--------|------|-----------|
| `400 Bad Request` | `{ "error": "Invalid date format. Expected YYYY-MM-DD." }` | `date` missing or malformed |
| `400 Bad Request` | `{ "error": "Date out of range. Valid range: 2007-01-01 to today." }` | Date before 2007 or in the future |
| `502 Bad Gateway` | `{ "error": "Failed to fetch stories from HN API." }` | Algolia request fails |

---

## GET /api/items/[id]

Fetches a single HN story with its full nested comment tree.

### Request

| Parameter | Location | Type | Required | Notes |
|-----------|----------|------|----------|-------|
| `id` | Path segment | `string` | ✅ | Numeric HN item ID, e.g. `33767012` |

**Example**:
```
GET /api/items/33767012
```

### Success Response — `200 OK`

```typescript
interface ItemResponse {
  item: StoryDetail;
}

interface StoryDetail {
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

interface Comment {
  id: number;
  type: 'comment';
  author: string | null;
  text: string | null;      // HTML string; null = deleted
  createdAt: string;
  createdAtUnix: number;
  parentId: number | null;
  storyId: number;
  children: Comment[];      // recursive
}
```

**Example body**:
```json
{
  "item": {
    "id": 33767012,
    "type": "story",
    "title": "ChatGPT: Optimizing Language Models for Dialogue",
    "url": "https://openai.com/blog/chatgpt",
    "author": "davidbarker",
    "points": 2847,
    "createdAt": "2022-11-30T17:00:00Z",
    "createdAtUnix": 1669827600,
    "children": [
      {
        "id": 33767100,
        "type": "comment",
        "author": "pg",
        "text": "<p>This is a big deal.</p>",
        "createdAt": "2022-11-30T17:10:00Z",
        "createdAtUnix": 1669828200,
        "parentId": 33767012,
        "storyId": 33767012,
        "children": []
      }
    ]
  }
}
```

### Error Responses

| Status | Body | Condition |
|--------|------|-----------|
| `400 Bad Request` | `{ "error": "Invalid item ID." }` | ID is not a positive integer |
| `404 Not Found` | `{ "error": "Item not found." }` | Algolia returns no item for the ID |
| `502 Bad Gateway` | `{ "error": "Failed to fetch item from HN API." }` | Algolia request fails |

---

## Internal Contract Notes

- All dates in request/response use ISO 8601 or `YYYY-MM-DD`; Unix timestamps in seconds.
- `Comment.text` is raw HTML from HN; the UI must sanitise before rendering (use `dangerouslySetInnerHTML` with DOMPurify or strip tags server-side).
- `Story.domain` is computed server-side in the API route; the UI does not parse URLs.
- Response bodies always include an `error` field on failure and never on success.
