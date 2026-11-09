# Web v9 — feed realism and interaction fixes (2026-11-10)

Branch: `feature/arthropod-realism-v9`; Draft PR #2 targets `feature/web-prototype-v9`. Original task base: `b4bf07fd2481d331635d8463d5b99840ac2972db`.

## Review findings and implemented fixes

| Finding | Implemented result |
| --- | --- |
| The same photos returned after sixteen posts | Added sixteen new casual phone-style photographs to every theme. Each theme now interleaves 16 existing and 16 new photos, for 32 distinct posts. Scroll adds posts until this finite collection is exhausted; an end message then appears. No repeated-photo filler is appended. Search covers all 224 packaged posts without duplicate IDs. |
| A repeated post received different view counts | Every post has a permanent theme/photo ID and fixed integer view count. Preview, grid, search, liked-post list and post dialog all use that same value. Reloading keeps it stable. |
| Japanese/English counts changed numeric meaning | The same integer is formatted with locale-aware compact notation: 184000 is **18.4万** in Japanese and **184K** in English. English singular post counts are also formatted correctly. |
| Navigation icons did nothing | All five bottom buttons work: Home, Search, New post, Liked posts and Profile. Both top actions work too. Search filters captions and themes; likes can be saved/removed in the post dialog; the local photo composer creates posts; Profile shows the current browser's own posts and saved-like totals. |
| Images looked too uniform and editorial | Seven new 4 × 4 atlases add 112 original still photographs with everyday rooms, nighttime light, imperfect handheld framing, mirror outfit checks, ordinary clutter and selected lightly motion-soft compositions. Existing photographs remain. These are still photos, with no nonfunctional video controls. |

The three-column portrait layout, all seven themes, enlarged post dialogs, Japanese/English controls, saved preferences, delayed start and two-second long-press return remain. Home still has 18 effects, and all 28 creature selectors remain across the small/medium/large groups.

## Local interactions and persistence

Likes and user-created posts use a separate local `exploreData` record. The composer accepts JPEG, PNG and WebP, prepares a local JPEG with a maximum edge of 960px, and saves the photo and caption in this browser. No external upload occurs. User captions are escaped before HTML rendering. A quota/unavailable-storage failure shows an error and retains the form; it does not falsely report success. Closing/reopening the composer invalidates older pending image work. Local-photo posts are labeled as the user's local photos, not AI-generated images.

Keyboard Backspace edits search/caption fields without exiting. Escape dismisses an open dialog first; the existing effect exit remains available after that. Navigation buttons have accessible labels, active-state indicators and usable touch targets. The new feed module and styles are `explore.js` and `explore.css`; the local server serves CSS with the correct MIME type.

Earlier completed changes remain: reference-like LCD columns and dense screen-fault rows; dead pixels and backlight bleed; fingerprint addition/wiping and trapped-dust addition; initial hair count one with saved 1–10 setting; exact battery caption 残り1%; the spider grouped under Medium; and realistic creature assets/motion. Reset and dried water stains remain removed at the user's request.

## Verification

`node tools/check.cjs` and `git diff --check` passed. All **27 browser checks passed**, with **zero browser exceptions**, in Edge **157.0.4341.42** headless mode with touch emulation. Viewports include 320×568, 390×844, 768×1024 and 1440×900; navigation touch targets were also checked at 320/390/768/1440 widths. [Machine-readable report](validation/browser-results.json).

The suite verifies every existing effect and all 28 exact bilingual species, settings, motion preferences, cached gait, tapping/swiping, delayed start/cancellation, long-press timing/jitter, screen sizes, backgrounds and offline loading. New feed checks verify:

- Exactly 32 unique posts and photo indices per theme, sixteen images from each collection, the end message and no further duplicate append.
- 224 distinct decoded photo-cell fingerprints across all fourteen atlases; correct 3:4 crop geometry, preview/dialog selection and captions.
- Fixed integer view counts through language changes, navigation, search, dialogs and reload; 18.4万 = 184K.
- All five bottom buttons and both top buttons; search/filter results, empty states, keyboard editing and dialog Escape behavior.
- Like saving, removal and reload persistence.
- Local photo creation, escaped captions, profile persistence, correct local-photo labels, storage-failure behavior and malformed-storage recovery.
- Every atlas decoding from a local file while offline, with no external runtime requests.

The full regression run passed after the major changes. A subsequent small English singular-label correction was syntax checked and verified in the actual in-app browser as **1 post**.

The actual in-app browser separately confirmed the new mixed-photo feed, search, 184K display for the same 18.4万 post, like saving/removal, composer and profile screens, Japanese navigation and the new women's photo mix. The women's feed is left open for review. Test likes were removed; no real user's photos were selected for native-browser validation.

Desktop sample: ten large photo-textured millipedes, 148 frames over approximately 2.5 seconds, **59.2fps**, median draw **0.8ms**, p95 **1.9ms**, 28 cached models. This is not physical-phone performance or thermal validation.

## Current evidence

| View | Capture |
| --- | --- |
| All seven updated themes | [Crypto](validation/v6-explore-crypto.png), [dolls](validation/v6-explore-dolls.png), [potatoes](validation/v6-explore-potato.png), [hobbies](validation/v6-explore-hobbies.png), [women](validation/v6-explore-women.png), [men](validation/v6-explore-men.png), [animals](validation/v6-explore-animals.png) |
| Actual in-app feed | [Crypto](validation/in-app-crypto-v6.png), [women](validation/in-app-women-v6.png) |
| Actual new interactions | [Search and 184K](validation/in-app-search-v6.png), [liked post](validation/in-app-likes-v6.png), [composer](validation/in-app-composer-v6.png) |
| Before this fix | [Previous women](validation/v5-explore-women.png), [previous animals](validation/v5-explore-animals.png), [previous crypto](validation/v5-explore-crypto.png) |
| Earlier reference-based effects | [LCD](validation/v4-bleed.png), [screen fault](validation/v4-glitch.png), [one hair](validation/v4-hair.png), [battery](validation/v4-battery.png) |
| All 28 enlarged species | [Gallery](validation/anatomy-gallery.png) |

All new imagery is original built-in `image_gen` output. The supplied social screenshot, real people/accounts and original reference photos are not bundled or used as generation inputs. [Asset provenance](../ASSET_LICENSES.md), [new photo prompts/source IDs](../assets/FEED_SNAPSHOT_PROMPTS.md), [previous feed prompts](../assets/FEED_GENERATION_PROMPTS.md). The seven new atlases total 2,462,542 bytes and load when their images are viewed; no third-party image service is required.

## Limits and unimplemented work

The built-in theme collections contain 32 unique still photos each; reaching the end does not create more photographs. Likes, posts and profile data belong to this browser only, with no server/account synchronization. Browser storage capacity can limit local photo posts.

Screen damage, creature anatomy and gait remain visual approximations, not actual hardware damage or exact biological simulation. Full 3D physics, continuous flight, physical audio/haptics, sustained phone temperature/battery behavior, Android/Kotlin/Compose/APK/AAB, system Back and Safari have not been validated or implemented as applicable.

Offline opening requires `index.html`, `arthropods.js`, `glass.js`, `screen-effects.js`, `explore.js`, `explore.css` and the `assets` folder. No service-worker/PWA cache is claimed.
