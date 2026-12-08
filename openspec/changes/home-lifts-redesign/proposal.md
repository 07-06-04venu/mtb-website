# Change: Redesign Home Lifts category - unify into single card with dedicated page

## Why
The Solutions section currently shows "Home Lifts" and "Belt-Driven Home Lifts" as two separate cards, causing duplication. Users need a single premium entry point that presents both technologies (Rope-Driven and Belt-Driven Home Lifts) on a dedicated page with proper comparison.

## What Changes
- **BREAKING**: Consolidate Home Lifts and Belt-Driven Home Lifts into one unified "Home Lifts" card in Solutions preview
- Add a new dedicated route `/solutions/home-lifts` with premium page showcasing both Rope-Driven and Belt-Driven Home Lifts
- Update Solutions page and data structures to reflect consolidated approach
- Add technology comparison table
- Update navigation and CTAs to link to the dedicated page

## Impact
- Affected specs: `home-lifts`, `solutions`
- Affected code: 
  - `src/components/sections/SolutionsPreview.tsx`
  - `src/pages/Solutions.tsx` 
  - `src/data/products.ts`
  - `src/App.tsx`
  - `src/data/images.ts`
  - New: `src/pages/HomeLifts.tsx`
  - New: `src/styles/home-lifts.css`
