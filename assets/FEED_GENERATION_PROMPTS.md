# Theme-specific feed photos

## 2026-11-10 — all seven themes receive dedicated photo collections

Mode: built-in `image_gen`, generation (not editing), `transparent_background: false`. Six separate calls generated six opaque 4 × 4 atlases, each containing sixteen distinct photographs. Portrait 3:4 cells were requested; the women and animals outputs arrived with 1:2 cells. Each cell was separately cropped to 3:4 and resized, without stretching or allowing neighboring cells into the crop. All six final atlases are 1080 × 1440, with 270 × 360 cells, encoded as WebP quality 88, effort 6. Women use top-aligned crops to retain faces. Animal vertical crop positions, in row-major order on a 0–1 scale, are `[.8,.4,0,1,.1,.85,.6,.4,.45,0,.25,.4,.35,.2,.45,.65]`. The other atlases use their existing 3:4 framing with only fractional grid-boundary normalization.

The unchanged crypto atlas supplies the seventh theme, for 112 original photos in total. The earlier mixed `explore-photos.webp` is retained historically and is no longer loaded. No supplied screenshots, real users' posts, third-party photos or reference images were submitted as generation inputs. Fictional fashion models are adults over 25. Final runtime assets live in `assets/`; full PNG sources are copied to gitignored `assets/source/`.

| Theme / runtime output | Original generated PNG | Original dimensions | Final bytes |
| --- | --- | --- | --- |
| `assets/dolls-feed.webp` | `exec-55a9cb95-6cde-48e1-a5e1-f4e5f8b3de30.png` | 1086 × 1448 | 461254 |
| `assets/potato-feed.webp` | `exec-23c2f07b-45f1-474b-8402-9792f0de9946.png` | 1086 × 1448 | 468940 |
| `assets/hobbies-feed.webp` | `exec-f0498cf3-841f-48f4-8b99-33e865469cde.png` | 1086 × 1448 | 515820 |
| `assets/women-feed.webp` | `exec-793d2afc-b375-4f89-bb42-6ab76610c1f8.png` | 887 × 1774 | 262810 |
| `assets/men-feed.webp` | `exec-32d29580-7809-4aec-8ae3-f3b0fe4923a2.png` | 1086 × 1448 | 338194 |
| `assets/animals-feed.webp` | `exec-3d341a43-40e3-415f-a0c9-675341420273.png` | 887 × 1774 | 325920 |

Original output directory: `C:\Users\ちほ\.codex\generated_images\01a1c015-231f-7190-bc63-7a0c2c397c6c`. Each original remains in place and has a workspace copy at `assets/source/<theme>-feed.png`.

### dolls

Output: `assets/dolls-feed.webp`. Local source: `assets/source/dolls-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: vintage porcelain doll in an ivory lace dress on a wooden shelf, warm side light.
Cell 2: handmade linen rag doll on a sewing workbench with thread spools.
Cell 3: tiny wooden articulated doll seated beside a blue ceramic cup.
Cell 4: antique dollhouse nursery with a small clothed doll and miniature bed.
Cell 5: felt woodland doll with a moss green coat under a glass display dome.
Cell 6: collector display of three distinct porcelain dolls in muted Victorian dresses.
Cell 7: close-up of a cloth doll's embroidered face and slightly frayed fabric.
Cell 8: small unpainted wooden nesting dolls on a craft table.
Cell 9: realistic ceramic doll in a red wool coat at an old-fashioned toy shop.
Cell 10: handmade yarn-haired doll lying on a patchwork quilt.
Cell 11: miniature paper-clay doll holding a tiny fabric umbrella.
Cell 12: vintage soft teddy bear and a small fabric doll on a nursery shelf.
Cell 13: work-in-progress doll dress with tiny buttons on a tailor's table.
Cell 14: porcelain doll in a blue dress inside a weathered travel trunk.
Cell 15: cloth rabbit doll with visible stitching beside a knitted scarf.
Cell 16: sunlit collector cabinet with distinct dolls and miniature furniture.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

### potato

Output: `assets/potato-feed.webp`. Local source: `assets/source/potato-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: fresh muddy potatoes in a wicker harvest basket at a vegetable garden.
Cell 2: crispy golden roast potato wedges with rosemary on a dark ceramic plate.
Cell 3: baked jacket potato split open with butter and spring onions.
Cell 4: hands of a fictional adult gardener harvesting potatoes from real dark soil.
Cell 5: purple, pink and yellow potato varieties arranged on worn wood.
Cell 6: creamy rustic mashed potatoes in a bowl with a wooden serving spoon.
Cell 7: thin homemade potato chips cooling on baking paper.
Cell 8: potato flowers and lush green leaves in a morning allotment.
Cell 9: overhead photo of pan-fried potato slices in a cast iron skillet.
Cell 10: a spiral-cut baked potato on a wooden skewer at a food stall.
Cell 11: potato gnocchi dusted in flour on a home kitchen worktop.
Cell 12: steaming Japanese-style potato croquettes cut open on a plate.
Cell 13: a potato with tiny natural sprouting eyes in macro photography.
Cell 14: French fries in a paper cone, warm evening cafe light.
Cell 15: thin-layered potato gratin baked in a small ceramic dish.
Cell 16: small red-skinned new potatoes washed in an enamel colander.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

### hobbies

Output: `assets/hobbies-feed.webp`. Local source: `assets/source/hobbies-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: elaborate miniature railway curving through a hand-built mountain village.
Cell 2: colorful polished stone collection carefully arranged in shallow wooden drawers.
Cell 3: a miniature greenhouse built inside a clear glass terrarium.
Cell 4: realistic bonsai tree being shaped on a hobbyist table with small tools, no hands.
Cell 5: an elaborate tiny bookshop diorama with miniature books and shelves.
Cell 6: hand-carved wooden spoons of different shapes on a craft bench.
Cell 7: macro photo of a collection of vintage mechanical watch gears.
Cell 8: neatly arranged handmade ceramic miniature teapots on a blue cloth.
Cell 9: a delicate model sailing ship under construction on a hobby desk.
Cell 10: pressed botanical specimens in an unlettered open album.
Cell 11: tiny knitted sweaters for dolls laid beside knitting needles.
Cell 12: close-up of a handmade marble run built from wooden tracks.
Cell 13: small hand-painted model houses for a miniature village.
Cell 14: colorful glass marbles sorted into small bowls in window light.
Cell 15: paper origami cranes of different sizes on a craft desk.
Cell 16: miniature chair built from matchsticks beside a normal wooden pencil.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

### women

Output: `assets/women-feed.webp`. Local source: `assets/source/women-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: fictional adult woman age 32 wearing a beige trench coat on an overcast city street.
Cell 2: different fictional adult woman age 29 with short black hair in a burgundy knit sweater at a cafe.
Cell 3: different fictional adult woman age 38 with dark skin in a cream linen suit at a sunlit courtyard.
Cell 4: different fictional adult woman age 30 with curly brown hair wearing a denim jacket by a brick wall.
Cell 5: different fictional adult woman age 35 in a flowing blue summer dress at a botanical garden.
Cell 6: different fictional adult woman age 42 with silver-streaked bob in a black tailored suit in a studio.
Cell 7: different fictional adult woman age 28 with red hair in a green wool cardigan near a bookstore.
Cell 8: different fictional adult woman age 36 wearing a white blouse and wide-leg navy trousers on stone steps.
Cell 9: different fictional adult woman age 31 with dark skin and braided hair in a yellow coat in an autumn park.
Cell 10: different fictional adult woman age 40 with long dark hair wearing a gray turtleneck beside a window.
Cell 11: different fictional adult woman age 33 in a modest patterned midi skirt and plain top at an art gallery.
Cell 12: different fictional adult woman age 27 with a brown bob in a puffer jacket on a winter street.
Cell 13: different fictional adult woman age 37 with curly dark hair wearing a terracotta jumpsuit in a daylit loft.
Cell 14: different fictional adult woman age 45 wearing a navy coat and scarf near a railway station.
Cell 15: different fictional adult woman age 34 in a pale pink blouse at an outdoor restaurant.
Cell 16: different fictional adult woman age 39 wearing an olive utility jacket and jeans beside a riverside path.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

### men

Output: `assets/men-feed.webp`. Local source: `assets/source/men-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: fictional adult man age 33 wearing a navy casual blazer on an overcast city street.
Cell 2: different fictional adult man age 29 with short curly hair in a cream linen shirt near a sunny window.
Cell 3: different fictional adult man age 40 with dark skin wearing a charcoal tailored suit in a studio.
Cell 4: different fictional adult man age 35 with black hair in a brown leather jacket outside a cafe.
Cell 5: different fictional adult man age 31 wearing a striped knit sweater at a bookshop.
Cell 6: different fictional adult man age 45 with gray hair and beard in a camel wool coat in an autumn park.
Cell 7: different fictional adult man age 28 wearing an olive overshirt and jeans by a brick wall.
Cell 8: different fictional adult man age 38 with dark skin and shaved head in a blue denim jacket at a courtyard.
Cell 9: different fictional adult man age 36 with wavy dark hair in a white shirt and suspenders at a loft.
Cell 10: different fictional adult man age 42 wearing a dark green cardigan beside a home window.
Cell 11: different fictional adult man age 30 with glasses in a burgundy bomber jacket on a city footbridge.
Cell 12: different fictional adult man age 48 in a modest tweed jacket and scarf near an old station.
Cell 13: different fictional adult man age 34 wearing a light gray sweatshirt and black trousers near a concrete wall.
Cell 14: different fictional adult man age 39 with a short beard in a mustard raincoat on a rainy street.
Cell 15: different fictional adult man age 32 wearing a black turtleneck at an art gallery.
Cell 16: different fictional adult man age 44 with curly hair in a light blue summer shirt at an outdoor terrace.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

### animals

Output: `assets/animals-feed.webp`. Local source: `assets/source/animals-feed.png`. Encoding: WebP quality 88, effort 6. Source output IDs and dimensions are listed in the table below.

Final prompt:

```text
Use case: photorealistic-natural.
Asset type: ONE original fictional social-discovery photo atlas for a local Web prototype. Exactly FOUR columns by FOUR rows containing SIXTEEN distinct equally sized PORTRAIT 3:4 photographs. Total canvas portrait 3:4, prefer 1536x2048. No gutters, borders, captions, letters, watermarks, logos, UI or contact sheet markings. Each photograph completely fills its exact rectangular cell.
Style: convincing real candid/editorial photography, natural textures and slightly imperfect light, crisp small-thumbnail readability. Different subjects, camera angles, framing, backgrounds and lighting across cells. No duplicate photos, repeated crops, cartoons, emoji, flat vectors or obvious CGI. No real social accounts. All people are fictional adults clearly over 25, fully clothed in normal modest everyday clothing. No identifiable real people or branded items.
Strict row-major order, left to right then top to bottom:
Cell 1: orange tabby cat sleeping upside down on a sofa with paws in the air.
Cell 2: golden retriever with a slightly muddy nose looking curiously at the camera in a garden.
Cell 3: white duck lifting one orange foot in a green lawn.
Cell 4: gray tabby cat peeking out of a cardboard box with wide eyes.
Cell 5: small fluffy brown rabbit nibbling a leafy vegetable beside a plant pot.
Cell 6: shiba inu resting its chin on a cushion with a sleepy expression.
Cell 7: green parakeet tilting its head beside a plain wooden perch.
Cell 8: curious goat sticking its nose close to a wide-angle camera on a farm.
Cell 9: otter floating on its back in calm water with paws folded.
Cell 10: round-cheeked hamster holding a tiny seed near its mouth.
Cell 11: alpaca with a fluffy forelock looking around a wooden fence.
Cell 12: corgi with comically upright ears sitting on a garden path.
Cell 13: raccoon peeking around a tree trunk in a natural woodland habitat.
Cell 14: penguin waddling with flippers extended on a rocky shore.
Cell 15: calico cat sitting in a flowerpot with a serious face.
Cell 16: baby donkey with oversized ears resting beside its mother in a paddock.
Constraints: exact aligned 4x4 grid. Subjects should remain fully contained in each cell. SIXTEEN genuinely different photos, no scene spanning cells. Opaque photographs. Text (verbatim): NONE.
```

