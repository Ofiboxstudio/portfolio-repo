# 03 · AI AVATAR PRESENTER — CREATION & DIRECTION

**In one sentence:** you'll build a computer-made presenter out of short clips — one voice made in ElevenLabs, the same face every time, coached like an actor — so a two-and-a-half-minute video looks like one real person explaining a company.

| Tier | Your starting point | Practice time (rough) |
|---|---|---|
| 1 · Core craft | **Partial.** Seedance is already on your Stack, so prompts and reference images are familiar ground. **New:** keeping one real-looking person identical across many clips, lip-syncing to your own voice file, and the rules about faces | ~10–12 hrs |

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | What it means (simple) |
|---|---|
| **Avatar** | A person made by a computer. It looks and talks like a human, but nobody was filmed saying those words. |
| **Presenter** | The person on screen who explains things, like a TV newsreader or a teacher at the front of the class. |
| **Clip / generation** | One piece of video the tool makes for you in one go. Press the button once, get one clip. |
| **Credits** | Tokens a tool charges you for each clip, like arcade tokens. Spend carelessly and you run out before the real game. |
| **Reference image** | A picture you hand the tool and say "make it look like this". Your presenter's face comes from one of these. |
| **Audio reference** | A sound file you hand the tool so the mouth moves to *your* voice instead of a voice it invents. |
| **Door** | The website or app you reach the same model through. Seedance has several doors, and each door has its own prices and rules. |
| **Lip-sync** | The mouth moving exactly in time with the words. |
| **Face drift** | When "the same" presenter looks slightly different from clip to clip, like one person drawn by six different artists. |
| **Consent** | A clear, recorded "Yes, you may use my face." |
| **Watermark** | A logo stamped on the video saying which tool made it. Some tools stamp every single video. |
| **Resolution (720p, 1080p, 4K)** | How sharp the video is. 720p is a small print, 1080p a big one, 4K poster-sized. |
| **Chroma key** | Telling the editor "delete everything that is this exact green", like a weather presenter's green wall. |
| **Compositing** | Stacking pictures in layers, like sticking a cut-out person onto a poster you designed. |
| **Uncanny valley** | The creepy feeling when something looks *almost* human but slightly wrong. |
| **QC (quality check)** | Watching carefully to catch mistakes before anyone else sees them. |

---

## WHERE IT SHOWS UP IN THE JOB POST

> "**Develop a professional AI avatar/presenter who can speak naturally and confidently.**"

**In plain words:** make a computer person who talks like a calm, confident professional, not like a robot reading a shopping list.

> "…an AI-generated presenter/avatar introduces and presents a company… **in a professional and convincing manner**."

**In plain words:** when people watch, they should believe this presenter really speaks for the company.

> "Experience with tools such as **HeyGen, Synthesia, Colossyan, D-ID, Runway, Pika, Veo, or similar AI video platforms**."

**In plain words:** the client lists the names they know, then says "**or similar**". That's the door your toolkit walks through: Seedance 2.0, CapCut, Wan 3.0 and ElevenLabs do the same job a different way. What you show them is finished work, not a brand name.

> "…realistic lip-sync, **appropriate expressions**, and professional delivery."

**In plain words:** the mouth must match the words, and the face must fit the moment: serious for a problem, warm for good news.

> "…make the AI presenter feel **professional, natural, and engaging—not simply generate a talking avatar**."

**In plain words:** anyone can press a button and get a talking head. They want someone who makes it feel *real and interesting*.

---

## WHAT THE CLIENT IS REALLY ASKING FOR

The most important word in the job post is **"develop"**. They're not asking you to pick avatar #37 from a menu.

> 💡 **Think of it like this:** imagine a school play.
> - Anyone can push a child onto the stage with a script. That's *"simply generate a talking avatar."*
> - A good drama teacher picks the right child for the role, chooses the costume, and rehearses: *"Pause here. Look at the audience here. Smile on this line."*
>
> **The client wants to hire the drama teacher.**

So "develop" means three jobs:

1. **Cast:** choose *who* the presenter should be. Who would hospital computer bosses trust?
2. **Dress and set:** pick clothes and a background that fit the company's look.
3. **Direct:** decide where the presenter pauses, moves their hands, turns serious, or smiles.

```text
 "JUST GENERATE"  (what they DON'T want)
 ─────────────────────────────────────────
 any face, tool's own voice ─┐
 paste the script             ├──► 😐 a talking head
 press the button            ─┘

 "DEVELOP"  (what they DO want)
 ─────────────────────────────────────────
 one chosen face, kept identical  ─┐
 your voice from ElevenLabs        ├──► 🙂 feels like a real
 direction in every prompt         │       company spokesperson
 every clip checked (QC)          ─┘
```

**And with your toolkit there's one extra fact to plan around:** no tool in your kit renders a 2:30 presenter in one go. Your clips are about 15 seconds on Seedance, up to 30 on Wan 3.0.

> 💡 **Think of it like this:** other people buy a whole train. You build the same train out of short carriages. The train still runs — but every join between carriages is a place where something can look wrong, so joining them well *is* the skill.

---

## WHAT YOU ALREADY HAVE — AND WHAT'S DIFFERENT

### What carries over

- **Seedance itself.** Your prompt formula (shot type → subject → action → environment → camera → style) and your reference-image habit are exactly what this job needs ([../seedance-2.0.md](../seedance-2.0.md)).
- **Keeping a character looking the same.** Your GPT-Image-2 character-anchor workflow ([../gpt-image-2.md](../gpt-image-2.md)) is the same muscle as keeping one presenter consistent.
- **Directing a performance.** When a cartoon character says a line, you decide *how*. Same skill, calmer character.
- **Scene-chaining.** Joining clip to clip so one flows into the next.

### What's new

- **Real-looking humans are much less forgiving.**
  > 💡 **Think of it like this:** a cartoon cat with slightly odd ears still looks cute. A real-looking human whose teeth wobble looks *creepy*. That creepy feeling is the **uncanny valley**.
- **One person, many clips.** A cartoon character is drawn from a model sheet. Here, each clip is generated fresh, so you fight **face drift** on purpose (concept 8).
- **Lip-syncing to your own voice file.** Not the tool's invented voice. This is the single biggest quality jump.
- **Doors and rules.** The same Seedance model is sold through several doors, and their terms differ a lot (concept 3).
- **Credits cost money**, and retries cost more than first tries.

---

## CORE CONCEPTS

### 1. The short-carriage plan

Lesson [02](02-storyboarding-scene-planning.md) says the presenter should be full-frame for about a third of the runtime. That rule is what makes this toolkit work.

> 👀 **Example: the maths for a 2:30 video**
>
> - 2:30 is 150 seconds. A third of that is about **50 seconds of presenter**.
> - At 8–15 seconds per clip, that's **about 5 to 8 clips**. Not one long render.
> - The other 100 seconds are your voice over B-roll and graphics, where nobody needs a face at all.

```text
 2:30 VIDEO, BUILT FROM CARRIAGES
 ┌────┬──────┬────┬──────┬────┬──────┬────┬──────┐
 │ P1 │ roll │ P2 │ roll │ P3 │ graph│ P4 │ close│
 └────┴──────┴────┴──────┴────┴──────┴────┴──────┘
   ▲ presenter clips: 8–15 s each, generated one at a time
          ▲ B-roll and graphics carry the rest, over ONE voice track
```

**How you plan it:** cut the script at breath points so **every presenter line fits one clip**. A single 40-word sentence is a problem; two short sentences are not.

> ⚠️ **Watch out:** decide the clip boundaries *before* you generate anything. Re-cutting the script later means generating those clips again, and paying again.

### 2. Your three presenter doors (and a sketchpad)

> 💡 **Think of it like this:** three different tailors can sew the same shirt. One is fast and cheap, one is in the same building as your sewing room, one can sew a longer shirt. You pick per job.

#### Door 1 · Seedance 2.0 — your main presenter tool
- You hand it **up to 12 references per clip: 9 images, 3 videos, 3 audio clips** (official Dreamina page).
- It will **lip-sync to audio you upload**: its page says it "synchronizes lip motions, face expressions, and timing to the audio exactly". That's your ElevenLabs voice.
- It does **multi-shot** clips: "connected, multi-scene videos with natural shot transitions".
- Clips run to about **15 seconds** (what guides and your own Seedance notes say; not stated on the official page).
- **Resolution:** guides say 720p and 1080p, some say 2K, and Dreamina's own marketing says 4K. **Sources conflict** — check what your plan actually exports before you promise a client anything.
- Free use is **watermarked**; paid plans export watermark-free (official).
- Guides report best results with **short, single-speaker, clean dry audio and simple sentences** — exactly what a corporate script is.

#### Door 2 · CapCut AI Avatar — your backup, in the room where you edit
- CapCut's own page says: "You can either type your script manually or **upload an audio file** to match the avatar."
- It can animate **one photo** into a talking presenter, or turn **an uploaded video of a person** into a reusable avatar.
- Its page doesn't state the maximum length, the photo requirements, or how much you can direct gestures. So test it yourself and write down what you find.
- It lives inside your editor, so there's nothing to import.

#### Door 3 · Wan 3.0 — the long-take option
- Launched **24 August 2026**, reachable through **Alibaba Cloud Model Studio and its API** (not a simple app login).
- Clips up to **30 seconds**, double its predecessor. Sound is generated with the picture in one pass, and it can produce multilingual voice.
- It even accepts **a PowerPoint, PDF or Word file as input**, which is interesting when a client hands you a deck.
- Guides say it reaches 1080p and can lip-sync to **an audio file you link**, and that lip-sync struggles in busy performance scenes. I haven't confirmed the audio part on an official page.
- **Its commercial terms are unchecked.** Don't put Wan output in paid client work until you've read Alibaba's own terms.

#### The sketchpad · Grok Imagine — never your final shot
- xAI's docs are blunt: **every generated image and video carries a Grok watermark, there is no setting to remove it, and removing or hiding it is against their acceptable use policy** — web app or API.
- So it can't be your final presenter or your final B-roll.
- It *is* genuinely useful for look tests, casting sketches and storyboard frames, where a watermark doesn't matter.
- Specs if you want them: clips of **1–15 seconds** at 480p, 720p or 1080p; when you start from a reference picture it **maxes out at 720p**; dialogue and sound are made in the same pass. Plans reported by guides: SuperGrok Lite $10/mo (480p, 6-second clips), SuperGrok $30/mo (720p, 10-second clips).

| Use this door when… | Door |
|---|---|
| This is a real presenter clip for the capstone | **Seedance 2.0** |
| Seedance keeps drifting, or you want a second opinion fast | **CapCut AI Avatar** |
| One line genuinely needs more than 15 seconds | **Wan 3.0** (check its terms first) |
| You're sketching a look, not shipping it | **Grok Imagine** |

### 3. The four doors into Seedance — price versus permission

The same model is sold through several front desks. **Price is the easy part; permission is the part that bites.**

> 💡 **Think of it like this:** the same bag of rice sits in four shops. One is cheapest but its receipt says "for home cooking only". If you're cooking for paying customers, you buy from the shop whose receipt allows it, even if it costs more.

| Door | What it costs (checked 2026-10-02) | What its rulebook says |
|---|---|---|
| **Dreamina** | In Nigeria: **Basic ₦24,900/mo** (1,575 credits) · Standard ₦49,075/mo (3,885) · Advanced ₦216,747/mo (17,600) · Ultra ₦708,857/mo (59,000). Yearly billing is 40% off, and every paid tier removes the watermark. Its own page prices Seedance 2.0 "as low as **$0.046 per second**" on the best monthly promotional plan | ⚠️ Its terms (22 Jan 2026) say you own your inputs and outputs, **but** you grant Dreamina, its affiliates "**and other users of the Platform** a perpetual, irrevocable, worldwide… sub-licensable… licence to use your Assets for any purpose", and the service is "**generally provided for private, non-commercial use**", with commercial use possibly needing extra terms |
| **CapCut** (Seedance inside the editor) | CapCut Pro **$19.99/mo or $179.99/yr** (varies by region and app store). How many AI credits that includes is reported differently by different guides — check the number inside your own app | Its terms (15 Apr 2026): what you upload is licensed to CapCut "perpetual and worldwide", including "your username, image and likeness", and "**All User Content will be considered non-confidential**" |
| **Pippit** (CapCut's sister product) | Guides report a free tier of 150 credits/week, and Starter at **$24.17/mo billed yearly ($289.99/yr)** or **$36.25/mo monthly**, with custom avatars included | ✅ CapCut's own terms say: "For Pippit, you are **expressly permitted to use Company Content for commercial purposes**." This is the door built for commercial work |
| **ElevenLabs** | Official: "Seedance 2.0 is available on all paid ElevenCreative plans: Starter, Creator, Pro, Scale, and Business. It is not available on the free plan." | "All paid plans include a commercial license, provided you're not using Beta Services." Their page talks about audio and music; **it doesn't say whether that licence covers video**, so check before client work |

**The rule to live by:** practise behind the cheap door, deliver client work behind a door whose rulebook allows it, and re-read that rulebook before every paid job. Prices and terms here changed twice in 2026 already.

> ⚠️ **Watch out:** "I paid for it" is not the same as "I'm allowed to sell work made with it". Those are two different sentences in every one of these rulebooks.

### 4. The presenter anchor (your identity kit)

This is the heart of the toolkit route. **One face, written down once, reused in every single generation.**

> 💡 **Think of it like this:** a school uniform list. The exact shirt, the exact tie, the exact shoes. Six different children in that list still look like one school. Your anchor does the same job for one person across six clips.

Your anchor has four parts, and **you never retype them from memory**. Copy and paste, every time:

```text
PRESENTER ANCHOR · "Tessivo presenter" (example)

1. FACE IMAGE ..... tessivo-presenter-anchor.png
                    (one sharp, front-facing, evenly lit picture —
                     made with GPT-Image-2, or a photo you own)

2. WARDROBE ....... "charcoal blazer over a plain white shirt,
                     no pattern, no logo, small silver watch"

3. SET ............ "modern hospital IT office, soft daylight from
                     the left, blurred glass wall behind"

4. LOOK WORDS ..... "photorealistic, corporate documentary style,
                     neutral colour grade, 50mm lens feel, 16:9"
```

> 👀 **Example of the difference it makes** (made-up but typical)
> - ❌ Clip 2 prompt: *"the same woman, speaking to camera, office"* → different jawline, different shirt, warmer light. The viewer feels it.
> - ✅ Clip 2 prompt: the **same four blocks pasted again**, with only the action line changed → same person, same room.

**Where the face image comes from:**

| Source | Good for | Watch out |
|---|---|---|
| **GPT-Image-2** (your own workflow) | A unique invented face nobody else uses | It must not resemble a real person |
| **A photo you have the rights to** | A real, natural look | You need that person's recorded consent (concept 12) |
| **Grok Imagine** | Fast casting sketches | Watermarked, so use it to *choose*, then rebuild the chosen look in GPT-Image-2 |

### 5. Casting for B2B healthcare

**B2B** means "business to business": one company selling to another, not to shoppers in a market. Here a healthcare IT company sells to hospitals.

Start with one question: **who is watching, and who would they trust?**

> 👀 **Example:** Tessivo's viewers are hospital IT bosses (CIOs) and operations managers.
> - ❌ **Presenter A:** early 20s, trendy streetwear, bouncy "Hey guys!" energy. Great for a sneaker ad, wrong for hospital software.
> - ✅ **Presenter B:** calm, neat business clothes, steady eye contact, sounds like someone who has explained this many times.

**The casting rules:**

- **Credible, not glamorous.** Match the polish of a company spokesperson, not an influencer.
- **Clothes:** professional or business-casual in **plain solid colours** that work with the brand.
  - No fine stripes or small checks — they flicker on screen (that flicker is called *moiré*).
  - No visible logos.
- **Never a white coat or scrubs.**
  > ⚠️ **Watch out:** an AI presenter in a doctor's white coat is like a child in a police costume directing real traffic. People may believe it has authority it doesn't have. An AI presenter isn't a doctor, so don't dress it like one.
- **Accent and energy** come from the voice you choose in ElevenLabs ([04](04-ai-voice-lip-sync.md)). Cast the face and the voice **together**, or they'll fight each other.
- **No fake job titles.**
  > ⚠️ **Watch out:** writing *"Dr. Sarah Lee, Chief Medical Officer"* under an AI presenter is misleading, because that person doesn't exist. Use no name, or a clearly virtual presenter name the client agrees to.

### 6. Direction, written into the prompt

With an avatar platform you'd click a "tone" menu. Here, **direction is words in your prompt** — which suits you, because you already write detailed prompts.

Keep your Seedance six-block formula and change only the action block per clip:

```text
SHOT TYPE ... Medium shot, static camera, subject centre-left.
SUBJECT ..... [face image reference] + wardrobe block
ACTION ...... Speaking directly to camera. Serious, concerned
              expression. Slight lean forward. One small open-palm
              gesture on the last phrase. No walking.
ENVIRONMENT . [set block]
CAMERA ...... Locked off. No camera move.
STYLE ....... [look words block]
AUDIO ....... scene-01-hook.mp3   ← your ElevenLabs voice
```

**Direction for each part of the video:**

```text
Hook ............ Serious, concerned. Minimal hand movement.
                  Steady eye contact.
Products list ... Warm and confident. One small open-palm
                  gesture per item. Gentle nods.
Differentiators . Energetic but controlled. One firm gesture
                  on "one partner".
Close ........... Warm smile, relaxed shoulders. Holds eye
                  contact for a beat after the last word.
```

> 👀 **Example: one clip, start to finish**
>
> **The line:** *"Every day, clinicians lose hours switching between systems that don't talk to each other."*
>
> - **Feeling to show:** concern — we're describing a problem.
> - **Action block:** *"Speaking to camera. Serious, concerned expression. Slight lean forward. Minimal hand movement."*
> - **Audio:** the ElevenLabs file for that scene, with a short pause after "Every day".
> - **Why:** if the presenter smiled here, it would look like they were *happy* about the problem.

> ⚠️ **Watch out:** too much direction makes avatars look like they're doing sign language. One clear gesture per clip. Direct the *feeling*, not every twitch.

#### Keep the camera still

Seedance *can* move the camera — that's what it's good at. For a presenter, **don't**.

> 💡 **Think of it like this:** a phone on a tripod. Every extra movement you ask for is another thing that can come back different in the next clip. Save the movement for your B-roll, and create variety in the edit with layouts and punch-ins ([02](02-storyboarding-scene-planning.md)).

```text
  NORMAL SHOT                   PUNCH-IN (same clip, cropped)
  ┌──────────────────────┐      ┌──────────────────────┐
  │                      │      │     ┌──────────┐     │
  │        ┌────┐        │      │     │          │     │
  │        │face│        │      │     │   face   │     │
  │        └────┘        │      │     │          │     │
  │      ┌────────┐      │      │     └──────────┘     │
  │      │  body  │      │      │   ┌──────────────┐   │
  └──────────────────────┘      └──────────────────────┘
  "We connect hospitals…"       "…in just ninety days."
```

### 7. Feeding it your own voice

Full detail is in [04](04-ai-voice-lip-sync.md). The short version:

1. Make the whole voiceover in **ElevenLabs**, one voice, pronunciation fixed.
2. Generate it **scene by scene**, so each presenter clip has its own small audio file (`scene-01-hook.mp3`, `scene-02-whoweare.mp3`…).
3. Hand that file to the clip as the **audio reference** (Seedance), or upload it in **CapCut AI Avatar**.
4. Keep the audio **dry and clean** — no music, no reverb, one speaker. Guides report that's when lip-sync behaves.

> ⚠️ **Watch out:** never let each clip invent its own voice. Six clips, six slightly different voices, and the whole video falls apart. One voice, made once.

### 8. Fighting face drift

**Face drift** is your main enemy on this route. Four habits beat it:

1. **Paste the anchor** (concept 4) into every prompt. Same words, same order, same reference image.
2. **Change only the action line** between clips.
3. **Generate 3–4 takes per clip** and keep the closest match — not the "best" one in isolation.
4. **Judge side by side, never from memory.** Put clip 1 and clip 4 on the timeline next to each other and look at the face, the shirt and the light.

```text
 DRIFT CHECK (put the clips next to each other)
 ┌────────┬────────┬────────┬────────┐
 │ clip 1 │ clip 2 │ clip 3 │ clip 4 │
 └────────┴────────┴────────┴────────┘
   face shape ... same?
   hairline ..... same?
   shirt ........ same colour and collar?
   light ........ coming from the same side?
   skin tone .... same warmth?
```

> 👀 **Example of a fix:** clip 3's jacket came back navy instead of charcoal. Instead of regenerating five times, you put a cutaway over the join and only show clip 3 from the shoulders up — the colour difference stops being visible. (More cover tricks in [08](08-editing-pacing-sound.md).)

### 9. Credits and retries: spend like it's your money

> 💡 **Think of it like this:** baking cupcakes. One test cupcake before the tray. Small batches, so one burnt batch doesn't ruin everything. And don't change the recipe after the icing is on.

- **Test one clip first.** One 10-second clip tells you whether the anchor, the voice and the lip-sync work together. Dreamina's own page puts Seedance 2.0 at **about $0.046 a second** on its best monthly promotional plan, so a test clip is cents, and a wasted batch is not.
- **Lock the script before the real clips.** Every wording change means generating that clip again.
- **Log every generation:** `clip · take · credits · what was wrong`. You'll need that number for pricing ([11](11-pitching-pricing.md)).
- **Generate at the highest resolution your plan really gives you**, because punch-ins crop into the picture.
  > 💡 **Think of it like this:** punching in is zooming into a photo. A big sharp photo stays clear; a small one turns to mush.

### 10. Getting the presenter into your design

The **best path on this toolkit is to avoid cutting anything out at all.**

> 💡 **Think of it like this:** instead of photographing a person and gluing them onto a painted backdrop, you photograph them *standing in the room you want*. Feed your brand style frame ([05](05-brand-visual-design.md)) to Seedance as one of its reference images, and the presenter is generated already inside your set.

If you do need the presenter on their own layer:

```text
  WHAT YOU STACK (bottom to top)      WHAT THE VIEWER SEES
  ───────────────────────────────     ────────────────────────
  3. section tag "WHO WE ARE"  ─┐     ┌──────────────────────┐
  2. presenter (background       │     │ ▬▬ WHO WE ARE        │
     removed)                    ├──► │                      │
  1. brand background           ─┘     │  (presenter) [icons] │
                                       └──────────────────────┘
```

1. Generate the clip on a **flat green background** (ask for it in the environment block), with no green in the clothes.
2. In CapCut: **Video → Remove BG → Chroma key**, pick the green with the picker, then adjust intensity, shadow and edge sliders. One-click auto background removal is there too if the edges behave.
3. Zoom to 100% on hair and fingers and look for a green rim.

> ⚠️ **Watch out:** a see-through (alpha) export from CapCut is only something guides report, not something I could confirm. Test it on a 10-second clip before you build a plan around it. More in [07](07-motion-graphics-compositing.md).

### 11. Presenter QC: the "something's not right" checklist

Watch every clip **on your phone and on a laptop, full screen**:

- [ ] **Mouth:** lips fully close on *p / b / m*. *(Say "mama" — your lips touch. The presenter's must too.)* No wobbling teeth, no lips sliding around like jelly ([04](04-ai-voice-lip-sync.md)).
- [ ] **Eyes:** natural blinking, no doll stare, no odd drifting gaze.
- [ ] **Hands:** right number of fingers — count them while they move. Nothing melts mid-gesture.
- [ ] **Head and body:** no jitter, and no sudden snap back to the starting pose at the end of a sentence.
- [ ] **Edges:** hair and clothing edges don't shimmer.
- [ ] **Face drift:** this clip's face, shirt and light match the clip before it (concept 8).
- [ ] **No watermark:** nothing stamped in a corner. If there is, you generated it on a free tier or with Grok.
- [ ] **Between clips:** posture matches, so the cut doesn't jump.

> 👀 **Example of a "jump":** clip 3 ends with hands folded, clip 4 starts with arms at the sides. The hands seem to teleport. Viewers notice, even if they can't say why.

### 12. Consent, licensing, watermarks and confidentiality

**A real person's face or voice needs their recorded consent. No exceptions.**

- ElevenLabs requires voice verification before it will clone a real voice.
- Your own anchor face should be invented (GPT-Image-2) or one you have written permission to use.

> ⚠️ **Watch out:** never build a presenter from a prospect's executive's LinkedIn photos as a "surprise" pitch demo. You'd be using a real person's face without permission, and it ends relationships.

**Three rules about uploads, straight from the rulebooks:**

1. **CapCut treats your uploads as non-confidential** and takes a perpetual, worldwide, sub-licensable licence over them, "including your username, image and likeness". Its terms even say: "You must not upload… any User Content that you consider to be confidential."
2. **Dreamina goes further**, granting that licence to its affiliates "and other users of the Platform", for any purpose.
3. So: **a client's unreleased product screens, private brand files, or any real person's face and voice don't go into these tools** until the client has said yes in writing. On the spec capstone, where everything is invented, upload freely.

**Watermarks:**
- Free Seedance/Dreamina output is watermarked; paid tiers aren't.
- **Grok Imagine watermarks everything, always**, and hiding or cropping that mark breaks xAI's rules. Treat Grok output as sketch material only.

**Disclosure** (telling viewers the presenter is AI) is covered in [10](10-healthcare-it-domain.md). Agree the wording with the client in writing.

---

## IF A CLIENT INSISTS ON HEYGEN OR SYNTHESIA

It happens. Say so plainly: *"I don't work in HeyGen. I build presenters with Seedance and ElevenLabs — here's the result."* The job post itself says "**or similar**", and nobody watching the finished video can tell which button you pressed. If a client truly requires a specific platform, that's a different job, and pretending otherwise falls apart in week one.

---

## YOUR PRESENTER TOOLS AT A GLANCE (checked September–October 2026)

| | Seedance 2.0 | CapCut AI Avatar | Wan 3.0 | Grok Imagine |
|---|---|---|---|---|
| **Clip length** | ~15 s (guides) | not stated | up to 30 s | 1–15 s |
| **Your own voice?** | yes, audio reference | yes, "upload an audio file" | audio link (guides only) | no |
| **Face from a photo?** | yes, up to 9 image refs | yes, photo or video | reference inputs (guides) | reference, 720p max |
| **Watermark** | free yes · paid no | not stated | not stated | **always, cannot remove** |
| **Where you reach it** | Dreamina · CapCut · Pippit · ElevenLabs | inside CapCut | Alibaba Cloud / API | Grok apps / API |
| **Good for** | your real presenter clips | backup + quick tests | one long line, decks | sketches only |

### Which to learn first

> 💡 **Think of it like this:** learn to drive in one car before switching cars. The pedals move a little; the driving doesn't.

1. **Seedance 2.0, deeply.** It's already on your stack, it takes your voice file, and it does the presenter *and* the B-roll ([06](06-b-roll-footage.md)). Practise on a free or cheap door; move to a commercial door for the capstone.
2. **CapCut AI Avatar, second.** It's in the app where you already edit, it accepts your audio, and it's your fallback when Seedance drifts.
3. **Wan 3.0, when you need it.** Longer takes and deck-to-video are real advantages — but it's cloud/API access and its commercial terms are unchecked.
4. **Grok Imagine, for sketching only**, because of the watermark.

---

## LEARNING PATH (DO THESE IN ORDER)

### Drill 1 — Baseline + door map (1.5 hrs)
Make the generic version on purpose: one Seedance clip of your Tessivo hook, **letting the tool invent its own voice**, with a plain prompt and no anchor. Keep it. That's your "before" picture, and it goes in your behind-the-scenes breakdown.

Then open each door you have access to and write a **door map**: what it lets you control, its clip length, its resolution, its watermark rule, and what one 10-second clip costs you.

> 👀 **Example: a door map to copy** (fill in what *you* find)

| Door | Clip length | Own voice? | Resolution I actually got | Watermark | Cost of a 10 s clip |
|---|---|---|---|---|---|
| Seedance (Dreamina) | | | | | |
| Seedance (Pippit / ElevenLabs) | | | | | |
| CapCut AI Avatar | | | | | |
| Wan 3.0 (if you have access) | | | | | |

**Done when:** the baseline clip is saved and your door map has a real number in every box you can reach.

### Drill 2 — Presenter anchor + casting (2 hrs)
Build **3 candidate anchors** (concept 4): one invented face from GPT-Image-2, one from a photo you have rights to, and one sketched in Grok Imagine. Run the **same 12-second ElevenLabs line** through each, with the same wardrobe, set and look words.

Then blind-test with 2 people: *"Which one would you trust to explain hospital software?"*

> 👀 **Example of how this might go** (made-up)
> - **A (GPT-Image-2, man in his 50s, charcoal blazer):** both friends pick him. *"Looks like he's done this before."*
> - **B (photo-based):** good face, but the eyes stare a little.
> - **C (Grok sketch):** nice look, but the watermark and 720p limit rule it out for finals — so it only served to choose a direction.
>
> **Your 3 reasons for A:** fits hospital IT bosses · plain dark clothes work with the brand palette · it's a face no other company is using.

**Done when:** one anchor is chosen, written down as the four blocks, and backed by 3 reasons tied to the audience and the brand.

### Drill 3 — Direction pass (2.5 hrs)
Take the same lines as your baseline, and this time do it properly: your chosen anchor, your ElevenLabs audio per scene, an action block per clip, pauses, and one gesture each. Generate, then play it **side by side** with Drill 1.

> 👀 **Example: comparison notes** (made-up)

| | Drill 1 baseline | Drill 3 directed |
|---|---|---|
| Voice | whatever the tool invented | one ElevenLabs voice, acronyms correct |
| Face | drifts between takes | same anchor every clip |
| Expression | one fixed smile | serious on the problem, warm on the fix |
| Gestures | random | one open palm on "connects" |
| A friend says | *"Sounds like a robot."* | *"Sounds like he means it."* |

**Done when:** someone who sees both instantly picks the directed version, and can say why.

### Drill 4 — Consistency chain (1.5 hrs)
Generate **4 clips in a row** with the same anchor and four different lines. Lay them end to end in CapCut and run the drift check (concept 8). Fix the worst join two ways: regenerate once, and cover once with a cutaway. Keep both so you can see which was cheaper.

> 👀 **Example: a drift log** (made-up)

| Clip | Take | What drifted | Fix |
|---|---|---|---|
| 1 | v1 | — | ✅ keep |
| 2 | v2 | collar shape | ✅ keep, barely visible |
| 3 | v1 | jacket navy, not charcoal | cutaway over the join |
| 4 | v3 | light from the wrong side | regenerated with the set block pasted again |

**Done when:** four clips play as one person, and you know which fix you'd reach for first next time. Continue in [07](07-motion-graphics-compositing.md), Drill 5.

### Drill 5 — Capstone presenter clips (3–4 hrs including QC)
Generate every presenter clip from your final AV script: one clip per presenter beat, each with its own ElevenLabs audio file. Run the QC checklist (concept 11) on each one, regenerate only what fails, and keep a generation log: `clip · take · credits · issue`.

> 👀 **Example generation log** (made-up numbers, to show the format)

| Clip | Take | Credits | Issue |
|---|---|---|---|
| 01 Hook | v1 | 40 | "clinicians" mumbled — regenerated with cleaner audio |
| 01 Hook | v2 | 40 | ✅ passed QC |
| 04 Products | v1 | 40 | hand melted on "cloud" |
| 04 Products | v2 | 40 | ✅ passed with a smaller gesture |
| **Total** | | **160** | |

**Done when:** every presenter clip passes QC, plays as the same person, and you know your total credit spend. That number feeds your pricing in [11](11-pitching-pricing.md).

---

## MISTAKES THAT MAKE IT LOOK LIKE GENERIC AI VIDEO

| ❌ Mistake | ✅ Do instead | 👀 Example |
|---|---|---|
| Letting each clip invent its own voice | One ElevenLabs voice, generated per scene | Six clips, six slightly different people |
| Typing the presenter description from memory each time | Paste the four anchor blocks every single time | Clip 3 comes back with a different jawline |
| One 40-word sentence in a presenter beat | Cut the script so every presenter line fits one clip | A line that needs 22 seconds on a 15-second tool |
| Grok Imagine footage in the final video | Grok for sketches only; Seedance or Wan for finals | A watermark sitting in the corner of a client's video |
| Asking for camera moves in presenter clips | Locked-off camera; movement in B-roll and the edit | A drifting camera that drifts differently every clip |
| Presenter in a white coat or scrubs | Business clothes; no medical authority implied | Viewers think a doctor is advising them |
| A fake job title under the presenter | No title, or a virtual name the client agreed to | "Dr. Sarah Lee" who doesn't exist |
| Uploading a client's private files or a real face to CapCut or Dreamina | Get written permission first; their terms take a broad licence and treat uploads as non-confidential | A client's unreleased dashboard, uploaded "just to test" |
| Checking clips only on a big monitor | QC on a phone and a laptop, full screen | A lip glitch you only see on the phone |

---

## SELF-CHECK BEFORE YOU MOVE ON

Try answering each one **out loud, in one or two sentences, as if explaining to a friend**:

- [ ] I can explain my three presenter doors and when I'd use each.
- [ ] I have a written anchor, and four clips that look like the same person.
- [ ] My presenter lip-syncs to my own ElevenLabs voice, not an invented one.
- [ ] I know which door I'd deliver paid client work through, and why the others don't qualify.
- [ ] I know my cost per finished presenter minute, including retries.

---

## RESOURCES

**Seedance (and its doors)**
- [Seedance 2.0 on Dreamina](https://dreamina.capcut.com/tools/seedance-2-0): what the model takes and does · [Seedance prices](https://dreamina.capcut.com/seedance/seedance-price) · [Dreamina plans](https://dreamina.capcut.com/pricing/dreamina-price) · [Dreamina terms](https://dreamina.capcut.com/clause/dreamina-terms-of-service): read before client work · [Dreamina AI lip sync](https://dreamina.capcut.com/resource/ai-lip-sync)
- [Pippit pricing](https://pippit.capcut.com/pricing): the commercial-use door · [Seedance 2.0 inside ElevenLabs](https://elevenlabs.io/video/seedance-2)
- Your own [../seedance-2.0.md](../seedance-2.0.md): prompt structure, references, scene-chaining

**CapCut**
- [CapCut AI Avatar](https://www.capcut.com/tools/ai-avatar) · [Remove a green screen in CapCut](https://www.capcut.com/resource/how-to-remove-green-screen-in-capcut) · [CapCut Pro price](https://www.capcut.com/help/how-much-does-capcut-pro-cost)
- [CapCut Terms of Service](https://www.capcut.com/clause/terms-of-service): the uploads clause · [CapCut Materials License](https://www.capcut.com/clause/material-license-agreement)

**Wan 3.0**
- [Alibaba launches Wan3.0 (TechNode)](https://technode.com/2026/08/24/alibaba-launches-wan3-0-video-model-with-30-second-generation-and-document-input/) · [Is Wan 3.0 open source?](https://www.atlascloud.ai/blog/tips/is-wan-3.0-open-source)

**Grok Imagine**
- [Grok Imagine Video 1.5](https://x.ai/news/grok-imagine-video-1-5) · [Video docs](https://docs.x.ai/developers/model-capabilities/video/generation) · [Reference-to-video docs](https://docs.x.ai/developers/model-capabilities/video/reference-to-video) · [Grok FAQ: watermark and ownership](https://docs.x.ai/grok/faq)

*Tool facts checked: September–October 2026 · Last updated: October 2026*
