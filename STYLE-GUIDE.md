# Toonshade — Style Guide

The reference for everything visual on toonshade.com. Anchored to the tokens and components that actually exist in `index.html`. If a new page disagrees with this guide, the guide wins.

---

## 0. North Star

**Editorial sophistication with one shot of cartoon energy.** We dress like a boutique creative studio, not a tech startup. The work is bold and cartoon-coded; the wrapper is restrained and editorial. That contrast is the brand.

If a design decision feels like it could appear on any AI-tool landing page, it's wrong. We are not Vercel. We are not Linear. We are not an OpenAI demo. We are a creative studio that happens to use AI.

---

## 1. Brand Voice

### Visual
- Warm cream canvas, deep ink type, electric tangerine accent.
- Oversized serif italic for soul, mono for credits, sans for the boring parts.
- Asymmetric layouts. Headlines that bleed past the viewport. Hairline rules, not drop shadows.
- Grain texture on every surface. Always on.

### Verbal
- Direct, warm, dry. Confident without bragging.
- Short sentences. The word "we" is fine for a studio of one — it's a posture.
- Use lowercase liberally in micro-copy ("studio of one", "available for new work").
- Title case for proper names and work titles only.
- One swear word per site, max. Save it.

### Anti-patterns (never)
- Dark mode + purple gradients + glassmorphism (the default AI portfolio)
- Centered hero with a giant button
- Stock photography of "a person at a laptop"
- Emoji in body copy
- "Powered by AI" badges or trust seals
- Generic ML pipeline diagrams
- Inter, Roboto, Space Grotesk, Poppins
- Drop shadows (use hairlines instead)
- Soft, rounded "friendly" radii everywhere — keep radius purposeful

---

## 2. Color

### Tokens

All colors live as CSS variables in `:root`. Always reference the variable; never hard-code a hex outside of `:root`.

| Token | Hex | CSS var | Role |
|---|---|---|---|
| Cream | `#F4EFE5` | `--cream` | Page canvas. 80% of every page. |
| Off-white | `#FAF7F0` | `--offwhite` | Cards, raised surfaces. |
| Ink | `#0F0F0E` | `--ink` | All body type, dark surfaces (newsletter, marquee). |
| Tangerine | `#FF5722` | `--tangerine` | The only accent. CTAs, italic emphasis, play buttons. |
| Sage | `#B8C5A3` | `--sage` | Reserved — secondary surfaces, not currently used. |
| Stone | `#8A8478` | `--stone` | Captions, meta, mono labels. |
| Hairline | `rgba(31,30,28,0.12)` | `--hairline` | Dividers, card borders. **Never** raise this opacity. |

### Usage rules
- **Tangerine is the only accent.** It must appear at least once and never more than three times per viewport. Overuse kills it.
- **Ink on cream, cream on ink** are the only canvas/type pairings. Don't put tangerine type on cream (vibrates) — tangerine is for short labels, italic emphasis, and pill buttons.
- **Off-white** is the "raised" card surface against cream. Don't use it as a page background.
- **Sage** is held in reserve. If you reach for sage, ask whether the page needs the second accent or whether it's just feature creep.

### Forbidden combinations
- Tangerine + sage together at large size (they fight)
- Pure black (`#000`) — use `--ink` always
- Pure white (`#FFF`) — use `--offwhite` always

### Dark mode (future)
Not built yet. When implemented: cream → `#0E0E0C`, ink → `#F1ECDF`, tangerine unchanged. Tangerine reads beautifully in both modes — this is the test that confirmed the palette.

---

## 3. Typography

Three fonts, three roles. Loaded once at the top of `<head>`.

### Stack

| Role | Font | CSS var | Where |
|---|---|---|---|
| Display | Instrument Serif (regular + italic) | `--serif` | All headings, video titles, "personality" moments |
| Body / UI | Geist | `--sans` | Body copy, paragraphs, form inputs, CTAs |
| Credits | JetBrains Mono | `--mono` | Eyebrow labels, section numbers, meta, footer |

### Scale (fluid, all use `clamp`)

| Token | Size | Use |
|---|---|---|
| Hero | `clamp(72px, 12vw, 196px)` | Hero headline, once per page |
| Section title | `clamp(48px, 7vw, 96px)` | `.section-title` |
| Featured title | `clamp(32px, 4vw, 56px)` | `.featured-title` (video overlay) |
| Video title | `clamp(22px, 2vw, 30px)` | `.video-title` (grid cards) |
| Stack tool | `22px` | `.stack-tool` |
| Body | `15–18px` / `line-height: 1.55–1.6` | Prose |
| Meta / Eyebrow | `10–11px` / `letter-spacing: 0.1em` / `uppercase` | Mono labels |

### The italic-em pattern

The single most important typographic move on the site:

```html
<h2 class="section-title">Made for <em>Red Bull.</em></h2>
```

Inside any serif heading, wrap the emphasised word(s) in `<em>`. CSS handles the rest — italic Instrument Serif in tangerine. **Every major heading should have one `<em>`**, never two. The em is the punchline; two em tags is shouting.

### Rules
- Headings: serif only. No exceptions.
- Body: sans only. No serif body copy.
- Credits/labels: mono, uppercase, `letter-spacing: 0.1–0.12em`.
- Mixing serif italic inside sans body is allowed for inline emphasis: `a studio of <em>one</em>`. The CSS isn't pre-set for this; inline-style it.
- Don't use mono for anything longer than ~6 words. It stops reading and starts looking like a placeholder.
- Don't italicize whole sentences. Italic is for accent, not paragraphs.

---

## 4. Spacing

### 8pt grid

All spacing values are multiples of 8: `8 / 16 / 24 / 32 / 48 / 64 / 96 / 160`. Exceptions (`6px`, `12px`, `14px`) are intentional micro-adjustments inside components — never as section-level spacing.

### Section padding standards

- **Horizontal:** `48px` desktop, `20px` mobile (`@media (max-width: 900px)`).
- **Vertical:** `120px` desktop, `80px` mobile.
- **Between major sections:** `160px` minimum. White space is the luxury signal — if a section feels tight, you've underspaced it.

### Component padding
- Cards: `24–28px` interior padding.
- Newsletter block: `96px` vertical, `48px` horizontal (inset from page).
- Footer top: `140px` from previous section.

### White space rule of thumb
If you can't decide between two spacing values, **pick the larger one.** Every $5K-looking website I've ever audited had spacing one tick too small.

---

## 5. Layout

### Asymmetry mandate
- Hero, about, and any two-column section must use unequal columns. Acceptable ratios: `1.25fr 1fr`, `1fr 1.3fr`, `1.6fr 1fr`.
- Never `1fr 1fr` on the hero. Never center-align the hero.
- Headlines should bleed past the viewport edge — that's the eye finishing the word.

### Grid recipes already in the codebase

| Pattern | Where | Columns |
|---|---|---|
| Hero | `.hero` | `1.25fr 1fr` |
| About + Stack | `.about-grid` | `1fr 1.3fr` |
| Video grid (bento) | `.video-grid` | 12-col; cards use `col-7`, `col-5`, `col-4`, `col-6`, `col-8` |
| Stack cards | `.stack-grid` | `1fr 1fr`, with `.stack-card--wide` spanning both |
| Footer | `.footer-top` | `1.6fr 1fr 1fr 1fr` |

### Breakpoint
**One breakpoint, `900px`.** Below that, all grids collapse to single column, all multi-column spans become `span 1`, padding reduces. Don't add new breakpoints — if a layout needs more breakpoints, it's over-designed.

### The bento rule
The video grid uses asymmetric bento cells (`col-7 + col-5`, then `col-4 + col-4 + col-4`). Never a uniform 3×3 or 4×4 grid for work — that reads as "CMS template," not "art direction." If we ever have 9 videos, the bento becomes `col-8 + col-4`, then `col-6 + col-6`, then `col-4 + col-4 + col-4`, then `col-7 + col-5`. Always rhythm, never repetition.

---

## 6. Motion

### Principles
- **Motion should feel like air, not a slide deck.** Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for entrances, `ease` / `ease-in-out` for hovers. Never linear except for the marquee.
- **Duration ceiling: 0.85s** for entrances, **0.4s** for state changes, **0.3s** for hovers.
- **Always respect `prefers-reduced-motion`.** Every motion-adding block must either be wrapped in `@media (prefers-reduced-motion: reduce)` to disable it, or be gated on `!matchMedia('(prefers-reduced-motion: reduce)').matches` in JS.
- **Hover effects are gated on `@media (hover: hover)`** so they don't get stuck on touch devices.

### Patterns in use

| Pattern | Where | Behavior |
|---|---|---|
| **Lenis smooth scroll** | global (`window.Lenis`) | Inertia scroll, duration 1.15s, easing `1.001 - 2^(-10t)`. Auto-disables under reduced-motion. All `a[href^="#"]` links route through `lenis.scrollTo()`. |
| **Scroll reveals** | `.marquee`, `section .section-label/.section-title`, `.featured`, `.video-card`, `.about-prose`, `.stack-card`, `.newsletter`, `.footer-top > div` | `opacity 0 → 1` + `translateY(36px → 0)` over `0.85s cubic-bezier(0.16,1,0.3,1)`. Triggered by IntersectionObserver at 12% intersection. Gated on `.js-on` class to avoid FOUC. |
| **Reveal stagger** | `.video-grid .video-card`, `.stack-grid .stack-card`, `.footer-top > div`, `.about-prose` | `transition-delay` on `.is-in:nth-child(n)`. 80ms step for video grid, 100ms for stack, 120ms for prose. |
| **Nav condense** | `nav.is-scrolled` | Padding reduces from `20px 48px` → `12px 48px`, background opacity bumps from 0.7 → 0.88. Triggered past 60px scroll. |
| **Nav scroll progress** | `.nav-progress` | 1px tangerine bar at bottom of nav, width tracks scroll percentage. |
| **Active nav link** | `.nav-links a.is-active` | Tangerine underline persists for whichever section's id matches the current viewport center. Driven by IntersectionObserver with `rootMargin: -45% 0px -50% 0px`. |
| **Stack list row hover** | `.stack-list li:hover` | Row slides right `14px`, tangerine 2px bar slides up on the left edge (ink bar on accent cards). `0.35s cubic-bezier(0.16,1,0.3,1)`. |
| **Marquee pause** | `.marquee:hover .marquee-track` | `animation-play-state: paused` + slight opacity dip to 0.85. Hover-only via `@media (hover: hover)`. |
| Custom cursor | `.cursor` | 14px tangerine dot, `mix-blend-mode: difference`. Lerp at `0.22`. Desktop-only (`min-width: 901px`). |
| Cursor expand | `.cursor.expand` | Scales to 64px on links and buttons. |
| Cursor "play" reveal | `.cursor.text` | Scales to 80px and shows the word "play" — only on elements with `data-hover="play"` (video tiles). |
| Hover lift | Cards, CTAs | `transform: translateY(-2px to -4px)`. Always pair with `transition: transform 0.3s ease`. **Wrap in `@media (hover:hover)`.** |
| Image hover scale | Video thumbs, portrait | `transform: scale(1.03 to 1.06)`, `transition: 0.7–1.2s ease`. Always slow — fast scales feel cheap. |
| Marquee | `.marquee-track` | `animation: scroll 45s linear infinite`. Duplicate content for seamless loop. |
| Modal | `.modal` | `opacity: 0 → 1` over `0.3s`. Body scroll locked. ESC and backdrop click dismiss. |
| Pulse dot | `.nav-dot` | 2s ease-in-out opacity loop. Signals "available." |

### Adding new revealed elements

To make a new component scroll-reveal: add its selector to the `.js-on` rule list in the CSS *and* the `revealEls` selector list in the JS engagement block. Both lists must stay in sync.

### Easter egg
Typing the word "draw" anywhere triggers a tangerine `✦` flourish. Don't document this publicly. Discovery is the point.

---

## 7. Components

Each component below: what it is, when to use, the markup pattern, and what to never do.

### 7.1 Nav
**Purpose:** Persistent way home + signal availability.

**Pattern:** `<nav>` with `.logo` (icon left), `.nav-links` (center), `.nav-cta` (status right).

**Rules:**
- Always show the dot + "Available for Q3" pattern. Update the quarter as it changes. If unavailable, change to "Booked through Q4" — never hide the signal.
- Nav uses backdrop-blur over `rgba(244,239,229,0.7)`. Don't make it opaque.

### 7.2 Section header
**Purpose:** Anchor every major section.

**Pattern:**
```html
<div class="section-label">02 — Section Name</div>
<h2 class="section-title">Statement <em>punchline.</em></h2>
```

**Rules:**
- Number every section (`01 — Featured`, `02 — Selected Work`, etc.). Catalog energy.
- One `<em>` per title, never two.
- Title is always serif, always lowercase first word, always ends in a period.

### 7.3 Featured video block
**Purpose:** One hero piece of work above the grid.

**Pattern:** `.featured` (16:9, ink background) → `<img>` (YouTube thumbnail) → `.featured-overlay` (corner meta + bottom title + play button).

**Rules:**
- Only one featured block per page.
- Title is short, max 6 words, with one `<em>`.
- Top-left corner: type/credit. Top-right: status label (`New Release`, `Brand Collab`, etc.).
- Play button is always 84px tangerine circle, bottom-right.

### 7.4 Video card (grid)
**Purpose:** A piece of work in the bento.

**Pattern:** `.video-card` with `col-N` modifier. Three internal regions: corner meta on the thumb (`.video-meta-top`), title (`.video-title`), bottom meta (`.video-meta`).

**Rules:**
- Always `data-video="YOUTUBE_ID"` and `data-hover="play"` so it opens in the modal and triggers the cursor.
- Title is sentence-case serif. No all-caps.
- Bottom meta pattern: `Category · Modifier` (e.g., `Animated Series · Episode 1`).
- No view counts. Numbers age and require maintenance.
- Thumb: always `https://i.ytimg.com/vi/{ID}/maxresdefault.jpg`.

### 7.5 Stack (editorial credit rows)
**Purpose:** Show the toolchain as film-credit rows — every tool gets its own line, oversized italic serif name, mono use case.

**Pattern:**
```
.stack-groups
  .stack-group
    .stack-group-head  (bullet ✦ + uppercase mono label + count)
    .stack-rows
      .stack-row
        .stack-num    (mono, catalog #)
        .stack-name   (italic serif, clamp(26px,3.4vw,42px))
        .stack-use    (mono, 12px, stone)
```

**Rules:**
- The Stack is its own full-width section, not nested inside About.
- Each tool gets a one-line use case, 8–14 words, factual, no marketing fluff.
- Catalog numbers run continuously across groups (01–09 across all three categories — never reset per group).
- Group divider is a 1px ink hairline below the group head — heavier than a `.stack-row` divider (0.5px) so groups read as chapters.
- The **in-house** tool gets `<span class="stack-tag">In-house</span>` inside the name and `.is-inhouse` on the row. The tag is a tangerine mono pill. Use this anywhere a custom/proprietary tool needs to stand out from off-the-shelf — never bury proprietary work in a generic list.
- Row hover (`@media (hover:hover)` only): row slides right `18px`, tangerine 2px vertical bar slides in on the left, name and caption colors deepen.
- Mobile (≤900px): row collapses to a 2-column grid — number/name on row 1, caption on row 2. Name drops to `24px`.

**Anti-patterns:**
- No cards. The old card-based stack was killed because it read as SaaS-documentation; this section is editorial.
- Don't number tools as `01.` with a period — use bare `01` mono.
- Don't add icons next to tool names. The italic serif name is the visual hook.

### 7.6 Marquee
**Purpose:** Brand statement / proof band between sections.

**Pattern:** `.marquee > .marquee-track > .marquee-item × N`. Duplicate the items exactly for seamless loop.

**Rules:**
- 4–6 unique items, then duplicate the full set.
- Items are short brand statements, not metrics. Never numbers (subscribers, views).
- Always separated by the tangerine `✦`.

### 7.7 Contact form
**Purpose:** Primary client-inquiry capture. Inverted "stop and engage" moment near the end of the page.

**Pattern:**
```
.contact          (ink card, inset margin, 24px radius)
  .contact-grid   (0.85fr 1fr; header left, form right)
    .contact-header  (sticky position, section label + title + prose)
    .contact-form    (form fields + footer + hidden success overlay)
      .form-row       (2-col for Name/Email)
      .form-field     (label + input)
      .form-footer    (meta line on left, submit button on right)
      .contact-success (absolute-positioned overlay shown after submit)
```

**Rules:**
- Tangerine accent on the section label and the `<em>` in the title (overridden inline since the section is dark).
- Form fields use bottom-border-only inputs (no boxed inputs) — they fit the editorial system, boxed inputs feel SaaS.
- Labels are mono uppercase above each field. Label color shifts to tangerine on `:focus-within`.
- Select dropdown uses a custom inline SVG chevron — never the native chevron (looks system-default in dark mode).
- Field set, in order: **Name + Email** (side-by-side), **Project type** (select), **Tell me about it** (textarea). Four fields is the ceiling — never longer.
- Submit button: tangerine pill, mono uppercase label, italic serif arrow. Same component grammar as `.hero-cta` but inverted color.
- Success state: full-overlay `.contact-success` with tangerine `✦` mark + serif italic confirmation message + mono microcopy. Shows for ~4.5s then auto-dismisses.
- The form has a `TODO` comment marking where to wire up Formspree / Basin / Netlify Forms for real submission. The JS handler is a placeholder that simulates success.
- Mobile (≤900px): grid collapses to single column, header un-stickies, form-row stacks, submit button goes full-width.

**Anti-patterns:**
- No name field on the email capture (this isn't a marketing form).
- Don't add CAPTCHA inline — handle bot filtering at the backend (Formspree's honeypot is enough for this scale).
- Don't add file upload to v1. If a client wants to attach a brief, they can email it after first contact.
- Don't auto-focus the first field on page load — that breaks scroll behavior on mobile.

### 7.8 Footer
**Purpose:** Last word + sitemap + colophon.

**Pattern:** `.footer-top` 4-col grid (hero col + 3 link columns) → `.footer-bottom` mono strip.

**Rules:**
- The colophon line ("Built with Instrument Serif, Geist & JetBrains Mono") is non-negotiable. Designers notice.
- Last-updated timestamp is required and must be real.
- Email link is always serif italic with a hairline underline.

### 7.13 CTA button
**Pattern:** `.hero-cta` style — ink pill, mono uppercase label, optional arrow.

**Rules:**
- Default state: ink background, cream text.
- Hover state: tangerine background, ink text, `translateY(-2px)`.
- No outline buttons. No ghost buttons. One CTA per viewport.

### 7.8 Capabilities pill row
**Purpose:** Surface industry vocabulary that recruiters keyword-scan for. Sits inside the About section.

**Pattern:** `.capabilities` flex-wrap container with `.cap-pill` children. One or two pills get `.is-primary` (ink background, cream text) — reserved for *the most differentiating* capabilities (currently "Character consistency" and "Cinematic composition").

**Rules:**
- Pills are mono uppercase, 10.5px, with 0.5px hairline border.
- Hover (desktop only) flips pill to tangerine.
- Maximum two `.is-primary` pills per row — overuse kills the hierarchy.
- Order pills by *most-employer-cited skill first*. Reference job-market analysis in `job-descriptions/` for the live ordering.
- Pills aren't links. They're claims.

### 7.9 POV pull-quote
**Purpose:** Surface a written point of view about AI animation. Directly answers what job postings (Job 2 / Nurture) explicitly ask for: a creator's stance on the medium.

**Pattern:** `.pov` block with `.pov-label` (mono), `.pov-quote` (huge italic serif with one `<em>`), `.pov-attr` (mono attribution).

**Rules:**
- One quote per page, max. The whole point is that you have ONE strong view.
- Quote should be 2–3 sentences, contrarian or specific. No platitudes.
- The italic `<em>` punch should land on the verb or the consequence, not a noun.
- Refresh quarterly. Stale takes are worse than no take.

### 7.10 Practice — Hard Problems
**Purpose:** Reframe employer pain points as your stated competencies. Each row is a problem-the-industry-has paired with a one-line proof you solve for it.

**Pattern:**
```
.practice-rows
  .practice-row
    .practice-num     (mono, tangerine, 01–N)
    .practice-claim   (italic serif, with one <em>)
    .practice-detail  (sans, with optional .practice-proof link)
```

**Rules:**
- Number rows continuously (01–05).
- One `<em>` per claim. Same italic-tangerine pattern as section titles.
- Detail body uses `<strong>` sparingly for the one or two proof points (project names, numbers).
- `.practice-proof` link is mono uppercase with a hairline underline — links to a video, the process case study, or external reference. Optional but valuable.
- Map each row to a specific recurring employer pain point. Reference `job-descriptions/` for which pain points are currently most-cited.

**Anti-patterns:**
- Don't list capabilities here — that's what §7.8 is for. Practice rows are *problem statements*, not skills.
- Don't make every row link to the same case study. Variety signals depth.

### 7.11 Process / Case Study
**Purpose:** Show iteration and pipeline for ONE specific piece of work. This is the single most-cited recruiter-facing artifact in 2026 AI animation hiring per market research.

**Pattern:**
```
.process-intro
  .process-meta            (definition-list: project / format / pipeline / role / duration)
  .process-brief           (one paragraph italic serif)
.process-panels
  .process-panel           (left image + right copy)
  .process-panel.is-reversed (right image + left copy — alternates)
    .process-image         (16:9 or 4:3 with bordered placeholder)
    .process-copy
      .process-copy-step   (mono tangerine: "Step 0X — Label")
      .process-copy-title  (italic serif with one <em>)
      .process-copy-body   (sans paragraphs)
```

**Rules:**
- One case study at a time. Adding a second creates the comparison problem ("why isn't every video a case study?").
- 4–6 process panels. Fewer than 4 isn't enough story; more than 6 is a tutorial, not a case study.
- Panels alternate image-left / image-right (`.is-reversed` modifier).
- `.process-image-placeholder` is the scaffold for assets you haven't shot yet. Mark each placeholder with an HTML comment specifying the *exact filename* and *what the image should depict*. Replace placeholders, never delete them.
- Step labels: "Step 01 — Shot list", "Step 02 — Character refs", "Step 03 — Iteration", "Step 04 — Pipeline", "Step 05 — Finish". Adapt per project but keep the verb-noun rhythm.
- Each title gets one `<em>` punch.
- Body copy is plainspoken sans — this is where the *thinking* lives, so spend the words. 50–80 words per panel.

**Required for credibility:**
- A real iteration grid (Step 03) — even a 9-tile screenshot of versions 1, 10, 20, 30, 40, 50, 60, 70, accepted. This is the single most asked-for artifact.
- A real pipeline view (Step 04) — ComfyUI screenshot, AE timeline, or both.

### 7.12 Modal (video lightbox)
**Pattern:** `.modal > .modal-inner > <iframe>` + `.modal-close`. YouTube embed with `?autoplay=1&rel=0`.

**Rules:**
- Always dismissible via ESC, backdrop click, and visible close button.
- `document.body.style.overflow = 'hidden'` on open; restore on close.
- Iframe src cleared on close to stop audio.

---

## 8. Imagery

### Photography
- **Editorial portraits only.** Studio-lit, dark or neutral background, three-quarter or straight crop.
- Display in `.portrait` frame: `4:5` aspect, ink background to bleed with dark studio backdrops, hairline bottom-gradient for caption legibility.
- `object-position: center 30%` keeps face high in frame — adjust per photo.

### Icons
- The Toonshade app icon (`toonshage-icon.png`) is the only mark used in the nav and favicon. Square, dark navy, baked-in rounded corners.
- Don't recreate the icon at small sizes — always use the source PNG.

### Wordmark
- The full wordmark lockup (`75b9b647-...png`) is held in reserve for footer/about uses. If used, wrap in a dark ink pill (the cream letters need a dark background).

### Texture
- The 6%-opacity SVG grain on `body::before` is part of the brand. **Never disable it.** It's what separates this from every other Tailwind starter.

### Illustration
- We don't use stock illustration. Ever. If a page needs visual support, use cropped frames from Toonshade videos (with permission to the IP, which is yours).

---

## 9. Accessibility

### Minimums
- All body text must hit WCAG AA: 4.5:1 contrast. Ink on cream = ~17:1 (pass).
- Tangerine on cream is below AA for small text — use tangerine only for large display or labels ≥14px bold.
- All interactive elements must have a `:focus-visible` outline. (Currently missing — add a `outline: 2px solid var(--tangerine); outline-offset: 4px` rule when you next touch interactive CSS.)

### Alt text
- Portrait: `alt="Portrait — Chidi Michael"` pattern.
- Video thumbnails: `alt="<Work title>"`. Don't repeat the visible title verbatim if it's right next to it — use a description instead.
- Decorative SVGs (icons inside buttons): `aria-hidden="true"`.

### Custom cursor
- The `cursor: none` rule is gated on `min-width: 901px`. Touch devices keep the system cursor. **Never** apply `cursor: none` to mobile.

### Reduced motion
- Reveal animations and Lenis smooth scroll are both gated on `prefers-reduced-motion: no-preference`. When a user has reduced-motion enabled, Lenis is not initialized and reveal CSS is overridden to show all elements at full opacity. Carry this pattern forward for any new motion.

---

## 10. Code conventions

### CSS architecture
- **One file**, inline in `<style>` inside `<head>`. This is a single-page portfolio, not an app. Don't split into modules.
- Organized by section, top to bottom, in the same order as the markup. Reset → tokens → globals → cursor → nav → hero → sections → marquee → cards → newsletter → footer → modal → responsive.
- Every color, font, radius, and major spacing value uses a CSS variable. If you hard-code a value, you owe the codebase a token.

### Naming
- BEM-lite: `.component`, `.component--modifier`, `.component__part` (we use single-word names where possible).
- Examples: `.stack-card`, `.stack-card--wide`, `.stack-list`, `.stack-tool`.
- Avoid utility classes. We are not Tailwind.

### Selectors
- Max nesting depth: 2. (`.card .title` is fine; `.card .body .title .em` is over-specific.)
- Prefer element selectors inside a class (`.section-title em`) over BEM elements for true atoms (`em`, `a`, `img`).

### JS
- Vanilla. No frameworks for this site.
- All interactive JS lives in the single `<script>` block at the bottom of `<body>`.
- Add new behavior as a new self-contained block with a comment header (`// Custom cursor with lerp`, `// Modal video playback`, etc.).

---

## 11. Adding a new page

### Required on every page
1. `<head>` block: charset, viewport, title (pattern: `<Page name> — Toonshade`), favicon links, font preconnects and stylesheet, style tag.
2. `body::before` grain layer (inherited via the style block).
3. `.cursor` div (inherited).
4. `<nav>` block.
5. `<footer>` block.
6. Modal scaffolding if any video plays inline.
7. The `<script>` block at the bottom (cursor + modal logic at minimum).

### Page skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- standard head: title, favicon, fonts, <style> -->
</head>
<body>

<div class="cursor" id="cursor"></div>

<nav>...</nav>

<!-- Page-specific sections here -->

<footer id="contact">...</footer>

<div class="modal" id="modal">...</div>

<script>
  // cursor + modal + any page-specific JS
</script>
</body>
</html>
```

### New-section template

Every content section should follow this rhythm:

```html
<section id="optional-anchor">
  <div class="section-label">0X — Section Name</div>
  <h2 class="section-title">Headline statement <em>punchline.</em></h2>
  <!-- content -->
</section>
```

### Case-study page recipe

For a deep-dive on a single piece of work:
1. **Hero**: Title (Instrument Serif at hero scale) + one-line subtitle + thumbnail.
2. **Section 01 — Brief**: Two-column asymmetric (`1fr 1.3fr`), client/role/year on left, brief prose on right.
3. **Section 02 — Process**: 3–5 stack cards showing the toolchain used for *this specific project*.
4. **Section 03 — Selected frames**: 2–4 still images in a bento grid, full-bleed.
5. **Section 04 — Watch**: Full-bleed `.featured` block, autoplay modal on click.
6. **Footer**: standard.

### Checklist before publishing a new page
- [ ] Uses cream canvas + ink type + ≤3 tangerine accents per viewport
- [ ] Hero is asymmetric, not centered
- [ ] Every heading has at most one `<em>`
- [ ] Section padding is 120px / 48px (desktop) and collapses at 900px
- [ ] Grain layer is present
- [ ] Mono labels are uppercase, ≥0.1em letter-spacing
- [ ] No drop shadows; only hairlines
- [ ] All images have meaningful alt text
- [ ] Modal closes on ESC + backdrop click
- [ ] Last-updated date in footer is current
- [ ] Lighthouse score ≥95 on mobile and desktop

---

## 12. What this guide does not cover (yet)

These are open and will be added as we build them:

- **Dark mode tokens and switching** — system is sketched in Section 2; not implemented.
- **Focus-visible states** — flagged in Section 9.
- **Form components beyond newsletter** — when we add contact forms or booking.
- **Pagination / infinite scroll** — if the video grid ever exceeds ~12 items.
- **Press / case-study templates** — sketched in Section 11.
- **Internationalization** — currently English-only; tangerine accent and serif italics may need adjustment for non-Latin scripts.
- **Tier 2 engagement** — featured video hover-preview, modal prev/next arrows, hero headline letter-reveal, hero portrait cursor-parallax, footer wordmark moment. See conversation log for prioritized list.
- **Process case study assets** — the §05 Process section is scaffolded with placeholders. Replace each `.process-image-placeholder` with real artifacts per the HTML comments: storyboard scan, character ref sheet, iteration grid screenshot, ComfyUI pipeline graph, AE finishing timeline. Without these, the section is a credibility liability.
- **Vertical 9:16 content** — no vertical-format work is yet showcased. The job market shows 33% of recent postings demand mobile-native content. Add at least one 60-90s vertical piece and call it out in the grid.
- **Employer vocabulary parity** — `index.html` now uses *character consistency, cinematic composition, shot list, lip sync, camera language, iteration, production-grade, broadcast quality* throughout. When writing new copy for additional pages, audit against `job-descriptions/` and the vocabulary tracking table in conversation history.

When you close one of these gaps, update this document in the same PR. The guide must stay true to the code.
