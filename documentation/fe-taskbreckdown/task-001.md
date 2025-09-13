# TASK-001: Smart Filters Component Implementation

**ID:** TASK-001  
**Status:** To Do  
**Parent Feature:** [FEAT-004 - Frontend Component Implementation](../FeatureAndTask.md#feat-004---frontend-component-implementation)  
**Priority:** High  
**Estimated Effort:** 10-12 hours (including responsive design implementation)  

## Description
Implement a comprehensive Smart Filters component for the Tweets Dashboard that allows users to filter tweets by various criteria including search keywords, company, date range, engagement metrics, sentiment, and sectors. The component should follow the modular architecture defined in the C4 frontend diagram and provide both basic and advanced filtering capabilities.

## STRICT IMPLEMENTATION RULES
1. **ONLY CREATE WHAT IS MENTIONED IN THIS TASK** - Do not add extra features or components not specified
2. **USE SHADCN UI ONLY WITH TAILWIND CSS** - All UI components must be from shadcn/ui library with Tailwind CSS styling
3. **MATCH HTML MOCKUP EXACTLY** - UI must be pixel-perfect match to the dashboard.html mockup
4. **FEATURES MUST MATCH HTML MOCKUP** - Only implement features visible in the HTML mockup, no additional functionality
5. **FULLY RESPONSIVE DESIGN** - All components must work perfectly on mobile, tablet, and desktop breakpoints

## Requirements Analysis
Based on the HTML mockup analysis (lines 222-435 in dashboard.html), the Smart Filters component should include:

### Header Section (Lines 225-276)
- **Title**: "Smart Filters" heading
- **Advanced Toggle Button**: Button with settings icon and "Advanced" text
- **Save Filter Set Button**: Dropdown button with saved filters list

### Basic Filters Grid (Lines 278-361)
- **Search Input** (2 columns): 
  - Label: "Search by Intent & Keywords"
  - Input with search icon, placeholder, clear button, loading spinner
  - Helper text: "Try: 'customer support issues' or 'feature requests'"
- **Keywords Dropdown** (1 column):
  - Label: "Keywords"
  - Options: All Keywords, Technology, Healthcare, Finance, Energy, Retail
- **Company Dropdown** (1 column):
  - Label: "Company" 
  - Options: All (2,847), Apple Inc. (1,234), Microsoft Corp. (987), Amazon.com Inc. (756), Tesla Inc. (645)
- **Date Range Dropdown** (1 column):
  - Label: "Date Range"
  - Options: Last 30 days, Last 3 months, Last 6 months, Last year, Custom range
- **Apply Button** (1 column):
  - Blue button with filter icon and "Apply" text

### Advanced Filters Section (Lines 364-402) - Collapsible
- **Engagement Range**:
  - Label: "Engagement Range"
  - Two number inputs: "Min likes" and "Max likes"
- **Sentiment**:
  - Label: "Sentiment"
  - Options: All Sentiments, Positive (67%), Neutral (22%), Negative (11%)
- **Sectors**:
  - Label: "Sectors"
  - Options: Healthcare, Finance, Energy, Retail, Technology

### Active Filters Display (Lines 405-433)
- **Filter Badges**: Removable badges showing active filters
- **Clear All Button**: "Clear all filters" link

### Responsive Design Requirements
Based on HTML mockup analysis, the component must be fully responsive:

#### Desktop (1024px+)
- **6-column grid layout**: Search (2 cols), Keywords (1 col), Company (1 col), Date Range (1 col), Apply (1 col)
- **Advanced section**: 4-column grid layout
- **Full spacing and padding** as shown in HTML mockup

#### Tablet (768px - 1023px)
- **4-column grid layout**: Search (2 cols), Keywords (1 col), Company (1 col)
- **Second row**: Date Range (1 col), Apply (1 col), (empty 2 cols)
- **Advanced section**: 2-column grid layout
- **Maintained spacing** with adjusted padding

#### Mobile (320px - 767px)
- **Single column layout**: All filters stacked vertically
- **Full width components**: Search, dropdowns, and buttons take full width
- **Advanced section**: Single column with stacked inputs
- **Touch-friendly sizing**: Minimum 44px touch targets
- **Proper spacing**: Adequate padding between elements

## Technical Architecture
Following the C4 frontend diagram structure and STRICT implementation rules:

### Components Location (EXACT PATHS REQUIRED)
- **Main Component**: `frontend/src/modules/dashboard/components/SmartFilters.tsx`
- **Sub-components**: `frontend/src/modules/dashboard/components/filters/`
  - `SearchFilter.tsx` - Search input with icon and suggestions
  - `KeywordsFilter.tsx` - Keywords dropdown
  - `CompanyFilter.tsx` - Company dropdown with counts
  - `DateRangeFilter.tsx` - Date range dropdown
  - `EngagementFilter.tsx` - Min/Max likes inputs
  - `SentimentFilter.tsx` - Sentiment dropdown
  - `SectorsFilter.tsx` - Sectors dropdown
  - `ActiveFilters.tsx` - Filter badges display
- **Shared Components**: `frontend/src/shared/components/ui/` (shadcn/ui components ONLY)

### State Management (EXACT STRUCTURE REQUIRED)
- **Hook**: `frontend/src/modules/dashboard/hooks/useFilters.ts`
- **Types**: `frontend/src/modules/dashboard/types/filters.ts`
- **Services**: `frontend/src/modules/dashboard/services/filterService.ts`

### SHADCN UI COMPONENTS REQUIRED
- `Input` - For search and number inputs
- `Select` - For all dropdowns
- `Button` - For apply and toggle buttons
- `Badge` - For active filter display
- `Collapsible` - For advanced filters section
- `DropdownMenu` - For save filter sets dropdown

### RESPONSIVE DESIGN CHECKLIST FOR EACH COMPONENT
- [ ] **SearchFilter.tsx**
  - [ ] Desktop: 2-column width in grid
  - [ ] Tablet: 2-column width in grid
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly input size (min 44px height)

- [ ] **KeywordsFilter.tsx**
  - [ ] Desktop: 1-column width in grid
  - [ ] Tablet: 1-column width in grid
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly dropdown size

- [ ] **CompanyFilter.tsx**
  - [ ] Desktop: 1-column width in grid
  - [ ] Tablet: 1-column width in grid
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly dropdown size

- [ ] **DateRangeFilter.tsx**
  - [ ] Desktop: 1-column width in grid
  - [ ] Tablet: 1-column width in grid
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly dropdown size

- [ ] **EngagementFilter.tsx**
  - [ ] Desktop: 2-column width in advanced section
  - [ ] Tablet: 2-column width in advanced section
  - [ ] Mobile: Full width, stacked vertically
  - [ ] Touch-friendly input size

- [ ] **SentimentFilter.tsx**
  - [ ] Desktop: 1-column width in advanced section
  - [ ] Tablet: 1-column width in advanced section
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly dropdown size

- [ ] **SectorsFilter.tsx**
  - [ ] Desktop: 1-column width in advanced section
  - [ ] Tablet: 1-column width in advanced section
  - [ ] Mobile: Full width, single column
  - [ ] Touch-friendly dropdown size

- [ ] **ActiveFilters.tsx**
  - [ ] Desktop: Full width with flex wrap
  - [ ] Tablet: Full width with flex wrap
  - [ ] Mobile: Full width with flex wrap
  - [ ] Touch-friendly badge size and spacing

## Acceptance Criteria

### STRICT UI MATCHING REQUIREMENTS
- [ ] **Header Section (EXACT MATCH)**
  - [ ] "Smart Filters" heading with exact styling from HTML mockup
  - [ ] Advanced toggle button with settings icon and "Advanced" text
  - [ ] Save Filter Set dropdown button with exact styling and behavior

- [ ] **Basic Filters Grid (EXACT LAYOUT)**
  - [ ] 6-column grid layout: Search (2 cols), Keywords (1 col), Company (1 col), Date Range (1 col), Apply (1 col)
  - [ ] Search input with search icon, placeholder text, clear button, loading spinner
  - [ ] Helper text below search: "Try: 'customer support issues' or 'feature requests'"
  - [ ] All dropdowns with exact options as shown in HTML mockup
  - [ ] Apply button with filter icon and blue styling

- [ ] **Advanced Filters Section (COLLAPSIBLE)**
  - [ ] Collapsible section with smooth animation
  - [ ] 4-column grid: Engagement Range, Sentiment, Sectors, (empty)
  - [ ] Engagement range: Two number inputs side by side
  - [ ] Exact dropdown options as shown in HTML mockup

- [ ] **Active Filters Display (EXACT STYLING)**
  - [ ] Filter badges with exact styling from HTML mockup
  - [ ] Remove button (X) on each badge
  - [ ] "Clear all filters" link with exact styling

### STRICT RESPONSIVE DESIGN REQUIREMENTS
- [ ] **Desktop (1024px+)**
  - [ ] 6-column grid layout exactly as HTML mockup
  - [ ] Advanced section with 4-column grid
  - [ ] Full spacing and padding maintained
  - [ ] All components properly aligned

- [ ] **Tablet (768px - 1023px)**
  - [ ] 4-column grid for basic filters
  - [ ] Second row with Date Range and Apply button
  - [ ] Advanced section with 2-column grid
  - [ ] Maintained visual hierarchy and spacing
  - [ ] All dropdowns and inputs properly sized

- [ ] **Mobile (320px - 767px)**
  - [ ] Single column layout for all filters
  - [ ] Full width components (100% width)
  - [ ] Advanced section stacked vertically
  - [ ] Touch-friendly sizing (minimum 44px touch targets)
  - [ ] Proper spacing between elements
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
  - [ ] Main `SmartFilters.tsx` component with exact structure
  - [ ] 8 sub-components as specified in Technical Architecture
  - [ ] TypeScript interfaces matching HTML mockup data exactly
  - [ ] Custom hook with exact state management structure

- [ ] **EXACT STYLING MATCH**
  - [ ] Pixel-perfect match to HTML mockup styling
  - [ ] Exact color scheme from HTML mockup (hsl values)
  - [ ] Exact spacing, padding, margins from HTML mockup
  - [ ] Exact border radius, shadows, and effects

- [ ] **FUNCTIONALITY MATCH**
  - [ ] Search input with 300ms debouncing
  - [ ] Collapsible advanced section with smooth animation
  - [ ] Filter badges with remove functionality
  - [ ] Save/Load filter sets dropdown functionality

- [ ] **RESPONSIVE DESIGN IMPLEMENTATION**
  - [ ] Tailwind CSS responsive classes (sm:, md:, lg:, xl:)
  - [ ] CSS Grid with responsive breakpoints
  - [ ] Flexbox for mobile stacking
  - [ ] Proper touch targets for mobile (min 44px)
  - [ ] No horizontal scrolling on any device
  - [ ] Smooth transitions between breakpoints

### Integration Requirements
- [ ] **Dashboard Integration**
  - [ ] Filter state properly communicated to parent dashboard
  - [ ] Filter results trigger tweet list updates
  - [ ] Filter state persists during session

- [ ] **API Integration**
  - [ ] Filter service handles API communication
  - [ ] Proper error handling for API failures
  - [ ] Loading states during API calls

## STRICT IMPLEMENTATION TASKS

### Phase 1: Setup & Structure (2-3 hours)
1. **Create Exact Component Structure**
   - Create `SmartFilters.tsx` with exact HTML mockup structure
   - Create 8 sub-components in `filters/` directory
   - Set up TypeScript interfaces matching HTML mockup exactly
   - Create `useFilters.ts` hook with exact state structure

2. **Install Required shadcn/ui Components**
   - Install Input, Select, Button, Badge, Collapsible, DropdownMenu
   - Configure Tailwind CSS with exact colors from HTML mockup
   - Set up component imports and exports

### Phase 2: Basic Filters Implementation (3-4 hours)
3. **Search Filter Component**
   - Implement search input with search icon (exact positioning)
   - Add placeholder: "Search by keywords, intent..."
   - Add clear button and loading spinner (exact positioning)
   - Add helper text: "Try: 'customer support issues' or 'feature requests'"
   - Implement 300ms debouncing

4. **Dropdown Filters**
   - KeywordsFilter: All Keywords, Technology, Healthcare, Finance, Energy, Retail
   - CompanyFilter: All (2,847), Apple Inc. (1,234), Microsoft Corp. (987), Amazon.com Inc. (756), Tesla Inc. (645)
   - DateRangeFilter: Last 30 days, Last 3 months, Last 6 months, Last year, Custom range
   - Apply button with filter icon and exact styling

### Phase 3: Advanced Filters (2-3 hours)
5. **Collapsible Advanced Section**
   - Implement collapsible with smooth animation (exact timing)
   - 4-column grid layout: Engagement Range, Sentiment, Sectors, (empty)
   - EngagementFilter: Two number inputs side by side
   - SentimentFilter: All Sentiments, Positive (67%), Neutral (22%), Negative (11%)
   - SectorsFilter: Healthcare, Finance, Energy, Retail, Technology

6. **Active Filters Display**
   - Filter badges with exact styling from HTML mockup
   - Remove button (X) on each badge
   - "Clear all filters" link with exact styling

### Phase 4: Responsive Design Implementation (2-3 hours)
7. **Responsive Layout Implementation**
   - Implement Tailwind CSS responsive classes (sm:, md:, lg:, xl:)
   - Create responsive grid layouts for all breakpoints
   - Implement mobile-first approach with progressive enhancement
   - Ensure proper touch targets for mobile devices

8. **Cross-Device Testing & Optimization**
   - Test on actual devices (iPhone, iPad, Desktop)
   - Verify smooth transitions between breakpoints
   - Ensure no horizontal scrolling on any device
   - Optimize performance for mobile devices

### Phase 5: Integration & Final Testing (1-2 hours)
9. **Dashboard Integration**
   - Connect filter state to parent dashboard component
   - Implement apply filter functionality
   - Add loading states during filter application

10. **Exact UI Matching & Responsive Verification**
    - Verify pixel-perfect match to HTML mockup on desktop
    - Test responsive behavior on all breakpoints
    - Ensure exact color scheme and spacing
    - Verify all interactions work on touch devices

## STRICT DEPENDENCIES
- **shadcn/ui components ONLY**: Input, Select, Button, Badge, Collapsible, DropdownMenu
- **Tailwind CSS ONLY**: No custom CSS, only Tailwind utilities
- **React hooks**: useState, useEffect, useCallback, useMemo
- **Custom hooks**: useDebounce, useFilters
- **TypeScript**: Exact type definitions matching HTML mockup data

## STRICT IMPLEMENTATION NOTES
- **NO ADDITIONAL FEATURES**: Only implement what is visible in HTML mockup
- **NO CUSTOM STYLING**: Use only shadcn/ui components and Tailwind CSS
- **EXACT MATCH REQUIRED**: Pixel-perfect match to dashboard.html mockup
- **NO EXTRA COMPONENTS**: Only create the 8 specified sub-components

## STRICT DEFINITION OF DONE
- [ ] **EXACT UI MATCH**: Pixel-perfect match to HTML mockup (lines 222-435)
- [ ] **SHADCN UI ONLY**: No custom components or styling
- [ ] **EXACT FUNCTIONALITY**: Only features visible in HTML mockup
- [ ] **EXACT COMPONENT STRUCTURE**: 8 sub-components as specified
- [ ] **EXACT STYLING**: Colors, spacing, layout match HTML mockup exactly
- [ ] **FULLY RESPONSIVE**: Works perfectly on mobile, tablet, and desktop
- [ ] **CROSS-DEVICE TESTED**: Tested on actual devices (iPhone, iPad, Desktop)
- [ ] **NO ADDITIONAL FEATURES**: Only what is mentioned in this task
- [ ] **CODE REVIEW**: Approved by team lead
- [ ] **INTEGRATION TESTED**: Works with dashboard component
