# SEEDANCE 2.0 — PROMPT REFERENCE GUIDE
 
A practical reference for writing Seedance 2.0 video generation prompts. Keep this alongside any production pack for quick lookup.
 
---
 
## WHAT SEEDANCE 2.0 IS
 
ByteDance's AI video generation model (early 2026). The industry's first quad-modal input — text, image, video, and audio all feeding into a single generation. It produces 4–15 second clips at up to 1080p. Think of it as a camera-aware directing assistant: you write a directing script, not a scene description.
 
---
 
## THE 6-STEP PROMPT FORMULA
 
Every strong Seedance 2.0 prompt follows this order:
 
1. **Shot type** — close-up, wide shot, aerial drone shot, tracking shot, etc. Name the camera framing first.
2. **Subject** — one primary subject, clearly described (appearance, clothing, position). Avoid crowding with multiple equally-important subjects.
3. **Action** — one visible, concrete action (walking slowly, steam rising, fabric fluttering, camera orbiting). Use physical verbs.
4. **Environment** — location, time of day, weather, background details. Anchor the scene AFTER the subject and action are clear.
5. **Camera movement** — slow dolly forward, gentle orbit, static hold, push-in, etc. One primary movement; avoid compound instructions.
6. **Style / lighting / mood** — cinematic lighting, warm golden-hour, moody blue, Pixar 3D, etc. This controls the overall feel.
**Example (text-only):**
> Close-up product shot, white ceramic mug on a walnut desk, steam rising slowly, morning apartment kitchen, subtle dolly forward, soft golden window light, realistic cinematic style, 16:9.
 
---
 
## THE @REFERENCE SYSTEM
 
Seedance 2.0 supports up to 14 multimodal assets per generation: up to 9 images (@Image1–@Image9), up to 3 video clips (@Video1–@Video3), and up to 3 audio tracks (@Audio1–@Audio3). Assets are auto-labeled in upload order.
 
### Reference hierarchy (priority order):
 
| Type | Role | Best for |
|---|---|---|
| **@Audio** | Rhythm anchor | Lip-sync, beat matching, edit timing |
| **@Video** | Movement anchor | Transferring motion trajectories, camera language, complex movements (e.g., Hitchcock zoom) |
| **@Image** | Visual anchor | Locking character appearance (Face ID), wardrobe, style, scene composition |
 
### Best practices for references:
 
- **Sweet spot: 3–5 references.** More isn't always better — too many competing references dilute control.
- **One identity image per character.** Use a mid-body portrait with a simple composition for best Face ID results.
- **Label each reference by role in the prompt.** "@Image1 (scene composition), @Image2 (character identity), @Image3 (prop reference)." When the references are narrow and intentional, the output feels dramatically less random.
- **For image-to-video:** Do NOT redescribe every object in the uploaded image. Keep the source image fixed, then describe ONLY the motion, camera movement, lighting shift, and mood.
- **For camera transfer:** Reference a @Video for camera movement/pacing, and use @Image or text for the new subject and scene. Don't jam both ideas into the same sentence.
---
 
## CAMERA MOVEMENT LANGUAGE
 
Seedance reads camera instructions well. Use these terms:
 
| Movement | Description |
|---|---|
| **Dolly in / dolly out** | Camera physically moves toward/away from subject |
| **Push-in** | Gentle forward movement (less dramatic than dolly) |
| **Pull-back / pull-out** | Reverse movement revealing more scene |
| **Pan left / pan right** | Camera rotates horizontally on its axis |
| **Tilt up / tilt down** | Camera rotates vertically on its axis |
| **Tracking shot** | Camera follows subject laterally |
| **Orbit / arc** | Camera circles around the subject |
| **Crane up / crane down** | Camera rises or descends vertically |
| **Handheld** | Slight organic shake, documentary feel |
| **Static / locked** | No camera movement, steady hold |
| **Whip pan** | Fast horizontal pan (for transitions) |
| **Slow zoom** | Gradual focal length change (NOT dolly) |
 
### Camera rules:
 
- **One primary movement per shot.** "Camera slow push-in" ✅. "Camera push-in, then pan left, zoom out, orbit around" ❌ — multiple conflicting instructions cause jitter.
- **For compound moves:** describe the primary motion followed by a secondary: "Camera low tracking shot then subtle rise" ✅.
- **Use rhythmic language, not specs:** "slow, smooth, stable, gradual, gentle" ✅. "24fps, f/2.8, ISO 800, focal length 85mm" ❌. Seedance ignores technical camera specs but responds to rhythm words.
- **Elite prompts name the camera model** for style influence: "Sony Venice," "ARRI Alexa," "anamorphic lens." This shifts color science and bokeh.
---
 
## TIMESTAMPS AS EDITORIAL CUTS
 
The single highest-leverage technique for multi-shot output. Use `[00:00-00:05]` or `(0-2s)` to tell Seedance where editorial cuts happen.
 
```
[0–2s] Overhead drone — red desert canyon system. One figure on a sand-skiff.
[2–4s] ECU the sand surface — it's breathing, rippling outward.
[4–6s] The dome erupts — a sandworm, 40 feet, segmented plates.
```
 
Every top-performing multi-shot prompt uses this pattern. Seedance reads them as hard editorial cut instructions, not just labels.
 
---
 
## DIALOGUE AND LIP-SYNC
 
Seedance handles spoken dialogue with native lip-sync. Place lines in quotes inside the prompt.
 
- **Label the speaker's emotion and tone before the line.** "She softly whispers 'Just looking at you'" works far better than just the line alone.
- Keep each character's speech short and phonetically clear.
- For audio lip-sync: keep clips under 15 seconds, use clean non-overlapping sound, avoid heavy reverb — the model responds better to dry, direct recordings.
---
 
## PROMPT LENGTH
 
- **100–260 words** is the sweet spot. Shorter prompts produce vague results. Much longer prompts can overwhelm.
- For simple single-shot: the 6-step formula in ~50–100 words is enough.
- For complex multi-shot: timestamps + beat descriptions can run longer, but keep each beat description tight.
---
 
## STYLE KEYWORDS THAT WORK
 
- "Cinematic lighting, photorealistic, 35mm film quality, professional color grading"
- "Sharp focus, high detail texture, film grain, depth of field"
- "ARRI ALEXA aesthetic" / "anamorphic lens flare"
- "Modern Disney/Pixar 3D animated feature film"
- "Hand-drawn 2D cel animation"
- "No 3D, no cartoon, no VFX" (forces ultra-realism for creatures/monsters)
---
 
## NEGATIVE PROMPTS / WHAT TO AVOID
 
- Avoid "extremely fast" — use "fast-paced" instead.
- Avoid vague adjectives: "stunning," "beautiful," "amazing" dilute the prompt.
- Avoid technical camera specs (fps, f-stop, ISO).
- Don't write "cut to next scene" — instead, write what initiates the move, how it travels, and what it resolves into.
- Don't describe the SAME thing in both text and image reference — let the image carry identity, let text carry motion/camera.
---
 
## SCENE-CHAINING (VIDEOS LONGER THAN 15s)
 
Seedance generates 4–15 seconds per clip. For longer sequences:
 
1. Generate sub-clip A (e.g., beats 1–3).
2. Take the last clean frame of sub-clip A as the @Image1 anchor for sub-clip B.
3. Re-supply character identity references as @Image2, @Image3, etc.
4. In sub-clip B's prompt, describe only the NEW action — don't repeat the entire scene.
5. If the environment drifts, re-anchor to the original location plate.
Mark chained sequences in your production notes: `CHAINED (render as ~2 sub-clips of ~7s)`.
 
---
 
## QUICK DECISION TABLE
 
| Situation | Approach |
|---|---|
| Simple single shot, text only | 6-step formula, ~50 words |
| Character from a reference image | @Image for identity, text for action + camera |
| Replicate a camera move from a clip | @Video for camera, @Image/text for new subject |
| Multi-shot sequence | Timestamps as editorial cuts |
| Beat-synced music video | @Audio as rhythm anchor, timestamps matching beats |
| Longer than 15 seconds | Scene-chain with last-frame anchoring |
| Character consistency across shots | One identity @Image per character, re-supply in each clip |
 
---
 
## SOURCES
 
- Official Seedance prompt patterns (seedance.tv, ByteDance documentation)
- SeaArt community testing (seaart.ai/blog)
- Apiyi.com in-depth interpretation of the official guide
- Higgsfield.ai complete prompting guide
- ChatCut.io multimodal workflow guide
- Magnific.com prompting tutorial
- Atlabs.ai ultimate prompting guide
- Seedance2prompt.com community library
*Last updated: May 2026*
 
