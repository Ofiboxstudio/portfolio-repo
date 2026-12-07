# MIDJOURNEY V7 — PROMPT REFERENCE GUIDE
 
A practical reference for writing Midjourney v7 prompts, with a focus on **character creation and consistency**. Keep this alongside the GPT-IMAGE-2 and Seedance guides for quick lookup.
 
---
 
## WHAT MIDJOURNEY V7 IS
 
Midjourney's image model (released April 3, 2025; made the default on June 17, 2025). It is still Midjourney's default model and the right choice for character work — the newer V8.1 family does **not** support Omni Reference, so **v7 remains the model for consistent characters.**
 
**Key strengths:** natural-language understanding (write sentences, not keyword soup), strong photorealism, better anatomy (hands, bodies), improved spatial coherence, Draft Mode for fast iteration, and the **Omni Reference** system for locking a character or object across many images.
 
**Known weaknesses:** weak text rendering (roughly 30% accuracy on complex copy — don't rely on v7 for dense in-image text), and real-person likeness — images of real people "typically won't look exactly like them." Plan around both (see below).
 
---
 
## THE V7 PROMPT PHILOSOPHY
 
V7 is **vibe-based, not literal.** It rewards natural, focused sentences over stacked keywords. Three rules:
 
1. **Write a sentence.** "A golden retriever mid-run through a marble market, ears flying, joyful" beats "dog, running, market, gold, happy, joyful, dynamic, 8k."
2. **Be specific, not grandiose.** Replace "stunning, beautiful, epic" with concrete craft words: "soft rim light," "matte clay texture," "heavy ink outlines."
3. **Trust the model.** Over-describing confuses it. Say what matters, then stop.
**Prompt order that works:** `[subject + action] , [environment] , [style/medium] , [lighting/mood] , [parameters]`
 
---
 
## THE PARAMETER TOOLKIT
 
| Parameter | Range / Values | What it does |
|---|---|---|
| `--v 7` | — | Selects the v7 model (or set it in `/settings`) |
| `--ar` | e.g. `16:9`, `2:3`, `1:1` | Aspect ratio |
| `--s` (`--stylize`) | 0–1000, default 100 | Low = literal to the prompt; high = more artistic |
| `--chaos` | 0–100 | How different the 4 results are from each other |
| `--seed` | 0–4294967295 | Fixes the base noise pattern for repeatable comparisons |
| `--no` | e.g. `--no text, watermark` | Negative prompt — excludes elements |
| `--q` (`--quality`) | 0.5, 1, 2 (and 4 on v7) | Render fidelity vs. GPU cost |
| `--exp` | — | Experimental stylization — pushes lighting/grading/composition |
| `--draft` | — | 10× faster, half GPU cost, lower-res — for iteration only |
| **`--oref`** | image URL | **Omni Reference** — the character-lock feature (see below) |
| **`--ow`** | strength dial, default 100 | **Omni Weight** — how hard the reference is locked |
| `--sref` | image URL or style code | Style Reference — matches the look/aesthetic of a reference |
| `--sw` | 0–1000, default 100 | Style weight — how strongly the style reference applies |
 
**Raw mode** strips Midjourney's default "house" aesthetic for a more literal, photographic, or cleaner result — useful when the MJ gloss fights your intended style.
 
---
 
## OMNI REFERENCE — THE CHARACTER FEATURE
 
Omni Reference replaces the old `--cref` (which is now v6/Niji-6 only). It anchors a **character, creature, object, or vehicle** from one reference image into new scenes — even across different styles.
 
**Syntax:** add the image URL to the prompt with `--oref`:
```
/imagine a golden retriever asleep on a marble step, warm morning light --oref https://your-image-url.png --ow 100 --v 7
```
 
**The rules:**
- **One image only.** Omni Reference takes a single reference image. (To carry several characters, use one image that contains all of them and describe each in the prompt.)
- **The image must be a live URL.** Host it (e.g. on Discord) first.
- **Text prompt still matters.** The reference carries identity; the prompt carries the scene, pose, action, and anything new.
- **`--ow` is the lock dial.** Default 100. Raise it (toward 150–400) for a tighter lock, *especially* when high `--stylize` or `--exp` are competing for influence. Lower it (toward 25–70) to keep the face but free up wardrobe and pose. Test in steps.
**Costs & limits:** Omni Reference costs ~2× GPU time, and is **not compatible** with Draft Mode, Fast Mode, Conversational Mode, `--q 4`, inpainting/outpainting, or Vary Region / Pan / Zoom Out. Iterate the *concept* in Draft Mode first, then turn Draft off and add `--oref` for the locked pass.
 
---
 
## STYLE REFERENCE — LOCKING AN ART STYLE
 
`--sref` matches the *look* of a reference (or a numbered style code) without copying its content. Pair it with `--oref` to hold **one character in one consistent art style** across scenes — exactly the workflow for a multi-style universe where each community has its own look.
 
- `--sw` (0–1000, default 100) dials style strength.
- `--sref random` applies a random style code; numbered codes apply specific library styles.
- Keep the text prompt simple when using `--sref` — conflicting style words fight the reference.
- If you want a style **different** from your Omni Reference image, name that style at **both the start and end** of the prompt to reinforce it.
---
 
## THE CHARACTER-CONSISTENCY WORKFLOW
 
The proven loop for a recurring character:
 
1. **Build one strong anchor image.** Generate the character on a clean background — single figure, facing camera or clear 3/4, neutral even lighting, full-body or a clear portrait. This image gives the model the most data to rotate and re-pose from later. Upscale the best result.
2. **Lock the anchor.** Take that image's URL. Every subsequent scene prompt uses `--oref [anchor URL]`.
3. **Describe only what changes.** New pose, new action, new environment — let `--oref` carry the identity. Don't re-describe the face every time.
4. **Hold the style with `--sref`.** Add a style reference (image or code) so the character renders in the same art dialect across every shot.
5. **Reinforce key traits in words anyway.** A short trait reminder ("warm honey-gold coat, yellow collar") helps the model under heavy stylization.
6. **Build a library.** Approved generations become additional reference material. Keep a seed noted for repeatable comparisons.
**Reality check:** Omni Reference is strong but not pixel-identical frame to frame. It lands between "very consistent" and "recognizably the same character." For animation-grade consistency, treat it as the start of the pipeline, not the end — the cleanest anchors plus light editor touch-up close the gap.
 
---
 
## REAL PEOPLE — IMPORTANT FOR FOUNDER CHARACTERS
 
Midjourney explicitly notes that **photos of real people typically won't reproduce as accurate likenesses.** For characters based on real individuals (e.g. founders appearing in branded content), do **not** expect a photo-to-likeness match. Instead:
 
- **Design a stylized original character** that captures the person's role, energy, and wardrobe — not a photoreal copy.
- Generate that stylized character once as a clean anchor, then lock it with `--oref` for every appearance.
- A supplied real photo can *inform* the base generation, but treat the output as a cartoon character, not a portrait.
This is both the technically reliable path and the appropriate one for branded character work.
 
---
 
## DRAFT → FINAL WORKFLOW
 
1. **Draft Mode on.** Explore composition, framing, and palette fast and cheap (`--draft`).
2. Lock the concept you like.
3. **Draft Mode off.** Rerun the refined prompt at full quality; add `--oref` for character lock and `--q 2`/`--q 4` for final fidelity.
4. Upscale the winner.
(Remember: `--oref` and Draft Mode can't run together — Draft is for the concept pass only.)
 
---
 
## ANTI-PATTERNS — WHAT DILUTES QUALITY
 
| Don't | Do instead |
|---|---|
| Keyword soup ("dog, gold, happy, 8k, dynamic") | One natural sentence describing subject + action |
| "Stunning, beautiful, epic, hyperrealistic" | Concrete craft words (lighting, material, line quality) |
| Re-describing the character's face every scene | Let `--oref` carry identity; describe only what changes |
| Using an external photo and expecting an exact likeness | Build a stylized MJ anchor first, then `--oref` it |
| Relying on v7 for dense in-image text | Keep text minimal; add it later in an editor |
| Changing five parameters at once when refining | Change one at a time so you know what worked |
| High `--stylize` + `--exp` + low `--ow` together | Raise `--ow` so the character survives the stylization |
 
---
 
## CHARACTER-CREATION CHECKLIST
 
Before locking a character anchor, verify:
 
- [ ] Single character, clean background, facing camera or clear 3/4
- [ ] Neutral, even lighting (maximum data for re-posing)
- [ ] Full-body or a clearly readable portrait
- [ ] Art style stated and consistent (paired with a `--sref` if needed)
- [ ] Anchor upscaled and hosted as a live URL
- [ ] `--ow` value chosen (≈100 default; higher for a tighter lock)
- [ ] A short written trait reminder kept for scene prompts
- [ ] Seed noted for repeatable comparisons
---
 
## SOURCES
 
- Midjourney official documentation — Omni Reference, Character Reference, Style Reference, Version pages (docs.midjourney.com)
- Flowith — Midjourney V7 consistent-characters masterclass (flowith.io)
- DataCamp — Midjourney V7 practical guide (datacamp.com)
- Toolso.AI — Midjourney V7 complete tutorial (toolso.ai)
- Run The Prompts — V7 parameter cheat sheet (runtheprompts.com)
- SelfieLab — V7 Omni-Reference character mastery (selfielab.me)
- Blake Crosley — Midjourney V8.1 + V7 reference (blakecrosley.com)
*Last updated: May 2026*
 
