# Feature Specification: ViberNews Time Machine

**Feature Branch**: `001-hn-time-machine`  
**Created**: 2026-04-17  
**Status**: Draft  
**Input**: User description: "Build ViberNews Time Machine, a historical Hacker News explorer. The app has a date picker that lets users select any date from 2007 to present. Include a 'Random Day' button that jumps to a random date in HN history. Include preset buttons for notable tech history dates: iPhone launch (June 29, 2007), GitHub acquired (June 4, 2018), ChatGPT released (November 30, 2022), and similar milestones. When a date is selected, display the top 30 stories posted that day in a clean list showing title, points, author, time posted, comment count, and domain. Clicking a story opens a detail view showing the full comment thread with proper nesting. Users can bookmark favorite dates which persist in localStorage - show bookmarked dates in a sidebar for quick access. Display a disclaimer that stories are ranked by current point values, not historical rankings. The interface should be clean and responsive with skeleton loading states and clear error messages when API calls fail."

## User Scenarios & Testing

### User Story 1 - Browse Stories by Date (Priority: P1)

A user visits ViberNews Time Machine to explore what was trending on Hacker News on a specific date. They use a date picker to select any date from 2007 to the present. The application fetches and displays the top 30 stories posted on that date, showing each story's title, points, author, time posted, comment count, and source domain. While stories load, skeleton placeholders indicate progress. If the request fails, a clear error message is shown with the option to retry.

**Why this priority**: This is the core value proposition of the application. Without date-based story browsing, nothing else matters.

**Independent Test**: Can be fully tested by selecting a date and verifying that 30 stories appear with all required metadata fields populated. Delivers the primary value of historical HN exploration.

**Acceptance Scenarios**:

1. **Given** the app is loaded, **When** a user selects a date (e.g., 2015-06-15) from the date picker, **Then** the top 30 stories posted on that date are displayed in a list showing title, points, author, time posted, comment count, and domain.
2. **Given** a date is selected, **When** the stories are loading, **Then** skeleton loading placeholders are displayed in place of story items.
3. **Given** a date is selected, **When** the API request fails, **Then** a user-friendly error message is displayed with a retry option.
4. **Given** the date picker is shown, **When** a user tries to select a date before 2007, **Then** the date picker prevents selection (dates before 2007 are disabled).
5. **Given** a date is selected, **When** fewer than 30 stories exist for that date, **Then** all available stories are displayed without error.

---

### User Story 2 - Quick Date Navigation (Priority: P2)

A user wants to quickly jump to interesting dates without manually searching. They can click a "Random Day" button that picks a random date from the full HN history range (2007 to present), instantly loading that day's stories. Alternatively, they can click preset buttons for notable tech milestones (e.g., iPhone launch, GitHub acquisition, ChatGPT release) to see what Hacker News looked like on those historic days.

**Why this priority**: Enhances discoverability and engagement. Users who don't know which date to pick get immediate value through random exploration and curated milestones.

**Independent Test**: Can be tested by clicking the "Random Day" button and verifying a random date is selected and stories load, and by clicking each preset button and verifying the correct date is selected.

**Acceptance Scenarios**:

1. **Given** the app is loaded, **When** a user clicks the "Random Day" button, **Then** a random date between 2007 and the present is selected and that day's stories are fetched and displayed.
2. **Given** the app is loaded, **When** a user clicks the "iPhone Launch" preset button, **Then** June 29, 2007 is selected in the date picker and that day's stories are displayed.
3. **Given** the app is loaded, **When** a user clicks any preset milestone button, **Then** the corresponding date is selected and stories for that date are loaded.
4. **Given** the random day button is clicked, **When** stories are loading, **Then** skeleton loading states are shown while data is fetched.

---

### User Story 3 - View Story Comment Threads (Priority: P3)

A user sees an interesting story in the date's story list and wants to read the community discussion. They click on the story to open a detail view that shows the full comment thread. Comments are displayed with proper nesting to preserve the conversation structure, making it easy to follow replies and sub-threads.

**Why this priority**: Reading comments is central to the Hacker News experience. Without threaded comments, the app is just a list of links rather than a window into historical community discourse.

**Independent Test**: Can be tested by clicking a story with known comments and verifying the comment thread renders with correct parent-child nesting.

**Acceptance Scenarios**:

1. **Given** a list of stories is displayed, **When** a user clicks on a story, **Then** a detail view opens showing the story's full comment thread with properly nested replies.
2. **Given** a story detail view is open, **When** comments are loading, **Then** skeleton loading placeholders are shown in the comment area.
3. **Given** a story detail view is open, **When** the comment fetch fails, **Then** a clear error message is displayed with a retry option.
4. **Given** a story has deeply nested comments, **When** the detail view is rendered, **Then** the nesting is visually clear (indentation or threading indicators) up to a reasonable depth.
5. **Given** a story detail view is open, **When** a user wants to return to the story list, **Then** they can navigate back without losing the selected date context.

---

### User Story 4 - Bookmark Favorite Dates (Priority: P4)

A user discovers a particularly interesting date and wants to save it for quick access later. They can bookmark the current date, which persists across browser sessions using localStorage. A sidebar displays all bookmarked dates for one-click navigation back to saved dates. Users can also remove bookmarks they no longer need.

**Why this priority**: Bookmarking adds personal value and return-visit incentive. It builds on the core browsing experience with persistent personalization.

**Independent Test**: Can be tested by bookmarking a date, refreshing the page, and verifying the bookmark appears in the sidebar and navigates to the correct date when clicked.

**Acceptance Scenarios**:

1. **Given** a date's stories are displayed, **When** a user bookmarks the current date, **Then** the date is saved and appears in the bookmarked dates sidebar.
2. **Given** a user has bookmarked dates, **When** they close and reopen the browser, **Then** their bookmarked dates are still visible in the sidebar (persisted via localStorage).
3. **Given** a bookmarked date appears in the sidebar, **When** a user clicks it, **Then** that date is selected and its stories are loaded.
4. **Given** a bookmarked date appears in the sidebar, **When** a user removes the bookmark, **Then** it is deleted from the sidebar and from localStorage.
5. **Given** no dates are bookmarked, **When** the sidebar is displayed, **Then** a helpful message indicates no bookmarks have been saved yet.

---

### Edge Cases

- What happens when a user selects today's date and no stories are available yet? The app displays an appropriate message ("No stories found for this date yet. Try an earlier date.").
- What happens when localStorage is full or unavailable? Bookmark operations fail gracefully with a user-visible warning, and the app continues to function for browsing.
- What happens when the Hacker News API is rate-limited or down? The app shows a clear error message explaining the issue and suggests retrying after a short wait.
- What happens when a story has been deleted or has no comments? The detail view shows a "No comments" message rather than an empty or broken state.
- What happens when the user is on a slow network? Skeleton loading states remain visible until data arrives or a timeout triggers an error message.

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide a date picker allowing selection of any date from January 1, 2007 to the current date.
- **FR-002**: System MUST fetch and display the top 30 stories posted on the selected date, ranked by current point values.
- **FR-003**: Each story in the list MUST display: title, points, author, time posted, comment count, and source domain.
- **FR-004**: System MUST provide a "Random Day" button that selects a random date between January 1, 2007 and the current date.
- **FR-005**: System MUST provide preset buttons for notable tech history dates including at minimum: iPhone launch (June 29, 2007), GitHub acquired (June 4, 2018), and ChatGPT released (November 30, 2022).
- **FR-006**: System MUST display a detail view for any story showing its full comment thread with properly nested replies.
- **FR-007**: System MUST allow users to bookmark dates, persisting bookmarks in the browser's localStorage.
- **FR-008**: System MUST display bookmarked dates in a sidebar for one-click navigation.
- **FR-009**: System MUST allow users to remove bookmarks.
- **FR-010**: System MUST display skeleton loading states while data is being fetched.
- **FR-011**: System MUST display clear, user-friendly error messages when API calls fail, including a retry option.
- **FR-012**: System MUST display a disclaimer stating that stories are ranked by current point values, not historical rankings.
- **FR-013**: System MUST be responsive and functional across desktop and mobile screen sizes.
- **FR-014**: System MUST prevent selection of dates outside the valid range (before 2007 or after the current date).

### Key Entities

- **Story**: A Hacker News submission with title, URL, points, author, timestamp, comment count, and source domain. Stories belong to a specific date.
- **Comment**: A user-submitted reply within a story's discussion thread. Comments have an author, text content, timestamp, and may have child comments (nested replies).
- **Bookmark**: A user-saved date stored in localStorage. Each bookmark contains the date value and an optional label or the date it was bookmarked.
- **Milestone**: A predefined notable date in tech history with a label (e.g., "iPhone Launch") and corresponding date value.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can select any date within the valid range and see stories displayed within 5 seconds on a standard broadband connection.
- **SC-002**: 100% of story list items display all six required metadata fields (title, points, author, time, comments, domain).
- **SC-003**: Comment threads render with visually distinguishable nesting up to at least 5 levels deep.
- **SC-004**: Bookmarked dates persist across browser sessions with 100% reliability (given localStorage availability).
- **SC-005**: All loading states show skeleton placeholders (no blank screens or spinners without context).
- **SC-006**: All error states show actionable messages with retry capability (no silent failures).
- **SC-007**: The application is fully usable on screens from 320px to 1920px width without horizontal scrolling.
- **SC-008**: Users can navigate from date selection to story detail view and back without losing their date context.

## Clarifications

### Session 2026-04-17

- Q: What frontend framework/tech stack will be used? → A: Next.js (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui, with DOMPurify for comment HTML sanitization (confirmed from existing project setup).

## Assumptions

- Users have modern evergreen browsers (Chrome, Firefox, Safari, Edge) with JavaScript enabled.
- The Hacker News API (Algolia HN Search API) is publicly available and does not require authentication for date-based story queries.
- Users have a stable internet connection for fetching stories and comments (no offline mode in v1).
- The application is built with Next.js (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui components. It is deployed as a statically exported site (no server-side runtime in v1); all data fetching runs client-side in the browser.
- HN comment HTML content is sanitized using DOMPurify before rendering to prevent XSS.
- "Top 30 stories" are determined by sorting stories posted on the selected date by their current point values in descending order.
- The date range starts from January 1, 2007 (approximate launch of Hacker News) through the current date.
- localStorage is available in the user's browser; if it is not, bookmarking degrades gracefully but browsing remains functional.
- Comment threads are fetched on-demand when a user opens a story detail view, not preloaded for the entire story list.
