# 07 · MOTION GRAPHICS & COMPOSITING

**In one sentence:** you'll build the moving decorations around your presenter — labels, icons, maps, stat numbers — in CapCut, using your own picture files instead of anyone's templates, so the video looks designed for this company and nobody else.

| Tier | Your starting point | Practice time (rough) |
|---|---|---|
| 1 · Core craft | **Partial.** CapCut's keyframes do this whole job, and your cartoon work already gave you timing instincts. **New:** building a reusable brand graphics kit, easing on purpose, and compositing a presenter cleanly | ~12–14 hrs |

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | What it means (simple) |
|---|---|
| **Motion graphics** | Text, icons, numbers and shapes that move on screen, like the labels and arrows a weather presenter points at. |
| **Compositing** | Stacking separate pictures into one, like layering a paper cut-out person on a painted background. |
| **Keyframe** | A saved "snapshot" of where something is at one moment. The computer fills in the movement between two keyframes, the way flip-book pages fill in movement between two drawings. |
| **Keyframe graph** | A little curve CapCut can show between two keyframes, so you can make the motion speed up or slow down instead of marching at one flat speed. |
| **Easing** | Making motion start or stop gently instead of robotically. |
| **Stagger** | Starting a list of items one by one with a tiny delay between each, instead of all at once. |
| **PNG with transparency** | A picture file with see-through areas, like a sticker you can lay on any background. This is how your icons and maps arrive. |
| **Graphics kit** | Your own folder and master project of finished graphic pieces, reused on every job, like a tailor's box of patterns. |
| **Chroma key** | Telling the editor "delete everything that's this exact green", like a weather presenter's green wall. |
| **Mask** | A shape that reveals or hides part of a layer, like a window cut in a card. |
| **Rule of thirds** | A layout habit: imagine a 3×3 grid and place important things on the dividing lines instead of dead centre. |
| **Vector map** | A map made of clean flat shapes, not a photo, so it recolours and resizes without going blurry. |
| **Fringe / edge** | A leftover sliver of the wrong colour around a cut-out person — the sign of a sloppy key. |
| **Materials License** | CapCut's rulebook for the music, stickers, templates and fonts it hands you. It decides what you may ship to a client. |

---

## WHERE IT SHOWS UP IN THE JOB POST

> "Combine the AI presenter with professional **visuals, animations, graphics, icons, screen elements**, and relevant healthcare/technology footage."

**In plain words:** the presenter alone isn't the whole video — you build a world of supporting graphics around them.

> Deliverables: "**Supporting graphics, animations**, images/video footage, and transitions."

**In plain words:** graphics and animation are things you must actually hand over, not just something that happens behind the scenes.

> "**Source/editable project files**, where applicable."

**In plain words:** they may want the working project, not just the finished video, so someone can update it later. In your kit that means CapCut plus your picture sources — be clear about that up front (concept 10).

> "Good sense of branding, visual design, pacing, **transitions**, and presentation quality."

**In plain words:** everything should look like it belongs to one company, move at a good rhythm, and feel professionally finished.

---

## WHAT THE CLIENT IS REALLY ASKING FOR

Motion graphics are what make a corporate video look *produced*. Every editor ships built-in text styles, and viewers have seen them all.

> 💡 **Think of it like this:** two birthday invitations. One is a shop's default template with the shop's own little logo still in the corner. The other was clearly made *for this birthday*, in the child's favourite colours. Clients can feel the difference between "default template" and "built for us", even when they can't explain why.

The client wants **information made visual**: numbers, locations, processes, the product itself. On brand, and animated with restraint.

**And on this toolkit there's a second reason to build your own:** CapCut's templates, stickers and text presets come with licence strings attached (concept 9). Building your own graphics kit is both the better look *and* the safer one.

---

## WHAT YOU ALREADY HAVE — AND WHAT'S DIFFERENT

**Transfers:** animation timing instincts from cartoon work (ease, anticipation, overshoot), composition, knowing when motion reads — and CapCut itself, which you already use.

**Different:**
- Graphic animation serves **clarity**, not character performance.
  > 💡 **Think of it like this:** a cartoon walk cycle is *about* the character — silly, bouncy, full of personality. A counter ticking to "300+ hospitals" is not a character. Its only job is to be instantly readable.
- Motion is **subtle, fast and consistent**.
- Every element should be a **reusable piece in your kit**, not a one-off.
  > 💡 **Think of it like this:** you're not painting one picture. You're carving a rubber stamp you'll press again and again: build the section tag once, reuse it for every section.
- **Your assets come from outside the editor.** Icons, maps and product screens are made as PNG files (Figma, Canva or GPT-Image-2) and animated in CapCut.

---

## CORE CONCEPTS

### 1. The graphics package

The elements a presenter-led company video needs. You'll build all of them for the capstone:

| Element | Used for | Layout ([02](02-storyboarding-scene-planning.md)) | Where you build it |
|---|---|---|---|
| **Section tag / lower third** | Naming each section | L1 · L3 | CapCut text + keyframes |
| **Icon + bullet panel** | Lists of 2–4 items | L2 | PNG icons + CapCut text |
| **Stat callout / counter** | Key numbers | L4 | CapCut text + keyframes |
| **Map with pins** | Global presence | L4 | Map PNG + pin PNGs, keyframed |
| **Process diagram** | How a product works (systems → Connect → one record) | L4 | PNG shapes, revealed in order |
| **UI screen mockup** | The product itself | L5 | Figma/Canva PNG layers |
| **Logo reveal + CTA end card** | The close | L6 | Logo PNG + CapCut text |
| **Brand-shape wipe** | Between major sections only | — | Your own shape PNG, keyframed |

> 👀 **Example:** think of these eight as a chef's tools. The section tag is your chopping board — you use it constantly, in every section. The logo outro is the dessert plate: it comes out once, at the very end.

### 2. Easing is the difference between amateur and pro

Linear motion looks mechanical. Things that **arrive** should ease out (fast, then settle). Things that **leave** should ease in (start slow, then accelerate away).

> 💡 **Think of it like this: a car braking smoothly versus hitting a wall.** Linear motion is a toy car yanked at one speed until it stops dead — that's hitting the wall. Eased motion is real brakes: quick at first, then gently slowing to a stop. One feels cheap. The other feels expensive.

> 👀 **Example: linear vs. eased motion, as a speed chart.** Each dot is where the object sits after an equal tick of time.

```text
 LINEAR (robotic — equal gaps every tick)
 ●    ●    ●    ●    ●    ●    ●    ●    ●
 start ───────────────────────────────► end

 EASED "arrive" (fast, then settles — gaps shrink near the end)
 ●      ●      ●    ●   ●  ● ● ●●●●
 start ───────────────────────────────► end
```

**How you do it in CapCut:** set two keyframes, then open the **keyframe graph**. Guides report that CapCut desktop has offered Ease In, Ease Out, Ease In-Out and draggable Bezier handles since version 2.10 — menu names and availability move between versions, so look for a small curve icon in the animation area.

> 💡 **Think of it like this:** if your version has no graph, fake it. Put a third keyframe close to the end, almost at the final position. The object then covers most of the distance early and crawls the last bit — which is exactly what easing looks like.

**Rule:** arrive fast, settle slow.

### 3. Timing starting points (25/30 fps)

- **In-animation:** ~8–15 frames.
- **Out-animation:** a little faster than the in.
- **Hold:** long enough to read the text **twice**.
- **Stagger** items in a list by ~3–5 frames.

> 💡 **Think of it like this:** frames are flipbook pages. At 30 frames per second, 15 frames is half a second, and 3 frames is a blink. Set your project frame rate first ([06](06-b-roll-footage.md)), or these numbers mean different lengths of time.

> 👀 **Example: staggering three icons.** Instead of "integration", "cloud" and "security" arriving at once (which reads as one blob), each starts 3–5 frames after the last:

```text
 icon 1 "integration"  ▓▓▓▓▓▓───────────────
 icon 2 "cloud"        ────▓▓▓▓▓▓───────────
 icon 3 "security"     ────────▓▓▓▓▓▓───────
                        (each shifted ~4 frames later)
```

These are starting points. Adjust them to the brand's motion feel ([05](05-brand-visual-design.md)).

### 4. Sync graphics to the words

A graphic appears **when the presenter says it**. If the line is *"integration, cloud, and security"*:

- icon 1 lands on *"integration"*
- icon 2 lands on *"cloud"*
- icon 3 lands on *"security"*

**How you hit the word in CapCut:** the audio track draws a waveform — the little mountain range of the sound. Each word is a bump. Drag the playhead to the bump, zoom in, and set your keyframe there.

> 👀 **Example: a timeline where icons land on the spoken words.**

```text
 TIME →        0:00        0:01        0:02        0:03
 VO WORDS   "integration" "cloud"    "security"
 ICON 1        ▲ pops in
 ICON 2                     ▲ pops in
 ICON 3                                 ▲ pops in
```

This single habit makes graphics feel intentional instead of decorative.

### 5. One motion language

Use the same easing, the same entry direction and similar durations everywhere. **No** spins, 3D flips, bounces, glitches or lens flares unless the brand genuinely calls for them. Consistency is what reads as "corporate".

> 💡 **Think of it like this:** a restaurant's staff uniforms. If every waiter dresses differently the place feels chaotic, even when each outfit is fine on its own. Give every graphic the same "uniform" of motion: same ease, same direction, same timing family.

### 6. Compositing the presenter

**The best path on this toolkit is to avoid cutting anything out at all.**

> 💡 **Think of it like this:** instead of photographing someone and gluing them onto a painted backdrop, you photograph them *standing in the room you want*. Feed your brand style frame ([05](05-brand-visual-design.md)) to Seedance as one of its reference images, and the presenter is generated already inside your set ([03](03-ai-avatar-presenter.md)).

When you do need the presenter on their own layer:

> 👀 **Example: the layer stack, bottom to top.**

```text
 WHAT YOU STACK (bottom to top)        WHAT THE VIEWER SEES
 ────────────────────────────────      ─────────────────────
 4. section tag "WHO WE ARE"    ─┐     ┌───────────────────┐
 3. soft shadow under presenter  │     │ ▬▬ WHO WE ARE     │
 2. presenter (background cut)   ├──►  │                   │
 1. brand background / office   ─┘     │   (presenter)     │
                                       └───────────────────┘
```

1. **Generate the clip on a flat green background** (ask for it in the environment block of your prompt), with no green in the clothes.
2. **Cut it out in CapCut:** *Video → Remove BG → Chroma key*, pick the green with the picker, then adjust **Intensity**, **Shadow**, **Feather edge** and **Clean up edge**. One-click auto background removal is there too — try both and keep the cleaner result.
3. **Match it to the scene:** colour temperature and contrast first, then add a shadow. A cheap, convincing shadow: duplicate the presenter layer, darken it to near-black, lower its opacity, blur it if your version has a blur effect, and offset it slightly behind the presenter.
4. **Position it per layout:** L1 on a rule-of-thirds line, L2 on the left third, L5 in a rounded picture-in-picture with a brand border.
5. **Inspect hair and hand edges at 100% zoom.** Green or dark fringes are the giveaway.

> ⚠️ **Watch out:** skipping the shadow and edge-softening is the single biggest reason a composited presenter looks fake — like a paper doll glued flat onto a photo instead of a person standing in a room.

> ⚠️ **Watch out:** a see-through (alpha) export out of CapCut is only something guides report, through a transparent-background project and a MOV file. I couldn't confirm it. Test it on a 10-second clip before you plan a workflow around it.

### 7. UI screen mockups ("screen elements")

1. Design fake product screens in **Figma or Canva** using the brand tokens, and export them **in layers as PNGs** (background, panel, chart, highlight box, cursor).
2. In CapCut, animate those layers: the screen slides into frame, a cursor PNG moves and "clicks", a highlight box fades in over one number, then the whole group scales up slightly for a punch-in.

> ⚠️ **Watch out — never show real patient data.** Use obviously fictional names and numbers ([10](10-healthcare-it-domain.md)). A dashboard mockup with a real patient's name isn't just sloppy — it's a serious privacy problem, even "just for show".

> 👀 **Example:** a Tessivo Insight dashboard mockup might show "Patient: Sample Patient A, Room 000", so nobody could mistake it for a real record.

### 8. Maps

- Build a flat, brand-coloured world map in Figma or Canva, and export it as a PNG. **Public-domain map data such as Natural Earth** avoids licensing questions.
- Make each pin a small PNG, and keyframe them in sequence with readable city labels, HQ highlighted.
- Optional: thin arcs from HQ to each office, drawn as PNG shapes revealed with a mask.
- Keep it flat and calm. Spinning 3D globes are an old template trope.

> 💡 **Think of it like this:** "public domain" means nobody owns it, the way a nursery rhyme belongs to everyone rather than one songwriter. Natural Earth's map data is like that: free to use without asking permission or paying a fee.

### 9. Your graphics kit, not CapCut's templates

> ⚠️ **Watch out:** CapCut's templates, stickers, text presets, effects and music are **its** assets, governed by its Materials License (22 Jan 2026). Some are marked for personal, non-commercial use only, and mixing non-commercial material into a project makes **the whole project** non-commercial. So they're not safe to ship inside a client video unless you've cleared each asset.

The way out is also the better-looking way: **build a kit of your own and reuse it.**

```text
 YOUR GRAPHICS KIT (a folder + one master project)
 graphics-kit/
 ├── icons/        PNGs from ONE icon family
 ├── maps/         flat brand map + pin PNGs
 ├── shapes/       brand wipe, panels, underline
 ├── logo/         logo PNG, reversed white version
 ├── fonts.txt     which fonts, and where they're licensed
 └── KIT.capcut    master project: one finished example of
                   every graphic, ready to copy into a new job
```

> 👀 **Example:** for the next client you open `KIT.capcut`, copy the section-tag clip into the new project, swap the text and the two brand colours, and a graphic that took two hours the first time takes four minutes.

### 10. Build for handover

"Editable project files" should mean someone else can open your work and change a number without breaking it. On this toolkit, be precise and honest about what that means:

- **Name everything.** Text layers like "STAT · 14 countries" beat "Text 7".
- **Keep each graphic simple and separate**, so a change touches one layer, not twelve.
- **Hand over the sources too**, not just the project: the PNGs, the Figma links, the font list.
- **Copy every asset into the handover folder yourself.** I found no documented "collect everything" step for CapCut in my sources, so don't assume one exists. Then test the project on another machine or user account ([09](09-delivery-handover.md)).

> ⚠️ **Watch out:** a CapCut project is not a standard professional handover format. If a client needs After Effects or Premiere source files, say plainly that you don't work in those tools — before they sign, not after.

### Tools

| Tool | Role | Note |
|---|---|---|
| **CapCut desktop** | Animation, compositing, chroma key, text | Keyframes with the keyframe graph (guides report it from v2.10) |
| **Figma** or **Canva** | Designing icons, panels, maps and UI screens | Export PNG layers with transparency |
| **GPT-Image-2** | Brand-flavoured images and style frames | Your existing workflow ([../gpt-image-2.md](../gpt-image-2.md)) |
| **One icon family** | Lucide · Phosphor · Material Symbols | Pick one, export as PNG, never mix sets |

---

## LEARNING PATH (DO THESE IN ORDER)

### Drill 1 — Easing lab (1.5 hrs)
Animate one stat callout ("14 countries") three ways in CapCut: **no easing**, **a simple ease**, and a **shaped curve** (fast in, slow settle) using the keyframe graph — or the extra-keyframe trick if your version has no graph.

> 👀 **Example: what you should notice side by side**

```text
 v1 NO EASING     "14 countries" slides in at one flat speed —
                   feels robotic
 v2 SIMPLE EASE   slides in, gently slowing near the end
 v3 SHAPED CURVE  arrives fast, then settles slowly — feels
                   the most "expensive" of the three
```

**Done when:** you can see and explain the difference, and version 3 feels expensive.

### Drill 2 — Section tag template (2 hrs)
Build a section tag in the Tessivo brand: brand font, brand colours, an in and out animation. Then save it into your kit project and test it with a **short** title and a **long** one.

> 👀 **Example:** type "WHO WE ARE" and the animation works. Now type "IT & HEALTHCARE SERVICES" — more than twice as long. The panel should grow or the text should still fit, with no overflow and no overlap. Fix it now, or every section will need a hand-made version later.

**Done when:** one tag handles a short and a long title, and lives in your graphics kit ready to copy.

### Drill 3 — Global-presence map (3 hrs)
Build the flat brand map in Figma or Canva from public-domain data, export it and the pins as PNGs, then animate Tessivo's six offices dropping in, synced to the voice line, with HQ highlighted.

> 👀 **Example: pin order matching the voice** — as the presenter says "Dublin, Austin, Lagos, Dubai, Bengaluru and Singapore", each pin drops exactly on its city name, with Dublin (HQ) slightly larger or in the accent colour throughout. Set each keyframe on the waveform bump for that word.

**Done when:** pin timing matches the voice, and the city labels pass the phone-at-arm's-length test.

### Drill 4 — UI mockup shot (3 hrs)
Design a Tessivo Insight dashboard in Figma or Canva, export it as layered PNGs, then animate it in CapCut: the screen slides in, the cursor moves and clicks, a metric is highlighted, the camera punches in.

> 👀 **Example shot breakdown (made-up):** dashboard slides in from the right (10 frames) → cursor PNG moves to "Bed Occupancy: 78%" → a highlight box fades in over that number → the whole group scales up 15% for the punch-in, holding long enough to read it twice.

**Done when:** you have an 8–10 second shot a viewer understands *with the sound off*, with zero real patient data.

### Drill 5 — Presenter compositing (3 hrs)
Take two presenter clips: one generated **already inside the branded set**, and one generated on a **green background** that you key in CapCut. Place both in your L2 layout and compare how much work each took.

> 👀 **Example checklist you'd run through:** green clip → Remove BG → Chroma key → pick the green → raise intensity until the background is gone but the hair survives → feather the edge → add the duplicated, darkened, offset shadow layer → nudge colour temperature to match the background → zoom to 100% on hair and fingers, no green rim. Then ask yourself whether the set-generated version got there faster.

**Done when:** at 100% zoom there's no fringe on hair or hands, on your phone the presenter looks part of the set, and you know which of the two routes you'll use for the capstone.

### Drill 6 — Logo outro + CTA end card (1.5 hrs)
Build a 4–6 second close from your own logo PNG and brand text.

> 👀 **Example timing (made-up):** logo scales in and settles (12 frames) → CTA text "Book a 20-minute integration assessment" fades up 5 frames later → the music resolves on its final chord right as the card finishes holding, around the 5-second mark of the 4–6 second close.

**Done when:** the logo, the CTA text and the music ending land together, and the card holds long enough to read the CTA twice.

---

## MISTAKES THAT MAKE IT LOOK LIKE GENERIC AI VIDEO

| ❌ Mistake | ✅ Do instead | 👀 Example |
|---|---|---|
| No easing on anything | Shape the curve, or fake it with an extra keyframe | A stat number that thuds into place at one flat speed |
| Graphics that appear before or after the presenter says it | Set keyframes on the waveform bump for that word | The "cloud" icon pops in half a second late |
| A different entry effect on every element | One motion language | Icons spin, text slides, numbers fade — all in one video |
| CapCut stickers, templates or text presets in a client video | Build your own graphics kit | A sticker that viewers recognise from a hundred TikToks |
| Keyed presenter with a green fringe and no shadow | Clean key, colour match, soft shadow, softened edges | A green outline around the hair at 100% zoom |
| Planning around a see-through export you never tested | Test alpha export on a 10-second clip first, or generate the presenter inside the set | A whole layout that can't be built two days before delivery |
| Realistic patient names on UI screens | Obviously fictional data | A dashboard showing what looks like a real patient's name |
| Rebuilding every graphic from scratch each job | Copy from your kit project and re-skin | Two hours spent re-making a section tag you already own |
| "Text 7" and "Clip 12" layer names | Name layers for what they are | Nobody, including you, can find anything six months later |

---

## SELF-CHECK BEFORE YOU MOVE ON

- [ ] I can explain easing and show it in the keyframe graph (or fake it convincingly).
- [ ] Every graphic in my edit is synced to the word that introduces it.
- [ ] My whole graphics package uses one motion language, and none of it is CapCut's own assets.
- [ ] My composited presenter passes both the 100%-zoom edge check and the phone check.
- [ ] My graphics kit exists, and I could re-skin it for a different brand in an afternoon.

---

## RESOURCES

- [Using CapCut on PC](https://www.capcut.com/resource/how-to-use-capcut-on-pc) — the desktop tour: keyframes, masks, text, colour.
- [Remove a green screen in CapCut](https://www.capcut.com/resource/how-to-remove-green-screen-in-capcut) · [Chroma key explained](https://www.capcut.com/resource/chroma-key-green-screen)
- [CapCut Materials License](https://www.capcut.com/clause/material-license-agreement) — which CapCut assets you may and may not ship.
- [Natural Earth](https://www.naturalearthdata.com) — public-domain world map data for location graphics.
- [Figma](https://www.figma.com) or [Canva](https://www.canva.com) — icons, panels, UI mockups, map art.
- Icon families (pick one): [Lucide](https://lucide.dev) · [Phosphor](https://phosphoricons.com) · [Material Symbols](https://fonts.google.com/icons)
- [05-brand-visual-design.md](05-brand-visual-design.md) — the brand sheet your graphics must follow.

*Tool facts checked: September–October 2026 · Last updated: October 2026*
