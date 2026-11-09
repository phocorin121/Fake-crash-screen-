# Codex task: Prank Screen — realism upgrade (Web v9)

## Goal
Upgrade the existing **interactive Web prototype** into a convincing, fluid prank-effects experience. This is a quality-improvement task, NOT a rewrite and NOT Android implementation yet. Keep the current features and design unless a change is needed for correctness. The user will approve the Web result before Kotlin/Compose development.

## Source and branching
- Current Web prototype: repository root `index.html` on `feature/web-prototype-v9`.
- Work in a new branch from this prototype branch; create a PR targeting the prototype branch (do not merge into `main` without approval).
- Keep existing content, navigation, saved settings, Japanese/English UI, Fake Explore, screen damage/glitch effects, and sound/vibration options.
- Preserve the **two-second long press anywhere on the effect view to return**. Ordinary taps and swipes must remain usable for interactions. Android/system Back support should be added at the Android stage.

## Priority 1 — Realistic arthropods, 28 species
- The current 28 bug choices must remain available, with their precise Japanese and English names. Preserve mixed mode, insect count and speed settings.
- Replace crude cartoon-like Canvas drawings with **detailed original or appropriately licensed transparent insect visuals / articulated models**. Clearly track sources and licenses. Do not download or embed copyrighted images without permission.
- Differentiate anatomy (body segments, antennae, 6 vs 8 vs many legs, wing structure, scale). A centipede must not look like a beetle; spider locomotion must have 8 articulated legs.
- Implement natural motion per type: articulated gait, nonuniform trajectories, starts/stops, turns, edge entry/exit, leg movement, appropriate subtle contact shadows, and collision-free behavior where appropriate. Avoid uniform straight-line translation.
- Tiny insects should be realistically **small on screen**, with suitable subpixel/antialiasing and subtle shadows. Consider a size slider or presets; avoid making tiny mites cartoonishly large by default.
- Maintain 60fps target on typical phones, reduce redraw work, cache assets, limit concurrent entities, pause background animation, and avoid overheating.

## Priority 2 — Preserve and test all other existing experiences
- Screen crack, hole, LCD bleeding, glitch, fog wipe, green line, dead pixels, fingerprint/smudges, peeling protector, water damage/drop, surface hair, battery drain and Fake Explore: retain every effect actually present in this version. Identify missing or broken effects rather than declaring them complete.
- Settings must open **Settings**, never Broken Screen. Ensure every home card opens its corresponding preview and start sequence.
- Respect reduced motion, avoid intense flashing, false system alerts, actual device modification, hidden exit controls, or permissions to overlay other apps.
- Use English/Japanese localization without hard-coding a two-language ceiling, persist preferences locally, and keep offline basics functional.
- Fake Explore must be visibly fictional and avoid Instagram trade dress/logos or real users' private viewing history. The feed can use properly licensed/original assets.

## Validation and deliverables
1. Run formatting/syntax checks and automated smoke tests for all screens and 28 bug selectors.
2. Test tapping, swiping, resetting, long-press exit timing, language switch, settings, screen sizes and delayed starts.
3. Provide before/after screenshots or video captures, browser test results, and any known limitations.
4. Give the user an easy way to open the updated Web prototype from the repository; do not report APK/AAB or real-device testing as complete.
5. Report what is implemented vs proposed separately. Preserve existing features and data.

**Highest priority: improve the realism of insect bodies and locomotion visibly, rather than merely increasing the number of species.**
