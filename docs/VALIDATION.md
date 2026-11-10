# Web v9 — persistence and keyboard fixes (2026-11-11)

Branch: `feature/arthropod-realism-v9`; Draft PR #2 targets `feature/web-prototype-v9`. Original task base: `b4bf07fd2481d331635d8463d5b99840ac2972db`.

## Review findings and implemented fixes

| Finding | Implemented result |
| --- | --- |
| A stale tab could erase photos saved in another tab | New photos and like states are saved as independent per-item records. A tab cannot replace another tab's whole collection. Existing `exploreData` photos/likes remain readable and that legacy record is not rewritten. Cross-tab storage events refresh the active feed/profile without replacing the open composer or search input. |
| Backspace on a theme select closed the composer and lost the draft | Backspace no longer triggers effect exit from selects, editable fields or any open dialog. Caption, selected theme and selected photo remain. Escape still closes a dialog first and exits the feed on the next press. |
| The same photos returned after sixteen posts | Added sixteen new casual phone-style photographs to every theme. Each theme now interleaves 16 existing and 16 new photos, for 32 distinct posts. Scroll adds posts until this finite collection is exhausted; an end message then appears. No repeated-photo filler is appended. Search covers all 224 packaged posts without duplicate IDs. |
| A repeated post received different view counts | Every post has a permanent theme/photo ID and fixed integer view count. Preview, grid, search, liked-post list and post dialog all use that same value. Reloading keeps it stable. |
| Japanese/English counts changed numeric meaning | The same integer is formatted with locale-aware compact notation: 184000 is **18.4万** in Japanese and **184K** in English. English singular post counts are also formatted correctly. |
| Navigation icons did nothing | All five bottom buttons work: Home, Search, New post, Liked posts and Profile. Both top actions work too. Search filters captions and themes; likes can be saved/removed in the post dialog; the local photo composer creates posts; Profile shows the current browser's own posts and saved-like totals. |
| Images looked too uniform and editorial | Seven new 4 × 4 atlases add 112 original still photographs with everyday rooms, nighttime light, imperfect handheld framing, mirror outfit checks, ordinary clutter and selected lightly motion-soft compositions. Existing photographs remain. These are still photos, with no nonfunctional video controls. |

The three-column portrait layout, all seven themes, enlarged post dialogs, Japanese/English controls, saved preferences, delayed start and two-second long-press return remain. Home still has 18 effects, and all 28 creature selectors remain across the small/medium/large groups.

## Local interactions and persistence

New photos use `explorePost:<post-id>` records; explicit like/unlike states use `exploreLike:<post-id>` records. The previous `exploreData` record is a read-only compatibility source. Unlike states override old saved likes so removed likes do not return after reload. Independent keys preserve distinct concurrent writes even before storage events arrive. New posts include a timestamp to retain newest-first ordering. No existing photo collection is cleared or rewritten during migration.

The composer accepts JPEG, PNG and WebP, prepares a local JPEG with a maximum edge of 960px, and saves the photo and caption in this browser. No external upload occurs. User captions are escaped before HTML rendering. A quota/unavailable-storage failure shows an error and retains the form; it does not falsely report success. Closing/reopening the composer invalidates older pending image work. Local-photo posts are labeled as the user's local photos, not AI-generated images.

Keyboard Backspace edits text normally and does not exit from a select or open composer. Escape dismisses an open dialog first; the existing effect exit remains available after that. Two-second long-press return remains. Navigation buttons have accessible labels, active-state indicators and usable touch targets. The feed module and styles are `explore.js` and `explore.css`; the local server serves CSS with the correct MIME type.

Earlier completed changes remain: reference-like LCD columns and dense screen-fault rows; dead pixels and backlight bleed; fingerprint addition/wiping and trapped-dust addition; initial hair count one with saved 1–10 setting; exact battery caption 残り1%; the spider grouped under Medium; and realistic creature assets/motion. Reset and dried water stains remain removed at the user's request.

## Verification

`node tools/check.cjs` and `git diff --check` passed. All **30 browser checks passed**, with **zero browser exceptions**, in Edge **157.0.4341.42** headless mode with touch emulation. Viewports include 320×568, 390×844, 768×1024 and 1440×900; navigation touch targets were also checked at 320/390/768/1440 widths. [Machine-readable report](validation/browser-results.json), [new persistence/input regression results](validation/persistence-results.json).

The suite verifies every existing effect and all 28 exact bilingual species, settings, motion preferences, cached gait, tapping/swiping, delayed start/cancellation, long-press timing/jitter, screen sizes, backgrounds and offline loading. New feed checks verify:

- Exactly 32 unique posts and photo indices per theme, sixteen images from each collection, the end message and no further duplicate append.
- 224 distinct decoded photo-cell fingerprints across all fourteen atlases; correct 3:4 crop geometry, preview/dialog selection and captions.
- Fixed integer view counts through language changes, navigation, search, dialogs and reload; 18.4万 = 184K.
- All five bottom buttons and both top buttons; search/filter results, empty states, keyboard editing and dialog Escape behavior.
- Like saving, removal and reload persistence.
- Local photo creation, escaped captions, profile persistence, correct local-photo labels, storage-failure behavior and malformed-storage recovery.
- Two live tabs preserve a legacy photo plus both new posts (three photos in each tab after reload), propagate likes/unlikes, leave the legacy record unchanged, and retain a draft and its selected image during incoming storage events.
- Concurrent photo saves and stale-tab likes preserve all records even when storage events are deliberately blocked: two simultaneous posts remain, a subsequent third photo survives the other tab's like, and three independent likes remain after reload.
- Backspace on the composer theme, image input, Close and Save controls retains the dialog, caption, theme and selected photo; Backspace on the search filter also keeps the feed open. Escape still dismisses the dialog and then exits normally.
- Every atlas decoding from a local file while offline, with no external runtime requests.

The full regression run includes the two newly reported bugs and the previous effect/feed checks. An additional Edge capture separately verifies the theme-select Backspace case with a populated caption and photo preview.

Earlier in-app checks confirmed the mixed-photo feed, search, 184K display for the same 18.4万 post, like saving/removal, composer/profile screens and Japanese navigation. For the current two fixes, the in-app browser connection timed out; validation used an isolated Edge development browser instead. The new screenshot is an Edge capture. Its test photo was cropped from the project's original animal atlas; no real user's photo or stored browser data was used.

Desktop sample: ten large photo-textured millipedes, 149 frames over approximately 2.5 seconds, **59.6fps**, median draw **0.6ms**, p95 **1.3ms**, 28 cached models. This is not physical-phone performance or thermal validation.

## Current evidence

| View | Capture |
| --- | --- |
| Theme-select Backspace retains the draft and photo | [Current Edge capture](validation/v7-backspace-preserved.png) |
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
