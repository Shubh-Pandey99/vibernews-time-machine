# Quickstart: ViberNews Time Machine

**Phase**: 1 — Design & Contracts  
**Branch**: `001-hn-time-machine`

---

## Prerequisites

- Node.js 20 LTS
- npm 10+ (or pnpm/yarn if preferred)

---

## Bootstrap the Project

```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --no-experimental-app
```

---

## Install Dependencies

```bash
# Core UI dependencies
npm install date-fns

# shadcn/ui CLI (used to add components)
npx shadcn@latest init

# Add needed shadcn/ui components
npx shadcn@latest add button card calendar popover badge separator toast

# Prettier
npm install --save-dev prettier eslint-config-prettier
```

---

## Configure shadcn/ui

During `npx shadcn@latest init`, choose:
- Style: **Default**
- Base colour: **Slate**
- CSS variables: **Yes**

---

## Configure Prettier

Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2
}
```

Add to `.eslintrc.json`:
```json
{
  "extends": ["next/core-web-vitals", "prettier"]
}
```

---

## TypeScript: Enable Strict Mode

In `tsconfig.json`, confirm:
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

---

## Environment Variables

No API keys required. The HN Algolia API is public. No `.env` file is needed.

If you wish to configure a custom Algolia base URL (e.g., for testing with a mock):
```env
# .env.local (optional)
ALGOLIA_HN_BASE_URL=https://hn.algolia.com/api/v1
```

The API route uses `process.env.ALGOLIA_HN_BASE_URL ?? 'https://hn.algolia.com/api/v1'`.

---

## Development Server

```bash
npm run dev
# → http://localhost:3000
```

---

## Verify API Proxy

```bash
# Should return JSON with stories array
curl "http://localhost:3000/api/stories?date=2022-11-30"

# Should return story + comments JSON
curl "http://localhost:3000/api/items/33767012"
```

---

## Key Files to Create (in order)

1. `src/types/index.ts` — shared TypeScript interfaces
2. `src/constants/milestones.ts` — notable tech dates
3. `src/lib/hn-api.ts` — server-side Algolia helpers
4. `src/lib/date-utils.ts` — epoch range helpers
5. `src/app/api/stories/route.ts` — stories proxy
6. `src/app/api/items/[id]/route.ts` — item proxy
7. `src/hooks/useBookmarks.ts` — localStorage hook
8. `src/components/` — UI components (DateNavigator, StoryList, etc.)
9. `src/app/page.tsx` — home page
10. `src/app/story/[id]/page.tsx` — story detail page

---

## Deploy

```bash
# Vercel (recommended for Next.js API routes)
npx vercel

# Or build locally
npm run build
npm start
```
