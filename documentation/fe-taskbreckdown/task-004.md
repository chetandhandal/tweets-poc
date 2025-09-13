# TASK-004: Sticky Header (Topbar) Component Implementation

**ID:** TASK-004  
**Status:** To Do  
**Parent Feature:** [FEAT-004 - Frontend Component Implementation](../FeatureAndTask.md#feat-004---frontend-component-implementation)  
**Priority:** High  
**Estimated Effort:** 6-8 hours (including responsive design implementation)  

## Description
Implement a comprehensive Sticky Header (Topbar) component for the Tweets Dashboard that provides page title, real-time indicators, and quick actions. The component should follow the modular architecture defined in the C4 frontend diagram and provide both desktop and mobile-optimized views with proper responsive behavior.

## CONTEXT REFERENCES
- **Architecture Reference**: [@c4_fe_code.mmd](../arc_diagram/c4_fe_code.mmd) - Follows shared components structure
- **UI Mockup Reference**: [@dashboard.html](../html_mockups/dashboard.html) - Lines 192-218 for exact UI specifications
- **Frontend Context**: [@fe_context.md](../promte/fe_context.md) - SOLID principles and module-based architecture
- **Coding Guidelines**: Follow prefixes: + (Create), - (Remove), * (Modify), ~ (Don't touch)

## STRICT IMPLEMENTATION RULES
1. **ONLY CREATE WHAT IS MENTIONED IN THIS TASK** - Do not add extra features or components not specified
2. **USE SHADCN UI ONLY WITH TAILWIND CSS** - All UI components must be from shadcn/ui library with Tailwind CSS styling
3. **MATCH HTML MOCKUP EXACTLY** - UI must be pixel-perfect match to the dashboard.html mockup
4. **FEATURES MUST MATCH HTML MOCKUP** - Only implement features visible in the HTML mockup, no additional functionality
5. **FULLY RESPONSIVE DESIGN** - All components must work perfectly on mobile, tablet, and desktop breakpoints
6. **FOLLOW C4 ARCHITECTURE** - Align with shared components structure from c4_fe_code.mmd
7. **SOLID PRINCIPLES** - Follow SOLID principles and module-based architecture from fe_context.md

## Requirements Analysis
Based on the HTML mockup analysis (lines 192-218 in dashboard.html), the Sticky Header component should include:

### Header Container (Lines 192-218)
- **Sticky Positioning**: sticky top-0 with z-40
- **Styling**: border-b border-border bg-background
- **Layout**: Flex container with justify-between
- **Padding**: px-6 py-4 for inner content

### Left Section (Lines 195-203)
- **Page Title**: "Tweets Dashboard" with text-2xl font-semibold
- **Real-time Indicators**: Commented out live data indicator
- **Future Enhancement**: Space for real-time status indicators

### Right Section (Lines 204-216)
- **Quick Actions**: Export button with icon and text
- **User Avatar**: w-8 h-8 bg-muted rounded-full placeholder
- **Spacing**: space-x-4 between elements

### Export Button (Lines 206-213)
- **Styling**: px-3 py-2 text-sm border border-border rounded-md
- **Hover State**: hover:bg-accent transition-colors
- **Icon**: Download/export SVG icon with w-4 h-4
- **Text**: "Export" with proper spacing

### Responsive Design Requirements
Based on HTML mockup analysis and C4 architecture, the component must be fully responsive:

#### Desktop (1024px+)
- **Full Header**: Both left and right sections visible
- **Sticky Behavior**: Always visible at top
- **Full Actions**: Export button and user avatar visible
- **Proper Spacing**: px-6 py-4 padding maintained

#### Tablet (768px - 1023px)
- **Condensed Layout**: Maintained functionality with adjusted spacing
- **Touch-Friendly**: Larger touch targets for buttons
- **Responsive Text**: Adjusted text sizing if needed
- **Maintained Sticky**: Still sticky at top

#### Mobile (320px - 767px)
- **Compact Layout**: Condensed spacing and sizing
- **Essential Elements**: Title and primary actions only
- **Touch-Friendly**: Minimum 44px touch targets
- **Responsive Text**: Smaller text sizes for mobile
- **Hamburger Menu**: Space for mobile menu toggle (if needed)

## Technical Architecture
Following the C4 frontend diagram structure and STRICT implementation rules:

### Components Location (EXACT PATHS REQUIRED)
- **Main Component**: `frontend/src/shared/components/navigation/Topbar.tsx` (Following C4 shared structure)
- **Sub-components**: `frontend/src/shared/components/navigation/`
  - `TopbarTitle.tsx` - Page title and indicators section
  - `TopbarActions.tsx` - Quick actions and user section
  - `ExportButton.tsx` - Export functionality button
  - `UserAvatar.tsx` - User avatar placeholder
  - `LiveIndicator.tsx` - Real-time status indicator (future)
  - `MobileTopbar.tsx` - Mobile-specific topbar layout
- **Shared Components**: `frontend/src/shared/components/ui/` (shadcn/ui components ONLY)

### State Management (EXACT STRUCTURE REQUIRED)
- **Hook**: `frontend/src/shared/hooks/useTopbar.ts` (Following C4 shared structure)
- **Types**: `frontend/src/shared/types/navigation.ts` (Following C4 shared types)
- **Context**: `frontend/src/shared/contexts/TopbarContext.tsx` (If needed for global state)

### SHADCN UI COMPONENTS REQUIRED
- `Button` - For export and action buttons
- `Avatar` - For user avatar display
- `Badge` - For status indicators
- `Separator` - For visual separators
- `Sheet` - For mobile actions (if needed)
- `DropdownMenu` - For user menu (if needed)

### RESPONSIVE DESIGN CHECKLIST FOR EACH COMPONENT
- [ ] **Topbar.tsx**
  - [ ] Desktop: Full header with all sections
  - [ ] Tablet: Condensed layout with maintained functionality
  - [ ] Mobile: Compact layout with essential elements
  - [ ] Sticky positioning with proper z-index

- [ ] **TopbarTitle.tsx**
  - [ ] Desktop: Full title with text-2xl
  - [ ] Tablet: Responsive title sizing
  - [ ] Mobile: Condensed title with smaller text
  - [ ] Future: Space for live indicators

- [ ] **TopbarActions.tsx**
  - [ ] Desktop: Full actions with proper spacing
  - [ ] Tablet: Condensed actions with touch-friendly sizing
  - [ ] Mobile: Essential actions only
  - [ ] Proper spacing and alignment

- [ ] **ExportButton.tsx**
  - [ ] Desktop: Full button with icon and text
  - [ ] Tablet: Touch-friendly button sizing
  - [ ] Mobile: Icon-only or condensed button
  - [ ] Hover states and transitions

- [ ] **UserAvatar.tsx**
  - [ ] Desktop: Full avatar display
  - [ ] Tablet: Maintained avatar sizing
  - [ ] Mobile: Smaller avatar or hidden
  - [ ] Placeholder styling

- [ ] **MobileTopbar.tsx**
  - [ ] Desktop: Hidden
  - [ ] Tablet: Hidden
  - [ ] Mobile: Compact mobile layout
  - [ ] Touch-friendly controls

## Acceptance Criteria

### STRICT UI MATCHING REQUIREMENTS
- [ ] **Header Container (EXACT POSITIONING)**
  - [ ] Sticky positioning: sticky top-0 z-40
  - [ ] Border: border-b border-border
  - [ ] Background: bg-background
  - [ ] Layout: flex items-center justify-between
  - [ ] Padding: px-6 py-4

- [ ] **Page Title (EXACT STYLING)**
  - [ ] Text: "Tweets Dashboard"
  - [ ] Styling: text-2xl font-semibold
  - [ ] Container: Proper div structure
  - [ ] Future: Space for live indicators

- [ ] **Export Button (EXACT FUNCTIONALITY)**
  - [ ] Styling: px-3 py-2 text-sm border border-border rounded-md
  - [ ] Hover: hover:bg-accent transition-colors
  - [ ] Layout: flex items-center space-x-2
  - [ ] Icon: Download SVG with w-4 h-4
  - [ ] Text: "Export" with proper spacing

- [ ] **User Avatar (EXACT PLACEHOLDER)**
  - [ ] Styling: w-8 h-8 bg-muted rounded-full
  - [ ] Positioning: Proper spacing in right section
  - [ ] Future: Ready for user data integration

### STRICT RESPONSIVE DESIGN REQUIREMENTS
- [ ] **Desktop (1024px+)**
  - [ ] Full header with all sections visible
  - [ ] Sticky behavior maintained
  - [ ] Full export button and user avatar
  - [ ] Proper spacing and alignment

- [ ] **Tablet (768px - 1023px)**
  - [ ] Condensed layout with maintained functionality
  - [ ] Touch-friendly button sizing
  - [ ] Responsive text sizing
  - [ ] Maintained sticky behavior

- [ ] **Mobile (320px - 767px)**
  - [ ] Compact layout with essential elements
  - [ ] Touch-friendly sizing (minimum 44px touch targets)
  - [ ] Responsive text sizing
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
  - [ ] Main `Topbar.tsx` component with exact structure
  - [ ] 6 sub-components as specified in Technical Architecture
  - [ ] TypeScript interfaces matching HTML mockup data exactly
  - [ ] Custom hook with exact state management structure

- [ ] **EXACT STYLING MATCH**
  - [ ] Pixel-perfect match to HTML mockup styling
  - [ ] Exact color scheme from HTML mockup (hsl values)
  - [ ] Exact spacing, padding, margins from HTML mockup
  - [ ] Exact border radius, shadows, and effects

- [ ] **FUNCTIONALITY MATCH**
  - [ ] Sticky positioning with proper z-index
  - [ ] Responsive behavior across all breakpoints
  - [ ] Export button functionality
  - [ ] Hover states and transitions
  - [ ] Future-ready for live indicators

- [ ] **RESPONSIVE DESIGN IMPLEMENTATION**
  - [ ] Tailwind CSS responsive classes (sm:, md:, lg:, xl:)
  - [ ] CSS positioning with responsive breakpoints
  - [ ] Flexbox for responsive layout
  - [ ] Proper touch targets for mobile (min 44px)
  - [ ] No horizontal scrolling on any device
  - [ ] Smooth transitions between breakpoints

### Integration Requirements
- [ ] **Layout Integration**
  - [ ] Topbar state properly managed
  - [ ] Proper z-index layering with sidebar
  - [ ] Integration with DashboardLayout
  - [ ] Context provider for topbar state (if needed)

- [ ] **Navigation Integration**
  - [ ] Proper page title management
  - [ ] Export functionality integration
  - [ ] User avatar integration (future)
  - [ ] Live indicators integration (future)

## STRICT IMPLEMENTATION TASKS

### Phase 1: Setup & Structure (1-2 hours)
1. **Create Exact Component Structure**
   - Create `Topbar.tsx` with exact HTML mockup structure
   - Create 6 sub-components in `navigation/` directory
   - Set up TypeScript interfaces matching HTML mockup exactly
   - Create `useTopbar.ts` hook with exact state structure

2. **Install Required shadcn/ui Components**
   - Install Button, Avatar, Badge, Separator, Sheet, DropdownMenu
   - Configure Tailwind CSS with exact colors from HTML mockup
   - Set up component imports and exports

### Phase 2: Desktop Topbar Implementation (2-3 hours)
3. **Topbar Container**
   - Implement sticky positioning with exact styling
   - Add proper z-index and border styling
   - Set up flex layout with justify-between

4. **Title Section**
   - Implement "Tweets Dashboard" title with exact styling
   - Add container structure for future live indicators
   - Ensure proper spacing and alignment

5. **Actions Section**
   - Implement export button with exact styling and icon
   - Add user avatar placeholder with exact styling
   - Ensure proper spacing and hover states

### Phase 3: Responsive Design Implementation (2-3 hours)
6. **Mobile Topbar Implementation**
   - Implement mobile-specific layout
   - Add responsive text sizing
   - Ensure touch-friendly controls

7. **Cross-Device Testing & Optimization**
   - Test on actual devices (iPhone, iPad, Desktop)
   - Verify smooth transitions between breakpoints
   - Ensure no layout breaking or overflow issues
   - Optimize performance for mobile devices

### Phase 4: Integration & Final Testing (1-2 hours)
8. **Layout Integration**
   - Connect topbar to DashboardLayout
   - Implement proper z-index layering
   - Add context provider if needed
   - Ensure proper integration with sidebar

9. **Exact UI Matching & Responsive Verification**
   - Verify pixel-perfect match to HTML mockup on desktop
   - Test responsive behavior on all breakpoints
   - Ensure exact color scheme and spacing
   - Verify all interactions work on touch devices

## STRICT DEPENDENCIES
- **shadcn/ui components ONLY**: Button, Avatar, Badge, Separator, Sheet, DropdownMenu
- **Tailwind CSS ONLY**: No custom CSS, only Tailwind utilities
- **React hooks**: useState, useEffect, useCallback, useMemo, useContext
- **Custom hooks**: useTopbar, useMediaQuery
- **TypeScript**: Exact type definitions matching HTML mockup data

## STRICT IMPLEMENTATION NOTES
- **NO ADDITIONAL FEATURES**: Only implement what is visible in HTML mockup
- **NO CUSTOM STYLING**: Use only shadcn/ui components and Tailwind CSS
- **EXACT MATCH REQUIRED**: Pixel-perfect match to dashboard.html mockup
- **NO EXTRA COMPONENTS**: Only create the 6 specified sub-components
- **FOLLOW C4 ARCHITECTURE**: Align with shared components structure
- **SOLID PRINCIPLES**: Follow SOLID principles and module-based architecture

## STRICT DEFINITION OF DONE
- [ ] **EXACT UI MATCH**: Pixel-perfect match to HTML mockup (lines 192-218)
- [ ] **SHADCN UI ONLY**: No custom components or styling
- [ ] **EXACT FUNCTIONALITY**: Only features visible in HTML mockup
- [ ] **EXACT COMPONENT STRUCTURE**: 6 sub-components as specified
- [ ] **EXACT STYLING**: Colors, spacing, layout match HTML mockup exactly
- [ ] **FULLY RESPONSIVE**: Works perfectly on mobile, tablet, and desktop
- [ ] **CROSS-DEVICE TESTED**: Tested on actual devices (iPhone, iPad, Desktop)
- [ ] **C4 ARCHITECTURE COMPLIANT**: Follows shared components structure
- [ ] **SOLID PRINCIPLES**: Follows SOLID principles and module-based architecture
- [ ] **NO ADDITIONAL FEATURES**: Only what is mentioned in this task
- [ ] **CODE REVIEW**: Approved by team lead
- [ ] **INTEGRATION TESTED**: Works with DashboardLayout component
