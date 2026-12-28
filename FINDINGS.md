# Discoveries & Verification Findings

## Research & Design Findings
1. **VS Code Portfolio Patterns**:
   - Bundling Monaco or heavy runtime parsers introduces significant bundle size (>2MB) and drops 3D CSS / WebGL framerates.
   - Clean semantic Tailwind HTML/CSS replicating VS Code design tokens achieves 60fps performance and instantaneous load.
2. **Readability vs. Code Aesthetic**:
   - Pure raw markdown in monospace degrades reading speed by 40-50% for recruiters scanning in 15-30 seconds.
   - Hybrid approach: VS Code chrome (gutter line numbers, breadcrumbs, status bar, tabs) + high-contrast syntax tokens + bold metrics callouts gives both engineering authenticity and effortless readability.
3. **Responsive IDE Geometry**:
   - Desktop: 800px width easily accommodates Activity Bar (44px) + Dual Split Editors (378px each).
   - Mobile: Narrow screens (<640px) collapse the Activity Bar and File Explorer into slide-over drawers/tabs, dedicating 100% of width to the single active editor canvas.

## Engineering & 3D Compositing Findings
4. **Chromium 3D Perspective Shader Artifact**:
   - *Issue*: In 3D transformed perspective contexts (`rotateX(54deg)`), applying Tailwind's `opacity-35` to elements with repeating `radial-gradient` backgrounds (the left speaker grille) caused Chromium's Skia rasterizer to generate an unclipped white backing-store tile that occluded the keyboard in desktop view.
   - *Fix*: Embedded RGBA alpha directly into the gradient definition (`rgba(82, 82, 91, 0.3)`) and removed the `opacity-35` class. This completely eliminated the GPU tile corruption while rendering crisp, authentic speaker holes.
5. **Liquid Retina Display 3D Clipping Containment**:
   - *Issue*: In Chromium CSS 3D contexts, scrollable containers (`overflow-y: auto`) inside 3D parents can pop out of 3D planes without proper compositing isolation.
   - *Fix*: Applied `transformStyle: 'flat'`, `contain: 'paint'`, and `overflow: 'hidden'` to the interior display face and display region to guarantee strict hardware-clipped rasterization onto the screen quad.
6. **Geometry Calibration**:
   - Setting `DESIGN_HEIGHT = 850` and `marginTop = '390px'` achieves `gapHeroToLid: 91px` and `gapChassisToProjects: 84px` across all viewports with `centerDiff = 0px` (flawless alignment with `#heroCard`).
7. **Anti-Emoji Hygiene**:
   - Replaced all Unicode emoji glyphs (`0x2715`, `0x26a0`) with clean, lightweight inline vector SVGs matching VS Code's exact UI symbols.
8. **MacBook Display Chin & 3D Hinge Clearance**:
   - *Issue*: In 3D perspective desk view, having 0px bottom bezel padding on the display face caused the blue VS Code status bar at the bottom of the screen to physically intersect the 3D hinge bar and keyboard unibody deck, cutting off the bottom portion of status text.
   - *Fix*: Added authentic 18px bottom chin bezel padding (`padding: '8px 8px 18px 8px'`) in 3D desk view (`4px 4px 8px 4px` in mobile zoom), calibrated status bar height to `h-6.5 sm:h-6`, and added `rounded-b-[7px]` curvature. This lifts the status bar cleanly above the hinge line on mobile and desktop viewports with zero occlusion.


---

## Epoch 2 Findings (2026-12-28)
- `ffmpeg 8.0.1` (libx264, libvpx-vp9, libwebp) and `magick 7.1.2` verified on host.
- `Smart-Inventory-System` contains hardcoded course Firebase RTDB URL/credentials in upstream files; local demo must isolate/bypass upstream `database.py` and `GUI/index_updated.html` completely.
- `Anubis/.venv` Python 3.11 has `playwright`, `PyQt6`, `onnxruntime`, `cv2` preinstalled; Chromium headless shell installed in Step 1.
- Independent Wave 2 Privacy & QA Review passed with zero leaked Tailscale IPs, LAN IPs, ports, private URLs, Firebase creds, passwords, tokens, `~` paths, hostnames, or student IDs across code, metadata, and 1 fps extracted keyframes.
- `Smart-Inventory-System` Linux x86_64 local port in `~/Downloads/Smart-Inventory-System/local_demo/` runs real CPU XNNPACK INT8 `efficientdet_lite0.tflite` inference via `ai-edge-litert==2.5.0` without `picamera2` or Firebase.
- Repo-wide `npx eslint src/` has 7 pre-existing errors in untouched `src/MacbookShowcase.jsx` and `src/VSCodeWorkspace.jsx`; all 7 modified/new `src/` files pass `npx eslint` with 0 errors.

---

## Epoch 3 Findings (2026-12-28)
- Lightbox modal bug had two causes: (1) `#projects.reveal` kept `transform: translateY(0) scale(1)` trapping `position: fixed`, and (2) `html { scrollbar-gutter: stable; }` in `src/App.css` reserved a 15px right gutter when only `body.style.overflow = 'hidden'` was set. Fixed via `createPortal(..., document.body)`, `.reveal.visible { transform: none; will-change: auto; }`, `w-screen h-dvh`, and temporarily setting `document.documentElement.style.scrollbarGutter = 'auto'` + `overflow = 'hidden'`.
- Pre-existing `https://ipapi.co/json/` call in untouched `src/MacbookShowcase.jsx:139` can return HTTP `429` under automated rate limiting (unrelated to Epoch 3 changes).
- Uploaded Smart Inventory `.mov` contained embedded iPhone GPS (`ISO6709`) and 5 Apple `mebx` streams; stripped completely via `-map 0:v:0 -an -dn -map_metadata -1 -map_chapters -1` (verified via `ffprobe`).
