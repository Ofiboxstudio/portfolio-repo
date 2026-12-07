# 04 · AI VOICE, PRONUNCIATION & LIP-SYNC

**In one sentence:** you'll make a voice in ElevenLabs that sounds like a real professional, teach it to say every hard word correctly, and then hand that voice to a presenter tool so the mouth moves exactly with the sound — like a puppeteer who never lets the puppet's mouth fall out of time.

| Tier | Your starting point | Practice time (rough) |
|---|---|---|
| 1 · Core craft | **Partial.** ElevenLabs is on your site's Stack; how much transfers depends on how much you really use it. Systematic pronunciation control, one voice across many clips, and lip-sync QC on photoreal presenters are new | ~7–9 hrs |

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | What it means (simple) |
|---|---|
| **TTS (text-to-speech)** | A computer reading written words out loud in a chosen voice. Like a very good robot narrator for a bedtime story. |
| **VO (voiceover)** | The spoken audio track under a video. |
| **SSML / break tag** | A tiny hidden instruction inside the text, like `<break time="1.0s" />`, that tells the voice tool "pause here for one second." It's a sticky note in the script that only the computer reads. |
| **Pronunciation glossary / dictionary** | A list you build once, saying "this word is said like *this*." After that, the tool always says it right, like teaching a parrot a word once instead of correcting it every single time. |
| **Alias rule** | One way to fix pronunciation: swap the tricky word for a sound-alike spelling, e.g. write "Hippa" so the voice says "HIP-uh." |
| **Phoneme / IPA / CMU** | A phoneme is one single speech sound, like the "f" in "fire." IPA and CMU are two different alphabets built entirely out of these sound-symbols, used to spell a word by its *sounds* instead of its letters. |
| **Audio reference** | A sound file you hand a video tool so the mouth moves to *your* voice instead of a voice the tool invents. |
| **Per-scene file** | One small audio file for each presenter clip (`scene-01-hook.mp3`), instead of one giant file. Like one lunch box per child instead of one huge pot. |
| **Door** | The website or app you reach a model through. The same model can have several doors, each with its own price and rules. |
| **Credits** | Tokens a tool charges you for each clip, like arcade tokens. |
| **Watermark** | A logo stamped on the video saying which tool made it. |
| **Viseme** | The mouth shape a face makes for a sound group, like the lips fully closing for "b." Think of it as a dance move that goes with one beat of the music. |
| **Lip-sync** | The mouth moving exactly in time with the words, frame by frame. |
| **Frame** | One single still picture inside a video. Video is many frames flipped fast, like a flip-book. |
| **Sync offset** | When the mouth and the sound are both correct, but shifted in time, like a badly dubbed foreign film. |
| **Stability (voice setting)** | A dial that controls how much the voice's *feeling* is allowed to wander between takes. |
| **Voice cloning** | Teaching a tool to copy one specific real person's voice, which needs that person's permission. |
| **Commercial license** | Written permission to use something (a voice, a template, footage) in work you get paid for, not just for private practice. |
| **Torture test** | A single sentence or paragraph you build on purpose to contain every hard word, so you can test them all at once instead of one at a time. |

---

## WHERE IT SHOWS UP IN THE JOB POST

> "Produce videos with **natural AI voiceovers, realistic lip-sync, appropriate expressions, and professional delivery**."

**In plain words:** the voice must sound like a real person, not a robot, and the mouth must match every word.

> "Develop a professional AI avatar/presenter who can **speak naturally and confidently**."

**In plain words:** no shaky, unsure-sounding reading. The presenter should sound like they know what they're talking about.

> Deliverables: "**Professional voiceover and lip-sync**."

**In plain words:** this isn't a nice-to-have extra. It's something they expect you to hand over, finished.

> "Good understanding of **professional English communication and pronunciation**."

**In plain words:** you should know how a confident professional actually talks, including saying industry words correctly.

> "Experience with tools such as **HeyGen, Synthesia, Colossyan, D-ID, Runway, Pika, Veo, or similar AI video platforms**."

**In plain words:** the post says "**or similar**". Our route is ElevenLabs for the voice, then Seedance, CapCut AI Avatar or Wan 3.0 for the lip-sync. The client sees the finished work, not the brand names.

---

## WHAT THE CLIENT IS REALLY ASKING FOR

Voice is where AI video most often gets caught out. **One mispronounced acronym and a healthcare buyer stops trusting the video, and the company behind it.** Pronunciation appears twice in the post; this client has probably been burned before.

> 💡 **Think of it like this:** imagine a new waiter at a fancy restaurant who mispronounces every dish on the menu. Even if the food is perfect, you start doubting the whole restaurant. One wrong word about "HIPAA" or "FHIR" does the same thing to a hospital IT buyer.

They want four things:

1. A voice that fits the brand and audience.
2. Every acronym, name and number said correctly.
3. Pacing that sounds like someone who understands the material.
4. Lips that match the audio.

---

## WHAT YOU ALREADY HAVE — AND WHAT'S DIFFERENT

**Transfers:** casting character voices, dialogue timing, the lip-sync notes in your [../seedance-2.0.md](../seedance-2.0.md) guide (clean, dry audio syncs better), and ElevenLabs if you use it.

**Different:**
- **Corporate delivery is understated.** Character voices are exaggerated.
  > 💡 **Think of it like this:** a cartoon villain laughs "MWAHAHA!" A bank manager explaining your loan does not. Corporate voice work is the bank manager, not the villain.
- **Pronunciation is fixed once, systematically,** with a dictionary. You don't re-roll until you get lucky.
- **One voice across 5–8 short clips.** Your presenter is built from short clips ([03](03-ai-avatar-presenter.md)), so the voice has to match from the first clip to the last.
- **Lip-sync errors on photoreal faces are far more visible** than on cartoons.
  > 💡 **Think of it like this:** if a cartoon frog's mouth is a little off, it's still just a fun frog. If a real-looking human's mouth is a little off, it looks like a bad dub of a foreign movie. Real faces give you nowhere to hide.
- **Voice rights and commercial licenses** matter.

---

## CORE CONCEPTS

### 1. Two production routes

> 👀 **Example, as two simple flows:**

```text
 ROUTE A · ELEVENLABS VOICE, THEN LIP-SYNC  (your main route)
 ─────────────────────────────────────
 write the TTS copy, fix pronunciation
            │
            ▼
 make the voice in ElevenLabs, PER SCENE
            │
            ▼
 download scene-01.mp3, scene-02.mp3 ...
            │
            ▼
 hand each file to a presenter tool
            │
            ▼
 ✅ one voice everywhere, words fixable

 ROUTE B · THE VIDEO TOOL SPEAKS FOR ITSELF
 ─────────────────────────────────────
 put the line in the video prompt
            │
            ▼
 tool invents a voice and the picture together
            │
            ▼
 ⚠️ fast, but the voice changes clip to clip
```

| Route | How | Pros | Cons |
|---|---|---|---|
| **A · ElevenLabs voice, then lip-sync** | Make the VO in ElevenLabs, one small file per scene, then give each file to Seedance (audio reference), CapCut AI Avatar ("upload an audio file") or Wan 3.0 (an audio link; guides only) | One voice for the whole video. Pronunciation can be fixed. Best control | Two tools. A script change means new audio *and* a new clip |
| **B · Video tool's own voice** | Seedance, Wan or Grok Imagine generate sound and dialogue in the same pass as the picture | Fastest. Good for tests and sketches | The voice changes between clips. You can't fix a pronunciation with a dictionary. Grok Imagine also stamps a watermark you can't remove |

> ⚠️ **Watch out:** with Route B, six clips can mean six slightly different voices. Your viewer hears a different "person" each time the picture cuts back to the presenter.

> ⚠️ **Watch out:** Route A costs more effort per change. If the client tweaks one sentence, you regenerate that scene's audio *and* that scene's clip, not just one of them. That's why you lock the script first.

Use **Route B** to test ideas quickly. Use **Route A** for anything a client will see. You'll compare them in Drill 4.

### 2. Voice casting for corporate healthcare

> 💡 **Think of it like this:** picking a voice is like picking who reads the announcements over a hospital's intercom. You wouldn't want a hyped-up sports commentator. You'd want someone calm, clear and easy to trust.

- **Match the brand tone** ([05](05-brand-visual-design.md)). For Tessivo: calm, precise, warm.
- **Match the presenter's apparent age and energy.** A mismatch between face and voice is instantly uncanny.
  > 👀 **Example:** a presenter who looks like a calm man in his 50s, but sounds like an excitable teenager. Viewers can't say exactly why it feels wrong — it just does.
- **Accent:** suit the client's main markets, and ask the client. A clear, neutral-professional delivery is the safest start for a global company.
- **Test on your hardest paragraph** (acronyms and numbers), never the demo sentence.
  > ⚠️ **Watch out:** a voice can sound perfect saying "Welcome to our company," and still trip badly over "HIPAA" and "FHIR." The easy sentence hides the real problem.
- **Listen blind first:** audio only, no video. This stops a nice-looking face from making you excuse a so-so voice.

### 3. Pronunciation control: do it systematically

> 💡 **Think of it like this:** think of pronunciation like teaching a parrot a hard word. You could correct the parrot every single time it says the word wrong — exhausting. Or you could patiently teach it once, properly, and it says it right forever after. A pronunciation dictionary is the "teach it once" option.

Build the pronunciation list **before** generating (the glossary comes from [10](10-healthcare-it-domain.md)). Then enforce it with the tool:

| Where | Feature | How it works (checked 2026-09-11) |
|---|---|---|
| **ElevenLabs** | Pronunciation dictionaries (`.pls` files), alias rules | **Alias rules** (swap the word for a sound-alike spelling) work broadly. Matching is case-sensitive |
| **ElevenLabs** | Pronunciation dictionaries, phoneme rules | **Phoneme rules** (IPA or CMU) work only on `eleven_flash_v2` and `eleven_v3`. Matching is case-sensitive |
| **The video tools' own voices** (Seedance, Wan, Grok, CapCut's voices) | — | I found **no documented pronunciation dictionary** for these. That's exactly why the voice is made in ElevenLabs and only *handed* to the video tool |

> 💡 **Think of it like this: alias rules vs. phoneme rules.**
> - An **alias rule** is like writing "Tess-ee-voh" on a cue card so a newsreader says "Tessivo" correctly. It's a spelling trick, easy to understand.
> - A **phoneme rule** is like handing a musician actual sheet music instead of hummed notes — it spells out the exact sounds (using IPA or CMU) instead of just similar-looking letters. More precise, but it only works on certain ElevenLabs models (`eleven_flash_v2` and `eleven_v3`), and it's case-sensitive, meaning a rule written for "FHIR" won't catch "fhir".

**Tessivo starter list.** Respellings are starting points: test each one, because voices treat respellings differently.

| Term | Said as | Respelling to try | Note |
|---|---|---|---|
| **HIPAA** | "HIP-uh" | Hippa | TTS often spells it out or says "hip-ah" |
| **FHIR** | "fire" | Fire | Pronounced like the word "fire" |
| **HL7** | "H-L-seven" | H L seven | |
| **EHR / EMR** | "E-H-R" / "E-M-R" | E H R | Letters; never "er" |
| **RCM** | "R-C-M" | R C M | |
| **PACS** | "packs" | Packs | |
| **DICOM** | "DYE-com" | Dye-com | |
| **HITRUST** | "HIGH-trust" | High trust | |
| **SOC 2** | "sock two" | Sock two | |
| **ISO/IEC 27001** | "eye-so twenty-seven-oh-oh-one" | | Some say "twenty-seven thousand one"; ask the client |
| **Tessivo** | "tess-EE-voh" | Tess-ee-voh | For a real client, always confirm brand-name pronunciation with them |
| **Bengaluru** | "BENG-guh-loo-roo" | Beng-ga-loo-roo | |

> 👀 **Example:** you type "FHIR" with no dictionary rule. The voice might read each letter: "F-H-I-R." That's wrong — it should sound exactly like the word "fire." One dictionary entry fixes it in every future generation, forever.

### 4. Shaping delivery with text

**Punctuation is direction.**
- A comma is a short breath; a full stop is a complete stop.
- Dashes and ellipses add weight or hesitation (less consistent).

> 💡 **Think of it like this:** punctuation marks are traffic signs for the voice. A comma is a "slow down" sign. A full stop is a "stop" sign. The voice tool reads these signs even though nobody speaks them out loud.

**Pauses:**
- **ElevenLabs v2 / v2.5 models:** `<break time="1.0s" />` works up to 3 seconds. Too many break tags make the output unstable.
- **ElevenLabs `eleven_v3`:** doesn't support SSML breaks. Use punctuation and v3's audio tags (e.g. `[pause]`, `[serious tone]`).

> 👀 **Example:** on an ElevenLabs v2 or v2.5 model, writing `Since 2012, Tessivo has grown.<break time="1.0s" />` tells the voice tool "stop talking for one full second right here," like a director shouting "hold!" on set. That break tag is invisible to the viewer — they only hear the silence, never the text.

**Tone per scene:** ElevenLabs v3 has audio tags, plus the stability setting (Creative / Natural / Robust). Start at **Natural**; move toward **Robust** if the delivery drifts between scenes. This matters even more when you make one file per scene, because each file is a fresh take.

> 💡 **Think of it like this: the stability dial.** Creative is like an actor who's allowed to improvise a little every take — lively, but a bit unpredictable. Robust is an actor sticking tightly to the script every single time — very consistent, maybe a touch flatter. Natural sits in the middle. If your presenter's mood keeps changing oddly between scenes that should feel the same, nudge the dial toward Robust.

**Speed:** make small adjustments. Slightly slower for technical sections (ElevenLabs speed range is 0.7–1.2).

**Numbers and symbols:** write them the way they're spoken. `24/7`, `300+` and `40%` can be misread; ElevenLabs' own docs recommend normalizing text yourself.

**Long scripts:** ElevenLabs describes Multilingual v2 as its most stable model for long-form. v3 is more expressive, with a 5,000-character limit per request. Either way, **generate per scene** for control, and so that each presenter clip gets its own file.

### 5. The TTS copy

This is the version of the script you paste into ElevenLabs. It differs from the approved script only in how things are *written*, never in what is *said*:

> 💡 **Think of it like this:** it's like writing a note for a substitute teacher who has never seen your class list. You'd spell out "twenty-four seven" instead of "24/7," because you want them to say it right the first time, without guessing.

| Approved script | TTS copy |
|---|---|
| "Since 2012, Tessivo has supported 300+ hospitals in 14 countries, 24/7." | "Since twenty twelve, Tessivo has supported over three hundred hospitals, in fourteen countries… around the clock." |

Acronyms like FHIR and HL7 are handled by the dictionary, so they stay as written and get fixed the same way every time.

**Then split it per scene,** at the same breath points as your presenter clips ([03](03-ai-avatar-presenter.md)). Name the files so you can find them:

```text
 scene-01-hook.mp3        ~10 s   → presenter clip 1
 scene-02-whoweare.mp3    ~14 s   → presenter clip 2
 scene-03-products.mp3    ~15 s   → presenter clip 3
```

### 6. Lip-sync: what "realistic" means and how to check it

**Visemes** are the mouth shapes for groups of sounds. Think of a viseme as a dance move matched to a beat: certain sounds always come with certain mouth moves, no matter who's talking.

```text
 MOUTH SHAPE CHEAT SHEET
 ─────────────────────────────────────────────
 p / b / m   →   (lips fully touch, like "mmm")
 f / v       →   (lower lip touches top teeth)
 ee / ah     →   (mouth opens wide and visibly)
 silence     →   (mouth rests still, no movement)
```

The ones that expose bad sync:

- **p / b / m:** the lips must fully close.
- **f / v:** the lower lip must touch the upper teeth.
- **Wide vowels** (ee, ah): the mouth must open visibly.
- **Silence:** the mouth should rest, not keep moving.

> 👀 **Example:** say the word "mama" slowly, watching yourself in a mirror. Your lips touch fully, twice. If your presenter says "mama" and the lips just wobble instead of fully closing, that's a lip-sync failure anyone will notice, even without knowing why.

**QC method:**
1. Scrub frame by frame through words like *platform, patient, both, improve, value*.
2. Check again on a punch-in (close framing exposes everything).
3. If the *whole* clip is consistently early or late, slide the audio by a frame or two on the timeline in your editor. Don't regenerate.

> 👀 **Example: a waveform vs. video frames, out of sync by two frames, before and after sliding the audio.**

```text
 BEFORE — audio lags 2 frames behind the mouth movement
 VIDEO FRAMES   [F1][F2][F3][F4][F5][F6][F7][F8]
 AUDIO WAVE       [~~~~"ma"~~~~][~~~~~~~~~]
                 ▲ lips already closed, sound hasn't arrived yet

 AFTER — audio slid 2 frames earlier, now lines up
 VIDEO FRAMES   [F1][F2][F3][F4][F5][F6][F7][F8]
 AUDIO WAVE   [~~~~"ma"~~~~][~~~~~~~~~]
                 ▲ lips close exactly as the sound "ma" plays
```

**Where sync breaks most:** very fast speech, long unbroken scenes, extreme close-ups, turned heads, hands near the mouth.

**Fixes, cheapest first:** slide the offset → cover the moment with a cutaway ([08](08-editing-pacing-sound.md)) → use a wider framing → split the scene → slow the pace slightly → regenerate.

> 💡 **Think of it like this:** fixing sync problems is like fixing a wobbly table. First you try the cheap, fast fix (slip a folded napkin under one leg). You don't saw a new leg (regenerate, and pay credits again) until every cheaper fix has failed.

**Better audio in, better sync out:** clean, dry voice, no music, no reverb, consistent level, one speaker. Guides report Seedance behaves best with short, single-speaker, clean dry audio and simple sentences.

### 7. Your three lip-sync doors

All three take **the audio file you made in ElevenLabs**. Prices change, so re-check each one on its own page.

| Door | How it takes your voice | What it costs and limits (checked Sept–Oct 2026) |
|---|---|---|
| **Seedance 2.0** | Audio reference: up to **3 audio clips** among 12 references per clip. Its official page says it "synchronizes lip motions, face expressions, and timing to the audio exactly" | Clips about **15 seconds** (guides and your own notes). Free use is watermarked; paid is not. Dreamina's page prices it "as low as **$0.046 per second**" on the best monthly promotional plan; in Nigeria its paid plans start at **Basic ₦24,900/mo** (1,575 credits). Guides add phoneme-level lip-sync in 8+ languages. Resolution: **sources conflict**, so check what your plan exports |
| **CapCut AI Avatar** | CapCut's page says: "You can either type your script manually or **upload an audio file** to match the avatar." One photo becomes a talking avatar | Needs CapCut Pro: **$19.99/mo or $179.99/yr** (varies by region). Its page **doesn't state** the maximum length, photo requirements or gesture controls, so test and write down what you find |
| **Wan 3.0** | Guides report it lip-syncs to **an audio link you supply**. I haven't confirmed that on an official page | Clips up to **30 seconds**, through Alibaba Cloud Model Studio or its API. Guides report lip-sync struggles in busy performance scenes. Resellers quote about $0.055 / $0.11 / $0.22 per second at 480p / 720p / 1080p (not Alibaba's own rate card). **Commercial terms are unchecked**: read Alibaba's terms before client work |

**And the one that is not a door:** Grok Imagine makes dialogue in the same pass as the picture, but you can't hand it your own voice file, and **every output carries a watermark you can't remove** (removing it is against xAI's rules). Use it for tests only.

**Hard line:** never use lip-sync to make a real person appear to say something they didn't say. No fake testimonials, no "our client says…" ([10](10-healthcare-it-domain.md)).

> ⚠️ **Watch out:** this isn't a small style rule. Putting invented words into a real person's mouth, even a happy-sounding fake quote, deceives viewers and misuses that person's identity. Don't do it, ever, for any client.

### 8. Voice rights and plans

- **Free plans don't cover client or portfolio work.** ElevenLabs Free is non-commercial and requires attribution (a credit to "elevenlabs.io" or "11.ai" in the title); paid plans (from Starter, $6/mo) include a commercial license.
- **One thing is unchecked:** ElevenLabs' page talks about audio and music, and doesn't say whether the licence also covers video. Check before client work.
- **Cloning a real person's voice needs their permission.** ElevenLabs Professional Voice Cloning (Creator plan and up) requires voice verification.
- **Never clone a celebrity**, or a client's executive without written consent.

> 💡 **Think of it like this:** a person's voice belongs to them, the same way their face does. Copying it without asking is like wearing someone's exact school uniform and telling people you go to their school. Always get a clear "yes."

> ⚠️ **Watch out:** CapCut's terms (15 Apr 2026) take a perpetual, worldwide, sub-licensable licence over what you upload, including "your username, image and likeness", and say "All User Content will be considered non-confidential." Dreamina's terms (22 Jan 2026) go further and grant that licence to "other users of the Platform" too. So **never upload a client's executive's face or voice, or any confidential file, to either one without written permission.** On the invented Tessivo capstone, upload freely.

---

## IF A CLIENT INSISTS ON A SPECIFIC AVATAR PLATFORM

Say it plainly: *"I don't work in that platform. I make the voice in ElevenLabs and lip-sync it with Seedance — here's the result."* The job post says "or similar", and nobody can hear which button you pressed.

---

## LEARNING PATH (DO THESE IN ORDER)

### Drill 1 — Voice casting (1.5 hrs)
Pick 5 voices in ElevenLabs (include Voice Design if you use it). Render the hardest Tessivo paragraph (acronyms + numbers) with each one. Blind-rank them, audio only, with one other person on *"trustworthy, clear, not salesy"*.

> 👀 **Example: what a finished voice test might look like (made-up notes)**

```text
VOICE TEST · Tessivo torture paragraph
──────────────────────────────────────
Voice 1 "Aria"   ... clear, but stumbled on "HL7"
Voice 2 "Marcus" ... trustworthy, said "FHIR" correctly
Voice 3 "Grace"  ... a bit too upbeat/salesy for hospitals
Voice 4 "Daniel" ... flat, sounded bored
Voice 5 "Priya"  ... calm and precise, best on acronyms

Blind-rank result (friend didn't see the names):
1st Priya  2nd Marcus  3rd Aria  4th Daniel  5th Grace
```

**Done when:** one voice is chosen with 3 written reasons, and a runner-up is saved.

### Drill 2 — Pronunciation dictionary (1.5 hrs)
Turn your glossary from [10](10-healthcare-it-domain.md) into an ElevenLabs `.pls` dictionary. Write a "torture test" paragraph that contains every term, and generate it.

> 👀 **Example torture-test paragraph** (made-up, for pronunciation practice only; it deliberately makes no compliance claims, see [10](10-healthcare-it-domain.md)):
>
> *"Our Bengaluru team explained EHR and EMR, HL7 and FHIR, HIPAA, HITRUST, SOC 2, ISO/IEC 27001, RCM, PACS and DICOM in one short training call."*
>
> Generate it once with no dictionary (count the mistakes), then again with your rules applied (count again). The second count should be zero.

**Done when:** every term is correct in a single generation with no manual retries.

### Drill 3 — Delivery shaping and per-scene files (2 hrs)
Build the TTS copy for the full script, with numbers written out and pauses placed before key numbers and after key claims. Set a tone per beat. Generate it **per scene** with the same voice and settings, and name the files. Make beat 6 (differentiators) twice: default settings vs. shaped.

> 👀 **Example: default vs. shaped, same line**
>
> - **Default:** "one partner instead of five vendors" — read flat, same speed as everything else.
> - **Shaped:** a short pause before "one partner," then that phrase said a touch slower and firmer, with stability nudged toward Robust so the mood matches the scenes around it.
>
> A listener told the two apart instantly: *"The second one sounds like he actually believes it."*

**Done when:** a listener can tell which version *means it*, your pauses land where you intended, and your scene files play back-to-back as one voice.

### Drill 4 — Door test (2 hrs)
Take one **12-second** Tessivo line. Make its audio in ElevenLabs. Run it through **Seedance** (audio reference) and **CapCut AI Avatar** (upload an audio file), and through **Wan 3.0** too if you have API access. Also make one Route B clip where the video tool invents its own voice. Compare sync, naturalness, cost, and how painful a one-word script change would be.

> 👀 **Example comparison notes (made-up)**

```text
SEEDANCE       CAPCUT AVATAR     ROUTE B (own voice)
────────────   ───────────────   ───────────────────
sync: clean,   sync: good,       sync: automatic, but
 1-frame slip   slight stiff      "HL7" said wrong
voice: mine    voice: mine       voice: new each clip
cost: credits  cost: Pro plan    cost: credits
Decision: Seedance for finals, CapCut as backup,
          Route B for sketches only.
```

**Done when:** you've written down which door you'll use for the capstone and why.

### Drill 5 — Lip-sync QC (1–1.5 hrs)
Take a 30-second presenter scene. Scrub every p/b/m and f/v frame by frame, at 100% and on a punch-in, then check the overall sync offset in your editor. Log every failure with its timecode and its fix.

> 👀 **Example lip-sync log (made-up)**

| Timecode | Word | Problem | Fix |
|---|---|---|---|
| 00:04 | "both" | lips didn't fully close on "b" | slid audio 1 frame earlier |
| 00:11 | "value" | "v" mouth shape missing | covered with a cutaway |
| 00:19 | "platform" | fine, no issue | none needed |

**Done when:** a full-screen phone watch shows zero visible sync failures.

---

## MISTAKES THAT MAKE IT LOOK LIKE GENERIC AI VIDEO

| ❌ Mistake | ✅ Do instead | 👀 Example |
|---|---|---|
| Choosing a voice from its demo sentence | Test on your hardest paragraph | Sounds great saying "hello," stumbles on "HIPAA" |
| Letting each video clip invent its own voice | One ElevenLabs voice, one file per scene | Six clips, six slightly different narrators |
| Re-rolling until a mispronunciation comes out right | Dictionary: fixed once, correct every time | Hours wasted regenerating the same word over and over |
| Pasting "24/7", "300+", "HL7/FHIR" as written | Write numbers and symbols for speech | The voice reads "twenty-four slash seven" out loud |
| Pauses everywhere, or nowhere | Pause before key numbers and after key claims | A flat, breathless reading with no emphasis |
| Expressive, character-style delivery | Understated and confident; save emphasis for differentiators | Sounds like a cartoon narrator, not a company spokesperson |
| A voice that doesn't match the presenter's face | Cast voice and presenter together | A calm-looking presenter with a hyper, bouncy voice |
| Checking lip-sync only at normal speed | Frame by frame on p/b/m and f/v | A subtle mouth glitch that only shows on a punch-in |
| Grok Imagine's voice or clips in a final video | Grok for tests only; ElevenLabs voice into Seedance for finals | A watermark in the corner of a client's video |
| Free-plan voices in client or portfolio work | A paid plan with a commercial license | Work built on a voice you legally can't sell |
| Uploading a client's executive's voice or face to CapCut or Dreamina | Get written permission first; their terms take a broad licence | A real person's likeness licensed to a platform "just to test" |

---

## SELF-CHECK BEFORE YOU MOVE ON

- [ ] I can explain Route A vs. Route B and when each makes sense.
- [ ] My dictionary gets every Tessivo term right in one generation.
- [ ] My TTS copy writes numbers and symbols the way they're spoken.
- [ ] I have one ElevenLabs voice split into per-scene files that sound like one person.
- [ ] I can name my three lip-sync doors and what each one costs or limits.
- [ ] I can find and fix lip-sync failures frame by frame.
- [ ] I know the commercial-use rules of every voice tool I use.

---

## RESOURCES

**ElevenLabs**
- [TTS best practices](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices) · [v3 prompting guide](https://elevenlabs.io/docs/best-practices/prompting) · [Models](https://elevenlabs.io/docs/overview/models)
- [Pronunciation dictionaries](https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/pronunciation-dictionaries) · [Voice Design](https://elevenlabs.io/docs/eleven-creative/voices/voice-design)
- [Can I publish what I generate?](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) · [Seedance 2.0 inside ElevenLabs](https://elevenlabs.io/video/seedance-2)

**Lip-sync doors**
- [Seedance 2.0 on Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) · [Dreamina AI lip sync](https://dreamina.capcut.com/resource/ai-lip-sync) · [Dreamina plans](https://dreamina.capcut.com/pricing/dreamina-price)
- [CapCut AI Avatar](https://www.capcut.com/tools/ai-avatar) · [CapCut Pro price](https://www.capcut.com/help/how-much-does-capcut-pro-cost)
- [Alibaba launches Wan3.0 (TechNode)](https://technode.com/2026/08/24/alibaba-launches-wan3-0-video-model-with-30-second-generation-and-document-input/)

**Rulebooks (read before client work)**
- [CapCut Terms of Service](https://www.capcut.com/clause/terms-of-service) · [Dreamina terms](https://dreamina.capcut.com/clause/dreamina-terms-of-service) · [Grok FAQ: watermark and ownership](https://docs.x.ai/grok/faq)

*Tool facts checked: September–October 2026 · Last updated: October 2026*
