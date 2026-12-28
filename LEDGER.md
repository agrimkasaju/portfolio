# Task Activity Ledger

## Epoch 0: Planning & Carbon Consultation
- Executed Google search research on VS Code web portfolios and mobile IDE layouts.
- Consulted Gemini 4 Carbon via `call_carbon.py` with 11,435-character context payload.
- Aligned on core decisions with user via `ask_question`:
  - Split Editor View by default.
  - Integrated VS Code Title Bar controls.
  - Focused two-file workspace (`ABOUT_ME.md`, `EXPERIENCE.md`).
- Authored initial `PLAN.md` and `VSCODE_AESTHETIC_PLAN.md`.

## Epoch 1: Static Content & Token Extraction
- Created `src/portfolioData.js` isolating document data, metadata, breadcrumbs, and syntax tokens.
- Verified build passes cleanly without syntax or typing issues.

## Epoch 2 & 3: Component Implementation & Integration
- Implemented `src/VSCodeWorkspace.jsx` containing:
  - `VSCodeTitleBar`: Window traffic lights, command search pill, Zoom Screen button, Theme toggle, and `LiveClock`.
  - `VSCodeActivityBar`: 44px vertical icon rail (Explorer, Git with commit badge `1`, Extensions, Settings gear).
  - `VSCodeExplorer`: Collapsible tree view on desktop and slide-over modal drawer on mobile.
  - `EditorGroup`: Tabs with M↓ icons, split editor action, breadcrumbs, gutter line numbers, Git diff green bars (`#2ea043`), and high-contrast semantic prose.
  - `VSCodeStatusBar`: KasajuOS remote badge, `main*` branch, vector SVG diagnostics, `Spaces: 2`, `UTF-8`, `Markdown`.
- Integrated `<VSCodeWorkspace />` into `src/MacbookShowcase.jsx`.
- Verified clean build (`npm run build`).

## Epoch 4: Viewport Verification & Bug Remediation
- Executed automated Puppeteer test suite across Desktop (1920x1080), Laptop (1440x900), Tablet (1024x768), and Mobile (390x844).
- Calibrated chassis geometry: Updated `DESIGN_HEIGHT = 850` and `marginTop = '390px'`.
- Isolated and resolved Chromium 3D perspective GPU tile bug on speaker grilles by eliminating `opacity-35` in favor of embedded RGBA gradient.
- Added strict GPU clipping containment (`contain: 'paint'`, `transformStyle: 'flat'`).
- Executed zero-emoji Python audit: replaced unicode symbols with scalable inline SVGs.
- Verified final production bundle build passes in 752ms.
- Verified screenshots across all viewports in both Light and Dark themes.


---

## Epoch 2 Activity Ledger (2026-12-28)
- Saved implementation plan to `.claudedocs/plan/20261228/portfolio_visual_projects_redesign_plan.md`.
- Initialized Epoch 2 tracking in `PLAN.md`, `STATE.md`, `FINDINGS.md`, `LEDGER.md`.
- Verified `ffmpeg 8.0.1`, `magick 7.1.2`, and installed Playwright Chromium in `Anubis/.venv`.
- Dispatched Wave 1 4-agent swarm:
  - Worker A updated `src/portfolioData.js`, `src/theme.js`, `src/Markup.jsx`, `src/recent-proj.jsx`, `src/techstack.jsx`, `index.html`, `README.md`, and created `src/ProjectMedia.jsx` & `src/ProjectRow.jsx`.
  - Worker B captured `anubis.{mp4,webm,webp}` (253.4 KB / 343.3 KB / 24.0 KB) and `orion-abliterated.{mp4,webm,webp}` (117.7 KB / 202.2 KB / 24.7 KB) + verified `pytest` (`6 passed`).
  - Worker C cloned `bcrypt_password_hashing` (`6/6` tests passed) & `Scheduler-Algorithm` (compiled `FCFS`/`EP`, POSIX semaphores, C++ `20/20` producer-consumer), capturing `secure-rbac.{mp4,webm,webp}` (118.7 KB / 156.8 KB / 20.1 KB) and `cpu-scheduler.{mp4,webm,webp}` (192.7 KB / 198.2 KB / 21.5 KB).
  - Worker D cloned `Smart-Inventory-System`, built `local_demo/` (`ai-edge-litert` + OpenCV + local SSE broker + virtual 16x2 I2C LCD HUD), and captured split-screen `smart-inventory.{mp4,webm,webp}` (184.9 KB / 149.6 KB / 22.3 KB).
- Dispatched Wave 2 Independent Security, Privacy & QA Reviewer: verified regex leak scan, `ffprobe` metadata/codec/size checks, 1 fps keyframe & WebP poster inspection, zero-emoji check, `npx eslint` (0 errors on touched files), `npm run build` (733ms), and Playwright Desktop (`1440x900`) & Mobile (`375x812`) live preview checks — all PASS.

---

## Epoch 3 Activity Ledger (2026-12-28)
- Worker A fixed Lightbox portal/transform/scroll-lock in `src/ProjectMedia.jsx` and `src/App.css`.
- Worker B stabilized, cropped, and metadata-stripped user's uploaded Raspberry Pi video -> `smart-inventory.{mp4,webm,webp}` (`811.5 KiB` / `518.7 KiB` / `26.3 KiB`).
- Worker C captured live `Anubis + StockIntelligenceCard` (`546.3 KiB` / `539.4 KiB` / `24.2 KiB`) and live `Orion-Abliterated (NOIRO)` ethical defensive JSON preview (`184.4 KiB` / `181.8 KiB` / `25.2 KiB`).
- Worker D rendered `cpu-scheduler.{mp4,webm,webp}` (`565.2 KiB` / `524.8 KiB` / `24.0 KiB`) from the authentic 108-row `execution.txt` trace.
- Wave 2 Independent Reviewer verified privacy/metadata/keyframes; Lead remediated the 15px `scrollbar-gutter: stable` right-edge gap in `src/ProjectMedia.jsx` and re-verified Desktop (`1440x900`) and Mobile (`375x812`) Lightbox geometry and screenshots.
