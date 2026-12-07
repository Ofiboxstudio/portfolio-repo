# AI Engineering Skills

**In one sentence:** Everything you need to learn, from "what is a token" to "my product has paying users", organised around the three portfolio projects from the career analysis.

**Why these three projects:** The 2026 market pays for proof that you can ship AI systems, not for lists of frameworks. Each project ends in a deployed thing with numbers and a two-page write-up. Together they are the evidence that turns "full-stack developer" into "engineer who ships AI systems". The full reasoning is on the career analysis page: https://claude.ai/artifact/1oKV91AHHBVQDCyY85AhSe

**Who this assumes you are:** A working TypeScript and Node developer who has never called a model from code. No AI words are assumed. Every file starts with a "words you'll meet" table.

---

## THE FILES, IN ORDER

| File | What it covers | Time at 10 to 15 hrs/week |
|---|---|---|
| [00-foundation.md](00-foundation.md) | The ideas every AI app is made of: tokens, context, prompts, structured output, the tool loop, caching, evals, tracing | 3 weeks |
| [01-rag-assistant.md](01-rag-assistant.md) | Project 1. A question-answering app over your own transcripts, with citations and measured accuracy | 7 weeks |
| [02-tool-using-agent.md](02-tool-using-agent.md) | Project 2. An agent that turns a script into clips with voice, remembers, resumes, and exposes itself over MCP | 8 weeks |
| [03-full-product.md](03-full-product.md) | Project 3. Login, billing, limits, monitoring, CI, and a public launch | 8 weeks |

```
 weeks 1-3      weeks 3-10        weeks 10-18        weeks 18-26
 ┌──────────┐   ┌─────────────┐   ┌──────────────┐   ┌──────────────┐
 │Foundation│──►│ Project 1   │──►│ Project 2    │──►│ Project 3    │
 │ L1 + L2  │   │ RAG         │   │ Agent + MCP  │   │ Product      │
 └──────────┘   └─────────────┘   └──────────────┘   └──────────────┘
      ▲               │                  │                  │
      └───── Foundation L3 topics pulled in when a project needs them
```

Foundation has its own file because all three projects depend on it. Learn it once, before Project 1.

---

## HOW EACH FILE WORKS

Every file has the same shape:

1. **In one sentence** and the smallest real version of the project
2. **Words you'll meet**: the jargon in plain words
3. **A picture** of the whole thing
4. **Level 1: Basics**, **Level 2: Intermediate**, **Level 3: Advanced**. Each topic has **What it is**, **Why you need it**, **Example**, **Done when**
5. **Project checklist**: when the whole project counts as finished
6. **Write-up outline**: the two pages you publish
7. **Common mistakes**: ❌ what people do, ✅ what to do instead, 👀 how you will notice
8. **Resources**: official docs only

**Rules for using them:**

- Do not read a file end to end before starting. Build the smallest real version and pull topics in as you hit them.
- A topic is done when its **Done when** line is true, not when you have read it.
- Level 3 is optional for the first pass of each project. Come back after the write-up.
- Keep a short log of what surprised you. Those notes become blog posts, and blog posts are what interviewers read.
- Only list tools you actually used. Spec work is labelled as spec.

---

## THE QUESTION YOU ASKED, ANSWERED SHORT

**LangChain.js?** No. Read its docs once for vocabulary. See 02 → 3.8.
**LangGraph.js?** One weekend, after you have built the agent loop by hand. See 02 → 1.3 and 3.8.
**Vector databases?** Learn vector search. Use pgvector in Postgres. A dedicated vector store is a Level 3 topic. See 01 → 1.8 and 3.7.

---

## PROGRESS

| File | Status | Started | Finished | Write-up link |
|---|---|---|---|---|
| 00-foundation | not started | | | |
| 01-rag-assistant | not started | | | |
| 02-tool-using-agent | not started | | | |
| 03-full-product | not started | | | |

Related folder: [../ai-video-skills/](../ai-video-skills/) for the video-production side of your profile.
