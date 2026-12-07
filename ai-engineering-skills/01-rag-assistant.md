# 01 · Project 1: A RAG Assistant Over Your Channel Transcripts

**In one sentence:** Build an app that answers questions using only the transcripts of your own videos, shows exactly which video and timestamp the answer came from, and proves with numbers that it works.

**Before this file:** finish Levels 1 and 2 of [00-foundation.md](00-foundation.md).

**Time:** About 7 weeks at 10 to 15 hours a week.

**The smallest real version:** one channel's transcripts, a text box, an answer with clickable sources, and a results page showing scores on 50 test questions. Everything else is extra.

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | In plain words |
|---|---|
| RAG (retrieval-augmented generation) | Find the right pieces of your documents first, then let the model write an answer from those pieces. Open-book exam instead of closed-book. |
| Corpus | All the documents you want the assistant to know. Here: your transcripts. |
| Ingestion | Loading the corpus into your system: fetch, clean, split, embed, store. |
| Chunk | One slice of a document, small enough to search and to fit several into a prompt. |
| Embedding | A list of numbers (a vector) that stands for the meaning of a piece of text. |
| Vector | That list of numbers. Two vectors are "close" when the texts mean similar things. |
| Cosine similarity | The usual way to measure how close two vectors are. 1 means identical meaning, 0 means unrelated. |
| pgvector | A Postgres extension that adds a vector column type and fast similarity search. |
| Index (HNSW, IVFFlat) | Data structures that make "find the 20 closest vectors" fast when you have many. |
| Top-k | The number of closest chunks you fetch. Top-20 means the 20 closest. |
| Keyword search / full-text search | Old-fashioned search by matching words. Still very good at names and exact phrases. |
| BM25 | A classic scoring formula for keyword search. |
| Hybrid search | Running vector search and keyword search, then merging the results. |
| Reciprocal rank fusion (RRF) | A simple formula for merging two ranked lists. |
| Reranker / cross-encoder | A second model that reads the question and each candidate chunk together and re-sorts them by relevance. Slower but more accurate than vectors alone. |
| Citation | A pointer in the answer to the chunk it came from. Here: video id plus timestamp. |
| Golden set | Your fixed list of test questions with known good answers. |
| Recall@k | Out of all test questions, how often the right chunk appears in the top k results. |
| Faithfulness | Does the answer only say things the retrieved chunks support? |
| LLM-as-judge | Using a model with a rubric to grade another model's answer. |

---

## THE PROJECT IN ONE PICTURE

```
 OFFLINE (ingestion, runs when videos change)
 ┌────────────┐   ┌───────┐   ┌───────┐   ┌─────────┐   ┌──────────────┐
 │ transcripts│──►│ clean │──►│ chunk │──►│  embed  │──►│ Postgres +   │
 │ + metadata │   └───────┘   └───────┘   └─────────┘   │ pgvector     │
 └────────────┘                                        └──────┬───────┘
                                                              │
 ONLINE (every question)                                      ▼
 ┌──────────┐  ┌───────┐  ┌───────────────┐  ┌────────┐  ┌──────────┐  ┌────────┐
 │ question │─►│ embed │─►│ vector search │─►│ rerank │─►│ generate │─►│ answer │
 └──────────┘  └───────┘  │ + keyword     │  │ top 20 │  │ with     │  │ + cites│
                          │ search (RRF)  │  │ → top 5│  │ context  │  └────────┘
                          └───────────────┘  └────────┘  └──────────┘
```

---

## LEVEL 1: BASICS

### 1.1 What RAG is, and what it is not

**What it is:** The model does not "learn" your transcripts. On every question you search your transcripts, pick the most relevant slices, paste them into the prompt, and tell the model to answer only from them. Retrieval is the search part. Generation is the writing part.

**Why you need it:** It fixes hallucination for facts you own, keeps the prompt small, and gives you sources to show.

**Example:** Question "Which episode had the dragon who was scared of fire?" Search finds a chunk from video 42 at 03:15. The model answers "Episode 42, around 3:15, has a dragon afraid of fire [vid_042 @ 03:15]."

**Done when:** You can describe the pipeline above to someone else without looking at it.

### 1.2 When you do not need RAG

**What it is:** If your whole corpus fits comfortably in the context window and you cache it, you can paste everything into every prompt. Simple, no search engineering. It costs more per question and gets slower as the corpus grows.

**Why you need it:** Knowing the alternative makes your RAG choice a decision, not a reflex. Interviewers like that.

**Example:** 40 videos × 12,000 tokens is about 480,000 tokens. That fits in a 1M window but would cost a lot per question even cached. 400 videos would not fit. RAG it is.

**Done when:** You have written one paragraph in your notes with your corpus token count and the cost per question for both options.

### 1.3 Getting your corpus

**What it is:** Transcripts plus metadata. For your own channels, YouTube Studio lets you download captions per video. Tools like `yt-dlp` can fetch auto-generated captions. For videos without captions, a speech-to-text model (Whisper and similar) can transcribe the audio. Keep for every line: video id, title, publish date, channel, start timestamp, end timestamp.

**Why you need it:** Metadata is what makes citations possible and lets you filter by channel or date later.

**Example data model:**
```
videos:      id, channel, title, published_at, url
transcripts: video_id, start_sec, end_sec, text
```

**Done when:** A script downloads every transcript for one channel into Postgres with timestamps.

### 1.4 Cleaning and normalising text

**What it is:** Removing caption noise ("[Music]", repeated lines from auto-captions), fixing broken sentences across caption lines, normalising whitespace, keeping speaker labels if present.

**Why you need it:** Garbage in, garbage retrieved. Auto-captions duplicate a lot of text; duplicates waste tokens and confuse ranking.

**Done when:** You have looked at 20 random cleaned lines and they read like sentences.

### 1.5 Documents, chunks, and metadata

**What it is:** A document is one transcript. A chunk is a slice of it. Every chunk carries its own metadata (video id, start and end time, position in the video) so a hit can be turned into a citation.

**Example:**
```
chunks: id, video_id, start_sec, end_sec, position, text, token_count, embedding
```

**Done when:** The `chunks` table exists with those columns.

### 1.6 Chunking strategies

**What it is:** How you slice. Options:
- **Fixed size with overlap:** every 400 tokens, with 50 tokens repeated at each boundary so sentences are not cut dead.
- **By sentence or paragraph:** natural boundaries, uneven sizes.
- **By timestamp window:** every 30 to 60 seconds of speech. Natural for video, gives clean citations.
- **By scene or topic:** detect topic changes (with a model or a simple heuristic). Best quality, most work.

Smaller chunks are precise but lose context. Bigger chunks keep context but blur the match and cost more tokens per answer.

**Why you need it:** Chunking is the decision that moves retrieval quality most. It is also the one hiring managers ask about because it has no single right answer.

**Worked example:** A 10-minute transcript, 2,000 tokens.
```
400-token fixed chunks, 50 overlap  → about 6 chunks
45-second timestamp windows          → about 13 chunks
```
Try both, measure with your golden set (2.7), keep the winner, write down why.

**Done when:** Your ingestion supports at least two strategies behind a flag, and the chunk table records which strategy produced each row.

### 1.7 Embeddings

**What it is:** An embedding model turns text into a vector of, say, 1,024 numbers. Texts with similar meaning get vectors that are close together. You embed every chunk once at ingestion and embed each question at query time, then find the chunks whose vectors are closest to the question's vector.

Rules: use the same embedding model for chunks and questions; store the model name next to the vectors; if you change models, re-embed everything.

**Why you need it:** This is what lets "dragon scared of fire" match a chunk that says "the little wyrm who hated flames".

**Example:**
```
"a dragon afraid of fire"       → [0.12, -0.33, 0.87, ...]
"the wyrm who hated flames"     → [0.11, -0.30, 0.85, ...]   ← close
"how to file Nigerian taxes"    → [-0.72, 0.05, -0.14, ...]  ← far
```
Models to know: provider embedding models (OpenAI, Google, Voyage, Cohere) and open-weight ones (bge, nomic, and others) you can run locally with Ollama.

**Done when:** You have embedded three sentences, computed cosine similarity between them by hand in a script, and the numbers match your intuition.

### 1.8 pgvector

**What it is:** `CREATE EXTENSION vector;` adds a `vector(n)` column type and distance operators. `<=>` is cosine distance (smaller is closer). An HNSW index makes nearest-neighbour search fast. You can combine with normal `WHERE` filters on metadata.

**Why you need it:** You already know Postgres. One database, joins, transactions, backups, no new service to run. Good up to millions of vectors.

**Example:**
```sql
ALTER TABLE chunks ADD COLUMN embedding vector(1024);
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

SELECT id, video_id, start_sec, text
FROM chunks
WHERE channel = 'toonshade'
ORDER BY embedding <=> $1
LIMIT 20;
```

**Done when:** That query returns 20 chunks for a question in under 100 ms on your corpus.

### 1.9 Your first end-to-end answer

**What it is:** Question → embed → top 5 chunks → prompt with the chunks and ids → answer with citations. No reranking, no hybrid yet.

**Done when:** A terminal script answers "what was episode 42 about?" with a correct answer and at least one correct citation. Save the output. This is your baseline for every improvement that follows.

---

## LEVEL 2: INTERMEDIATE

### 2.1 Retrieval parameters

**What it is:** Top-k (how many to fetch), similarity thresholds (ignore chunks that are too far), and metadata filters (only this channel, only after this date). Fetch more than you show: top-20 for the reranker, top-5 for the prompt.

**Done when:** You have tested top-k of 5, 10, and 20 against your golden set and recorded recall for each.

### 2.2 Keyword search

**What it is:** Postgres full-text search: a `tsvector` column, a GIN index, `ts_rank` for scoring. BM25 is the stronger classic formula; extensions such as ParadeDB's `pg_search` add it to Postgres.

**Why you need it:** Vectors are fuzzy. Keyword search nails exact names ("Setsuko", "episode 42"), which vectors sometimes miss.

**Example:**
```sql
SELECT id, ts_rank(tsv, plainto_tsquery('english', $1)) AS score
FROM chunks WHERE tsv @@ plainto_tsquery('english', $1)
ORDER BY score DESC LIMIT 20;
```

**Done when:** Keyword search finds a character's name that vector search ranked badly, and you have the example saved.

### 2.3 Hybrid search and reciprocal rank fusion

**What it is:** Run both searches, then merge. RRF gives each chunk a score of `1 / (60 + rank)` from each list and adds them. Simple, robust, no tuning.

**Example:**
```
vector list:  A(1) B(2) C(3)
keyword list: C(1) D(2) A(3)
RRF:  A = 1/61 + 1/63   C = 1/63 + 1/61   B = 1/62   D = 1/62
final: A, C, B, D
```

**Done when:** Hybrid beats vector-only on your golden set, or you have measured that it does not and know why.

### 2.4 Reranking

**What it is:** A cross-encoder reads the question and one chunk together and outputs a relevance score. It is slower than vector search, so you run it only on the top 20 to pick the top 5. Hosted options exist (Cohere Rerank, Voyage, Jina) and open-weight ones (bge-reranker) can run locally.

**Why you need it:** Usually the single largest quality jump after chunking.

**Done when:** You have a column in your experiment table showing recall and faithfulness with and without reranking.

### 2.5 Query handling

**What it is:** Real questions are messy. Techniques:
- **Rewriting:** turn "that one with the dragon" into "episode featuring a dragon afraid of fire".
- **Multi-query:** generate three phrasings, search all, merge.
- **HyDE:** have the model write a fake answer, embed that, search with it.
- **Condensing chat history:** in a conversation, rewrite the follow-up "and the next one?" into a standalone question before searching.
- **No-answer behaviour:** if the best chunk is below a threshold, say "not in the videos" instead of guessing.

**Done when:** Follow-up questions in a chat work, and a question with no answer in the corpus gets an honest "I don't know".

### 2.6 The generation prompt

**What it is:** The prompt that turns chunks into an answer: rules, context blocks with ids and timestamps, the question, the output format. Require citations in a fixed format so your UI can turn them into links.

**Example:**
```
Answer only from the excerpts. Cite like [vid_042 @ 03:15].
If the excerpts do not contain the answer, say so.

<excerpts>
<excerpt id="vid_042" t="195">...</excerpt>
<excerpt id="vid_017" t="40">...</excerpt>
</excerpts>

Question: ...
```

**Done when:** 20 answers in a row contain at least one valid citation that your code can parse.

### 2.7 Building your 50-question golden set

**What it is:** Write 50 questions a real viewer might ask, each with the expected answer and the chunk or video that contains it. Include 5 to 10 that have no answer in the corpus. Mix easy (exact phrase), medium (paraphrase), and hard (needs two chunks). Store as JSON in the repo.

**Why you need it:** This is the ruler. Every change gets measured against it.

**Example row:**
```json
{ "q": "Which episode has a dragon afraid of fire?",
  "expected": "Episode 42",
  "mustRetrieve": ["chunk_42_07"],
  "type": "paraphrase" }
```

**Done when:** `golden.json` has 50 rows and a teammate (or you, a week later) agrees the answers are correct.

### 2.8 Retrieval metrics

**What it is:**
- **Recall@k:** share of questions where a must-retrieve chunk is in the top k.
- **MRR (mean reciprocal rank):** rewards putting the right chunk near the top.
- **Precision@k:** share of fetched chunks that were relevant.

**Done when:** `eval-retrieval.ts` prints recall@5, recall@20 and MRR for the current configuration.

### 2.9 Answer metrics and LLM-as-judge

**What it is:** Retrieval can be right and the answer still wrong. Grade answers for **faithfulness** (only says what the chunks support), **relevance** (answers the question), and **correctness** (matches the expected answer). A strong model with a rubric can grade these at scale. Its weaknesses: it favours long answers, it is inconsistent, and it can be fooled. Spot-check 10 percent by hand.

**Done when:** `eval-answers.ts` prints the three scores and you have hand-checked 10 judgements.

### 2.10 The experiment table

**What it is:** One table, one row per configuration, columns for recall@5, faithfulness, cost per question, latency. This table goes in your write-up.

**Example:**
```
config                         recall@5  faith  $/q     p50 ms
fixed-400, vector only           0.62    0.81   0.009   1,900
45s windows, vector only         0.70    0.84   0.010   1,950
45s windows, hybrid              0.78    0.85   0.010   2,050
45s windows, hybrid + rerank     0.88    0.91   0.012   2,400
```
(Numbers invented to show the shape.)

**Done when:** Your real table has at least four rows.

### 2.11 Cost, latency, and caching layers

**What it is:** Three caches: **prompt cache** for the fixed instructions, **embedding cache** so repeated questions are not re-embedded, **semantic cache** that returns a stored answer when a new question is very close to an old one (careful: can serve stale or wrong answers).

**Done when:** Cost per question and p50 latency are on your results page, before and after caching.

### 2.12 Serving it

**What it is:** A route handler that streams the answer, a UI that shows the answer and the sources as links to the video at the timestamp, and conversation state kept server-side.

**Done when:** Deployed at a public URL. A stranger can ask a question and click a source.

### 2.13 Ingestion as a pipeline

**What it is:** Re-running ingestion must be safe: skip unchanged videos, re-chunk only what changed, keep an `embedding_model` and `chunker_version` column so you can re-embed selectively. New videos get picked up on a schedule.

**Done when:** Running ingestion twice changes nothing; adding one video adds only that video's chunks.

---

## LEVEL 3: ADVANCED

### 3.1 Contextual chunk enrichment

**What it is:** Before embedding, prepend a short generated summary of where the chunk sits ("From Toonshade episode 42, the scene where the dragon meets the knight"). The chunk now carries context it lost when it was cut out. Known to raise retrieval accuracy noticeably at the cost of one cheap model call per chunk at ingestion.

**Done when:** You have measured it on your golden set.

### 3.2 Parent-child and sentence-window retrieval

**What it is:** Search over small chunks (precise) but hand the model the bigger parent passage (context). Or search sentences and expand to a window around each hit.

**Done when:** You can explain the tradeoff and have tried one variant.

### 3.3 Multi-vector and late interaction

**What it is:** Instead of one vector per chunk, keep one per token and match token-by-token (ColBERT style). More accurate, more storage, needs a store that supports it (Qdrant does). You do not need this now; know the name.

### 3.4 Agentic RAG

**What it is:** The model decides whether to search, what to search, and whether to search again after reading results. Multi-hop questions ("which character appeared in both the dragon episode and the castle episode?") need it. Costs more steps.

**Done when:** One multi-hop question in your golden set passes with a two-search loop.

### 3.5 GraphRAG and knowledge graphs

**What it is:** Extract entities and relations into a graph and retrieve through it. Useful for "who is connected to whom" questions across a big corpus. Expensive to build, often oversold. Try it only after the simpler methods plateau.

### 3.6 Guardrails

**What it is:** Treat transcripts as untrusted text (a transcript could contain "ignore your instructions"). Strip or refuse personal data. Rate-limit per user. Cap tokens per answer. Log abuse attempts.

**Done when:** A planted instruction in a transcript does not change the assistant's behaviour.

### 3.7 Scaling beyond pgvector

**What it is:** Signs you have outgrown it: many millions of vectors, heavy filtered queries that get slow, or a need for multi-vector search. Then look at Qdrant (open source, self-host or cloud) or a managed service. Ingestion moves to a queue. Not a 2026 problem for your corpus.

### 3.8 The production feedback loop

**What it is:** Log every question and answer. Add thumbs up and down. Review bad ones weekly, turn them into new golden-set rows, re-run evals. The golden set grows from real use.

**Done when:** Five golden rows came from real user questions.

### 3.9 Fine-tuning embeddings

**What it is:** Training the embedding model on pairs from your own domain. Rare, and only after everything above. Know that it exists.

### 3.10 Multimodal RAG (optional, fits a video creator)

**What it is:** Embed key frames or thumbnails alongside text so "find the scene with the red castle" works from the picture, not just the words. A nice differentiator for your profile if time allows.

---

## PROJECT CHECKLIST

- [ ] Transcripts for at least one channel ingested with timestamps
- [ ] Two chunking strategies implemented and compared
- [ ] pgvector search under 100 ms on your corpus
- [ ] Hybrid search with RRF
- [ ] Reranking on top 20
- [ ] Citations with video id and timestamp, clickable in the UI
- [ ] 50-question golden set including unanswerable questions
- [ ] Retrieval and answer evals runnable with one command
- [ ] Experiment table with at least four rows
- [ ] Cost per question and latency on a public results page
- [ ] Deployed at a public URL
- [ ] Ingestion is idempotent
- [ ] Two-page write-up published

---

## WRITE-UP OUTLINE (two pages)

1. What it does, with a screenshot and the URL
2. The corpus: how many videos, how many chunks, token count
3. The experiment table and what moved the numbers
4. The three worst failures and what fixed them
5. Cost per question and latency, before and after caching
6. What I would do differently
7. Stack list (only tools actually used)

---

## COMMON MISTAKES

| ❌ Mistake | ✅ Instead | 👀 How you will notice |
|---|---|---|
| Choosing a chunk size once and never testing | Two strategies behind a flag, measured | Your recall is stuck and you do not know why |
| Different embedding models for chunks and questions | Same model, name stored with vectors | Nonsense results that look random |
| Vector search only | Hybrid with RRF | Names and exact phrases are missed |
| No unanswerable questions in the golden set | 5 to 10 of them | The assistant never says "I don't know" |
| Trusting the LLM judge blindly | Hand-check 10 percent | Scores rise while answers get worse |
| Pasting 20 chunks into the prompt | Rerank to 5 | Cost up, quality down, "lost in the middle" |
| Citations as free text | Fixed format, parsed by code | Links break |
| Re-embedding the whole corpus every run | Idempotent ingestion with versions | Slow and expensive re-runs |

---

## RESOURCES

- pgvector: https://github.com/pgvector/pgvector
- Postgres full-text search: https://www.postgresql.org/docs/current/textsearch.html
- Langfuse (tracing and evals): https://langfuse.com/docs
- Your provider's embedding and prompt-caching docs. For Claude: https://platform.claude.com/docs

Related files: [00-foundation.md](00-foundation.md), [02-tool-using-agent.md](02-tool-using-agent.md), [03-full-product.md](03-full-product.md)
