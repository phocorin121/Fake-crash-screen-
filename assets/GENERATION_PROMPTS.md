# Photo-texture atlas generation

Generated with the built-in `image_gen` tool on 2026-11-09, with `transparent_background: true`. This is a single 4 × 7 atlas asset. These are original AI-generated photo-style textures, not photographs of collected specimens and not downloaded third-party images.

Source output: `exec-9d27bee3-882b-4536-a19f-b48670775723.png`, 948 × 1659 pixels, RGBA. The selected source was copied into the local workspace at `assets/source/arthropods-photo.png` (excluded from Git to avoid duplicating the large source). The shipped alpha-preserving WebP is `assets/arthropods-photo.webp`. Encoding uses Sharp: quality 90, alphaQuality 85, effort 6; no subjects or markings were redrawn during encoding.

The atlas uses the same row-major ordering as `Arthropods.species`. Runtime crops each cell and applies a cached eight-phase mesh animation; the application sets the actual small screen sizes.

The separate two-cell glass atlas was generated with the same built-in tool and true alpha output: `exec-52a43fee-f1fd-4b23-8b57-39e5abaf116c.png`, 1774 × 887 pixels. Its local source is `assets/source/glass-damage.png`; its packaged WebP is `assets/glass-damage.webp`, with the same encoding settings. `glass.js` draws the left cracked-glass or right puncture texture at the tap position.

## Arthropod atlas final prompt

```text
Use case: photorealistic-natural.
Asset type: ONE production-ready transparent PNG arthropod texture atlas for a mobile Web crawling-insects effect, not an illustration and not a labeled poster.
Primary request: A rigorously aligned four-column by seven-row texture atlas, 28 isolated real-looking living arthropods photographed directly from above, one fully contained in each equal-size square grid cell. Prefer 2048 by 3584 pixels or the largest available portrait size in this 4:7 aspect ratio. Invisible grid; absolutely NO grid lines, lettering, labels, numbers, borders, scenery, paper, ground, frames, or baked shadows. REAL transparent alpha everywhere outside each animal.
Each animal is centered in its cell at the same center coordinates, HEAD pointing straight UP (towards the top of the image), tail down, back visible, in a neutral natural walking pose with left/right legs spread and the entire antennae, legs and tails inside the central 86% of the cell. Leave a clear empty margin between cells. Each animal including its appendages should fill about 76% of its cell; normalize their visual framing to these cells, not biological relative scale; the app sets actual sizes.
Style: genuine ultra-detailed natural-history MACRO PHOTOGRAPHY of LIVE animals, NOT CGI, NOT a 3D render, NOT a vector drawing, NOT an icon, NOT clip art. Real imperfect asymmetric microstructure, translucent thin wing membranes, sharp bristles, small articulated joints, real chitin texture, subdued natural coloration, fine compound eyes, depth and restrained broad soft highlights. Flat diffuse light from upper-left. Crisp edges with no white halo or colored matte. No stylized thick outlines, no cute faces, no toy/plastic or metallic appearance.
Exact cell order, LEFT TO RIGHT then TOP TO BOTTOM:
Row 1: German cockroach (Blattella germanica; tan slim wing cases and two dark pronotal stripes), Japanese black ant (Formica japonica; three distinct dark body parts and elbowed antennae), huntsman spider (Heteropoda venatoria; brown hairy flat body and EIGHT long laterally splayed articulated legs, NO antennae), house centipede (Scutigera coleoptrata; slender longitudinally striped body, 15 pairs of very long delicate legs).
Row 2: silverfish (Lepisma saccharina; silver scales, tapered body, two antennae, three tail filaments), seven-spot ladybird (Coccinella septempunctata; actual glossy red elytra and seven small black spots), scarab beetle (green Japanese scarab; true textured iridescent olive-green elytra and jointed legs), fruit fly (Drosophila melanogaster; tan abdomen, red eyes, TWO translucent veined wings).
Row 3: Indianmeal moth (Plodia interpunctella; narrow roof-folded wings with cream base and copper distal half), Asian tiger mosquito (Aedes albopictus; slim black/white striped body and legs, single white thorax stripe, fine proboscis, two narrow translucent wings), giant centipede (Scolopendra; reddish head, elongated segmented chestnut body, many orange jointed legs, NOT a beetle), camel spider (Solifugae; sandy body, large paired jaws, EIGHT legs plus two pedipalps, no tail).
Row 4: vinegaroon (Thelyphonida; dark armored body, pincers, eight legs and a long thin whip tail), tailless whip scorpion (Amblypygi; flattened brown body, bent grasping pedipalps and two exceptionally long thin sensory forelegs, NO tail), giant water bug (Lethocerus; broad flat brown oval wing cases and strong folded grasping forelegs), mole cricket (Gryllotalpa; fuzzy brown cylindrical body, broad spade-like digging forelegs).
Row 5: giant millipede (Archispirostreptus; cylindrical dark chestnut segmented body and dense rows of very short legs), earwig (Dermaptera; slim brown segmented body, short wing cases and characteristic paired rear forceps), giant cockroach (Panesthia; heavy dark brown ridged wingless roach body), scorpion (Scorpiones; eight walking legs, TWO front pincers, natural curved segmented tail arcing over one side of the back with sting, all contained).
Row 6: booklouse (Psocoptera; pale translucent cream soft abdomen and proportionally large head), springtail (Collembola; tiny elongated gray mottled segmented body), red velvet mite (Trombidium; scarlet velvety body and EIGHT small legs, no antennae), cat flea (Ctenocephalides felis; flattened dark reddish-brown body, backward spines and enlarged rear jumping legs).
Row 7: thrips (Thysanoptera; slender straw-brown cigar shape and delicate fringed narrow wings), aphid (Aphididae; soft translucent pear-shaped pale green body, rear cornicles), rice weevil (Sitophilus oryzae; small brown beetle, deeply pitted elytra, long bent snout, four subtle rusty spots), varied carpet beetle (Anthrenus verbasci; rounded oval beetle covered in tiny irregular cream, tan and black scales).
Every cell contains ONE animal only. Preserve the strict 4 by 7 arrangement and head-up orientation. Do not add any words. Transparency is essential.
```
## Glass atlas final prompt

```text
Use case: photorealistic-natural.
Asset type: ONE transparent glass-damage overlay atlas for a Web screen-effects prototype. Exactly two equal square cells side by side, 2 columns and 1 row, prefer 1536 by 768 pixels. Invisible cell boundaries. True transparent alpha. NO lettering, labels, borders, device, hands, background, solid rectangular pane, logos, tint wash or checkerboard.
Left cell: an exceptionally realistic macro-photographic overlay of cracked smartphone cover glass, centered impact point at the exact center of the square. A small crushed-glass impact nucleus with tiny reflective splinters, many very fine irregular radial hairline fractures extending outward, unequal lengths, branching finer and finer, interrupted oblique cross-fractures near the nucleus, a few refracted glass slivers. The cracks are thin dark charcoal-gray fissures with a tiny off-white glint along one edge, NOT thick white lines. Natural asymmetric branching and several larger almost unbroken areas. No perfect circles, geometric polygon web or uniform spokes. Clear intact glass is completely transparent; ONLY actual hairlines and minute chips are visible. Overall fracture network occupies 90% of this cell, does not cross into the other cell.
Right cell: a photoreal close-up of a small puncture through smartphone display glass, centered in its cell. An irregular roughly oval black void only about 25% of cell diameter, surrounded by sharp tiny layered glass shards, chipped dark glass edges, subtle silvery specular surfaces and very faint rainbow refraction on a few sharp edges. Some fine nonuniform branching hairline cracks radiate away up to 85% of this cell. Not a cartoon bullet hole, not a star, not a smooth gradient or regular polygon, no metal or plaster, no soot. No floating shards. Black empty void within the hole is opaque; intact glass outside the hole is actual transparency.
Style: authentic damaged glass photographed under diffuse daylight, tactile microfractures and restrained reflections, realistic imperfections. Avoid illustration, vector drawing, CGI, neon colors, lens flare, heavy blur, repeated patterns or fake 3D bevels. All damage is flat to the image plane for compositing on arbitrary screen contents. Preserve transparent background.
```

## 2026-11-10 display and surface revision

All three assets below were created using the built-in `image_gen` tool. No third-party image references or real users' photos/fingerprints were provided. The depicted adults, fingerprints and posts are generated and fictional. The selected sources are preserved locally under `assets/source/` and excluded from Git; the WebP outputs are packaged with the app. Explore encoding: quality 88, effort 6. Fingerprint encoding: quality 88, alphaQuality 85, effort 6. LCD encoding: quality 90, alphaQuality 85, effort 6.

### Fictional Explore photo atlas

Output: `assets/explore-photos.webp`. Local source: `assets/source/explore-photos.png`, generated as `exec-984151f4-d230-47bc-a0ba-70be37ed8d96.png`. Dimensions: 1254 × 1254, 4 × 4 opaque photo cells. `transparent_background: false`.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery feed photo texture atlas, exactly 4 columns by 4 rows, sixteen equal square photographs with edge-to-edge content and no gutters, no borders, no captions, NO TEXT, no watermarks, no logos. Prefer 2048x2048 square. This atlas will be sliced into separate fictional social-post thumbnails in a Web prototype.
Style: natural candid editorial/lifestyle photography, believable real materials, varied camera angles, natural imperfect lighting and shadows, subtle color grading. Not cartoons, emoji, icons, vectors or CGI. No identifiable real people or actual social accounts. All adults depicted are fictional and clearly over 25. Clothing is normal modest everyday fashion.
Exact order, left to right then top to bottom:
Row 1 cell 1: close-up of generic unbranded gold crypto-style tokens and a laptop with an abstract unlettered financial line chart; cell 2: a moody realistic desk setup with abstract chart shapes glowing on a generic monitor, no readable text or brands; cell 3: a collector's shelf of vintage porcelain dolls with real fabric dresses in a warm room; cell 4: macro of a small handmade cloth doll on a workbench with sewing supplies.
Row 2 cell 1: freshly dug potatoes with real dirt in a garden basket; cell 2: rustic roasted potatoes with herbs on a ceramic plate; cell 3: an elaborate tiny model railroad landscape being photographed on a hobby table, no hands needed; cell 4: carefully arranged unusual colorful polished rocks and miniature ceramic pots in a hobby collection.
Row 3 cell 1: editorial portrait of a fictional adult woman over 25 in a beige coat walking on an ordinary city street; cell 2: different fictional adult woman over 25 wearing a knit sweater in a daylit studio; cell 3: fictional adult man over 25 in an unbranded dark jacket on a city street; cell 4: a different fictional adult man over 25 in a casual linen shirt sitting near a bright window.
Row 4 cell 1: an orange cat stretched awkwardly across a sofa looking sleepy; cell 2: a golden retriever with a slightly muddy nose looking at the camera outdoors; cell 3: a small duck making an amusing pose in a green garden; cell 4: a curious tabby cat peeking out of a cardboard box.
Ensure exact straight 4x4 grid geometry so every photograph fills precisely its own square cell. No contact sheet markings, frames or text anywhere. Full color, opaque background.
```

### Oily fingerprint atlas

Output: `assets/fingerprints.webp`. Local source: `assets/source/fingerprints.png`, generated as `exec-2e28e5b0-6368-40c2-badf-8dc906a10f24.png`. Dimensions: 1774 × 887, two transparent cells. `transparent_background: true`.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE transparent oily-fingerprint texture atlas for a phone-glass effect, two equal square cells side by side, 2 columns and 1 row, prefer 1536x768. Actual transparent alpha, no backdrop, no opaque glass pane, no hands, no devices, no borders, no text, no grid lines.
Left cell: one realistic greasy adult fingertip contact print centered vertically, softly oval, about 45% cell width and 75% cell height. Authentic very fine curving fingerprint ridges making an irregular loop/whorl, partial and broken ridge contact, slight oily smearing along one edge, natural pressure variation and tiny gaps. Extremely fine subtle charcoal-gray and off-white ridge highlights, semi-transparent sebum residue on otherwise invisible clear glass. This is a realistic ordinary phone fingerprint under angled light, NOT black forensic ink, NOT a line-art symbol, NOT a clean uniformly drawn oval, NOT embossed 3D. Keep empty untouched areas fully transparent. The fingerprint pattern is entirely fictional and generated.
Right cell: another independent partial fingertip print tilted about 20 degrees, roughly 45% cell width and 75% cell height, thinner intermittent ridges, a lightly dragged oily translucent streak extending down one side, with believable minute greasy contact texture. Low contrast gray residue and tiny pale reflections, not a dense gray blob or opaque patch.
Lighting: subtle diffuse reflections, no strong cast shadows, no gray or colored background haze. All untouched glass remains actual transparency. Both complete prints contained within their cells with generous empty margins. High natural macro-photography detail, crisp hairline ridges, visible against both light and dark content when composited. Do not add dirt particles, water droplets or any labels.
```

### LCD leakage texture

Output: `assets/lcd-damage.webp`. Local source: `assets/source/lcd-damage.png`, generated as `exec-81134073-4a5b-4453-ac2c-bcb36c049243.png`. Dimensions: 1254 × 1254, RGBA. `transparent_background: true`.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE transparent texture of actual-looking damaged LCD ink leakage for compositing over arbitrary phone screen contents, square 1024x1024. True transparent alpha; no phone, background, glass pane, lettering, logos, borders or objects.
A flat front-on natural macro photograph of internal liquid-crystal pressure damage: a completely opaque near-black asymmetrical ink-like pool around the lower-right quadrant of the central area, surrounded by several merging irregular satellite lobes and a tapering ink tendril. Extremely irregular natural coastline-like edges with tiny pixel-scale jaggedness, NOT a symmetric star, flower, circle, sticker, polygon or oil drop. Main black region occupies roughly 45% of image width. Very narrow and uneven purple/magenta/cyan liquid-crystal fringes visible only along parts of the edge, mostly less than 2% of image width, never a thick uniform outline. Within the pool it is nearly black, flat and light-absorbing, NOT glossy 3D fluid. A few tiny near-black satellite dots. Immediately beside the damaged edge there are thin broken colored subpixel columns and subtle short horizontal pixel bands, confined mostly near the damage; a few extremely fine magenta/blue vertical hairlines trail a little upwards and downwards.
All healthy undamaged screen areas are completely transparent. Damage itself should look like real physically injured LCD pixels and ink bleed beneath clear cover glass. No cast shadow, no clear-gray haze, no reflections of a camera or room, no drawn outlines, no gradient black disk, no vector illustration, no dramatic neon, no sparks. Refined subtle realistic dark damage with crisp microstructure.
```

The all-theme upgrade and its six complete final prompts are recorded in [FEED_GENERATION_PROMPTS.md](FEED_GENERATION_PROMPTS.md). The subsequent casual phone-style additions, with seven further final prompts, are recorded in [FEED_SNAPSHOT_PROMPTS.md](FEED_SNAPSHOT_PROMPTS.md).

## 2026-11-10 reference-guided revision

The three user-provided reference photographs were reviewed to specify display patterns and feed density. They are not packaged, committed or used as runtime textures. The LCD and glitch references are implemented with original procedural pixel/line patterns in `screen-effects.js`. The earlier `assets/lcd-damage.webp` ink texture is retained as historical source material and is no longer loaded by the current renderer.

### Crypto-only portrait feed atlas

Created with the built-in `image_gen` tool, `transparent_background: false`. This single 4 × 4 atlas contains sixteen distinct original fictional crypto thumbnails. Output: `assets/crypto-feed.webp`. Local source: `assets/source/crypto-feed.png`, generated as `exec-0677b1b3-e356-43f7-abeb-fdac0c80cfe8.png`. Actual dimensions: 1086 × 1448 pixels, portrait 3:4. Encoding: WebP quality 88, effort 6. User screenshots and people from the supplied social-feed reference were not submitted as generation inputs. The other six themes continue using `assets/explore-photos.webp`.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional crypto-discovery feed photo atlas. Exactly FOUR columns by FOUR rows of sixteen equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. Every photo fills precisely its own grid cell edge to edge; NO gutters, borders, labels, captions, watermark, text or application UI. All sixteen subjects should be visually distinct.
Style: authentic macro/editorial/technology photography with real materials and varied natural or low studio lighting. Not illustrations, flat vectors, CGI or repeated icons. No Instagram trade dress, no brands, no actual user accounts, no real financial claims. Coin symbols can be generic B/diamond shapes; no readable labels or prices. Graphs are fictional, without readable axes/numbers.
Strict row-major order:
Row 1: (1) a gold crypto-style coin resting on a dark keyboard with a green chart blurred behind it; (2) close-up portrait composition of a large colorful candlestick chart on a monitor, dark room; (3) hand-sized unbranded black hardware wallet beside silver tokens, no hand required; (4) moody macro of a silver Ethereum-style diamond coin on black stone.
Row 2: (5) racks of real cryptocurrency mining computers with fans and subtle blue LEDs; (6) two generic crypto coins beside a plain smartphone showing an abstract chart with no readable UI; (7) a stack of gold coins in warm side light with shallow focus; (8) dramatic red downtrend chart shapes on a monitor with small silver tokens in foreground.
Row 3: (9) overhead desk of a crypto hobbyist, laptop, notebook with illegible scribbles and tokens; (10) a macro close-up of rows of mining-rig cooling fans and cables; (11) gold and silver generic coins on a small dark balance scale; (12) close-up of a neutral fictional adult over 30 seen only from shoulder to hands looking at an unbranded laptop chart at a cafe, no identifiable real person.
Row 4: (13) luminous abstract green chart bars reflected on glass with dark computing equipment behind; (14) an original still life of geometric diamond-style tokens on a blue cloth; (15) tiny generic coins arranged near a translucent circuit board in crisp macro photography; (16) a warm orange sunset-lit workstation with a generic market chart monitor and one coin on the table.
No prose, logos, prices, arrows, border lines, contact sheet markings, people except the single fictional faceless adult in cell 12, or app/navigation chrome. Opaque photos, exact straight 4x4 grid. Different crops and lighting across all sixteen images, with each single portrait cell framed to work as a social photo/video thumbnail.
```
