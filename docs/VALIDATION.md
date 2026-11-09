# Web v9 realism upgrade — validation

Base: `feature/web-prototype-v9` at `b4bf07fd2481d331635d8463d5b99840ac2972db`.

## Implemented

- Replaced the shared cartoon body routine with 28 original, transparent, cached 2D articulated models. Preserved every original species ID and exact English/Japanese selector name; the regression fixture was extracted from the incoming v9 source.
- Differentiated six-legged insects, eight-legged arachnids, 15-pair house centipedes, 21-pair giant centipedes and numerous short paired millipede legs. Added cuticle grain, antenna structures, wing veins, elytral seams, seven ladybird spots, scales, forceps, pincers, tails, bristles and restrained contact shadows.
- Gaits follow distance travelled, alternate tripod/tetrapod phases and retain planted feet when stopped. Centipede/millipede legs use travelling waves. Motion includes acceleration/deceleration, curved headings, pauses, edge entry/exit, body separation, ant trails and brief flea/springtail hops. Nearby taps trigger an escape response.
- Added natural screen-scale defaults for tiny species (1.4–4 CSS-pixel bodies), a 75–240% insect scale selector and an enlarged static anatomy preview. Existing spider size, count, speed and mixed mode remain available. Display sizes are visual presets, not millimetre calibration.
- Cached body art, segment art, shadows and backdrop; capped active creatures at 10 and pixel density at 2. Hidden-page animation pauses, and reduced-motion mode uses static creatures with interaction-triggered redraws.
- Retained the existing UI, preference keys, sound/vibration controls, 18 effects, seven fictional Explore themes and two-second long-press return. Long presses tolerate 10 CSS pixels of finger movement; swipes cancel the hold. Pointer capture prevents a lost pointer-up from triggering an unintended exit.
- Fixed existing Explore failures: missing language element during live rendering, ignored start delay, and lingering observers/listeners after exit or language changes. Cancelled countdowns cannot restart a closed effect. Resizing preserves active effect state. Invalid/unavailable local storage now falls back safely. Language registration and fallback no longer depend on a fixed two-option selector.

## Browser verification

Run `npm test`, or use `PLAYWRIGHT_MODULE` to point to an existing Playwright installation. `node tools/check.cjs` and `git diff --check` passed.

All **13 browser checks passed**, with **zero browser exceptions**, using Microsoft Edge **157.0.4341.42** in headless mode with touch emulation. Viewports: 390×844, 320×568, 768×1024 and 1440×900; DPR 2. The [machine-readable report](validation/browser-results.json) records timings and individual results.

Coverage includes:

- All 18 home cards, corresponding previews, starts, resets and exits.
- All 28 selectors and exact bilingual names, mixed mode, count, size, speed and preference persistence.
- Settings opening Settings, language switching and malformed storage recovery.
- Tapping damage/pixels/lines; fog and smudge swipes; bubble dragging; tap-to-flee.
- Two-second long press with small pointer jitter; tap/swipe cancellation; delayed start and cancellation; Explore long-press exit.
- All seven Explore themes, feed growth and language changes.
- Reduced motion, a simulated document-visibility change, planted feet, bounded turning, edge re-entry, ant spacing, distinct rendered models and bounded asset cache.
- Resizing without discarding entities; simulated battery depletion/reset; local-file opening with browser offline mode; no external Web runtime requests.

Performance sample: ten millipedes (80 legs each), 150 frames over 2.5 seconds, approximately **60.0fps**, median frame drawing **2.3ms**, p95 **3.1ms**; cache remained at 28 model entries. These are desktop-browser measurements, not a phone performance guarantee.

## Visual evidence

The before captures use the unmodified incoming v9 source. After captures use the updated Web app with equivalent species, three creatures and fixed starting positions. The enlargement gallery is diagnostic evidence, not the default effect scale.

| Experience | Before | After |
| --- | --- | --- |
| Huntsman spiders | [Before](validation/before-spider.png) | [After](validation/after-spider.png) |
| House centipedes | [Before](validation/before-centipede.png) | [After](validation/after-centipede.png) |
| Species detail | — | [28-model gallery](validation/anatomy-gallery.png) |
| Japanese preview and controls | — | [Preview](validation/after-preview.png) |

## Existing effect inventory and remaining limitations

All 18 effects present in the incoming version remain: broken glass, screen hole, LCD bleeding, glitch, green line, dead pixels, crawling bugs, spider crawl, fog wipe, fingerprints/smudges, peeling protector, Fake Explore, eyelash, dried water stains, backlight bleed, trapped dust, ghost image and simulated battery drain. Settings remains a separate screen.

The task mentions water damage / moving water droplets and surface hair. This source contains **dried water stains and eyelash**; it does **not** contain a distinct moving-droplet/liquid-water-damage effect or a separate general surface-hair effect. Those have not been newly implemented or reported as complete.

These are original procedural 2D articulated models, not photographs or full 3D simulations. Fly/mosquito/moth visuals have wing structure; continuous airborne flight and physically simulated wing beats are not implemented. Body separation is a lightweight approximation, especially at enlarged sizes and high counts. The short performance sample cannot establish sustained phone battery use or temperature.

Browser tests exercise sound/vibration settings and their persistence; physical audio playback and haptics are not verified. Swipes use browser pointer automation, and background pausing uses a simulated visibility event. This work does not claim Android/system Back support, Kotlin/Compose implementation, APK/AAB builds, Safari testing or physical-device validation. Android development and any additional effect/flight work remain proposed follow-ups after Web review.

Offline basics work when opening the downloaded `index.html` alongside `arthropods.js`. This is not an installed service-worker/PWA cache for reloading a previously visited HTTP URL while disconnected.
