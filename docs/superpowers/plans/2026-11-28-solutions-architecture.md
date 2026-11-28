# Solutions Architecture & Liquid Glass Mega-Menu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a three-pillar solutions architecture across Hardware, Software, and Drones, with dedicated domain hub pages (`hardware.html`, `software.html`, `drones.html`), an updated master command center (`solutions.html`), and a Glisse-inspired Liquid Glass Mega-Menu in the global navigation (`components.js`).

**Architecture:** A multi-page Hub-and-Spoke model where `components.js` provides an Apple-style Liquid Glass mega-menu with optical rim refraction and backdrop blur. Domain hubs (`hardware.html`, `software.html`, `drones.html`) provide deep technical specifications and anchor targets (`#compute`, `#networking-surveillance`, `#turnkey-labs`, `#custom-software`, etc.). `solutions.html` serves as the high-level executive overview, and `vite.config.js` registers all pages for multi-page build bundling.

**Tech Stack:** Vanilla JavaScript (Web Components), Tailwind CSS / PostCSS, Vite 8, Node.js Test Runner (`node --test`), JSDOM / HTML Parser.

**Spec:** [docs/superpowers/specs/2026-11-28-solutions-architecture-design.md](file:///Users/anubhavjaidka/Projects/ASTR-website/docs/superpowers/specs/2026-11-28-solutions-architecture-design.md)

## Global Constraints

- Muted warm gold accent: `#e6cd99` or Tailwind `gold`.
- Deep dark luxury background: `#000000` / `#0a0a0a`.
- Typography: Lora for headings, Geist/Inter for functional copy, JetBrains Mono for eyebrows/codes.
- Glisse Liquid Glass optical rims: `box-shadow: inset 0 1px 1px 0 rgba(255,255,255,0.4), inset 0 -1px 1px 0 rgba(255,255,255,0.08)`.
- Backdrop blur: `backdrop-filter: blur(32px) saturate(190%) contrast(105%)`.
- Fixed navbar offset: Anchor targets must account for the sticky/fixed header with scroll margin.
- Multi-page bundle: All new HTML pages must be registered in `vite.config.js` `build.rollupOptions.input`.
- Zero build or lint errors on completion.

---

### Task 1: Glisse Liquid Glass Mega-Menu Navigation Component

**Files:**
- Modify: `components.js:10-120`
- Modify: `index.css:1-100`
- Test: `tests/mega-menu.test.mjs`

**Interfaces:**
- Consumes: `<astr-navbar>` custom element lifecycle and styles.
- Produces: Enhanced `<astr-navbar>` with desktop Liquid Glass mega-menu dropdown and mobile expandable accordion drawer.

- [ ] **Step 1: Write the failing test for mega-menu structure and interaction states**

Create `tests/mega-menu.test.mjs`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';

test('AstrNavbar renders Glisse Liquid Glass mega-menu with 3 domains and correct anchors', () => {
  const dom = new JSDOM('<!doctype html><html><body><astr-navbar></astr-navbar></body></html>', {
    runScripts: 'dangerously',
  });
  const window = dom.window;
  global.window = window;
  global.document = window.document;
  global.HTMLElement = window.HTMLElement;
  global.customElements = window.customElements;

  // Read and execute components.js
  const code = fs.readFileSync(path.resolve('components.js'), 'utf8');
  window.eval(code);

  const navbar = window.document.querySelector('astr-navbar');
  assert.ok(navbar, 'astr-navbar should be present');

  const megaMenu = navbar.querySelector('#solutionsMegaMenu');
  assert.ok(megaMenu, 'solutionsMegaMenu should exist inside navbar');

  // Verify 3 columns exist
  const hardwareCol = megaMenu.querySelector('[data-menu-col="hardware"]');
  const softwareCol = megaMenu.querySelector('[data-menu-col="software"]');
  const dronesCol = megaMenu.querySelector('[data-menu-col="drones"]');
  assert.ok(hardwareCol, 'Hardware column should exist');
  assert.ok(softwareCol, 'Software column should exist');
  assert.ok(dronesCol, 'Drones column should exist');

  // Verify critical links and anchors
  const expectedLinks = [
    'hardware.html#compute',
    'hardware.html#networking-surveillance',
    'hardware.html#turnkey-labs',
    'velocity.html',
    'software.html#custom-software',
    'drones.html#autonomous-systems',
    'connect.html'
  ];

  for (const href of expectedLinks) {
    const link = megaMenu.querySelector(`a[href="${href}"]`);
    assert.ok(link, `Link to ${href} should be present in mega-menu`);
  }
});

test('Mobile navigation includes expandable solutions accordion', () => {
  const dom = new JSDOM('<!doctype html><html><body><astr-navbar></astr-navbar></body></html>', {
    runScripts: 'dangerously',
  });
  const window = dom.window;
  const code = fs.readFileSync(path.resolve('components.js'), 'utf8');
  window.eval(code);

  const navbar = window.document.querySelector('astr-navbar');
  const mobileSolutionsToggle = navbar.querySelector('#mobileSolutionsToggle');
  assert.ok(mobileSolutionsToggle, 'Mobile solutions toggle button should exist');

  const mobileSolutionsMenu = navbar.querySelector('#mobileSolutionsMenu');
  assert.ok(mobileSolutionsMenu, 'Mobile solutions collapsible menu should exist');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/mega-menu.test.mjs`
Expected: FAIL with missing elements (`solutionsMegaMenu`, `mobileSolutionsToggle`).

- [ ] **Step 3: Implement Glisse Liquid Glass styles in `index.css` and mega-menu markup in `components.js`**

Add CSS helper classes to `index.css`:
```css
/* Glisse Liquid Glass Effect */
.glisse-glass {
  background: rgba(10, 10, 10, 0.78);
  backdrop-filter: blur(32px) saturate(190%) contrast(105%);
  -webkit-backdrop-filter: blur(32px) saturate(190%) contrast(105%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    inset 0 1px 1px 0 rgba(255, 255, 255, 0.4),
    inset 0 -1px 1px 0 rgba(255, 255, 255, 0.08),
    0 24px 64px -12px rgba(0, 0, 0, 0.75),
    0 0 0 1px rgba(255, 255, 255, 0.06);
}

.glisse-glass-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 1px 0 rgba(255, 255, 255, 0.15);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.glisse-glass-card:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(230, 205, 153, 0.3);
  transform: translateY(-1px);
}
```

Update `AstrNavbar` inside `components.js` to render the desktop mega-menu wrapper on the "Solutions" link with mouseenter/mouseleave timers (150ms delay, 200ms exit lag), keyboard `Esc` listener, and mobile accordion toggle.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/mega-menu.test.mjs`
Expected: PASS with 2 passing tests.

- [ ] **Step 5: Commit changes**

```bash
git add components.js index.css tests/mega-menu.test.mjs
git commit -m "feat(nav): add Glisse Liquid Glass mega-menu to AstrNavbar"
```

---

### Task 2: Hardware Domain Hub Page (`hardware.html`)

**Files:**
- Create: `hardware.html`
- Test: `tests/hardware-page.test.mjs`

**Interfaces:**
- Consumes: `<astr-navbar>`, `<astr-footer>`, `index.css`, Tailwind utility classes.
- Produces: Standalone domain landing page for IT Hardware, GPU Clusters, CCTV Networking & Turnkey Labs.

- [ ] **Step 1: Write test for `hardware.html` structure and anchors**

Create `tests/hardware-page.test.mjs`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

test('hardware.html contains all required sections, anchors, and meta tags', () => {
  const filePath = path.resolve('hardware.html');
  assert.ok(fs.existsSync(filePath), 'hardware.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  // Title and SEO meta
  assert.ok(doc.title.includes('Hardware & Infrastructure'), 'Title should reflect Hardware domain');
  const metaDesc = doc.querySelector('meta[name="description"]');
  assert.ok(metaDesc && metaDesc.content.length > 20, 'Meta description should be defined');

  // Verify anchors exist
  assert.ok(doc.querySelector('#compute'), '#compute section must exist');
  assert.ok(doc.querySelector('#networking-surveillance'), '#networking-surveillance section must exist');
  assert.ok(doc.querySelector('#turnkey-labs'), '#turnkey-labs section must exist');

  // Verify offerings are mentioned in content
  const text = doc.body.textContent;
  assert.ok(text.includes('CCTV') || text.includes('Surveillance'), 'CCTV/Surveillance must be included');
  assert.ok(text.includes('GPU') || text.includes('Compute'), 'GPU Clusters must be included');
  assert.ok(text.includes('Workstation') || text.includes('Desktop'), 'Workstations/Desktops must be included');
  assert.ok(text.includes('Interactive') || text.includes('Video Wall') || text.includes('Kiosk'), 'AV/Kiosks must be included');
  assert.ok(text.includes('Smart Class') || text.includes('Auditorium'), 'Smart Class/Auditorium must be included');

  // Verify components exist
  assert.ok(doc.querySelector('astr-navbar'), '<astr-navbar> must be present');
  assert.ok(doc.querySelector('astr-footer'), '<astr-footer> must be present');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/hardware-page.test.mjs`
Expected: FAIL with `hardware.html should exist`.

- [ ] **Step 3: Create `hardware.html` with complete responsive layout and Glisse glass cards**

Implement `hardware.html` featuring:
- Hero: "Hardware & Infrastructure // High-Performance Compute, Intelligent Networking & Turnkey Labs"
- Section 1 (`#networking-surveillance`): CCTV Networking, AI Video Analytics, Structured Fiber/Copper Cabling, Managed Switches & Routing.
- Section 2 (`#compute`): GPU Clusters (H100/A100/L40S architectures), Engineering Workstations, and Enterprise Desktops.
- Section 3 (`#turnkey-labs`): Interactive Flat Panels, Video Walls, Digital Kiosks, Smart Classrooms, Auditoriums, AI & Drone Research Labs.
- Procurement & Architecture CTA block linking to `connect.html`.
- Global `<astr-navbar>` and `<astr-footer>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/hardware-page.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit changes**

```bash
git add hardware.html tests/hardware-page.test.mjs
git commit -m "feat(hardware): create hardware domain hub page with networking, compute, and turnkey labs"
```

---

### Task 3: Software Domain Hub Page (`software.html`)

**Files:**
- Create: `software.html`
- Test: `tests/software-page.test.mjs`

**Interfaces:**
- Consumes: `<astr-navbar>`, `<astr-footer>`, links to `velocity.html` and `connect.html`.
- Produces: Standalone domain landing page for Proprietary Platforms (Velocity, Orbit EMS) and Custom Enterprise Software Development.

- [ ] **Step 1: Write test for `software.html` structure and anchors**

Create `tests/software-page.test.mjs`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

test('software.html contains platforms, custom development section, and anchors', () => {
  const filePath = path.resolve('software.html');
  assert.ok(fs.existsSync(filePath), 'software.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  assert.ok(doc.title.includes('Software'), 'Title should reflect Software domain');
  assert.ok(doc.querySelector('#orbit-ems'), '#orbit-ems section must exist');
  assert.ok(doc.querySelector('#custom-software'), '#custom-software section must exist');

  // Verify link to velocity.html exists
  const velocityLink = doc.querySelector('a[href="velocity.html"]');
  assert.ok(velocityLink, 'Link to velocity.html must exist');

  const text = doc.body.textContent;
  assert.ok(text.includes('Velocity'), 'Velocity must be mentioned');
  assert.ok(text.includes('ORBIT') || text.includes('Orbit'), 'Orbit EMS must be mentioned');
  assert.ok(text.includes('Custom'), 'Custom software must be mentioned');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/software-page.test.mjs`
Expected: FAIL with `software.html should exist`.

- [ ] **Step 3: Create `software.html`**

Implement `software.html` featuring:
- Hero: "Software & Platforms // Scalable Operating Systems & Bespoke Software Engineering"
- Section 1: In-House Products:
  - Velocity Pharmacy ERP showcase with feature highlights, metrics, and CTA button to `velocity.html`.
  - ORBIT EMS (`#orbit-ems`): Workforce management, real-time shift scheduling, attendance biometrics, and automated payroll operations.
- Section 2: Custom Enterprise Software (`#custom-software`):
  - Bespoke Web & Mobile application development.
  - Private AI & Deep-Tech Integration (RAG systems, fine-tuned models, edge inference APIs).
  - High-concurrency backend pipelines and cloud infrastructure.
- Discovery CTA leading to `connect.html`.
- Global `<astr-navbar>` and `<astr-footer>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/software-page.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit changes**

```bash
git add software.html tests/software-page.test.mjs
git commit -m "feat(software): create software domain hub page with products and custom engineering"
```

---

### Task 4: Drones & Autonomous Systems Hub Page (`drones.html`)

**Files:**
- Create: `drones.html`
- Test: `tests/drones-page.test.mjs`

**Interfaces:**
- Consumes: `<astr-navbar>`, `<astr-footer>`.
- Produces: Standalone domain landing page for Autonomous Aerial Systems, Surveillance Drones, and Turnkey Drone Labs.

- [ ] **Step 1: Write test for `drones.html` structure and anchors**

Create `tests/drones-page.test.mjs`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

test('drones.html contains autonomous systems, surveillance drones, and drone labs', () => {
  const filePath = path.resolve('drones.html');
  assert.ok(fs.existsSync(filePath), 'drones.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  assert.ok(doc.title.includes('Drones') || doc.title.includes('Robotics'), 'Title should reflect Drones domain');
  assert.ok(doc.querySelector('#autonomous-systems'), '#autonomous-systems section must exist');
  assert.ok(doc.querySelector('#surveillance-drones'), '#surveillance-drones section must exist');
  assert.ok(doc.querySelector('#drone-labs'), '#drone-labs section must exist');

  const text = doc.body.textContent;
  assert.ok(text.includes('Autonomous') || text.includes('UAV'), 'Autonomous systems must be mentioned');
  assert.ok(text.includes('Surveillance') || text.includes('Inspection'), 'Surveillance/inspection must be mentioned');
  assert.ok(text.includes('Lab') || text.includes('Training'), 'Drone labs must be mentioned');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/drones-page.test.mjs`
Expected: FAIL with `drones.html should exist`.

- [ ] **Step 3: Create `drones.html`**

Implement `drones.html` featuring:
- Hero: "Robotics & Drones // Autonomous Aerial Systems & Operational Testbeds"
- Section 1: Autonomous Systems & Custom Payloads (`#autonomous-systems`).
- Section 2: Survey & Surveillance Drones (`#surveillance-drones`) with multispectral mapping, perimeter patrol, and thermal inspection.
- Section 3: Turnkey Drone Labs & Curriculum (`#drone-labs`) with academic test cages, simulators, telemetry stations, and DGCA-aligned training.
- Flight Systems CTA leading to `connect.html`.
- Global `<astr-navbar>` and `<astr-footer>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/drones-page.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit changes**

```bash
git add drones.html tests/drones-page.test.mjs
git commit -m "feat(drones): create drones and robotics domain hub page"
```

---

### Task 5: Master Hub Refinement (`solutions.html`) & Vite Multi-Page Build Integration

**Files:**
- Modify: `solutions.html:150-500`
- Modify: `vite.config.js:58-74`
- Test: `tests/solutions-master.test.mjs`

**Interfaces:**
- Consumes: All 3 domain hubs (`hardware.html`, `software.html`, `drones.html`).
- Produces: Executive master solutions landing page and successful multi-page production build.

- [ ] **Step 1: Write test for master `solutions.html` links and Vite config**

Create `tests/solutions-master.test.mjs`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

test('solutions.html links to all three domain hubs with clear teasers', () => {
  const html = fs.readFileSync(path.resolve('solutions.html'), 'utf8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  assert.ok(doc.querySelector('a[href="hardware.html"]'), 'Link to hardware.html must exist');
  assert.ok(doc.querySelector('a[href="software.html"]'), 'Link to software.html must exist');
  assert.ok(doc.querySelector('a[href="drones.html"]'), 'Link to drones.html must exist');
});

test('vite.config.js rollup inputs include hardware, software, and drones', () => {
  const config = fs.readFileSync(path.resolve('vite.config.js'), 'utf8');
  assert.ok(config.includes("hardware.html"), 'vite.config.js must include hardware.html');
  assert.ok(config.includes("software.html"), 'vite.config.js must include software.html');
  assert.ok(config.includes("drones.html"), 'vite.config.js must include drones.html');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/solutions-master.test.mjs`
Expected: FAIL because `vite.config.js` and `solutions.html` lack the domain links.

- [ ] **Step 3: Update `solutions.html` and `vite.config.js`**

1. Update `solutions.html` hero and introductory section to present the 3 pillars with Glisse Liquid Glass bento cards linking directly to `hardware.html`, `software.html`, and `drones.html`.
2. Update `vite.config.js` `build.rollupOptions.input`:
```javascript
input: {
  main: resolve(__dirname, 'index.html'),
  comingsoon: resolve(__dirname, 'coming-soon.html'),
  philosophy: resolve(__dirname, 'philosophy.html'),
  solutions: resolve(__dirname, 'solutions.html'),
  hardware: resolve(__dirname, 'hardware.html'),
  software: resolve(__dirname, 'software.html'),
  drones: resolve(__dirname, 'drones.html'),
  velocity: resolve(__dirname, 'velocity.html'),
  rd: resolve(__dirname, 'rd.html'),
  connect: resolve(__dirname, 'connect.html'),
  missiondocs: resolve(__dirname, 'mission-docs.html'),
  internship: resolve(__dirname, 'internship.html'),
  verify: resolve(__dirname, 'verify.html'),
}
```

- [ ] **Step 4: Run test and run production build**

Run:
```bash
node --test tests/solutions-master.test.mjs
npm run build
```
Expected: PASS and Vite build succeeds creating `dist/` bundles without errors.

- [ ] **Step 5: Commit changes**

```bash
git add solutions.html vite.config.js tests/solutions-master.test.mjs
git commit -m "feat(solutions): refine master solutions page and register multi-page build routes"
```

---

### Task 6: End-to-End Verification & Design QA

**Files:**
- Test: All test suites (`node --test tests/*.test.mjs`)
- Verify: Full production build (`npm run build`) and linting (`npm run lint` if configured)

- [ ] **Step 1: Run all test suites across the project**

Run: `node --test tests/*.test.mjs`
Expected: All suites pass (existing + new suites).

- [ ] **Step 2: Run full build and verify distribution assets**

Run: `npm run build`
Expected: `dist/hardware.html`, `dist/software.html`, `dist/drones.html`, and `dist/solutions.html` exist and contain all compiled assets.

- [ ] **Step 3: Commit any final polishing touches**

```bash
git add -A
git commit -m "chore: complete solutions architecture and navigation verification"
```
