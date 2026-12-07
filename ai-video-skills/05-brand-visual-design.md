# 05 · BRAND & VISUAL DESIGN FOR CORPORATE VIDEO

**In one sentence:** you'll build one "rulebook" page of the client's colors, fonts and style — like a paint-by-numbers kit — so every frame of the video looks like it came from their own marketing team, not a demo button on an AI website.

| Tier | Your starting point | Practice time (rough) |
|---|---|---|
| 2 · Quality multiplier | **Partial transfer** — you built a full visual system for your own site ([../STYLE-GUIDE.md](../STYLE-GUIDE.md)). New part: working inside *someone else's* brand rules, in a conservative industry | ~8 hrs |

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | What it means (simple) |
|---|---|
| **Brand sheet** | A one-page "rulebook" of a company's colors, fonts, logo and style. Like a paint-by-numbers kit: everyone uses the same numbered colors. |
| **Hex color** | A six-character code for one exact color, like `#1E5F8C`. Two designers using the same hex code get the *exact* same color, no guessing. |
| **Color role** | The job a color does: background, panel, primary, accent or text — like assigning seats, where the accent color always sits in the "grab attention" seat. |
| **60-30-10** | A rule of thumb for how much of each color to use: 60% main, 30% secondary, 10% accent — like painting most of a room one color and saving a bold color for a few cushions. |
| **Accent color** | The color you save for the one thing you want noticed, like a single red balloon in a room full of white ones. |
| **WCAG** | A set of accessibility guidelines, including how much contrast text needs to stay readable. |
| **Contrast ratio** | A number that measures how different two colors look next to each other. Higher means easier to read. |
| **Scrim / overlay** | A darkened or tinted panel placed behind text so it stays readable over a busy photo — like sunglasses that dim a bright view just enough to see clearly. |
| **Safe margin** | An invisible border near a frame's edge where you never place important text or logos, so nothing gets cut off or covered. |
| **Moiré** | An ugly flickering pattern that fine stripes or checks make on video. |
| **Icon family** | A set of icons all drawn in the same style, like a matching set of cutlery. |
| **Wordmark** | A logo that's just the company name, styled in a particular font — no picture symbol. |
| **Squint test** | Blurring your eyes at a frame on purpose, to see what stands out first. |
| **Re-skin** | Swapping one brand's colors and fonts onto the same layout, to prove the layout works for *any* brand. |
| **Lower-third** | Text that sits in the lower third of the screen, like a name caption under a news anchor. |

---

## WHERE IT SHOWS UP IN THE JOB POST

> "Ensure the video **looks like a professional corporate presentation, rather than a generic AI-generated video**."

**In plain words:** it should look like it came from the client's own marketing department, not from a demo button on an AI website.

> "Good sense of **branding, visual design**, pacing, transitions, and **presentation quality**."

**In plain words:** they want someone with a trained eye for how things look and flow, not just someone who can operate the software.

> "AI avatar/presenter with natural speech and **professional appearance**."

**In plain words:** the presenter also has to *look* the part — dressed and lit like someone who actually works there.

---

## WHAT THE CLIENT IS REALLY ASKING FOR

> 💡 **Think of it like this:** imagine two lemonade stands. Stand A has a hand-drawn sign in five different colors of marker, a wobbly table, and cups from three different packs. Stand B has one clean sign, one color scheme, matching cups. Both sell the exact same lemonade. You trust Stand B more, instantly, before tasting either.

Most AI presenter videos look generic, but the presenter usually isn't the reason. The reason is that **nothing around the presenter is designed**: the default template background, preset fonts, random colors, and stock icons from five different sets.

A tight brand system is the fastest, cheapest way to look premium. Healthcare and IT buyers are also conservative. They reward **trust signals** (clarity, restraint, consistency) over flash.

---

## WHAT YOU ALREADY HAVE — AND WHAT'S DIFFERENT

**Transfers:** design tokens and type scales (your site's style guide, [../STYLE-GUIDE.md](../STYLE-GUIDE.md)), color and character design instincts from cartoon work, and editorial restraint.

**Different:**
- The palette isn't yours to choose — it belongs to the client, like decorating someone else's house in their taste, not yours.
- Text must survive a **phone screen in a LinkedIn feed**.
- Every layout has to leave room for a presenter.
- "Bold" in healthcare means *clear*, not *loud*.

---

## CORE CONCEPTS

### 1. The Video Brand Sheet (one page)

> 💡 **Think of it like this:** it's like a school uniform list — the exact shirt color, the exact logo placement, the exact tie — so every student (every frame of your video) looks like they belong to the same school.

Before designing anything, extract this from the client's brand guidelines, or from their website if they have none:

| Item | What to capture |
|---|---|
| **Logo** | Primary + reversed (white) version, clear-space rule, SVG/PNG with transparency |
| **Colors** | Hex values, each assigned a **role**: background · surface/panel · primary · accent · text |
| **Typography** | Headline + body font. If unlicensed/unavailable, nearest free alternative (Google Fonts) — and tell the client |
| **Graphic motif** | Shapes, lines, corner radius, icon style (outline vs. filled, stroke weight) |
| **Imagery style** | Real people? Abstract tech? Illustration? Warm or cool grade? |
| **Tone of voice** | Formal / warm / technical — this also guides voice choice ([04-ai-voice-lip-sync.md](04-ai-voice-lip-sync.md)) |
| **Motion feel** | Calm & precise vs. energetic — guides easing and speed ([07-motion-graphics-compositing.md](07-motion-graphics-compositing.md)) |
| **Music mood** | Two or three adjectives |

**No guidelines?** Use your browser's DevTools to read hex colors and font names off their website. Then confirm them with the client in writing.

> 👀 **Example: a made-up, filled-in Video Brand Sheet for Tessivo Health.** Tessivo has no real brand guidelines (it's the fictional capstone company from [ROADMAP.md](ROADMAP.md)) — this is an invented example of what your own Drill 2 sheet might look like, not a real fact about Tessivo:

| Item | Example (made-up, for illustration only) |
|---|---|
| Logo | Wordmark "TESSIVO" in a rounded sans-serif, plus a reversed white version for dark backgrounds |
| Colors | Background `#0B2545` (deep navy) · Panel `#13315C` · Primary `#1E5F8C` (steel blue) · Accent `#4FD1C5` (teal) · Text `#F5F7FA` (off-white) |
| Typography | Headline: Inter Bold · Body: Inter Regular (a free Google Fonts pick for this made-up example) |
| Graphic motif | Soft-rounded rectangles, thin hairlines, outline icons |
| Imagery style | Real-looking clinicians and IT staff, cool-toned, believable hospital settings |
| Tone of voice | Calm, precise, human |
| Motion feel | Calm & precise, gentle eases |
| Music mood | Steady, trustworthy, quietly optimistic |

### 2. Color roles and 60-30-10

A common design **rule of thumb**: about **60% dominant neutral**, **30% secondary brand color** and **10% accent**.

> 💡 **Think of it like this:** picture painting a room. You paint most of the walls a calm neutral color — that's your 60%. The curtains and rug pick up the brand's main color — that's your 30%. Then just a couple of cushions get a bright, bold color — that's your 10% accent. Paint every wall bright orange and nobody can relax in that room. Make every cushion a different bright color and none of them stand out.

```text
60% DOMINANT NEUTRAL      30% SECONDARY COLOR   10% ACCENT
██████████████████████    ██████████            ████
(walls / background)      (panels / curtains)   (the one thing to notice)
```

Save the accent for what you want noticed: key numbers, the call-to-action, the active item in a list. If everything is accent, nothing is.

### 3. Type that survives a phone

LinkedIn viewers often watch a 16:9 video at a small size in the feed.

- Use **sans-serif, medium-to-bold weights**. Thin weights break up after compression.
- Keep **callouts to 1–2 lines** and **lower-third text to ~6 words**.
- **The real test:** watch your frame on your phone at arm's length. If you have to lean in, it's too small.

> 👀 **Example:** a caption reading *"Reducing integration time across multi-site hospital networks"* looks fine on a 27" monitor. On a phone in a feed, it turns into a grey smudge. Cut it to *"Faster integration, fewer systems"* and it survives.

### 4. Contrast and legibility

- Text over footage always gets a **panel, scrim or overlay**. Never put bare white text on a busy shot.
- Use the WCAG contrast ratios as your reference: **4.5:1** for normal text, **3:1** for large text. Check with the WebAIM contrast checker (below).

```text
❌ LOW CONTRAST                  ✅ GOOD CONTRAST
┌──────────────────────────┐    ┌──────────────────────────┐
│ light grey text on white │    │ dark text on white       │
│ ...barely readable...    │    │ Easy to read.            │
└──────────────────────────┘    └──────────────────────────┘
```

> ⚠️ **Watch out:** light grey text on white might look "clean" on your bright studio monitor, then be unreadable on a viewer's dim phone screen on a bus. Always check the ratio, don't just eyeball it.

### 5. Safe margins

Keep text and logos well inside the frame edges. The traditional TV convention is 5% action-safe and 10% title-safe. For social delivery this also keeps text clear of platform UI overlays and of 1:1 / 4:5 recrops ([09-delivery-handover.md](09-delivery-handover.md)).

> 💡 **Think of it like this:** it's like keeping the writing on a birthday cake away from the edge of the plate, so a slightly crooked slice never cuts through the words.

```text
┌──────────────────────────────────────┐ ← edge of the frame
│ ┌──────────────────────────────────┐ │
│ │ ACTION-SAFE (5% in from edge)    │ │
│ │ keep important action inside     │ │
│ │ ┌──────────────────────────────┐ │ │
│ │ │ TITLE-SAFE (10% in from edge)│ │ │
│ │ │ put text & logos in here     │ │ │
│ │ └──────────────────────────────┘ │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

### 6. The presenter is part of the brand

- **Wardrobe vs. background:** the presenter shouldn't wear the panel color, and should avoid fine stripes or checks (they flicker, called moiré).
- **Set:** a branded virtual set, a softly blurred office, or a clean brand-color backdrop. Match the light direction to your footage.
- **Casting:** the presenter's age, look and energy should fit the audience (e.g. hospital CIOs vs. clinic managers). Avoid the stock-looking faces everyone has already seen. See [03-ai-avatar-presenter.md](03-ai-avatar-presenter.md).

> 👀 **Example:** if Tessivo's invented panel color is navy blue, don't dress the presenter in a navy jacket — they'd nearly disappear into the background, like a chameleon sitting on a leaf.

### 7. One icon family

Mixing icon sets is a quiet giveaway of amateur work.

> 💡 **Think of it like this:** it's like a matching cutlery set at a nice dinner, versus a mismatched drawer of spoons from five different packs. One odd spoon and the whole table looks thrown together.

Pick **one family** (same stroke weight, same corner style) and stick to it. If it lacks a healthcare icon, draw one in the same style rather than borrowing from another set.

### 8. Avoid "AI-generic" and "healthcare-cliché" visuals

| Generic signal | Better |
|---|---|
| Neon purple/blue gradients, glowing holographic brains, circuit-board overlays | The client's actual palette on clean panels |
| Glassmorphism on every element | Solid panels, one subtle depth treatment used consistently |
| Stethoscope on a laptop, DNA helix, smiling doctor holding a tablet | Specific, believable scenes: clinician at a workstation, hospital corridor, data center, team huddle |
| AI-rendered text that *almost* spells words | Real text set in the brand font, added in the edit |

---

## LEARNING PATH (DO THESE IN ORDER)

### Drill 1 — Brand teardown ×3 (1.5 hrs)
Pick three real healthcare-IT or health-tech companies. Fill a Video Brand Sheet for each **using only their website**.

> 👀 **Example: one row from a made-up teardown**

| Item | Company X (made-up notes) |
|---|---|
| Colors | Deep teal primary, warm grey background, coral accent used only on one "Book a demo" button |
| Tone of voice | Friendly but technical — short sentences, no jargon left unexplained |

**Done when:** you have 3 sheets and can say in one sentence how each brand's tone differs.

### Drill 2 — Brand your capstone company (2 hrs)
Make the one-page sheet for the fictional company in [ROADMAP.md](ROADMAP.md): a simple typeset wordmark, 5 colors with roles, 2 Google Fonts, one icon family, imagery style, tone and music mood.

> 👀 **Example:** build on the made-up Tessivo sheet in Core Concepts 1, or invent a completely different palette — as long as every color has a named role.

**Done when:** someone else could make a slide for this company without asking you a single question.

### Drill 3 — Three style frames (2.5 hrs)
Design L1, L2 and L4 from your layout system ([02-storyboarding-scene-planning.md](02-storyboarding-scene-planning.md)) at 1920×1080. Build them in Canva or Figma (or generate the photographic background in GPT-Image-2), and use a still from a Seedance test clip as the presenter placeholder.

> ⚠️ **Watch out:** CapCut's templates, stickers and text presets fall under its **Materials License** ([CapCut Materials License](https://www.capcut.com/clause/material-license-agreement)). For client work, build your own look from your brand sheet instead of using CapCut's presets.

> 👀 **Example: a squint-test note on one frame**

```text
FRAME L1 (hook)
First thing I see:  presenter's face        ✅ correct
Second thing:       accent-color headline    ✅ correct
Third thing:        panel background         ✅ stays quiet
```

**Done when:** viewed on your phone, all text is readable, and the three frames clearly belong to one company.

### Drill 4 — Squint test (30 min)
View the frames at 25% size and squint. The first thing you see should be the presenter or the key message, then the brand color. Fix the hierarchy until that's true.

**Done when:** what you notice first is what you intended.

### Drill 5 — Re-skin test (1 hr)
Re-skin your L2 frame using one of the real brands from Drill 1. **This is private practice only. Never publish or pitch it**, because it would read as fake client work.

> 👀 **Example:** the same L2 layout, once in Tessivo's invented navy-and-teal, and once in "Company X's" teal-and-coral from Drill 1 — same boxes, same rules, completely different mood.

**Done when:** the same layout clearly reads as a different company. That proves you built a *system*, not a one-off.

---

## MISTAKES THAT MAKE IT LOOK LIKE GENERIC AI VIDEO

| ❌ Mistake | ✅ Do instead | 👀 Example |
|---|---|---|
| A default CapCut template, text preset or sticker pack | Replace every default with brand-sheet values | A viewer instantly recognizes "that's the CapCut template everyone uses" |
| Accent color used everywhere | Accent only on the one thing per frame that matters | A slide where five different elements are all bright teal — nothing stands out |
| Text sized for a 27" monitor | Size for a phone at arm's length | A caption that reads perfectly at your desk, then blurs into mush on a phone |
| White text directly over busy footage | Panel, scrim or overlay behind all text | Text vanishing into a bright hospital corridor photo |
| Icons from several sets | One family; redraw missing icons in its style | An outline "cloud" icon sitting next to a filled "shield" icon |
| Presenter's outfit blends into the panel | Choose wardrobe that contrasts with the brand panel color | A navy jacket presenter nearly disappearing into a navy panel |

---

## SELF-CHECK BEFORE YOU MOVE ON

- [ ] I can fill a Video Brand Sheet for any company in under 30 minutes.
- [ ] Every color in my frames has a named role.
- [ ] All on-screen text passes the phone-at-arm's-length test and the contrast checker.
- [ ] My three style frames look like one company.
- [ ] Nothing in my frames is a platform default.

---

## RESOURCES

- [Google Fonts](https://fonts.google.com) — free, commercially usable font alternatives.
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — check text/background contrast against WCAG.
- Icon families (pick one): [Lucide](https://lucide.dev), [Phosphor](https://phosphoricons.com), [Material Symbols](https://fonts.google.com/icons).
- [Figma](https://www.figma.com) (free plan) or [Canva](https://www.canva.com) — style frames and brand sheets.
- [CapCut Materials License](https://www.capcut.com/clause/material-license-agreement) — read before using any CapCut template, sticker or text preset in client work.
- Your own [../STYLE-GUIDE.md](../STYLE-GUIDE.md) — a worked example of the token thinking this file asks for.

*Tool facts checked: September–October 2026 · Last updated: October 2026*
