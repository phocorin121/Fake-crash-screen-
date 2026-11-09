# Web v9 photo-realism revision — validation

Base: `feature/web-prototype-v9` at `b4bf07fd2481d331635d8463d5b99840ac2972db`. This revision continues Draft PR #2 on `feature/arthropod-realism-v9`.

## Implemented

- Replaced the first revision's procedural insect drawings with an original AI-generated **photo-style transparent atlas** for all 28 species. It contains fine cuticle texture, hairs, scales, translucent wings, mottled markings and distinguishable body shapes. These are generated visuals, not photographs of collected specimens.
- Cached eight-phase mesh deformation moves the photographed appendages while keeping the body texture stable. Gait follows distance travelled and stops when the creature stops. Preserved curved headings, acceleration, pauses, edge entry/exit, ant trails, local separation, short flea/springtail hops and tap-to-flee.
- Retained all exact original English/Japanese species names, mixed mode, count, speed, size and preference keys. Tiny species still have small 1.4–4 CSS-pixel body defaults. The enlarged anatomy preview and creature home cards now show the new photo-style assets.
- Added a separate original transparent glass atlas for **cracked glass and screen punctures**. Replaced the geometric crack routine and emoji previews/cards for these two effects with photographed-style irregular branching fractures, fine chips and broken glass edges. Taps still place damage at the selected position.
- **Removed the Reset button at the user's explicit request.** Restart by holding for two seconds to return and starting again. This latest instruction takes precedence over the original task's reset-button validation expectation.
- Removed the effect view's PRANK SCREEN / DEMO watermark, artificial gradient and stripes. Added light, dark, current-page and custom-photo backgrounds. A user-selected photo/screenshot is resized and stored only in the browser, never posted to a server.
- Kept a small visible two-second exit hint; removed the scrollbar during effects and restored page scrolling on exit. Long presses tolerate small finger movement; swipes cancel the hold and pointer capture handles releases reliably.
- All 18 existing experiences remain. The previous fixes for Explore start errors, delayed starts, listener/observer cleanup, malformed preferences and resizing remain in place.
- Packaged alpha-preserving WebP assets; no CDN or external runtime image requests. Active creatures remain capped at 10, DPR at 2, model cache at 28 and gait-frame cache at 224. Background tabs pause, reduced motion uses static creatures, and static damage/glass effects redraw only after interactions or resizing.

## Verification

`node tools/check.cjs` and `git diff --check` passed. All **15 browser checks passed**, with **zero browser exceptions**, in headless Microsoft Edge 157.0.4341.42 with touch emulation. Viewports: 390×844, 320×568, 768×1024 and 1440×900; DPR 2. See the [full result](validation/browser-results.json).

Coverage includes all 18 cards and starts; all 28 selectors and exact bilingual names; count/scale/speed and saved settings; tapping and swiping; restart via exit/start; two-second long-press timing and jitter; five-second delayed starts and cancellation; all seven fictional Explore themes; language changes; reduced motion; simulated visibility changes; gait stop/turn/entry behavior; ant separation and bounded caches; resizing; battery depletion/restart; background choices, local image selection and persistence; transparent photo/glass asset loading; absence of Reset; static-effect redraw stopping; offline local-file opening without external runtime requests.

The final 2.5-second desktop sample with ten photo-textured millipedes recorded approximately **56.5fps**, median drawing **0.6ms**, p95 **1.5ms**, with 28 cached model entries. This is a short desktop measurement, not sustained phone performance or a 60fps guarantee on a physical device.

The **actual in-app browser** was also reloaded and checked: the new glass preview appeared, tapping produced the new fracture texture, the scrollbar and Reset button were absent, and a 2.15-second pointer hold returned to the preview. [In-app screenshot](validation/in-app-broken.png).

## Visual evidence

The original v9 baselines remain available. Additional “before photo” captures are from the first PR revision, before this user-requested replacement.

| View | Before | Current |
| --- | --- | --- |
| Spider effect | [First revision](validation/before-photo-spider.png) | [Photo-style revision](validation/after-spider.png) |
| Anatomy gallery | [Procedural models](validation/before-photo-gallery.png) | [28 photo-style species](validation/anatomy-gallery.png) |
| Japanese preview | [First revision](validation/before-photo-preview.png) | [Updated preview](validation/after-preview.png) |
| Screen crack | — | [Effect](validation/after-broken.png), [preview](validation/after-broken-preview.png), [actual in-app view](validation/in-app-broken.png) |
| Screen hole | — | [Effect](validation/after-hole.png), [preview](validation/after-hole-preview.png) |
| Original v9 insects | [Spider](validation/before-spider.png), [house centipede](validation/before-centipede.png) | [Updated house centipede](validation/after-centipede.png) |

The gallery enlarges species for inspection; the running effect uses the user's size setting. Source, output paths and final prompts: [asset provenance](../ASSET_LICENSES.md), [generation record](../assets/GENERATION_PROMPTS.md).

## Remaining limitations / proposed work

All 18 original effects remain: broken glass, screen hole, LCD bleeding, glitch, green line, dead pixels, crawling bugs, spider crawl, fog wipe, smudges, peeling protector, Fake Explore, eyelash, dried water stains, backlight bleed, trapped dust, ghost image and simulated battery drain. Settings remains separate.

The incoming source has dried water stains and an eyelash effect, but no distinct moving-water-droplet/liquid-water-damage experience or separate general surface-hair experience. Those have not been newly implemented or reported complete.

Photo-style generated anatomy and mesh gait are approximations. Continuous flight, physically simulated wing beats, full inverse-kinematics limb contacts and full 3D lighting are not implemented. Local separation is approximate at enlarged sizes/high counts. Default display sizes are CSS pixels, not physical millimetre calibration.

Sound/vibration settings and persistence are browser-tested; physical audio/haptics are not verified. Background pausing uses a simulated visibility event in the automated suite. No Android/Kotlin/Compose/APK/AAB, system Back, Safari or physical-device/battery/temperature verification is claimed. Android development and further physical locomotion are proposed follow-ups after Web review.

Offline opening requires `index.html`, `arthropods.js`, `glass.js` and the `assets` folder together. This is not an installed PWA/service-worker cache for offline HTTP reloads.
