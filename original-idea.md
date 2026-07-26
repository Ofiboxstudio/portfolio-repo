Let me put together a proper style guide for you. First, let me load my design resources so I can give you something genuinely 2026-grade.# Style Guide — "Studio Cream"

For a $50K-tier portfolio in 2026, the brief writes itself: stop looking like every other AI creator portfolio. Most of them default to dark mode + purple gradients + Inter + Space Grotesk + glassmorphism. That aesthetic is *over*. The winning move for an AI cartoon creator is to look like a **boutique creative studio**, not a tech startup — editorial sophistication with one shot of cartoon energy.

I'm committing you to one direction: **Studio Cream** — warm editorial neutrals, oversized serif typography, one electric accent color, and intentional whitespace. Premium but with personality. Think *Wieden+Kennedy meets Cartoon Saloon meets a Substack you'd actually subscribe to.*

---

## 1. Color Palette

A restrained, considered palette. The cream + ink does the heavy lifting; the accent does the talking.

| Role | Color | Hex | Usage |
|---|---|---|---|
| Canvas | Warm cream | `#F4EFE5` | 80% of the site |
| Surface | Off-white | `#FAF7F0` | Cards, video tiles |
| Ink | Deep charcoal | `#0F0F0E` | Headlines, body text |
| Accent | Electric tangerine | `#FF5722` | CTAs, hovers, highlights |
| Soft accent | Sage | `#B8C5A3` | Secondary surfaces, tags |
| Muted | Stone | `#8A8478` | Captions, meta text |
| Hairline | Border ink | `#1F1E1C @ 12%` | Dividers |

**Dark mode pairing** (people expect it in 2026): canvas flips to `#0E0E0C`, ink to `#F1ECDF`, tangerine stays put — it sings in both modes.

Below is the full guide rendered visually:---

## 2. Typography Stack

Type is where this portfolio earns its money. No Inter, no Roboto, no Space Grotesk. Specific picks:

**Display — Instrument Serif** (Google Fonts, free). Italic variant is a weapon. Use at 120–200px on the hero. Alternative if you want to license: PP Editorial New or Migra (€-paid).

**Body — PP Neue Montreal** (Pangram Pangram, free for personal). Clean Swiss bones with personality. Free alternative: Geist Sans.

**Mono accent — JetBrains Mono.** For timestamps, frame numbers, episode counts, eyebrow labels — anything that should feel like a "production credit."

**The pairing trick:** mix the serif italic *inside* sans body text for emphasis ("a cartoon studio of *one*") — instantly looks like an art director did it.

---

## 3. Layout Principles

- **Asymmetric grid.** Photo on one side at ~40% width, oversized name spilling off the opposite edge. Never center-align the hero — that's amateur tell #1.
- **Overflow on purpose.** Headlines that bleed past the viewport. The eye finishes the word.
- **Whitespace as a luxury signal.** 8pt grid with multipliers: 8 / 16 / 24 / 48 / 96 / 160. Between major sections: 160px minimum.
- **Grain at 4–6% opacity** on every surface. Use a 200×200 noise PNG tiled. This single detail separates $5K sites from $50K sites.
- **Custom cursor.** 24px circle in tangerine, scales to 80px on video tiles and reveals the word "play."

---

## 4. The Essentials — What a 2026 AI Cartoon Portfolio Must Have

You said you only want your photo and YouTube videos. That's the *content*, but a $50K site needs structure around it. Here's the minimum viable for someone competing for brand deals and clients in 2026:

**Hero** — your portrait (cut-out, no background, floating), oversized name in Instrument Serif italic, one-line tagline, and a single CTA pointing to your latest drop.

**Featured drop** — your newest or best video, full-bleed, custom thumbnail, plays inline.

**Video library** — every YouTube video pulled in via the YouTube Data API v3, filterable by tag (short films / tutorials / shorts / client work). Lazy-loaded, custom thumbnail overlay, plays in a modal lightbox so people don't leave your site.

**About + AI stack** — your portrait again with the story, plus a transparent list of your toolchain (Midjourney v7, Runway Gen-4, ComfyUI workflows, your custom LoRAs). In 2026, *showing your stack is the new credential.*

**Process** — a 3–5 step breakdown of how a video gets made. This is the section that wins client work.

**Channel stats** — subscriber count, total views, hours watched, pulled live from YouTube API. Numbers are credibility.

**Press / collabs** — logos of brands, publications, or creators you've worked with. Even 4–5 logos elevates everything.

**Newsletter** — a single email field. Substack or Beehiiv embed. Non-negotiable in 2026 — algorithms aren't owned, lists are.

**Booking / contact** — Calendly embed for sponsorships + a media kit PDF download. This is how you get paid.

**Footer** — every platform you're on (YouTube, TikTok, Instagram, X, Patreon, Discord), an RSS link, a "last updated" timestamp, and your colophon (the fonts and tools used to build the site — designers love this).

---

## 5. The Premium Touches (what justifies the $50K)

These are the details that make people think "who built this":

- **Smooth scroll with Lenis** — the entire site feels like butter
- **Page transitions** — when you navigate, the current page slides off as the new one fades in (use View Transitions API in 2026 — native browser support is mature)
- **Marquee strip** — running ticker of your channel stats between sections, scrolling slowly
- **Hover-reveal video previews** — hovering a thumbnail starts the video muted at low quality, like Netflix
- **Cursor-tracked light source** — a subtle warm glow follows the cursor on dark sections
- **Animated SVG signature** — your signature mark draws itself on first load
- **An Easter egg** — type "draw" on any page and a tangerine doodle scribbles across the screen
- **Performance budget** — 95+ Lighthouse score, <1.5s LCP, <100ms INP. Premium feels fast.

---

