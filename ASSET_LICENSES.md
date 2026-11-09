# Asset provenance

`assets/arthropods-photo.webp` is an original AI-generated photo-style transparent atlas, created for this repository with the built-in `image_gen` tool. It is not a photograph of collected specimens. No third-party reference images, downloaded photos, traced silhouettes or external runtime asset services were used. The final prompt and generation settings are recorded in [assets/GENERATION_PROMPTS.md](assets/GENERATION_PROMPTS.md).

| Material | Source | License / status |
| --- | --- | --- |
| Photo-style atlas covering all 28 selectors | Original built-in `image_gen` output; alpha-preserving WebP encoding | Generated specifically for this project without third-party reference inputs. The repository owner's chosen distribution terms apply; this change adds no app-wide public license. |
| Cracked-glass and puncture atlas, `assets/glass-damage.webp` | Original built-in `image_gen` output; alpha-preserving WebP encoding | Same project-specific generation and repository distribution terms. No third-party photographs used. |
| Earlier ink-style LCD texture, `assets/lcd-damage.webp` | Original built-in `image_gen` output; transparent WebP encoding | Historical prototype asset, no longer loaded by the reference-guided vertical-column renderer. Same repository distribution terms. |
| Fingerprint atlas, `assets/fingerprints.webp` | Original built-in `image_gen` output; transparent WebP encoding | Entirely generated fictional ridge patterns; no real person's fingerprint or biometric input was provided. Same repository distribution terms. |
| Earlier mixed-theme feed photos, `assets/explore-photos.webp` | Original built-in `image_gen` output; 4 × 4 WebP atlas | Historical prototype asset, no longer loaded by the feed. Fictional posts, people and scenes. Same repository distribution terms. |
| Crypto portrait feed, `assets/crypto-feed.webp` | Original built-in `image_gen` output; sixteen portrait cells | Fictional crypto thumbnails and counters. No supplied social-feed screenshots or real users' posts were used as generation inputs or embedded. Same repository distribution terms. |
| Dedicated theme portrait feeds, `assets/{dolls,potato,hobbies,women,men,animals}-feed.webp` | Six original built-in `image_gen` outputs; sixteen portrait cells in each | 96 new fictional photographs, including fictional adult fashion models. No third-party photographs, reference-image inputs, private posts, real profiles or downloaded artwork. Same project-specific generation and repository distribution terms. Exact prompts and source IDs are recorded in `assets/GENERATION_PROMPTS.md`. |
| Mesh animation, shadows, motion and previews | Original code in `arthropods.js` | No third-party artwork or runtime libraries bundled. |
| Display/surface simulations and previews | Original project code in `screen-effects.js` | No third-party runtime artwork libraries bundled. |
| Reference-guided vertical LCD faults, horizontal/vertical display faults and tapered hair strokes | Original procedural rendering in `screen-effects.js` | The supplied photos were visual references only; their phone frames, annotations, people and app branding are not packaged. |
| Existing interface, remaining effects and emoji | Inherited from `feature/web-prototype-v9`, commit `b4bf07fd2481d331635d8463d5b99840ac2972db` | Existing repository terms preserved. Emoji and system fonts are supplied by the viewer's OS, not bundled. |
| Before / after PNGs | Browser captures of this repository's Web prototype | Project validation evidence. User-selected background images are not committed or uploaded. |
| Playwright | Optional development dependency, not shipped to the Web client | Apache-2.0. Browser installation and its own terms are separate. |

The photo-style textures distinguish the different body types but are not taxonomic reference plates. Generated fine anatomy is approximate. CSS-pixel body lengths are visual presets, not calibrated physical measurements. The app loads its packaged atlas locally and keeps any user-selected background image in the browser.
