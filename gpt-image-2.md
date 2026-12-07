# GPT-IMAGE-2 — PROMPT REFERENCE GUIDE
 
A practical reference for writing GPT-IMAGE-2 generation and edit prompts. Keep this alongside any production pack for quick lookup.
 
---
 
## WHAT GPT-IMAGE-2 IS
 
OpenAI's state-of-the-art image generation model (released April 21, 2026). Built natively into the GPT-4o architecture — it reasons about your prompt before generating. Model ID: `gpt-image-2`. Replaced DALL-E 3 as the primary image model.
 
**Key capabilities:** native 2K+ resolution, 95%+ multi-script text rendering, supports up to 16 reference images per edit call, handles 5–8 named elements per frame, flexible custom resolutions, and reasoning/thinking mode for complex compositions.
 
---
 
## THE 6-BLOCK PROMPT STRUCTURE
 
Every strong GPT-IMAGE-2 prompt is built on six building blocks, in this order:
 
1. **Scene / background** — Where does the image take place? Set the environment first (a sunlit café, a dark studio, a crowded city street). The model reads context outward, so the scene anchors everything.
2. **Subject** — What is the main thing? Include appearance, clothing, position, expression, and any key props. Be specific: "a woman in a denim jacket, standing by a window, looking out" not just "a woman."
3. **Important details** — Secondary elements, text to render, specific objects, color requirements, layout notes.
4. **Style** — Art style, rendering quality, reference (Pixar 3D, photorealistic, flat illustration, watercolor, etc.).
5. **Lighting / mood** — How should it feel? "Warm golden-hour light," "moody blue neon," "clinical white." This controls the overall atmosphere.
6. **Constraints** — What to exclude. "No text, no watermark, no border, no extra objects." Constraints are best placed LAST.
**For complex outputs:** Use line breaks or labeled segments rather than one dense paragraph. The model follows structured prompts better.
 
---
 
## GENERATION vs. EDIT
 
### Generation (`images.generate`)
- Text prompt → new image from scratch.
- Set `size`, `quality`, `output_format`.
### Edit (`images.edit`)
- One or more input images + a text prompt → modified image.
- Supports masked inpainting (PNG mask with alpha channel) and outpainting.
- Up to 16 reference images per edit call.
- GPT-IMAGE-2 always processes input images at **high fidelity** automatically — there is no `input_fidelity` parameter to set (the API rejects it).
### When to use which:
| Task | Endpoint |
|---|---|
| Create from scratch | `images.generate` |
| Modify an existing image | `images.edit` |
| Compose multiple reference images | `images.edit` (multi-image) |
| Style transfer | `images.edit` (style ref + content ref) |
| Remove/add/swap elements | `images.edit` with optional mask |
| Virtual try-on / compositing | `images.edit` (multiple labeled refs) |
 
---
 
## RESOLUTION AND SIZE
 
GPT-IMAGE-2 supports custom resolutions with these constraints:
- Both edges must be **multiples of 16**
- Max single edge: **3840px**
- Aspect ratio under **3:1**
- Total pixels between **655,360 and 8,294,400**
- Above 2560×1440 (2K / 3.7M pixels): treat as experimental — results more variable
**Common presets:**
| Name | Size | Use |
|---|---|---|
| Square | 1024×1024 | Avatars, icons, social |
| Portrait | 1024×1536 | 9:16 vertical, mobile-first |
| Landscape | 1536×1024 | 16:9 horizontal, establishing shots |
| 2K | 2560×1440 | Maximum reliable quality |
 
---
 
## QUALITY TIERS
 
| Tier | Best for |
|---|---|
| **low** | Speed, high-volume experimentation, testing |
| **medium** | Exploratory work, iteration, most production drafts |
| **high** | Dense text, scientific diagrams, label-heavy layouts, final assets |
 
Start at medium for testing; escalate to high only for final renders with small text or complex detail.
 
---
 
## MULTI-IMAGE EDITING (THE POWER FEATURE)
 
When compositing multiple images, **label each input by role** and reference the labels in the instruction:
 
```
Image 1: the base scene to preserve.
Image 2: the jacket reference.
Image 3: the boots reference.
 
Dress the person from Image 1 using the jacket from Image 2
and boots from Image 3. Preserve face, pose, background, and
lighting from Image 1. No extra accessories. No watermark.
```
 
Without explicit labeling, the model guesses which image is the content source and which is the style reference — and it guesses wrong often enough to cost retries.
 
---
 
## THE EDIT FORMULA (THREE PARTS)
 
Every edit prompt should contain these three clearly-stated parts:
 
1. **CHANGE:** Exactly what should change. Be specific and concrete.
2. **PRESERVE:** Everything that must stay identical — face, identity, pose, lighting, framing, background, geometry, text, layout. Inventory what must stay and the edit stays in scope.
3. **CONSTRAINTS:** What NOT to add — no extra objects, no redesign, no logo drift, no watermark.
**Example:**
```
Change: Replace the person's blue jacket with a red leather jacket.
Preserve: face, expression, pose, background, lighting, camera angle.
Constraints: No extra accessories. No background changes. No watermark.
```
 
The preserve list carries the edit. The more thoroughly you inventory what must stay, the cleaner the result.
 
---
 
## TEXT RENDERING
 
GPT-IMAGE-2 has exceptional text rendering (95%+ accuracy across 20+ languages). To get it right:
 
- Put exact copy in **quotation marks** or **ALL CAPS** in the prompt.
- Spell out tricky brand names or unusual words letter by letter if needed.
- Specify **font style, weight, color, and placement** explicitly: "Bold sans-serif, white, centered at the bottom third."
- Add **"verbatim — no extra characters, no substitutions"** when text accuracy is critical.
- For dense text (infographics, labels, UI): use `quality: high`.
---
 
## CHARACTER CONSISTENCY ACROSS IMAGES
 
GPT-IMAGE-2 can lock a character's appearance across multiple scenes:
 
1. **Create a character anchor first** — a dedicated reference image establishing appearance, clothing, style. Add: "This is the character reference — do not redesign their appearance."
2. **In each scene prompt, re-supply the anchor** as an input image. State: "Same character, do not change their appearance, outfit, or illustration style."
3. **For multi-scene production:** generate the character reference once, then feed it as Image 1 to every subsequent generation/edit.
---
 
## WHAT GPT-IMAGE-2 DOES NOT SUPPORT
 
- **Transparent backgrounds** — requests with `background: "transparent"` will fail. For transparent PNGs, use `gpt-image-1.5`.
- **input_fidelity parameter** — GPT-IMAGE-2 always processes at high fidelity; the parameter is rejected if sent.
- **Exact brand logo reproduction** — can be unreliable for proprietary logos; supply as a reference image for best results.
- **Proprietary typography** — specify font characteristics rather than font names.
---
 
## PROMPT ANTI-PATTERNS (WHAT DILUTES QUALITY)
 
| Don't | Do instead |
|---|---|
| "Stunning, beautiful, amazing, hyper-realistic" | Be specific about what makes it look good (lighting, materials, composition) |
| One dense paragraph with 15 instructions | Labeled segments with line breaks |
| Vague: "a cool scene" | Concrete: "a rain-soaked Tokyo alley at 2am, neon signs reflecting on wet asphalt" |
| Specifying both image reference AND re-describing the same elements in text | Let the reference carry identity; use text for what changes |
| Putting constraints in the middle | Put constraints LAST |
| Leaving the preserve list empty on edits | Always state what must NOT change |
 
---
 
## QUICK REFERENCE: GENERATION CHECKLIST
 
Before submitting a generation prompt, verify:
 
- [ ] Scene/environment is set first
- [ ] One clear primary subject described
- [ ] Style and lighting specified
- [ ] Constraints at the end (no watermark, no border, etc.)
- [ ] Size and quality tier chosen
- [ ] If text in image: exact copy in quotes, font/placement specified
## QUICK REFERENCE: EDIT CHECKLIST
 
Before submitting an edit prompt, verify:
 
- [ ] Each input image labeled by role (Image 1: base, Image 2: reference, etc.)
- [ ] CHANGE section states exactly what changes
- [ ] PRESERVE section inventories everything that stays
- [ ] CONSTRAINTS section states what NOT to add
- [ ] Size matches the input image (or intended output)
- [ ] `input_fidelity` parameter is NOT set (GPT-IMAGE-2 rejects it)
---
 
## SOURCES
 
- OpenAI official image generation guide (developers.openai.com)
- OpenAI official prompting cookbook (developers.openai.com/cookbook)
- fal.ai GPT-IMAGE-2 prompting guide (fal.ai/learn)
- ImagineArt 70-prompt guide (imagine.art/blogs)
- Framia 7-technique guide (framia.pro)
- CometAPI workflow guide (cometapi.com)
- WaveSpeed API guide (wavespeed.ai/blog)
- NotePGT use-case guide (notegpt.io/blog)
- SeaArt 30+ prompting guide (seaart.ai/blog)
*Last updated: May 2026*
 
