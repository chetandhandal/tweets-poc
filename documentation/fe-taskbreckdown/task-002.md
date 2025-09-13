# TASK-002: Tweets Data Table Component Implementation

**ID:** TASK-002  
**Status:** To Do  
**Parent Feature:** [FEAT-004 - Frontend Component Implementation](../FeatureAndTask.md#feat-004---frontend-component-implementation)  
**Priority:** High  
**Estimated Effort:** 12-15 hours (including responsive design implementation)  

## Description
Implement a comprehensive Tweets Data Table component for the Tweets Dashboard that displays tweet data in a virtual scrolling table format with sorting, pagination, and bulk selection capabilities. The component should follow the modular architecture defined in the C4 frontend diagram and provide both desktop and mobile-optimized views.

## STRICT IMPLEMENTATION RULES
1. **ONLY CREATE WHAT IS MENTIONED IN THIS TASK** - Do not add extra features or components not specified
2. **USE SHADCN UI ONLY WITH TAILWIND CSS** - All UI components must be from shadcn/ui library with Tailwind CSS styling
3. **MATCH HTML MOCKUP EXACTLY** - UI must be pixel-perfect match to the dashboard.html mockup
4. **FEATURES MUST MATCH HTML MOCKUP** - Only implement features visible in the HTML mockup, no additional functionality
5. **FULLY RESPONSIVE DESIGN** - All components must work perfectly on mobile, tablet, and desktop breakpoints

## Requirements Analysis
Based on the HTML mockup analysis (lines 437-649 in dashboard.html), the Tweets Data Table component should include:

### Results Summary Section (Lines 437-457)
- **Title**: "Search Results" heading
- **Results Count**: "Showing 142,567 of 1.2M tweets" text
- **Sort Dropdown**: Sort options (Most Recent, Most Liked, Most Retweeted, Most Engaged, Sentiment Score)

### Table Container (Lines 459-649)
- **Table Header (Sticky)**: 
  - Checkbox column (12px width)
  - 12-column grid layout: Account (2 cols), Tweet Content (4 cols), Company (1 col), Engagement (3 cols), Sentiment (1 col), Date (1 col)
  - Sticky positioning with z-index 10
- **Virtual Scrolling Container**: 
  - Fixed height (600px) with overflow-y auto
  - Loading state with spinner and text
  - Tweet rows with hover effects and click handlers
- **Pagination Footer**:
  - Results info: "Showing 1-50 of 142,567 results"
  - Rows per page dropdown: 50, 100, 250, 500
  - Previous/Next buttons with disabled states
  - Page numbers with ellipsis
  - Jump to page input

### Tweet Row Structure (Lines 495-601)
- **Checkbox Column**: Selectable checkbox with stopPropagation
- **Account Column**: Avatar, username, verified badge, influence score (hidden)
- **Tweet Content Column**: Truncated text, keyword badges
- **Company Column**: Company name (truncated)
- **Engagement Column**: Likes, replies, retweets with icons
- **Sentiment Column**: Sentiment indicator with score
- **Date Column**: Relative time (e.g., "2h ago")

### Bulk Actions Bar (Lines 655-675)
- **Floating Bottom Bar**: Fixed positioning with transform centering
- **Selection Count**: "X tweets selected" text
- **Action Buttons**: Generate Report, Delete Tweets
- **Close Button**: X button to hide bar

### Responsive Design Requirements
Based on HTML mockup analysis, the component must be fully responsive:

#### Desktop (1024px+)
- **12-column grid layout**: Full table with all columns visible
- **Sticky header**: Fixed positioning with proper z-index
- **Virtual scrolling**: 600px height container
- **Full pagination**: All pagination controls visible

#### Tablet (768px - 1023px)
- **8-column grid layout**: Hide less important columns
- **Responsive columns**: Account (2), Content (3), Company (1), Engagement (2)
- **Condensed pagination**: Simplified pagination controls
- **Touch-friendly**: Larger touch targets

#### Mobile (320px - 767px)
- **Card layout**: Transform table rows into cards
- **Stacked information**: Vertical layout for each tweet
- **Mobile pagination**: Simplified pagination with touch controls
- **Full width**: Cards take full width of container
- **Touch-friendly**: Minimum 44px touch targets

## Technical Architecture
Following the C4 frontend diagram structure and STRICT implementation rules:

### Components Location (EXACT PATHS REQUIRED)
- **Main Component**: `frontend/src/modules/dashboard/components/TweetsTable.tsx`
- **Sub-components**: `frontend/src/modules/dashboard/components/table/`
  - `TableHeader.tsx` - Sticky table header with column headers
  - `TableRow.tsx` - Individual tweet row component
  - `TablePagination.tsx` - Pagination controls and info
  - `BulkActionsBar.tsx` - Floating bulk actions bar
  - `LoadingState.tsx` - Loading spinner and text
  - `MobileTweetCard.tsx` - Mobile card layout for tweets
  - `SortDropdown.tsx` - Sort options dropdown
  - `ResultsSummary.tsx` - Results count and sort controls
- **Shared Components**: `frontend/src/shared/components/ui/` (shadcn/ui components ONLY)

### State Management (EXACT STRUCTURE REQUIRED)
- **Hook**: `frontend/src/modules/dashboard/hooks/useTweetsTable.ts`
- **Types**: `frontend/src/modules/dashboard/types/tweets.ts`
- **Services**: `frontend/src/modules/dashboard/services/tweetsService.ts`

### SHADCN UI COMPONENTS REQUIRED
- `Table` - For table structure
- `Checkbox` - For row selection
- `Button` - For pagination and actions
- `Select` - For sort and rows per page dropdowns
- `Input` - For jump to page input
- `Badge` - For sentiment indicators and keywords
- `Avatar` - For user avatars
- `Card` - For mobile layout
- `ScrollArea` - For virtual scrolling

### RESPONSIVE DESIGN CHECKLIST FOR EACH COMPONENT
- [ ] **TableHeader.tsx**
  - [ ] Desktop: 12-column grid with all headers
  - [ ] Tablet: 8-column grid with essential headers
  - [ ] Mobile: Hidden (replaced by card layout)
  - [ ] Sticky positioning with proper z-index

- [ ] **TableRow.tsx**
  - [ ] Desktop: 12-column grid layout
  - [ ] Tablet: 8-column grid layout
  - [ ] Mobile: Hidden (replaced by MobileTweetCard)
  - [ ] Hover effects and click handlers

- [ ] **MobileTweetCard.tsx**
  - [ ] Desktop: Hidden
  - [ ] Tablet: Hidden
  - [ ] Mobile: Full width card layout
  - [ ] Touch-friendly sizing and spacing

- [ ] **TablePagination.tsx**
  - [ ] Desktop: Full pagination controls
  - [ ] Tablet: Condensed pagination
  - [ ] Mobile: Simplified pagination
  - [ ] Touch-friendly buttons

- [ ] **BulkActionsBar.tsx**
  - [ ] Desktop: Fixed bottom center positioning
  - [ ] Tablet: Fixed bottom center positioning
  - [ ] Mobile: Fixed bottom center positioning
  - [ ] Touch-friendly action buttons

- [ ] **SortDropdown.tsx**
  - [ ] Desktop: Full width dropdown
  - [ ] Tablet: Full width dropdown
  - [ ] Mobile: Full width dropdown
  - [ ] Touch-friendly dropdown size

- [ ] **ResultsSummary.tsx**
  - [ ] Desktop: Horizontal layout with space-between
  - [ ] Tablet: Horizontal layout with space-between
  - [ ] Mobile: Stacked vertical layout
  - [ ] Responsive text sizing

- [ ] **LoadingState.tsx**
  - [ ] Desktop: Centered with proper spacing
  - [ ] Tablet: Centered with proper spacing
  - [ ] Mobile: Centered with proper spacing
  - [ ] Responsive spinner size

## Acceptance Criteria

### STRICT UI MATCHING REQUIREMENTS
- [ ] **Results Summary Section (EXACT MATCH)**
  - [ ] "Search Results" heading with exact styling
  - [ ] Results count text: "Showing X of Y tweets"
  - [ ] Sort dropdown with exact options and styling

- [ ] **Table Header (EXACT LAYOUT)**
  - [ ] Sticky positioning with z-index 10
  - [ ] 12-column grid: Checkbox (1), Account (2), Content (4), Company (1), Engagement (3), Sentiment (1), Date (1)
  - [ ] Exact column headers and styling
  - [ ] Checkbox column with proper width

- [ ] **Table Rows (EXACT STRUCTURE)**
  - [ ] 12-column grid layout matching header
  - [ ] Avatar with gradient background and initials
  - [ ] Username with verified badge
  - [ ] Tweet content with line-clamp-2
  - [ ] Keyword badges with exact styling
  - [ ] Engagement metrics with icons
  - [ ] Sentiment indicator with score
  - [ ] Relative time display

- [ ] **Pagination Footer (EXACT CONTROLS)**
  - [ ] Results info: "Showing X-Y of Z results"
  - [ ] Rows per page dropdown: 50, 100, 250, 500
  - [ ] Previous/Next buttons with disabled states
  - [ ] Page numbers with ellipsis
  - [ ] Jump to page input with min/max values

- [ ] **Bulk Actions Bar (EXACT POSITIONING)**
  - [ ] Fixed bottom center positioning
  - [ ] Selection count display
  - [ ] Action buttons: Generate Report, Delete Tweets
  - [ ] Close button with X icon

### STRICT RESPONSIVE DESIGN REQUIREMENTS
- [ ] **Desktop (1024px+)**
  - [ ] 12-column grid layout exactly as HTML mockup
  - [ ] Sticky header with proper z-index
  - [ ] Virtual scrolling container (600px height)
  - [ ] Full pagination controls visible
  - [ ] All columns and data visible

- [ ] **Tablet (768px - 1023px)**
  - [ ] 8-column grid for essential columns
  - [ ] Condensed pagination controls
  - [ ] Maintained visual hierarchy
  - [ ] Touch-friendly sizing
  - [ ] Responsive column hiding

- [ ] **Mobile (320px - 767px)**
  - [ ] Card layout replacing table rows
  - [ ] Full width cards with proper spacing
  - [ ] Stacked information layout
  - [ ] Simplified pagination
  - [ ] Touch-friendly sizing (minimum 44px touch targets)
  - [ ] No horizontal scrolling required

- [ ] **Cross-Device Testing**
  - [ ] Tested on actual devices (iPhone, iPad, Desktop)
  - [ ] Smooth transitions between breakpoints
  - [ ] No layout breaking or overflow issues
  - [ ] All interactive elements accessible on touch devices

### STRICT TECHNICAL REQUIREMENTS
- [ ] **SHADCN UI COMPONENTS ONLY**
  - [ ] Use ONLY shadcn/ui components with Tailwind CSS
  - [ ] NO custom CSS classes beyond Tailwind utilities
  - [ ] NO additional UI libraries or custom components

- [ ] **EXACT COMPONENT STRUCTURE**
  - [ ] Main `TweetsTable.tsx` component with exact structure
  - [ ] 8 sub-components as specified in Technical Architecture
  - [ ] TypeScript interfaces matching HTML mockup data exactly
  - [ ] Custom hook with exact state management structure

- [ ] **EXACT STYLING MATCH**
  - [ ] Pixel-perfect match to HTML mockup styling
  - [ ] Exact color scheme from HTML mockup (hsl values)
  - [ ] Exact spacing, padding, margins from HTML mockup
  - [ ] Exact border radius, shadows, and effects

- [ ] **FUNCTIONALITY MATCH**
  - [ ] Virtual scrolling with 600px height container
  - [ ] Row selection with checkboxes
  - [ ] Hover effects and click handlers
  - [ ] Pagination with all controls
  - [ ] Bulk actions with floating bar
  - [ ] Sort functionality with dropdown

- [ ] **RESPONSIVE DESIGN IMPLEMENTATION**
  - [ ] Tailwind CSS responsive classes (sm:, md:, lg:, xl:)
  - [ ] CSS Grid with responsive breakpoints
  - [ ] Flexbox for mobile card layout
  - [ ] Proper touch targets for mobile (min 44px)
  - [ ] No horizontal scrolling on any device
  - [ ] Smooth transitions between breakpoints

### Integration Requirements
- [ ] **Dashboard Integration**
  - [ ] Table state properly communicated to parent dashboard
  - [ ] Filter results trigger table updates
  - [ ] Table state persists during session

- [ ] **API Integration**
  - [ ] Tweets service handles API communication
  - [ ] Proper error handling for API failures
  - [ ] Loading states during API calls
  - [ ] Virtual scrolling with data fetching

## STRICT IMPLEMENTATION TASKS

### Phase 1: Setup & Structure (2-3 hours)
1. **Create Exact Component Structure**
   - Create `TweetsTable.tsx` with exact HTML mockup structure
   - Create 8 sub-components in `table/` directory
   - Set up TypeScript interfaces matching HTML mockup exactly
   - Create `useTweetsTable.ts` hook with exact state structure

2. **Install Required shadcn/ui Components**
   - Install Table, Checkbox, Button, Select, Input, Badge, Avatar, Card, ScrollArea
   - Configure Tailwind CSS with exact colors from HTML mockup
   - Set up component imports and exports

### Phase 2: Core Table Implementation (4-5 hours)
3. **Table Header Component**
   - Implement sticky header with 12-column grid
   - Add checkbox column with proper width
   - Add column headers with exact styling
   - Implement responsive column hiding

4. **Table Row Component**
   - Implement 12-column grid layout
   - Add avatar with gradient background
   - Add username with verified badge
   - Add tweet content with truncation
   - Add keyword badges with exact styling
   - Add engagement metrics with icons
   - Add sentiment indicator with score
   - Add relative time display

5. **Mobile Card Component**
   - Implement card layout for mobile
   - Stack information vertically
   - Add touch-friendly sizing
   - Maintain all data visibility

### Phase 3: Pagination & Actions (2-3 hours)
6. **Pagination Component**
   - Implement results info display
   - Add rows per page dropdown
   - Add Previous/Next buttons with disabled states
   - Add page numbers with ellipsis
   - Add jump to page input

7. **Bulk Actions Component**
   - Implement floating bottom bar
   - Add selection count display
   - Add action buttons with exact styling
   - Add close button functionality

### Phase 4: Responsive Design Implementation (3-4 hours)
8. **Responsive Layout Implementation**
   - Implement Tailwind CSS responsive classes (sm:, md:, lg:, xl:)
   - Create responsive grid layouts for all breakpoints
   - Implement mobile-first approach with progressive enhancement
   - Ensure proper touch targets for mobile devices

9. **Cross-Device Testing & Optimization**
   - Test on actual devices (iPhone, iPad, Desktop)
   - Verify smooth transitions between breakpoints
   - Ensure no horizontal scrolling on any device
   - Optimize performance for mobile devices

### Phase 5: Integration & Final Testing (1-2 hours)
10. **Dashboard Integration**
    - Connect table state to parent dashboard component
    - Implement virtual scrolling with data fetching
    - Add loading states during data operations

11. **Exact UI Matching & Responsive Verification**
    - Verify pixel-perfect match to HTML mockup on desktop
    - Test responsive behavior on all breakpoints
    - Ensure exact color scheme and spacing
    - Verify all interactions work on touch devices

## STRICT DEPENDENCIES
- **shadcn/ui components ONLY**: Table, Checkbox, Button, Select, Input, Badge, Avatar, Card, ScrollArea
- **Tailwind CSS ONLY**: No custom CSS, only Tailwind utilities
- **React hooks**: useState, useEffect, useCallback, useMemo, useRef
- **Custom hooks**: useTweetsTable, useVirtualScroll
- **TypeScript**: Exact type definitions matching HTML mockup data

## STRICT IMPLEMENTATION NOTES
- **NO ADDITIONAL FEATURES**: Only implement what is visible in HTML mockup
- **NO CUSTOM STYLING**: Use only shadcn/ui components and Tailwind CSS
- **EXACT MATCH REQUIRED**: Pixel-perfect match to dashboard.html mockup
- **NO EXTRA COMPONENTS**: Only create the 8 specified sub-components

## STRICT DEFINITION OF DONE
- [ ] **EXACT UI MATCH**: Pixel-perfect match to HTML mockup (lines 437-649)
- [ ] **SHADCN UI ONLY**: No custom components or styling
- [ ] **EXACT FUNCTIONALITY**: Only features visible in HTML mockup
- [ ] **EXACT COMPONENT STRUCTURE**: 8 sub-components as specified
- [ ] **EXACT STYLING**: Colors, spacing, layout match HTML mockup exactly
- [ ] **FULLY RESPONSIVE**: Works perfectly on mobile, tablet, and desktop
- [ ] **CROSS-DEVICE TESTED**: Tested on actual devices (iPhone, iPad, Desktop)
- [ ] **NO ADDITIONAL FEATURES**: Only what is mentioned in this task
- [ ] **CODE REVIEW**: Approved by team lead
- [ ] **INTEGRATION TESTED**: Works with dashboard component
