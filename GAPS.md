# Open Gaps — Toonshade Portfolio

**Purpose:** The running list of everything still missing from the portfolio for it to fully compete in the full-time + freelance AI animation job market. Check items off as you close them. Each gap notes *why it matters*, *what evidence closes it*, and *which job files in `job-descriptions/` it unlocks*.

**Last audited:** 2026-05-25 (after Stack expansion + Practice/Process sections shipped)

**Source data:** 12 job postings in `job-descriptions/` + 2026 market research (Netflix INKubator, Curious Refuge, ZipRecruiter, Glassdoor). See conversation log for the full analysis.

---

## A. Real creative work that doesn't yet exist

These are the gaps that require *producing actual content* — not copy fixes or layout changes.

- [ ] **A1 · One 60–90s vertical 9:16 short**
  - Why: 33% of sampled job postings (jobs 4, 7, 10, 11, 12) demand mobile-native content. Currently your portfolio shows zero vertical work.
  - Evidence that closes it: One published vertical video (Top Cop micro-episode, Hopless Steve cut, or new IP). Add as its own card in the Selected Work grid with `col-4` or its own row, tagged "Vertical · 9:16".
  - Unlocks: Humuns (Job 4), Interactive Romance App (Job 7), FB ads agency (Job 10), Chinese vertical co (Job 11), AniShort (Job 12).

- [ ] **A2 · One dialogue + lip sync demo (30–60s)**
  - Why: Jobs 3 (Believe Studios) and 6 (Family Guy-style episode) explicitly require lip sync + viseme control. Top Cop is dialogue-driven per the meta tag but the demonstration isn't surfaced as a deliberate proof.
  - Evidence: A 30–60s clip showcasing two characters talking with synced lip movement. Could be a Top Cop scene re-cut. Tagged "Lip sync demo" or "Dialogue-driven".
  - Unlocks: Believe Studios feature work, the comedy episode role, raises floor for all dialogue-heavy briefs.

- [ ] **A3 · One pre-produced "trial-ready" sample (30s–3min)**
  - Why: Five jobs (2, 3, 7, 8, 12) use a short paid trial as the hiring gate. You need a sample reel ready to send the day a brief drops.
  - Evidence: A 60s reel cut showing range — establishing shot, character moment, dialogue, motion. Hosted somewhere shareable (Vimeo / YouTube unlisted / Frame.io). Linked from the contact form's success state copy or the email signature.
  - Unlocks: Faster turnaround on every trial-gated role.

- [ ] **A4 · A 9-tile iteration grid for one shot (Top Cop Ep 2)**
  - Why: Job 2 (Nurture) verbatim wants "a folder of 400 iterations on a single shot and can tell you why iteration #312 was the one." Market research confirms this is the #1 recruiter-cited artifact.
  - Evidence: A 3×3 grid screenshot showing versions 1, 10, 20, 30, 40, 50, 60, 70, accepted — annotated with mono captions explaining what changed and why each was rejected. Drops directly into the Process Step 03 placeholder.
  - Unlocks: Nurture AI Director role + all senior director-track positions.

- [ ] **A5 · Custom LoRA / character model demonstration**
  - Why: Web research is unambiguous — Netflix INKubator-tier studios consider custom finetuned character models "table-stakes." Your Stack now claims "Custom LoRAs" but nothing on the page proves it.
  - Evidence: A short showreel or before/after showing identity persistence across generated shots that base models can't achieve. Could be a Top Cop turnaround sheet with mono caption "Custom LoRA trained on 120 references."
  - Unlocks: Netflix-tier institutional roles, the AI Director role at Nurture, Believe Studios feature work.

---

## B. Process case study assets (Top Cop Ep 2 — §05 placeholders)

These are the 5 placeholder images in the `index.html` Process section. Until replaced with real artifacts, the section is a *credibility liability* — empty placeholders read worse than no section.

- [ ] **B1 · `storyboard-panels.png`** — AI-generated storyboard panel grid for Top Cop Ep 2 (via GPT-Image-2 or Nano Banana 2). 4:3 aspect.
- [ ] **B2 · `character-element-sheets.png`** — Top Cop character sheet (8-angle turnaround + expression strip + wardrobe/prop callouts), compiled into a single reference grid. Generated via GPT-Image-2 or Nano Banana 2 with rotation prompting.
- [ ] **B3 · `iteration-grid-shot12.jpg`** — 9-tile iteration history of one shot (see also A4).
- [ ] **B4 · `finishing-aftereffects-screenshot.png`** — After Effects timeline + Topaz upscale before/after comparison. **Required for the AE + Topaz Stack claims to hold.**

**If you cannot supply B1–B4 within 30 days,** comment out the entire §05 Process section and bring it back when you have the artifacts. An incomplete process case study is worse than no case study.

> **Current status (2026-05-25):** §05 Process is **hidden** via a `<template>` wrapper in `index.html`. Section numbering shifted: Stack now 05, Contact 06, Footer 07. To re-enable: delete the `<template>` open/close tags around `<section id="process">` and renumber Stack/Contact/Footer back to 06/07/08. Also restore the "See the process →" link in Practice §04 Row 03.

---

## C. Written / educational content

These are gaps that unlock specific roles AND give you durable SEO/inbound discovery.

- [ ] **C1 · 500-word essay: "Where AI animation still fails creatively, and where it unlocks the genuinely new"**
  - Why: Job 2 (Nurture) *explicitly requires* this exact essay in the application package. Currently the POV pull-quote on the site is my one-sentence draft — that's not what they're asking for.
  - Evidence: A standalone short essay (could live on a `/notes/` page or as a Substack post linked from the site). In your own voice, opinionated, specific. **Don't AI-write it — they explicitly say they can detect that.**
  - Unlocks: Nurture role + signals senior-thinker positioning for all institutional applications.

- [ ] **C2 · Replace the POV pull-quote with your own words**
  - Why: The quote currently on the site is my draft. If you don't believe it, it's worse than empty.
  - Evidence: Rewrite the `<p class="pov-quote">` block in `index.html` with 2–3 sentences in your actual voice. Keep the italic `<em>` punch on one verb or consequence.

- [ ] **C3 · One technical tutorial thread (X or LinkedIn)**
  - Why: Job 9 (Neolemon, $900/mo PT) is specifically for tutorial-style content. Also generally raises your visibility to inbound recruiter searches.
  - Evidence: A single thread (8–12 posts) showing one specific workflow technique — e.g., "How I train a character LoRA on 120 references." Pin to profile, link from the portfolio footer.

- [ ] **C4 · Monthly publishing cadence**
  - Why: One-off content vanishes. A monthly post about a recent project keeps you on recruiter radar.
  - Evidence: A `/notes/` or `/blog/` route on the site, OR consistent Substack/Beehiiv newsletter. One post per month minimum.

---

## D. Distribution & discovery

The site itself doesn't get you hired — *finding* you does. These gaps are about being visible where recruiters look.

- [ ] **D1 · Listed on Curious Refuge AI Jobs Board (creator side)**
  - Why: It's the canonical AI creator/animator jobs board in 2026 and recruiters scrape it for talent.
  - Evidence: Profile created, portfolio link present, capabilities listed.

- [ ] **D2 · Upwork "AI Generated Video Specialist" profile**
  - Why: Per the ZipRecruiter/Indeed research, $58k–100k AI video creator roles list on Upwork in 2026. Even if you don't bid, an active profile gets you on their internal search.
  - Evidence: Profile created with stack list mirroring your portfolio.

- [ ] **D3 · LinkedIn headline rewrite using employer vocabulary**
  - Why: Recruiters search LinkedIn for *exact phrases* — "AI animation director," "character consistency," "AI-native pipeline."
  - Evidence: Headline + "About" section on LinkedIn uses the same employer vocabulary as `index.html`'s About prose.

- [ ] **D4 · Discord presence on hiring servers**
  - Why: 11 of the 12 sampled job postings ended with `@everyone` — these are coming from Discord servers, not job boards. The hires happen on Discord.
  - Evidence: Joined 3–5 major AI animation Discord servers (the source of the 12 job files), profile shows portfolio link.

- [ ] **D5 · `og:image` + Open Graph metadata in `index.html`**
  - Why: When someone shares your link, the preview should look like your work, not a default. Currently no OG tags on the site.
  - Evidence: `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:image">` pointing to a hero card image. Added to `<head>`.

---

## E. Sales / hiring materials

These are the artifacts that close the loop after someone has seen the portfolio.

- [ ] **E1 · One-page PDF "media kit" / capabilities sheet**
  - Why: Brand clients (Job 8 Disney-pedigree anime, Red Bull-tier commissions) often want a PDF they can forward internally. Currently the site is the only artifact.
  - Evidence: A 1–2 page PDF with: portrait, name + role, capabilities pills, 3 work stills, stack list, contact email + form link. Downloadable from a `/media-kit.pdf` route on the site, linked from the footer.

- [ ] **E2 · Resume / CV (for FT roles)**
  - Why: GoodWatch (Job 5, $70–120k FT) and any institutional FT role will request a resume regardless of how strong the portfolio is.
  - Evidence: A clean PDF resume — name, role, capabilities, work credits, stack, education/training, contact. Same visual system as the portfolio (cream, ink, tangerine, Instrument Serif headings). Downloadable from footer.

- [ ] **E3 · A real client testimonial or two**
  - Why: Brand client testimonials are the single biggest social proof. The Red Bull and Web3 commissions you've shipped almost certainly have a credit line worth quoting.
  - Evidence: 1–2 short quotes from real clients with permission to publish. Could live as a small "Said about the work" row in the About section or before the Contact form.

- [ ] **E4 · Specific "Available now" wording in nav**
  - Why: Current "Available for Q3" is vague. Recruiters scanning the nav want to know *exactly* what slots are open.
  - Evidence: Update the `.nav-cta` to something like "Available · 2 slots Q3" or "Booking from August" — concrete enough to feel real.

---

## F. Stack proofs (the new tools claimed but not yet shown working)

The Stack section was expanded with 9 new tools. Each is a claim. Without backing work, each is also a *liability* if a recruiter asks "can you show me work made with Runway?" and you can't.

For each, you need at least *one piece of evidence* that you've actually used the tool in a real project. Could be a short shot in an existing video, a process screenshot, or a dedicated test.

- [ ] **F1 · Runway** — One shot or sequence demonstrably made with Runway (motion brush, camera control).
- [ ] **F2 · Veo 3.1** — One shot from a Veo generation, called out in the work captions.
- [ ] **F3 · Higgsfield** — At least one shot showing a Higgsfield-style cinematic camera preset.
- [ ] **F4 · Custom LoRAs** — A demonstration (overlaps with A5). Training can be done via Astria, Replicate, fal.ai, or Scenario.gg — no ComfyUI required.
- [ ] **F5 · Topaz Video AI** — Before/after upscale comparison (overlaps with B4).
- [ ] **F6 · Adobe After Effects** — Any finishing pass evidence (timeline screenshot, before/after color grade).
- [ ] **F7 · ElevenLabs** — One character voice generated with ElevenLabs, used in a video. Could be a quick Top Cop voice line.
- [ ] **F8 · Suno** — One score or music bed made with Suno, used as the soundtrack to a published piece.

**The honest call:** if you genuinely don't use 2–3 of these tools, *remove them from the Stack*. Padding the stack with tools you don't use is a worse risk than a shorter, honest list.

---

## G. Vocabulary parity audit (per-page check)

The site uses employer vocabulary now in About + Practice + Process + Stack. But the rest of the page is still partially in artist-coded language. These need scanning:

- [ ] **G1 · Hero tagline** — Currently good ("AI-native pipeline" + "hand-finished output"). No change needed unless you revise.
- [ ] **G2 · Marquee items** — Currently good. No change needed.
- [ ] **G3 · Video card titles** — Titles are fine; consider whether one or two titles could lean into a capability ("The Last Ride — A composition study" if appropriate).
- [ ] **G4 · Contact form copy** — Currently good. The "Pitch a cartoon" headline is brand-correct; the field prompts are clear.

---

## How to use this file

- Check items off as you ship them. Don't delete completed items — strike them through (`- [x]`) so you can see momentum.
- When you complete an item, update `Last audited` at the top with the date.
- When a new gap appears (new job posting trend, new tool standard, new feedback), add it to the relevant section.
- Cross-reference with `GAP-CLOSURE-PLAN.md` for sequencing.

---

## What's already addressed (don't re-do)

For reference, these gaps from the original 2026-05-25 analysis have already been closed:

- ✅ Stack expanded with Runway, Veo, Higgsfield, Custom LoRAs, Topaz, AE, ElevenLabs, Suno (ComfyUI removed 2026-05-25 — not actually used)
- ✅ About prose reframed with character consistency / cinematic composition / production-grade vocabulary
- ✅ Capabilities pill row added with 11 pills (2 primary)
- ✅ Practice section (Hard Problems) with 5 problem-statement rows
- ✅ Process section scaffolded with 5 panels (Top Cop Ep 2)
- ✅ POV pull-quote scaffolded (but C2 — your own words — still open)
- ✅ Video card meta tagged with industry vocabulary (cinematic composition, character consistency, dialogue-driven, brand spot)
- ✅ Section renumbering: Stack 04→06, Contact 05→07, Footer 06→08
- ✅ Reveal selectors updated for all new components
