# Implementation Plan: ViberNews Time Machine

**Branch**: `001-hn-time-machine` | **Date**: 2026-04-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-hn-time-machine/spec.md`

## Summary

Build ViberNews Time Machine — a historical Hacker News explorer that lets users pick any date from 2007 to present and read the top 30 stories posted that day with threaded comments. Built with Next.js 14+ App Router, TypeScript (strict), React 18, Tailwind CSS, and shadcn/ui. A Next.js API route proxies the HN Algolia API so the browser never calls the third-party endpoint directly. Bookmarks persist in localStorage via a custom React hook.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node 20 LTS  
**Primary Dependencies**: Next.js 14+ (App Router), React 18, Tailwind CSS 3, shadcn/ui, date-fns, ESLint, Prettier  
**Storage**: Browser localStorage (bookmarks only) — no database  
**Testing**: None defined in spec (out of scope for v1)  
**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge); Next.js deployed on Vercel or static-export host  
**Project Type**: Web application (Next.js fullstack — API routes + React frontend, single repo)  
**Performance Goals**: Stories load within 5 seconds on standard broadband (SC-001)  
**Constraints**: No auth, no DB, no offline mode; fully functional from 320px to 1920px (SC-007)  
**Scale/Scope**: Single-user client-side app; ~8 pages/views, ~20 components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| **I. Minimal Dependencies** | ✅ PASS | Next.js, Tailwind, shadcn/ui, date-fns are all justified by the spec's requirements for a polished date picker and card components. No extraneous libs added. |
| **II. localStorage Persistence** | ✅ PASS | Bookmarks stored exclusively in localStorage; `useBookmarks` hook acts as the thin service interface required. |
| **III. Type-Safe API Contracts** | ✅ PASS | Shared TypeScript interfaces in `src/types/` consumed by both API routes and React components; no duplicated types. |
| **IV. Graceful Failure Handling** | ✅ PASS | Skeleton loaders and error boundaries required in spec; implemented alongside every data-fetch (FR-010, FR-011). |
| **V. Working Software First** | ✅ PASS | Simplest Next.js App Router structure; no premature abstraction. |

**Constitution Check Result**: ALL GATES PASS. No violations.

> **Tension note**: The constitution says "static website; no server-side component" but the user's implementation guidance explicitly requests Next.js API routes to proxy the HN Algolia API. The proxy adds CORS safety and keeps the third-party API key surface minimal. Justified under Principle V (simplest approach that satisfies requirements). The app can be deployed to Vercel without a separate server.

## Project Structure

### Documentation (this feature)

```text
specs/001-hn-time-machine/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── api-routes.md
└── tasks.md             # Phase 2 output (/speckit.tasks — not created here)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx               # Root layout (font, Tailwind globals)
│   ├── page.tsx                 # Home — date picker + story list
│   ├── story/
│   │   └── [id]/
│   │       └── page.tsx         # Story detail — threaded comments
│   └── api/
│       ├── stories/
│       │   └── route.ts         # GET /api/stories?date=YYYY-MM-DD
│       └── items/
│           └── [id]/
│               └── route.ts     # GET /api/items/[id]
├── components/
│   ├── DateNavigator.tsx        # Date picker + Random Day + milestones
│   ├── StoryList.tsx            # List of StoryCard items
│   ├── StoryCard.tsx            # Single story row
│   ├── StoryCardSkeleton.tsx    # Loading skeleton for StoryCard
│   ├── CommentThread.tsx        # Recursive comment tree
│   ├── CommentNode.tsx          # Single comment with children
│   ├── CommentSkeleton.tsx      # Loading skeleton for comments
│   ├── BookmarkSidebar.tsx      # Sidebar with saved dates
│   ├── ErrorMessage.tsx         # Reusable error + retry UI
│   └── RankingDisclaimer.tsx    # Banner: ranked by current points
├── hooks/
│   └── useBookmarks.ts          # localStorage bookmark CRUD hook
├── lib/
│   ├── hn-api.ts                # Server-side HN Algolia fetch helpers
│   └── date-utils.ts            # Date range helpers, random date
├── types/
│   └── index.ts                 # Story, Comment, Bookmark, API shapes
└── constants/
    └── milestones.ts            # Notable tech history dates
```

**Structure Decision**: Standard Next.js 14 App Router monorepo. All source under `src/`. API routes proxy the HN Algolia endpoints. Shared types in `src/types/index.ts`. Constants isolated in `src/constants/`.

## Complexity Tracking

> No constitution violations requiring justification.
