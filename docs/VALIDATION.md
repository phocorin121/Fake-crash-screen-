# Web v9 — size screens and display/surface fixes (2026-11-10)

Work branch: `feature/arthropod-realism-v9`; Draft PR #2 targets `feature/web-prototype-v9`. Original base: `b4bf07fd2481d331635d8463d5b99840ac2972db`. This revision follows the user's explicit request to keep and improve LCD bleeding, glitch, dead pixels, Fake Explore and backlight bleed.

## Implemented

| Request | Result |
| --- | --- |
| LCD bleeding | Original generated transparent LCD-damage texture with irregular ink edges and fine colored defects. Damage is visible at start; tapping adds a new growing leak. |
| Glitch / display fault | Displaced image bands, scan rows, a localized noise band and a stuck column. Updates are limited to 320ms epochs and composited surfaces are cached. No full-screen flashing. A screenshot background shows image displacement most clearly. |
| Dead pixels | Visible at start with small dead-pixel clusters and colored stuck subpixels. Tap to add a cluster; stable defects no longer redraw continuously. |
| Fake Explore | Seven original themes now use a packaged atlas of generated fictional photos. Scroll to load more posts; tap a post to open its image and caption. Fictional/AI-generated labels remain visible. |
| Backlight bleed | Localized edge/corner glows against a dark display, visible in preview and immediately on start. |
| Low battery | Starts at **1%**, stays there for about 6.5 seconds at normal speed, then simulates power off. Restart restores 1%; the real device battery is never read or changed. |
| Crawling bugs | Three separate home cards/previews: **Small (12 species), Medium (12), Large (4)**. All 28 exact Japanese/English names remain available. Small creatures are enlarged to readable sizes instead of the former 1.4–7px bodies. |
| Fingerprints | Generated ridge/grease textures replace blurry circles. Tap adds a print; swiping over prints reduces their residue and removes wiped prints. Two initial prints make the effect visible immediately. |
| Dried water stains | **Removed at the user's explicit request.** No home card, preview or runtime renderer remains. |
| Trapped dust | Preview and start immediately show dark particles, fine fibres and small local bubbles. Tap adds another speck; exit/start restores the initial state. |

There are now **19 home cards**: the original 18 minus dried water stains, plus two additional size-specific bug cards. Other experiences, Settings, sound/vibration controls, saved preferences, language switching, delayed starts, custom backgrounds and two-second long-press return remain. Reset remains absent at the user's earlier request.

Each insect size screen has its own species preference. Legacy `type` preferences are retained and used when appropriate for that size. Each screen offers its size-specific mixed mode and an optional all-28-species mixed mode rendered at that screen's size. Display defaults: small 16–20 CSS-pixel bodies; medium 28–42; large 56–84. The optional 75–240% scale control remains. These are visual presets for readability, not physical/taxonomic size calibration.

Real effect canvases replace emoji-only previews for the requested display/surface effects. The Start button is fixed at the bottom of the preview viewport, so long settings forms do not hide the way to try an effect. Pointer interactions and the two-second exit still work, including small finger jitter and swipe cancellation.

## Verification

`node tools/check.cjs` and `git diff --check` passed. All **18 automated browser checks passed**, with **zero browser exceptions**, in headless Edge 157.0.4341.42 with touch emulation. Tested 390×844, 320×568, 768×1024 and 1440×900, DPR 2. See [browser-results.json](validation/browser-results.json).

The suite covers all 19 card/preview/start routes; all 28 exact bilingual species names across the three sizes; readable size bounds, size-specific and all-species mixed modes; count/scale/speed and preference persistence; Settings and malformed storage; taps, swipes, bubble dragging, fingerprint addition/wiping, dust addition/restart; two-second hold timing and jitter; five-second delayed starts/cancellation; all seven photo feed themes and post opening/closing; reduced motion and simulated hidden-tab pausing; bounded turning, planted gait, edge entry, ant separation and caches; resize state; 1%-to-off/restart; packaged image loading; background choices/custom image persistence; static redraw stopping; removed water-stain card; and offline local-file opening without external runtime requests.

Desktop performance sample: ten large photo-textured millipedes over 2.5 seconds, 150 frames, approximately **60.0fps**, median drawing **1.4ms**, p95 **4.6ms**, 28 cached models. This short desktop measurement does not establish physical-phone performance, battery use or temperature.

The actual in-app browser was reloaded and separately checked. The three new bug cards and removed water-stain card appeared, saved user selections remained, the dust preview started successfully and showed particles/fibres, a tap added dust, and a 2.15-second hold returned to the preview. The enlarged Small screen also started, animated and returned by long press. Its fixed Start button was visible without scrolling.

## Current visual evidence

| View | Capture |
| --- | --- |
| All 19 cards, including three bug sizes | [Home](validation/v3-home.png) |
| Small / medium / large running effects | [Small](validation/v3-bugs-small.png), [medium](validation/v3-bugs.png), [large](validation/v3-bugs-large.png) |
| Actual in-app Small preview with fixed Start | [In-app preview](validation/in-app-small-preview-v3.png) |
| LCD bleeding / glitch / dead pixels | [LCD](validation/v3-bleed.png), [glitch](validation/v3-glitch.png), [pixels](validation/v3-pixels.png) |
| Backlight / 1% battery | [Backlight](validation/v3-backlight.png), [battery](validation/v3-battery.png) |
| Fingerprints / trapped dust | [Fingerprints](validation/v3-smudge.png), [dust](validation/v3-dust.png), [actual in-app dust](validation/in-app-dust-v3.png) |
| Fictional photo posts | [Explore](validation/v3-explore.png) |
| All 28 enlarged specimens, labeled with new size groups | [Gallery](validation/anatomy-gallery.png) |

Historical comparisons remain: [original v9 spider](validation/before-spider.png), [original v9 centipede](validation/before-centipede.png), [first PR procedural gallery](validation/before-photo-gallery.png) and [earlier preview](validation/before-photo-preview.png). The gallery enlarges specimens for inspection; running effects use the selected size/scale.

Asset paths, sources and final prompts: [provenance](../ASSET_LICENSES.md), [generation record](../assets/GENERATION_PROMPTS.md). All imagery is project-generated and packaged locally. User-selected backgrounds remain in the browser and are not uploaded or committed.

## Remaining limitations / proposed work

Photo-style generated anatomy and mesh gait are approximations. Full 3D lighting, physically exact leg contacts and continuous flight/wing physics are not implemented. Body separation is approximate with enlarged species/high counts. Feed photos are a finite original atlas reused for the fictional feed.

Glitch can displace a canvas/photo background; browser security prevents directly capturing arbitrary underlying DOM pixels for that distortion. Current-page mode still permits translucent effect overlays. The backlight and low-battery simulations intentionally show a dark display to make those effects visible.

Sound/vibration options and persistence are tested, but physical audio/haptics are not verified. Automated background pausing uses a simulated visibility event. No Android/Kotlin/Compose/APK/AAB, system Back, Safari or physical-device/battery/temperature validation is claimed. A separate moving-water-droplet/liquid-water-damage effect has not been added.

Offline file opening requires `index.html`, `arthropods.js`, `glass.js`, `screen-effects.js` and the `assets` folder. No PWA/service-worker cache is claimed.
