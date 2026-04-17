# Tasks: ViberNews Time Machine

**Input**: Design documents from `/specs/001-hn-time-machine/`  
**Branch**: `001-hn-time-machine`  
**Prerequisites**: plan.md ✅ spec.md ✅ research.md ✅ data-model.md ✅ contracts/ ✅ quickstart.md ✅

**Tests**: Not requested in spec — no test tasks included.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story this task belongs to (US1–US4 map to P1–P4 in spec.md)
- Exact file paths included in all task descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Bootstrap the Next.js project with all tooling configured.

- [ ] T001 Bootstrap Next.js 14+ project with `create-next-app` — TypeScript strict, Tailwind CSS, ESLint, App Router, `src/` directory, import alias `@/*` at repository root
- [ ] T002 Install additional runtime dependencies: `date-fns` (date arithmetic) and `dompurify @types/dompurify` (comment HTML sanitisation) via npm
- [ ] T003 [P] Initialise shadcn/ui with `npx shadcn@latest init` (Default style, Slate base colour, CSS variables enabled) then add components: `button card calendar popover badge separator toast`
- [ ] T004 [P] Configure Prettier — create `.prettierrc` (semi, singleQuote, trailingComma es5, printWidth 100), install `eslint-config-prettier`, add `"prettier"` to `.eslintrc.json` extends array

**Checkpoint**: `npm run dev` starts without errors; shadcn/ui components importable; Prettier formats on save.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, constants, utilities, and layout shell that every user story depends on. **No user story work can begin until this phase is complete.**

- [ ] T005 Define all shared TypeScript interfaces in `src/types/index.ts` — `Story`, `StoryDetail`, `Comment`, `Bookmark`, `Milestone`, `AlgoliaHit`, `AlgoliaSearchResponse`, `AlgoliaItem`, `StoriesResponse`, `ItemResponse`, `ApiError` as specified in `specs/001-hn-time-machine/data-model.md` and `specs/001-hn-time-machine/contracts/api-routes.md`
- [ ] T006 [P] Create milestones constants in `src/constants/milestones.ts` — export `MILESTONES: Milestone[]` array with all 14 notable tech dates from `specs/001-hn-time-machine/research.md` (id, label, date YYYY-MM-DD, description)
- [ ] T007 [P] Implement date utility helpers in `src/lib/date-utils.ts` — `dateToEpochRange(date: string): { start: number; end: number }`, `getRandomDate(): string` (random YYYY-MM-DD between 2007-01-01 and today), `formatDisplayDate(date: string): string` (human-readable), `isDateInRange(date: string): boolean`
- [ ] T008 Implement server-side HN Algolia fetch helpers in `src/lib/hn-api.ts` — `fetchStoriesByDate(date: string): Promise<Story[]>` (calls Algolia `/v1/search_by_date` with epoch range, `tags=story`, `hitsPerPage=30`, sorts by points DESC, maps `AlgoliaHit` → `Story` including domain extraction) and `fetchItem(id: string): Promise<StoryDetail>` (calls Algolia `/v1/items/{id}`, maps `AlgoliaItem` → `StoryDetail` with recursive `Comment` tree); use `process.env.ALGOLIA_HN_BASE_URL ?? 'https://hn.algolia.com/api/v1'`
- [ ] T009 Create root layout in `src/app/layout.tsx` — HTML shell with `<html lang="en">`, Tailwind font classes, global `<body>` wrapper, Next.js metadata export (`title: 'ViberNews Time Machine'`, description); import `globals.css`; responsive flex layout that accommodates a sidebar at ≥768px
- [ ] T010 [P] Create reusable `ErrorMessage` component in `src/components/ErrorMessage.tsx` — accepts `message: string`, `onRetry?: () => void`; renders styled error card with optional Retry button using shadcn/ui `Button`
- [ ] T011 [P] Create `RankingDisclaimer` component in `src/components/RankingDisclaimer.tsx` — renders non-intrusive info banner: "Stories are ranked by current point values, not historical rankings." using shadcn/ui `Badge` or styled `div`

**Checkpoint**: `npx tsc --noEmit` passes with zero errors; all imports resolve.

---

## Phase 3: User Story 1 — Browse Stories by Date (Priority: P1) 🎯 MVP

**Goal**: User selects a date → top 30 stories for that day appear with full metadata. Includes skeleton loading and error/retry states.

**Independent Test**: Select 2022-11-30 in the date picker → 30 story cards appear each showing title, points, author, relative time, comment count, and domain. Select a date before 2007 → date picker blocks it. Kill network → error card with Retry button appears.

### Implementation

- [ ] T012 [US1] Implement `GET /api/stories` route in `src/app/api/stories/route.ts` — parse `?date=YYYY-MM-DD`, validate format and range (2007-01-01 to today, return 400 on violation), call `fetchStoriesByDate` from `src/lib/hn-api.ts`, return `StoriesResponse` JSON; on Algolia failure return 502 `{ "error": "..." }` as specified in `specs/001-hn-time-machine/contracts/api-routes.md`
- [ ] T013 [P] [US1] Create `StoryCard` component in `src/components/StoryCard.tsx` — accepts `story: Story`; renders shadcn/ui `Card` showing: title (link to external URL, opens in new tab), domain badge, points, author, formatted time (relative via date-fns `formatDistanceToNow`), comment count; handles `url === null` gracefully (no link)
- [ ] T014 [P] [US1] Create `StoryCardSkeleton` component in `src/components/StoryCardSkeleton.tsx` — mirrors `StoryCard` layout using Tailwind `animate-pulse` and `bg-muted` rounded blocks; no additional libraries
- [ ] T015 [US1] Create `StoryList` component in `src/components/StoryList.tsx` — accepts `stories: Story[] | null`, `isLoading: boolean`, `error: string | null`, `onRetry: () => void`; renders 30× `StoryCardSkeleton` while loading; renders `ErrorMessage` with retry on error; renders "No stories found for this date yet. Try an earlier date." when `stories` is empty array; renders numbered list of `StoryCard` items when data present
- [ ] T016 [US1] Create `DateNavigator` component in `src/components/DateNavigator.tsx` — renders shadcn/ui `Popover` + `Calendar` date picker constrained to 2007-01-01 – today (`disabled` prop); displays selected date in trigger button; calls `onDateChange: (date: string) => void` callback on selection; placeholder "Select a date" when no date selected (Random Day button and milestone presets are stubs to be filled in Phase 4)
- [ ] T017 [US1] Build home page in `src/app/page.tsx` — client component; state: `selectedDate`, `stories`, `isLoading`, `error`; `useEffect` on `selectedDate` calls `fetch('/api/stories?date=...')` and updates state; renders `DateNavigator`, `RankingDisclaimer`, `StoryList` with loading/error/data states; responsive two-column layout (content area + sidebar placeholder)

**Checkpoint**: User Story 1 fully functional. `npm run build` succeeds. Date picker → stories load → skeleton → populated cards. Error state visible when offline.

---

## Phase 4: User Story 2 — Quick Date Navigation (Priority: P2)

**Goal**: "Random Day" button and milestone preset buttons let users jump to curated dates instantly.

**Independent Test**: Click "Random Day" → a date between 2007 and today is selected and stories load. Click "ChatGPT Released" → 2022-11-30 selected and stories load. All 14 milestone buttons navigate to their respective dates.

### Implementation

- [ ] T018 [US2] Extend `DateNavigator` in `src/components/DateNavigator.tsx` — add `onRandomDay: () => void` prop wired to `getRandomDate()` from `src/lib/date-utils.ts` and a "Random Day" `Button`; add `milestones: Milestone[]` prop and render a scrollable row of milestone preset `Button` components (each calls `onDateChange` with the milestone date); update `src/app/page.tsx` to pass `milestones={MILESTONES}` from `src/constants/milestones.ts` and implement `handleRandomDay` using `getRandomDate()`

**Checkpoint**: User Stories 1 and 2 both work. All milestone buttons navigate correctly. Random Day always loads a valid date with stories.

---

## Phase 5: User Story 3 — View Story Comment Threads (Priority: P3)

**Goal**: Clicking a story opens a detail page with the full nested comment thread. Back button returns to the same date.

**Independent Test**: Click any story → detail page opens showing story title, author, points, and at least the first level of comments. Deeply nested thread has visual indentation. Back button returns to the date that was selected.

### Implementation

- [ ] T019 [US3] Implement `GET /api/items/[id]` route in `src/app/api/items/[id]/route.ts` — validate `id` is a positive integer (400 on failure), call `fetchItem` from `src/lib/hn-api.ts`, return `ItemResponse` JSON; return 404 if Algolia returns no item; return 502 on fetch failure; as specified in `specs/001-hn-time-machine/contracts/api-routes.md`
- [ ] T020 [P] [US3] Create `CommentNode` component in `src/components/CommentNode.tsx` — accepts `comment: Comment`, `depth: number`; renders author, relative time, sanitised HTML `text` via `dangerouslySetInnerHTML` (use DOMPurify for sanitisation); shows "[deleted]" for null author/text; recursively renders `comment.children` as `CommentNode` with `depth + 1`; applies `paddingLeft` proportional to depth (capped at 8 levels, `depth >= 8` renders flat); uses Tailwind border-left for visual threading
- [ ] T021 [P] [US3] Create `CommentSkeleton` component in `src/components/CommentSkeleton.tsx` — renders 5 stacked skeleton blocks with varying widths and indentation levels using Tailwind `animate-pulse`
- [ ] T022 [US3] Create `CommentThread` component in `src/components/CommentThread.tsx` — accepts `comments: Comment[] | null`, `isLoading: boolean`, `error: string | null`, `onRetry: () => void`; renders `CommentSkeleton` while loading; renders `ErrorMessage` with retry on error; renders "No comments yet." when `comments` is an empty array; renders top-level `CommentNode` list when data present
- [ ] T023 [US3] Create story detail page in `src/app/story/[id]/page.tsx` — client component; receives `id` from params and `date` from search params (`?date=YYYY-MM-DD`); `useEffect` on mount calls `fetch('/api/items/'+id)` and updates state; renders story header (title, external link, author, points, formatted date), `CommentThread` with loading/error/data states; Back button navigates to `/?date=...` using `useRouter` to preserve date context
- [ ] T024 [US3] Add story click navigation in `src/components/StoryCard.tsx` — wrap title in `Next.js <Link>` pointing to `/story/{id}?date={selectedDate}`; pass `selectedDate` prop from `StoryList` → `StoryCard`; update `StoryList` component to accept and thread `selectedDate: string` prop

**Checkpoint**: User Stories 1, 2, and 3 all work. Click story → comment thread loads with indentation. Back returns to correct date.

---

## Phase 6: User Story 4 — Bookmark Favorite Dates (Priority: P4)

**Goal**: Users can save interesting dates to a sidebar that persists across browser sessions.

**Independent Test**: Bookmark a date → appears in sidebar. Refresh browser → bookmark still there. Click sidebar bookmark → navigates to that date. Remove bookmark → disappears from sidebar and localStorage.

### Implementation

- [ ] T025 [US4] Implement `useBookmarks` hook in `src/hooks/useBookmarks.ts` — on mount reads `hn-time-machine-bookmarks` from localStorage and parses `Bookmark[]` (graceful try/catch; degrade to empty array on failure); exposes `bookmarks: Bookmark[]`, `isBookmarked(date: string): boolean`, `addBookmark(date: string): void` (no-op if already bookmarked; try/catch localStorage write with console.warn on failure), `removeBookmark(date: string): void`; all mutations write-through to localStorage and update state
- [ ] T026 [US4] Create `BookmarkSidebar` component in `src/components/BookmarkSidebar.tsx` — accepts `bookmarks: Bookmark[]`, `onSelectDate: (date: string) => void`, `onRemove: (date: string) => void`; renders shadcn/ui `Card` list of bookmarked dates each with formatted date label and a remove `Button`; shows "No bookmarks saved yet." empty state; collapses to off-canvas or hidden on screens < 768px
- [ ] T027 [US4] Integrate bookmarks into home page in `src/app/page.tsx` — initialise `useBookmarks` hook; add bookmark toggle button (star icon) to story list header area that calls `addBookmark`/`removeBookmark` for the currently selected date; render `BookmarkSidebar` in the sidebar column with `onSelectDate` wired to `setSelectedDate`; show visual feedback (toast via shadcn/ui `useToast`) when localStorage write fails

**Checkpoint**: All four user stories functional. Bookmarks persist across page refresh. Full app usable on mobile (320px) and desktop (1920px).

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Finalise responsive behaviour, error boundaries, and build verification.

- [ ] T028 [P] Add Next.js App Router error boundaries — create `src/app/error.tsx` (global error boundary) and `src/app/story/[id]/error.tsx` (story detail error boundary); each renders a friendly "Something went wrong" message with a Reset button
- [ ] T029 [P] Responsive layout audit — verify `src/app/page.tsx` layout works from 320px to 1920px: sidebar hides on mobile, milestone buttons wrap cleanly, story cards readable on small screens; fix any horizontal overflow issues with Tailwind responsive classes
- [ ] T030 Add `<head>` meta for Open Graph and mobile viewport in `src/app/layout.tsx` — `og:title`, `og:description`, `theme-color`; verify favicon present
- [ ] T031 Run `npm run build` and `npx tsc --noEmit` — resolve all TypeScript errors and Next.js build warnings; verify no `any` types in strict mode; confirm `npm run lint` exits cleanly

**Checkpoint**: `npm run build` succeeds with zero errors. App fully responsive. Error boundaries catch unexpected failures gracefully.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — **blocks all user stories**
- **US1 (Phase 3)**: Depends on Phase 2 — no dependency on other stories
- **US2 (Phase 4)**: Depends on Phase 3 (extends `DateNavigator` and `page.tsx`)
- **US3 (Phase 5)**: Depends on Phase 2 — independent of US1/US2 except T024 which extends StoryCard
- **US4 (Phase 6)**: Depends on Phase 2 — independent of US1/US2/US3 except T027 which extends `page.tsx`
- **Polish (Phase 7)**: Depends on all desired stories being complete

### User Story Dependencies

| Story | Depends On | Can Parallel With |
|-------|-----------|------------------|
| US1 (P1) | Phase 2 complete | US3 (mostly), US4 (hook) |
| US2 (P2) | US1 complete (shares DateNavigator + page.tsx) | — |
| US3 (P3) | Phase 2 complete; T024 needs US1's StoryCard | US1 (T019–T022) |
| US4 (P4) | Phase 2 complete; T027 needs page.tsx from US1 | US1 (T025–T026) |

### Within Each User Story

- API route → components → page wiring
- Skeleton components in parallel with their parent card/thread components
- Story-complete before moving to next priority

### Parallel Opportunities

- T003 + T004 (Phase 1): run together
- T006 + T007 + T010 + T011 (Phase 2): all touch different files, run together
- T013 + T014 (Phase 3): StoryCard + Skeleton are independent
- T020 + T021 (Phase 5): CommentNode + CommentSkeleton are independent
- T028 + T029 + T030 (Phase 7): all touch different files

---

## Parallel Example: User Story 1

```bash
# After T012 (API route) is done, launch together:
Task T013: "Create StoryCard in src/components/StoryCard.tsx"
Task T014: "Create StoryCardSkeleton in src/components/StoryCardSkeleton.tsx"

# After T013 + T014 complete, proceed sequentially:
Task T015: "Create StoryList in src/components/StoryList.tsx"
Task T016: "Create DateNavigator in src/components/DateNavigator.tsx"
Task T017: "Build home page in src/app/page.tsx"
```

## Parallel Example: User Story 3

```bash
# After T019 (API route) is done, launch together:
Task T020: "Create CommentNode in src/components/CommentNode.tsx"
Task T021: "Create CommentSkeleton in src/components/CommentSkeleton.tsx"

# After T020 + T021 complete, proceed sequentially:
Task T022: "Create CommentThread in src/components/CommentThread.tsx"
Task T023: "Create story detail page in src/app/story/[id]/page.tsx"
Task T024: "Add click navigation in src/components/StoryCard.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (T012–T017)
4. **STOP and VALIDATE**: Date picker → stories load → skeleton shown → error state visible
5. Deploy to Vercel for early feedback

### Incremental Delivery

1. Setup + Foundational → foundation ready
2. US1 (T012–T017) → date browsing works → **MVP demo**
3. US2 (T018) → Random Day + milestones → enhanced navigation
4. US3 (T019–T024) → comment threads → full HN experience
5. US4 (T025–T027) → bookmarks → personalisation
6. Polish (T028–T031) → production-ready

### Single-Developer Recommended Order

```
T001 → T002 → T003+T004 → T005 → T006+T007+T010+T011 → T008 → T009
→ T012 → T013+T014 → T015 → T016 → T017   [MVP checkpoint]
→ T018                                       [Quick nav checkpoint]
→ T019 → T020+T021 → T022 → T023 → T024    [Comments checkpoint]
→ T025 → T026 → T027                        [Bookmarks checkpoint]
→ T028+T029+T030 → T031                     [Polish + build clean]
```

---

## Notes

- `[P]` tasks operate on different files with no shared incomplete dependencies — safe to parallelise
- `[Story]` labels map tasks to spec.md user stories for traceability
- No tests included (not requested in spec)
- Comment HTML from Algolia MUST be sanitised before `dangerouslySetInnerHTML` (DOMPurify — T020)
- `StoryDetail.text` may be HTML for Ask HN posts — sanitise the same way
- shadcn/ui components live in `src/components/ui/` (auto-generated by CLI) — do not hand-edit them
- Commit after each phase checkpoint to keep history clean
