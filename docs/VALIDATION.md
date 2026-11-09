# Web v9 — reference-guided revision (2026-11-10)

Branch: `feature/arthropod-realism-v9`; Draft PR #2 targets `feature/web-prototype-v9`. Original task base: `b4bf07fd2481d331635d8463d5b99840ac2972db`.

## Current requested changes

| Request | Implemented result |
| --- | --- |
| Reference 1: LCD leakage | Replaced the ink-spot look with dense full-height colored columns on a black band occupying the left portion, plus pale horizontal wash on the healthier side. Tap adds damaged columns. The cached pattern is static between interactions. |
| Reference 2: screen fault | Full-screen fine horizontal scan rows, five dark vertical bands, cyan/blue/violet variation and faint underlying content. Small displaced rows update at 650ms epochs; the high-contrast matrix stays stable. Reduced motion freezes it. |
| Reference 3: recommendations full of crypto | Sixteen original crypto thumbnails in a tight three-column portrait grid with fictional captions/view counts. Posts still open on tap and grow on scroll, capped at 120. All seven theme choices remain. |
| Battery caption | The Japanese rendered caption is exactly **残り1%**. English: **Remaining 1%**. Initial level remains 1%, then simulates power off after about 6.5 seconds at normal speed. |
| Standalone spider | Removed the duplicate standalone home card. The Huntsman Spider / アシダカグモ remains in **虫が歩く・中 / Medium Crawling Bugs**. All 28 species remain available. |
| Eyelash → hair, initially one | Replaced the old short eyelash effect with long, fine, tapered hair strokes. Default initial count is **one**; 1–10 initial strands can be selected and saved. Tap adds a strand, up to ten. |

There are now **18 home cards**: the previous 19 minus the redundant standalone spider card; eyelash was replaced by hair. Small/medium/large insect groups remain 12/12/4 species, with readable body defaults, exact bilingual names, separate selections, size-specific/all-28 mixed modes, count/speed/scale and cached mesh motion.

Other completed fixes remain: real effect previews; fixed visible Start button; fingerprints that can be added/wiped; immediately visible and tappable trapped dust; dead-pixel clusters; dark-screen backlight bleed; local custom backgrounds; preference/language persistence; delayed starts/cancellation; and two-second long-press return. Reset and dried water stains remain removed at the user's earlier request.

The supplied photographs were used to understand the desired fault patterns and grid density. They are not runtime textures and were not copied into the repository. The social-feed reference's actual people, posts and account information were not used in the generated crypto imagery. The feed keeps its original DISCOVER/DEMO identity and fictional labels rather than copying social-app branding.

## Verification

`node tools/check.cjs` and `git diff --check` passed. All **22 browser checks passed**, with **zero browser exceptions**, in Edge **157.0.4341.42** headless mode with touch emulation. Viewports: 390×844, 320×568, 768×1024, 1440×900; DPR 2. [Machine-readable results](validation/browser-results.json).

The suite verifies all 18 home/preview/start routes and visible translated labels; all 28 bilingual species across the three sizes; mixed modes and preferences; Settings and malformed storage; tap/swipe/restart; two-second hold timing/jitter; five-second delays/cancellation; seven feed themes and post dialogs; reduced motion and simulated visibility; gait/turning/entry/spacing/caches; resizing; 1%-to-off/restart; photo/custom backgrounds and persistence; glass textures/static redraw; fingerprints/dust; retired cards; and offline local-file opening.

New reference-specific checks measure rendered colored LCD columns, dense failed-display rows and dark vertical bands; confirm frozen output in reduced motion; intercept actual battery text drawing to check both exact captions; confirm no standalone spider/eyelash cards while the spider works in Medium; check hair defaults, tap addition, restart and saved count; and verify sixteen distinct crypto portrait posts in exactly three columns and the matching post image.

Desktop sample: ten large photo-textured millipedes, 147 frames over approximately 2.5 seconds, **59.2fps**, median drawing **1.2ms**, p95 **2.4ms**, 28 cached models. This is not a physical-phone performance or thermal guarantee.

The actual in-app browser was reloaded and checked separately. The updated LCD columns and one initial hair strand appeared; a 2.15-second hold returned to the preview; the theme label displayed correctly; and the new crypto grid was left open for review. Its labels clearly identify fictional, generated posts.

## Current evidence

| View | Capture |
| --- | --- |
| Current 18-card home | [Home](validation/v4-home.png) |
| Reference-1 LCD columns | [Mobile capture](validation/v4-bleed.png), [actual in-app](validation/in-app-lcd-v4.png) |
| Reference-2 failed display | [Mobile capture](validation/v4-glitch.png) |
| Crypto-only portrait feed | [Mobile capture](validation/v4-explore.png), [actual in-app](validation/in-app-crypto-feed-v4.png) |
| One hair strand | [Mobile capture](validation/v4-hair.png), [actual in-app](validation/in-app-hair-v4.png) |
| Exact battery caption | [Battery](validation/v4-battery.png) |
| Small / medium / large creatures | [Small](validation/v4-bugs-small.png), [medium](validation/v4-bugs.png), [large](validation/v4-bugs-large.png) |
| Fingerprints / dust / backlight / pixels | [Prints](validation/v4-smudge.png), [dust](validation/v4-dust.png), [backlight](validation/v4-backlight.png), [pixels](validation/v4-pixels.png) |
| All 28 enlarged species | [Gallery](validation/anatomy-gallery.png) |

Historical images remain for comparison: [previous ink-style LCD](validation/v3-bleed.png), [previous glitch](validation/v3-glitch.png), [previous feed](validation/v3-explore.png), [earlier procedural bug gallery](validation/before-photo-gallery.png), [original v9 spider](validation/before-spider.png), [original v9 centipede](validation/before-centipede.png). Current captures use the current implementation, not the supplied photographs.

Sources, output paths and final generation prompts: [asset provenance](../ASSET_LICENSES.md), [generation record](../assets/GENERATION_PROMPTS.md). The new crypto atlas is `assets/crypto-feed.webp`; existing themes still use `assets/explore-photos.webp`. All runtime media is packaged locally. User-selected backgrounds remain in the browser.

## Limitations / proposed follow-ups

These are visual approximations of the references, not actual hardware damage or device modification. Procedural faults preserve the selected canvas/photo beneath them; arbitrary DOM content cannot be captured/displaced directly. The finite fictional feed reuses its generated images and invented view counts.

Generated arthropod anatomy and mesh gait remain approximate. Full 3D physics, exact leg contacts and continuous flight are not implemented. Physical audio/haptics, sustained phone battery/temperature behavior, Android/Kotlin/Compose/APK/AAB, system Back and Safari are not verified. A separate moving-water-droplet effect has not been added.

Offline opening requires `index.html`, `arthropods.js`, `glass.js`, `screen-effects.js` and the `assets` folder. No service-worker/PWA cache is claimed.
