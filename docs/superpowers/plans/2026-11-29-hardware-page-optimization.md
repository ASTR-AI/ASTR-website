# Hardware Page Codebase Optimization Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Optimize `hardware.html` and `hardware.js` by eliminating off-screen canvas loops, consolidating window resize listeners, purging dead DOM references, improving accessibility, and verifying with headless Chrome and test suite.

**Architecture:** 
1. Use `IntersectionObserver` on all 4 canvas containers (`hardwareIsometricCanvas`, `topologyCanvas`, `ledSimCanvas`, `avSpaceCanvas`) plus a global `visibilitychange` listener (`document.hidden`) and `prefers-reduced-motion` checks to eliminate off-screen/idle animation CPU churn.
2. Remove dead DOM queries and functions left over from recent refactors (`heroConsoleImg`, `heroConsoleBadge`, `heroConsoleJumpBtn`, `storyPrevBtn`, `storyNextBtn`, `heroPhotoViewport`, `viewMode3DBtn`, `viewModePhotoBtn`, `setViewMode`, `initDroneLabEngine`).
3. Replace 9 disparate window resize listeners with a single throttled RAF resize dispatcher.
4. Add ARIA accessibility labels to range sliders and canvas elements.

**Tech Stack:** JavaScript (ES Modules), HTML5 Canvas 2D, Tailwind CSS, Vite, Node.js test runner, Chrome DevTools Protocol.

**Spec:** Current conversation audit findings on `http://localhost:5173/hardware.html`.

## Global Constraints
- Preserve all existing UI visual design and interactive mechanics (3D isometric orbit, topology hover, LED wall calculation, AV space switching, whiteboard drawing).
- All 133 automated tests in `tests/*.test.mjs` (specifically `tests/hardware-page.test.mjs`) must pass at every step.
- Zero ESLint/Prettier errors on modified files.

---

### Task 1: Pause Canvas Animation Loops Off-Screen and When Tab is Hidden

**Files:**
- Modify: `hardware.js`
- Test: `tests/hardware-page.test.mjs` and scratch profiler `scratch/test_raf_callers.mjs`

- [ ] **Step 1: Check baseline rAF calls before changes**
- [ ] **Step 2: Implement visibility and viewport observers for the 3 unobserved canvas loops (`renderTopology`, `drawLedWall`, `drawAvSpace`) and wire up `document.hidden`**
- [ ] **Step 3: Support `prefers-reduced-motion` in canvas render loops**
- [ ] **Step 4: Verify with scratch profiler that off-screen rAF calls drop to 0**
- [ ] **Step 5: Run `node --test tests/hardware-page.test.mjs` to ensure zero regressions**

---

### Task 2: Purge Orphan DOM Queries and Dead Code

**Files:**
- Modify: `hardware.js`
- Test: `tests/hardware-page.test.mjs`

- [ ] **Step 1: Remove unused DOM queries (`heroConsoleImg`, `heroConsoleBadge`, `heroConsoleJumpBtn`, `storyPrevBtn`, `storyNextBtn`, `heroPhotoViewport`, `viewMode3DBtn`, `viewModePhotoBtn`)**
- [ ] **Step 2: Remove `setViewMode()` and dead button listeners**
- [ ] **Step 3: Remove unused `img` property assignments in `solutions` data and remove empty stub `initDroneLabEngine`**
- [ ] **Step 4: Verify with `node --test tests/hardware-page.test.mjs`**

---

### Task 3: Consolidate 9 Window Resize Listeners

**Files:**
- Modify: `hardware.js`
- Test: `tests/hardware-page.test.mjs`

- [ ] **Step 1: Create a single lightweight throttled window resize dispatcher using `requestAnimationFrame`**
- [ ] **Step 2: Replace individual `window.addEventListener('resize', ...)` occurrences across `hardware.js`**
- [ ] **Step 3: Verify canvas resizing and pill indicator position logic remains functional**
- [ ] **Step 4: Verify with `node --test tests/hardware-page.test.mjs`**

---

### Task 4: Accessibility & Semantic Improvements in HTML

**Files:**
- Modify: `hardware.html`
- Test: `tests/hardware-page.test.mjs`

- [ ] **Step 1: Add `aria-label` to `#wallWidthSlider` and `#wallHeightSlider`**
- [ ] **Step 2: Add `role="img"` and descriptive `aria-label` with fallback text inside all 5 `<canvas>` elements**
- [ ] **Step 3: Remove misleading `cursor-pointer` class from `#avSpaceCanvas`**
- [ ] **Step 4: Verify with `node --test tests/hardware-page.test.mjs`**

---

### Task 5: Formatting, Full Test Suite & Performance Verification

**Files:**
- Format: `hardware.js`, `hardware.html`
- Test: Full test suite (`node --test tests/*.test.mjs`) + Vite build (`npm run build`) + ESLint (`npx eslint hardware.js`)

- [ ] **Step 1: Run `npx prettier --write hardware.js hardware.html`**
- [ ] **Step 2: Run `npx eslint hardware.js` to ensure 0 errors**
- [ ] **Step 3: Run `node --test tests/*.test.mjs` (all 133 tests must pass)**
- [ ] **Step 4: Run `npm run build` to confirm production assets build cleanly**
- [ ] **Step 5: Run live Chrome profiler on `http://localhost:5173/hardware.html` to confirm 0 errors and optimal performance**
