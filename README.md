# My Learnings

Visual, active-recall study notes hosted on GitHub Pages: <https://vikasswork21.github.io/my-learnings/>

This repository is designed so any contributor or coding agent can read this `README.md` and immediately understand what has been built, the exact tone and structure of every note, how the interactive spaced-repetition system works, and how to add or update days.

---

## Roadmap & Schedule

- **Course / Roadmap:** [100 Days of AI Engineering by CampusX](https://ai-engineer-roadmap-2026.vercel.app/100-days/)
- **Schedule:** **Mon 21 Dec 2026** (Day 1) to **Tue 30 Mar 2027** (Day 100)
- **Weekday cadence (~2 hours):** 45 min core AI note + 5 min break + 30 min DSA practice slot + 5 min break + 20 min spaced-repetition card review + 15 min hands-on coding question / spoken recall.
- **Weekend cadence (Projects & Recaps):**
  - *Recap + Project Start* (originally Sat, shifted with the Dec 21 start): mixed quiz and flip cards from the week's notes, plus starting a portfolio project.
  - *Project Ship + Week Review*: finishing/shipping the project, 3-line review, next-week preview, plus **Weekly Interview Prep** (5 real-world AI Engineer technical Q&As on that week's topics + **1 Weekly HR Question** with a STAR/60-second model outline).
  - *Month-end recap* (`recap-month-1/`): mixed quiz and flip cards pulled dynamically from all notes in that month.

### Recent Architecture Upgrades
- **Day 2–100 Midnight Lock & Live Countdown (`assets/app.js`, `assets/style.css`):** Day 1 (`2026-12-21`) is always unlocked. Days 2–100 unlock automatically at **12:00 AM** on each day's scheduled `data-date`. Locked days display a `🔒` icon and a live countdown timer on `100-days-of-ai-engineering/index.html`, block direct URL access with a lock card + timer, and disable the `Next: Day N+1 →` bottom link until unlocked.
- **Last-Minute Notes & Master DSA Patterns Hub (`notes/index.html`):** Single-page revision hub linked from the home page and track index, featuring:
  - **Master DSA Patterns (17 Pattern Families):** Trigger rules, Python templates, Big-O complexity, common traps, and linked days.
  - **AI Engineering Last-Minute Bullet Notes (Days 1–100):** Color-coded bullet takeaways grouped by week with live tab and keyword search.
- **Pattern-First DSA & SVG Animations (Days 1–100):** Every day's coding section now includes `.tuf-meta` pattern/difficulty/complexity pills, medium-depth Python internals (`dict`, `deque`, `heapq`, Timsort, DP, BFS/DFS), `.tuf-ex` example walkthroughs, `.box.ana` pattern intuition, `.tuf-app.brute` → `.tuf-app.opt` progressive solutions, `.box.warn` beginner traps, and `.svg-flow` / `.svg-pulse` animated diagrams.

---

## Tone & Writing Style

Every note follows a consistent voice tailored for a visual learner who forgets reread material within a week and learns best through pictures, relatable analogies, and active recall:

1. **Plain words first, technical term second.** Explain what something *does* in everyday language before naming the jargon. Keep sentences short, calm, and direct.
2. **Silent memory science.** Never lecture the reader about memory techniques (e.g., do not explain *why* a memory palace or spacing works inside the note). Apply the techniques directly so the learner gets the result without meta-commentary.
3. **Everyday Hyderabad-grounded analogies.** Ground abstract AI concepts in familiar scenes—chai stalls, biryani, auto meters, metro rides, traffic—and always state the explicit mapping (what each part of the analogy represents).
4. **Active recall, never essay prompts.** Revision is always multiple-choice quizzes and "Got it / Missed" flip cards—never open-ended "write everything you remember" boxes.
5. **Computed numbers, never guessed.** Any token count, latency, cost, softmax probability, or validation example uses real, computed numbers (and illustrative demos are labeled as illustrative).
6. **Consistent formatting & typography.** Use typographic quotes (`“ ”`) and apostrophes (`’`) in visible prose, straight quotes inside code/JSON attributes, and HTML-escaped `<`, `>`, `&` in displayed code blocks.
7. **Color Coding, Highlighting & Boldness (Visual Scannability):**
   - **5 fixed color roles across every page:**
     - **Purple** (`box def`): Definition & Pythonic DSA Primer
     - **Yellow** (`box key`): Key idea / Top 3 recap / Acronym / Coding task
     - **Green** (`box ana`): Analogy / Memory palace
     - **Blue** (`box why`): Why? flip cards / Warm-up / Production insight
     - **Red** (`box warn`): Pitfalls & common failure modes
   - **`<mark>` highlights:** Use 3–7 `<mark>` spans per page (especially in **The gist** and **Why?** cards) to make the 2–3 core words pop in yellow (`--key`, bolded) so the eye catches the main idea on a quick scan.
   - **`<b>` bolding:** Bold the lead-in phrase of every list item, definition term, analogy title, why-question, and solution step (40–65 `<b>` tags per day) so the reader can skim the bold structure before reading details.

---

## Anatomy of a Day Page & Memory Tricks

Every weekday note is built from `skills/kwik-brain/assets/template-day.html` inside a centered `760px` layout with spec-driven SVG diagrams (`assets/visuals.js`, scaled to text size, max `~483px` wide, automatically supporting dark and light themes) and follows this exact order:

1. **Header:** Tag line (`AI Engineer Prep · Day N of 100 · <Day Date>`), `<h1>` topic title, one-line muted context (unit number + DSA topic), and the 5-color legend.
2. **Top 3 to remember** (`.box.key.recap`): 3 standalone takeaways (repeated at the end for primacy and recency).
3. **Revise earlier days + Warm-up:** `assets/app.js` auto-inserts up to 8 due Leitner cards from previous days after the first `.recap`, followed by a 5-minute warm-up prompt ("close everything, redraw yesterday's picture and recite yesterday's acronym before peeking").
4. **The gist:** One highlighted sentence + a two-column *Capture / Create* table so the learner translates the idea into their own words.
5. **The picture to remember:** Inline animated SVG (`svg[data-steps]`) with 5–6 step boxes, enhanced by `assets/visuals.js` (`flow`, `cmp`, `chips`, `bars`, `seg`, `lanes`, `patches`, `tbars`).
6. **Analogies:** 1–2 `.box.ana` blocks from everyday Hyderabad life with explicit concept mappings.
7. **Definitions:** Grid of up to 6 `.box.def` cards in plain words.
8. **Official Code Snippet (`<pre><code>`):** Every topic includes a short, clean Python snippet using the **latest stable official SDK syntax** (e.g., `langchain.chat_models.init_chat_model`, `tiktoken.encoding_for_model`, `pydantic.BaseModel`, `langchain_core.tools.@tool`, etc.—never deprecated legacy wrappers) so you can remember the exact syntax at a glance.
8. **Live interactive demo** (when numeric/behavioral): Sliders, buttons, or simulators that award XP via `ML.award(...)`.
9. **The "why?" ladder:** 4–5 `.box.why` flip cards inside `div[data-flash]` (turned into Leitner cards `dN:f0`–`dN:f4`), followed by one `.box.warn` pitfall summary.
10. **Interactive Mind Map (`visuals.js` `mindmap`):** Injected before Memory hooks; connects the day's concepts (and prior days where helpful) into a 4-branch hub with **drag-to-pan, zoom in/out/reset, scroll-wheel zoom, and click-to-focus branches** (+3 XP on first explore).
11. **Memory hooks:** A silly-sentence acronym (`.box.key`) + a 4–5 stop Memory Palace (`data-palace` with `data-e` emojis).
12. **Try-it task (~15 min):** Hands-on experiment with a fill-in results table.
13. **Pythonic DSA Primer, Animated Pattern & Coding Question:**
    - Right before the task: a beginner-friendly **DSA Primer** (`.box.def`) explaining **what the data structure is from scratch** (e.g., Graph adjacency lists, Binary Trees, `deque` FIFO queues, LIFO Stacks, Two Pointers, Sliding Windows), Python-only creation/operations & time complexities, and **interview trigger clues**—followed by an animated `svg[data-steps]` pattern visual.
    - Task specification, worked example, in-browser runnable Python editor (`div[data-run]` powered by Pyodide) with starter stubs and `assert` tests, collapsed hint, and collapsed solution with code on top, numbered explanation, an **animated `svg[data-steps]` step-by-step iteration trace** below, and a real-world note. (Project days keep the same primer + trace for the project's core Python function alongside `ul[data-todo]`.)
14. **Quick quiz:** Exactly 4 multiple-choice questions (`div.quiz[data-q]`, Leitner cards `dN:q0`–`dN:q3`) with one-line explanations.
15. **Outcome check & Teach it:** Spoken 30-second check with a collapsed model answer, plus `div[data-teach]`.
16. **Revision tracker, Conclusion Visual & Closing:** `div[data-rev]` (+1, +3, +7, +21 day checkboxes), closing Top 3 recap, **Conclusion Visual (`visuals.js` `summary`)** at the bottom of the page summarizing the day in a 2×2 SVG card, "Tomorrow (Day N+1)" preview line, and bottom navigation.

### Replication Blueprint for Agents
If another agent is asked to generate a new day (even for a different topic or difficulty level):
- **Keep the exact 16-part skeleton and HTML `data-*` attributes** (`data-day`, `data-date`, `data-steps`, `data-flash`, `data-palace`, `data-run`, `data-q`, `data-teach`, `data-rev`).
- **Keep the 5-color roles and tone rules** above—only the domain content and examples change.
- **Do not duplicate diagrams** in `assets/visuals.js`: add `main:1` (`flow`/`stack`/`lanes`), 2–3 topic-specific diagrams (`cmp`/`bars`/`chips`/`seg`), one interactive `mindmap` (placed before Memory hooks, connecting prior days when relevant), and one `summary` conclusion card (placed at the bottom on the final `h2` prefix).

---

## Implemented Topics (Days 1–100 + Review & Monthly Recaps)

Currently **100 of 100** days are implemented, along with the daily review queue and Month 1–4 recaps:

| Day | Date | Folder | Unit / Module | Topic & Implemented Content | Visuals (`visuals.js`) | Practice / Project |
|---|---|---|---|---|---|---|
| **Day 001** | Mon 21 Dec 2026 | `100-days-of-ai-engineering/day-001-what-an-llm-does/` | Unit 1.1 | **What an LLM Does** — next-token prediction, probability distribution over vocabulary, context-window loop | `flow` (×2), `chips`, `cmp`, `mindmap`, `summary` | Coding question (next-token / probability exercise) |
| **Day 002** | Tue 22 Dec 2026 | `100-days-of-ai-engineering/day-002-tokens-context-cost-latency/` | Unit 1.2 | **Tokens, Context Window, Cost and Latency** — tokenization, token budgets, pricing math, TTFT vs throughput | `stack`, `chips`, `seg` (×2), `bars`, `mindmap`, `summary` | DSA: arrays, traversal, prefix sums |
| **Day 003** | Wed 23 Dec 2026 | `100-days-of-ai-engineering/day-003-multimodal-and-attention/` | Unit 1.3 | **Multimodal Models and Attention (Q, K, V)** — patch grids/tokens across text, images, and audio; Query/Key/Value attention | `flow` (×2), `lanes`, `patches`, `mindmap`, `summary` | DSA: strings (reverse, palindrome, anagram) |
| **Day 004** | Thu 24 Dec 2026 | `100-days-of-ai-engineering/day-004-controlling-output/` | Unit 1.4 | **Controlling Output: Temperature, Top-k, Top-p and Reasoning Models** — interactive softmax/temperature demo, sampling filters, test-time compute | `flow`, `tbars`, `bars`, `cmp`, `mindmap`, `summary` | DSA: hash maps (`Counter`: frequency, group anagrams) |
| **Day 005** | Fri 25 Dec 2026 | `100-days-of-ai-engineering/day-005-project-llm-playground/` | Week 1 Project | **Week 1 Recap + Project: LLM Playground** — mixed recap quiz/cards from Days 1–4 + starting a token counter & cost calculator | `flow` (×2), `mindmap`, `summary` | Portfolio Project 0 (Part 1) |
| **Day 006** | Sat 26 Dec 2026 | `100-days-of-ai-engineering/day-006-ship-the-playground/` | Week 1 Project | **Project Day 2: Ship the Playground** — add small API, polish README, push & pin, Week 1 review, Week 2 preview | `lanes`, `flow`, `mindmap`, `summary` | Portfolio Project 0 (Part 2) |
| **Day 007** | Sun 27 Dec 2026 | `100-days-of-ai-engineering/day-007-week1-revision-playground-polish/` | Week 1 Sunday | **Week 1 Revision + Playground Polish &amp; GitHub Setup** — active recall of Days 1–6, README &amp; screenshot polish, GitHub profile/topics/pin, `.gitignore` + `.env.example` safety before Week 2 | `flow`, `lanes`, `mindmap`, `summary` | Portfolio Polish + DSA: LC #217 Contains Duplicate |
| **Day 008** | Mon 28 Dec 2026 | `100-days-of-ai-engineering/day-008-where-llms-fail/` | Unit 1.5 | **Where LLMs Fail: Hallucination and a Failure Test Set** — why models fabricate confidently, building adversarial failure test sets | `flow` (×2), `cmp`, `chips`, `bars`, `mindmap`, `summary` | DSA: hash sets (duplicates, intersection) |
| **Day 009** | Tue 29 Dec 2026 | `100-days-of-ai-engineering/day-009-choosing-a-model/` | Unit 1.6 | **Choosing a Model, and How Pre-training, SFT and RLHF Shape It** — base model vs instruction-tuned vs preference-aligned; eval-driven model selection | `flow` (×2), `lanes`, `chips`, `bars`, `mindmap`, `summary` | DSA: two pointers (sorted two-sum) |
| **Day 010** | Wed 30 Dec 2026 | `100-days-of-ai-engineering/day-010-llm-api-basics/` | Unit 2.1 | **LLM API Basics: Messages, Roles and the SDK** — stateless message lists (`system`/`user`/`assistant`), usage metadata, why models "remember" only what you send | `flow`, `lanes`, `bars`, `cmp`, `seg`, `mindmap`, `summary` | DSA: two pointers 2 (remove duplicates, container) |
| **Day 011** | Thu 31 Dec 2026 | `100-days-of-ai-engineering/day-011-structured-output/` | Unit 2.4 | **Structured Output with Pydantic** — schema definition, interactive receipt validation demo, handling malformed model output | `flow`, `cmp`, `chips`, `seg`, `mindmap`, `summary` | DSA: sliding window (fixed), max sum of `k` |
| **Day 012** | Fri 1 Jan 2027 | `100-days-of-ai-engineering/day-012-tool-calling-by-hand/` | Unit 2.5 | **Tool Calling by Hand** — request-act-return loop: model emits tool call, host code executes it, result goes back as a message | `flow`, `lanes`, `chips`, `cmp`, `seg`, `mindmap`, `summary` | DSA: sliding window (variable), longest unique substring |
| **Day 013** | Sat 2 Jan 2027 | `100-days-of-ai-engineering/day-013-project-structured-extraction/` | Week 2 Project | **Week 2 Recap + Project 1: Structured Extraction** — mixed recap of Days 8–12 + building a messy-receipt-to-checked-JSON extractor | `flow` (×2), `seg`, `cmp`, `mindmap`, `summary` | Portfolio Project 1 (Part 1) |
| **Day 014** | Sun 3 Jan 2027 | `100-days-of-ai-engineering/day-014-measure-and-ship-v01/` | Week 2 Project | **Project 1 Day 2: Measure and Ship v0.1** — evaluate on 10 messy receipts, fix top failure, add CLI, ship v0.1, Week 3 preview | `flow`, `seg`, `bars`, `cmp`, `mindmap`, `summary` | Portfolio Project 1 (Part 2) |
| **Day 015** | Mon 4 Jan 2027 | `100-days-of-ai-engineering/day-015-streaming-async-retries/` | Units 2.3, 2.7, 2.8 | **Streaming, Async, Retries and 429s** — SSE/streaming UX, retryable vs non-retryable errors, exponential backoff, concurrency caps | `flow`, `lanes`, `cmp`, `bars` (×2), `mindmap`, `summary` | DSA: stack (valid parentheses) |
| **Day 016** | Tue 5 Jan 2027 | `100-days-of-ai-engineering/day-016-prompt-templates-four-pillars/` | Unit 3.1 | **Prompt Templates: The 4 Pillars and Delimiters** — opening Module 3 (Prompt Engineering): role/task/context/format, delimiter isolation, template rendering | `flow`, `cmp`, `chips`, `lanes`, `mindmap`, `summary` | DSA: stack 2 (min stack, next greater element) |
| **Day 017** | Wed 6 Jan 2027 | `100-days-of-ai-engineering/day-017-zero-shot-few-shot-cot/` | Unit 3.2 | **Zero-Shot, Few-Shot and Chain-of-Thought Prompting** — prompting escalation ladder, balanced shots, CoT scratchpad, token-cost vs. accuracy trade-offs | `flow`, `cmp`, `bars`, `mindmap`, `summary` | DSA: queue, `deque` and BFS prep |
| **Day 018** | Thu 7 Jan 2027 | `100-days-of-ai-engineering/day-018-system-prompts-and-debugging/` | Unit 3.3 | **System Prompts, Personas and Prompt Debugging** — standing rules, concrete constraints vs. fluff personas, `UNKNOWN` fallback, one-line regression debugging | `flow`, `cmp`, `mindmap`, `summary` | DSA: BFS & shortest path (`deque`) |
| **Day 019** | Fri 8 Jan 2027 | `100-days-of-ai-engineering/day-019-prompt-injection-and-guardrails/` | Unit 3.4 | **Prompt Injection, Guardrails and Eval Regression** — direct vs. indirect injection, layered guardrails, least-privilege tools, false-positive evals | `flow`, `lanes`, `mindmap`, `summary` | DSA: binary trees & post-order DFS |
| **Day 020** | Sat 9 Jan 2027 | `100-days-of-ai-engineering/day-020-project-prompt-eval-runner/` | Week 3 Project | **Week 3 Recap + Project 2: Prompt Eval & Guardrail Runner** — mixed recap of Days 15–19 + building a template, guardrail, and normal/attack eval runner | `flow` (×2), `mindmap`, `summary` | Portfolio Project 2 (Part 1) |
| **Day 021** | Sun 10 Jan 2027 | `100-days-of-ai-engineering/day-021-ship-prompt-eval-runner/` | Week 3 Project | **Project 2 Day 2: Ship the Prompt Eval Runner** — A/B variant comparison, regression gate, CLI + README baseline table, Week 3 review & Week 4 preview | `flow`, `bars`, `mindmap`, `summary` | Portfolio Project 2 (Part 2) |
| **Day 022** | Mon 11 Jan 2027 | `100-days-of-ai-engineering/day-022-embeddings-and-vector-similarity/` | Unit 4.1 | **Embeddings and Vector Similarity** — semantic vector space, cosine similarity vs. dot product/L2, bi-encoders, consistent embedding models | `flow`, `cmp`, `mindmap`, `summary` | DSA: binary search (lower bound) |
| **Day 023** | Tue 12 Jan 2027 | `100-days-of-ai-engineering/day-023-chunking-and-metadata-filtering/` | Unit 4.2 | **Chunking Strategies and Metadata Filtering** — recursive splitting, 10–15% overlap, multi-tenant pre-filtering, citation metadata | `flow`, `cmp`, `mindmap`, `summary` | DSA: binary search on answer (`min_chunk_cap`) |
| **Day 024** | Wed 13 Jan 2027 | `100-days-of-ai-engineering/day-024-vector-dbs-and-hybrid-search/` | Unit 4.3 | **Vector Databases and Hybrid Search (BM25 + Dense)** — HNSW ANN indexes, dense + sparse BM25, Reciprocal Rank Fusion (RRF), `pgvector` vs. vector DBs | `flow`, `lanes`, `mindmap`, `summary` | DSA: heaps (`heapq` top-K RRF) |
| **Day 025** | Thu 14 Jan 2027 | `100-days-of-ai-engineering/day-025-rag-retrieve-rerank-cite/` | Unit 4.4 | **The RAG Pipeline: Retrieve, Rerank, Cite, Answer** — query rewriting, bi-encoder top-30 → cross-encoder top-5, XML grounding, citation verification | `flow`, `cmp`, `mindmap`, `summary` | DSA: K-way merge (`heapq`) |
| **Day 026** | Fri 15 Jan 2027 | `100-days-of-ai-engineering/day-026-evaluating-rag/` | Unit 4.5 | **Evaluating RAG: Faithfulness and Context Recall** — RAG Triad (Context Recall/Precision, Faithfulness, Answer Relevance), claim-level LLM-as-a-judge | `flow`, `lanes`, `mindmap`, `summary` | DSA: merging overlapping intervals |
| **Day 027** | Sat 16 Jan 2027 | `100-days-of-ai-engineering/day-027-project-rag-assistant/` | Week 4 Project | **Week 4 Recap + Project 3: Production RAG Q&amp;A Assistant** — mixed recap of Days 22–26 + modular ingest/retrieve/answer pipeline with citations | `flow` (×2), `mindmap`, `summary` | Portfolio Project 3 (Part 1) + inverted index |
| **Day 028** | Sun 17 Jan 2027 | `100-days-of-ai-engineering/day-028-ship-rag-assistant/` | Week 4 Project | **Project 3 Day 2: Ship the RAG Assistant** — 15-case RAG Triad evals, tenant-safe LRU cache, FastAPI `POST /ask`, Week 4 Interview + HR Prep | `flow`, `bars`, `mindmap`, `summary` | Portfolio Project 3 (Part 2) + `OrderedDict` LRU cache |
| **Day 029** | Mon 18 Jan 2027 | `100-days-of-ai-engineering/day-029-agents-and-react-loop/` | Unit 5.1 | **AI Agents: The ReAct Loop and `create_agent`** — workflow vs. agent, Reason → Act → Observe loop, `recursion_limit`, LangChain v1 `create_agent` | `flow`, `cmp`, `mindmap`, `summary` | DSA: directed graph cycle detection (3-color DFS) |
| **Day 030** | Tue 19 Jan 2027 | `100-days-of-ai-engineering/day-030-langgraph-state-and-memory/` | Unit 5.2 | **LangGraph `StateGraph`, Memory and Checkpointing** — `TypedDict` state, `add_messages` reducers, `thread_id`, `InMemorySaver` vs. `PostgresSaver` | `flow`, `lanes`, `mindmap`, `summary` | DSA: topological sort (Kahn’s BFS) |
| **Day 031** | Wed 20 Jan 2027 | `100-days-of-ai-engineering/day-031-hitl-and-error-recovery/` | Unit 5.3 | **Multi-Step Tool Agents, HITL and Error Recovery** — `interrupt()` + `Command(resume=...)` gates, recoverable tool errors, idempotency keys | `flow`, `cmp`, `mindmap`, `summary` | DSA: connected components (graph BFS/DFS) |
| **Day 032** | Thu 21 Jan 2027 | `100-days-of-ai-engineering/day-032-multi-agent-patterns/` | Unit 5.4 | **Multi-Agent Patterns: Supervisor, Subagents and Handoffs** — tool bloat, Supervisor vs. Handoffs, context isolation, global hop caps | `flow`, `cmp`, `mindmap`, `summary` | DSA: Dijkstra’s weighted shortest path (`heapq`) |
| **Day 033** | Fri 22 Jan 2027 | `100-days-of-ai-engineering/day-033-evaluating-agents/` | Unit 5.5 | **Evaluating Agents: Trajectory, Tool Accuracy and Cost** — Outcome + Trajectory (`strict`/`in_order`/`superset`) + Efficiency evals, mocked CI tools | `flow`, `lanes`, `mindmap`, `summary` | DSA: 2D DP Longest Common Subsequence (`lcs_length`) |
| **Day 034** | Sat 23 Jan 2027 | `100-days-of-ai-engineering/day-034-project-support-agent/` | Week 5 Project | **Week 5 Recap + Project 4: Stateful Multi-Tool Support Agent** — mixed recap of Days 29–33 + checkpointed agent with read tools & HITL refund gate | `flow` (×2), `mindmap`, `summary` | Portfolio Project 4 (Part 1) + 1D DP (`max_non_adjacent`) |
| **Day 035** | Sun 24 Jan 2027 | `100-days-of-ai-engineering/day-035-ship-support-agent/` | Week 5 Project | **Project 4 Day 2: Ship the Support Agent** — FastAPI `/chat` + auth-checked `/approve`, trajectory evals, Week 5 Interview + HR Prep | `flow`, `bars`, `mindmap`, `summary` | Portfolio Project 4 (Part 2) + 0/1 Knapsack DP |
| **Day 036** | Mon 25 Jan 2027 | `100-days-of-ai-engineering/day-036-mcp-tools-resources-prompts/` | Unit 6.1 | **Model Context Protocol (MCP): Tools, Resources and Prompts** — N×M → open JSON-RPC standard, `FastMCP`, `stdio` vs. Streamable HTTP | `flow`, `lanes`, `mindmap`, `summary` | DSA: Trie (Prefix Tree `ToolTrie`) |
| **Day 037** | Tue 26 Jan 2027 | `100-days-of-ai-engineering/day-037-observability-tracing-latency/` | Unit 6.2 | **Observability, Tracing and Latency Budgets** — OpenTelemetry traces & spans, p95 tail latency, per-span budgets, PII scrubbing | `flow`, `seg`, `mindmap`, `summary` | DSA: monotonic deque (sliding window max) |
| **Day 038** | Wed 27 Jan 2027 | `100-days-of-ai-engineering/day-038-caching-and-model-routing/` | Unit 6.3 | **Prompt Caching, Semantic Caching and Model Routing** — static-prefix KV caching, ≥0.95 semantic cache, mini vs. frontier routing | `flow`, `cmp`, `mindmap`, `summary` | DSA: prefix sums + binary search (`pick_bucket`) |
| **Day 039** | Thu 28 Jan 2027 | `100-days-of-ai-engineering/day-039-gateways-fallbacks-circuit-breakers/` | Unit 6.4 | **LLM Gateways, Fallbacks, Circuit Breakers and Load Testing** — `CLOSED → OPEN → HALF-OPEN` breaker, `with_fallbacks`, per-tenant rate limits | `flow`, `lanes`, `mindmap`, `summary` | DSA: sliding-window rate limiter (`deque`) |
| **Day 040** | Fri 29 Jan 2027 | `100-days-of-ai-engineering/day-040-deploying-docker-sse-ci/` | Unit 6.5 | **Deploying AI Services: Docker, Streaming SSE and CI Eval Gates** — `StreamingResponse` (`X-Accel-Buffering: no`), slim non-root Docker, `/healthz`, CI gates | `flow`, `cmp`, `mindmap`, `summary` | DSA: FIFO queue using two stacks (`run_queue_ops`) |
| **Day 041** | Sat 30 Jan 2027 | `100-days-of-ai-engineering/day-041-project-mcp-gateway/` | Week 6 Project | **Week 6 Recap + Project 5: MCP Server + Observable Gateway** — mixed recap of Days 36–40 + `FastMCP` (`stderr`) + resilient FastAPI gateway | `flow` (×2), `mindmap`, `summary` | Portfolio Project 5 (Part 1) + Union-Find DSU |
| **Day 042** | Sun 31 Jan 2027 | `100-days-of-ai-engineering/day-042-ship-mcp-gateway/` | Week 6 Project | **Project 5 Day 2: Ship MCP Gateway + Week 6 Interview Prep** — multi-stage Docker, `/healthz`, TTFT/p95 load test + 5 Technical Q&As + 1 HR STAR story | `flow` (×2), `cmp`, `bars`, `mindmap`, `summary` | Portfolio Project 5 (Part 2) + Sweep-Line (`max_concurrent`) |
| **Day 043** | Mon 1 Feb 2027 | `100-days-of-ai-engineering/day-043-finetune-vs-rag-distillation/` | Week 7 · Fine-Tuning | **Fine-Tuning vs. Prompting vs. RAG & Distillation** — adaptation ladder, behavior vs knowledge, teacher-student synthetic traces | `flow` (×2), `cmp`, `mindmap`, `summary` | Backtracking Subsets (`all_feature_sets`) |
| **Day 044** | Tue 2 Feb 2027 | `100-days-of-ai-engineering/day-044-lora-qlora-peft/` | Week 7 · Fine-Tuning | **LoRA, QLoRA & PEFT** — low-rank `W0 + (α/r)BA`, 4-bit NF4, target modules, `peft.LoraConfig` + `SFTTrainer` | `flow` (×2), `cmp`, `mindmap`, `summary` | 2D Matrix Low-Rank Update (`merge_lora`) |
| **Day 045** | Wed 3 Feb 2027 | `100-days-of-ai-engineering/day-045-data-curation-and-dpo/` | Week 7 · Fine-Tuning | **Dataset Curation, Decontamination & DPO Alignment** — MinHash deduplication, n-gram eval decontamination, `DPOTrainer` `(prompt, chosen, rejected)` | `flow` (×2), `cmp`, `mindmap`, `summary` | Greedy Interval Scheduling (`max_jobs`) |
| **Day 046** | Thu 4 Feb 2027 | `100-days-of-ai-engineering/day-046-vllm-quantization-serving/` | Week 7 · Fine-Tuning | **Open-Weights Serving: vLLM, Quantization & Continuous Batching** — memory-bound decode, PagedAttention blocks, AWQ/FP8, `vllm.LLM` | `flow` (×2), `cmp`, `mindmap`, `summary` | KV Cache Page-Table Allocator (`simulate_kv_pages`) |
| **Day 047** | Fri 5 Feb 2027 | `100-days-of-ai-engineering/day-047-multimodal-voice-realtime/` | Week 7 · Multimodal | **Multimodal, Voice & Realtime Streaming Architectures** — cascaded vs native audio, VAD, barge-in, WebRTC vs WebSockets, `google-genai` Live | `flow` (×2), `cmp`, `mindmap`, `summary` | Run-Length Encoding (`encode_runs`) |
| **Day 048** | Sat 6 Feb 2027 | `100-days-of-ai-engineering/day-048-project-finetuned-model/` | Week 7 Project | **Week 7 Recap + Project 6: Fine-Tuned & Quantized Domain Model** — mixed recap of Days 43–47 + curate/decontaminate + QLoRA SFT/DPO + `merge_and_unload()` | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 6 (Part 1) + Top-K Frequent Tokens (`top_k_tokens`) |
| **Day 049** | Sun 7 Feb 2027 | `100-days-of-ai-engineering/day-049-ship-finetuned-model/` | Week 7 Project | **Project 6 Day 2: Ship Tuned Model + Week 7 Interview Prep** — 4-bit AWQ/GGUF, vLLM `/v1` benchmark, Model Card + 5 Technical Q&As + 1 HR STAR story | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 6 (Part 2) + Binary Search on Answer (`min_rate`) |
| **Day 050** | Mon 8 Feb 2027 | `100-days-of-ai-engineering/day-050-scaling-multiregion-dr/` | Week 8 · Production | **Production Architecture: Scaling, Multi-Region & Disaster Recovery** — stateless ingress, bounded queues + `429`, GPU autoscaling, RTO/RPO drills | `flow` (×2), `cmp`, `mindmap`, `summary` | Consistent Hashing Ring (`route_keys`) |
| **Day 051** | Tue 9 Feb 2027 | `100-days-of-ai-engineering/day-051-ai-security-redteam-pii/` | Week 8 · Security | **AI Security, Red Teaming, PII & Compliance** — OWASP LLM Top 10, Presidio DLP/PII scrub, least-privilege ACLs, automated red teaming, audit logs | `flow` (×2), `cmp`, `mindmap`, `summary` | Prefix Trie Scanner (`find_flagged_words`) |
| **Day 052** | Wed 10 Feb 2027 | `100-days-of-ai-engineering/day-052-data-feedback-flywheels/` | Week 8 · Flywheel | **Data & Feedback Flywheels: Online Evals, Active Learning & Drift** — implicit vs explicit signals, async 5% online judge, active learning, LangSmith feedback | `flow` (×2), `cmp`, `mindmap`, `summary` | Reservoir Sampling (`reservoir_sample`) |
| **Day 053** | Thu 11 Feb 2027 | `100-days-of-ai-engineering/day-053-ai-economics-build-vs-buy/` | Week 8 · Economics | **AI Engineering Economics: Unit Economics, Build vs. Buy & ROI** — cost per resolved outcome, output/reasoning multipliers, API vs GPU TCO | `flow` (×2), `cmp`, `mindmap`, `summary` | 0/1 Knapsack DP (`max_roi`) |
| **Day 054** | Fri 12 Feb 2027 | `100-days-of-ai-engineering/day-054-ai-system-design-interview/` | Week 8 · System Design | **End-to-End AI System Design Interview Mastery** — 45-min CMADF clock, QPS/RAM/\$ envelope math, architecture map, 2 deep dives & trade-offs | `flow` (×2), `cmp`, `mindmap`, `summary` | O(1) LRU Cache (`simulate_lru`) |
| **Day 055** | Sat 13 Feb 2027 | `100-days-of-ai-engineering/day-055-project-production-capstone/` | Week 8 Project | **Week 8 Recap + Project 7: Production-Hardened Capstone Architecture** — mixed recap of Days 50–54 + DLP, `429` backpressure, failover, cost ledger, `/feedback` | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 7 (Part 1) + Kahn’s Topological Sort (`execution_order`) |
| **Day 056** | Sun 14 Feb 2027 | `100-days-of-ai-engineering/day-056-ship-production-capstone/` | Week 8 Project | **Project 7 Day 2: Ship Capstone + Week 8 Interview Prep** — chaos failover drill, red-team ASR, unit-cost table, `v1.0` + 5 Technical Q&As + 1 HR STAR story | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 7 (Part 2) + Dijkstra’s Shortest Path (`min_latency_path`) |
| **Day 057** | Mon 15 Feb 2027 | `100-days-of-ai-engineering/day-057-reading-implementing-papers/` | Week 9 · Research | **Reading & Implementing AI Research Papers** — 3-pass reading method, `(B, T, D)` shape contracts, minimal PyTorch `LoRALinear`, 1-batch overfit + ablations | `flow` (×2), `cmp`, `mindmap`, `summary` | Edit Distance DP (`edit_distance`) |
| **Day 058** | Tue 16 Feb 2027 | `100-days-of-ai-engineering/day-058-speculative-decoding-kv-compression/` | Week 9 · Inference | **Speculative Decoding, KV Compression & Inference Frontier** — prefill vs decode, draft + parallel verify, GQA, FlashAttention SRAM tiling | `flow` (×2), `cmp`, `mindmap`, `summary` | Longest Increasing Subsequence (`lis_length`) |
| **Day 059** | Wed 17 Feb 2027 | `100-days-of-ai-engineering/day-059-context-engineering-memory-compaction/` | Week 9 · Agents | **Context Engineering, Long-Horizon Memory & Compaction** — fighting context rot, tool-output offloading, rolling compaction, Semantic/Episodic/Procedural memory | `flow` (×2), `cmp`, `mindmap`, `summary` | Merge Intervals (`merge_intervals`) |
| **Day 060** | Thu 18 Feb 2027 | `100-days-of-ai-engineering/day-060-open-source-ai-contributions/` | Week 9 · OSS | **Open-Source AI Contributions: Reading Codebases, PRs & Issue Triage** — top-down `tests/` navigation, 15-line MREs, failing-then-passing regression tests, surgical PRs | `flow` (×2), `cmp`, `mindmap`, `summary` | Word Break DP (`can_segment`) |
| **Day 061** | Fri 19 Feb 2027 | `100-days-of-ai-engineering/day-061-portfolio-polish-case-studies/` | Week 9 · Portfolio | **Portfolio Polish: Architecture Diagrams, Demo Videos & Case Studies** — 60s demos, Mermaid diagrams-as-code, before/after eval tables, pinned flagship repos | `flow` (×2), `cmp`, `mindmap`, `summary` | Sliding Window Maximum (`max_sliding_window`) |
| **Day 062** | Sat 20 Feb 2027 | `100-days-of-ai-engineering/day-062-project-paper-graphrag/` | Week 9 Project | **Week 9 Recap + Project 8: Paper Reproduction & GraphRAG Prototype** — mixed recap of Days 57–61 + PyTorch `my_sdpa` (`allclose`) + NetworkX 2-hop GraphRAG | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 8 (Part 1) + 3-Color DFS Cycle (`has_cycle`) |
| **Day 063** | Sun 21 Feb 2027 | `100-days-of-ai-engineering/day-063-ship-paper-graphrag/` | Week 9 Project | **Project 8 Day 2: Ship Paper + GraphRAG & Week 9 Interview Prep** — multi-hop eval delta, subgraph path export, 60s demo + 5 Technical Q&As + 1 HR STAR story | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 8 (Part 2) + Grid Flood-Fill (`count_islands`) |
| **Day 064** | Mon 22 Feb 2027 | `100-days-of-ai-engineering/day-064-knowledge-graphs-graphrag/` | Week 10 · GraphRAG | **Knowledge Graphs & GraphRAG Architectures** — entity resolution, Local 2-hop vs Global Leiden summaries, Neo4j parameterized Cypher, edge provenance | `flow` (×2), `cmp`, `mindmap`, `summary` | BFS Shortest Path (`shortest_hops`) |
| **Day 065** | Tue 23 Feb 2027 | `100-days-of-ai-engineering/day-065-a2a-protocol-multi-agent-interop/` | Week 10 · A2A | **Agent-to-Agent (A2A) Protocol & Multi-Agent Interop** — `/.well-known/agent.json`, async Task lifecycle, opaque boundaries, MCP vs A2A | `flow` (×2), `cmp`, `mindmap`, `summary` | Clone Cyclic Graph (`clone_graph`) |
| **Day 066** | Wed 24 Feb 2027 | `100-days-of-ai-engineering/day-066-reasoning-models-grpo-test-time/` | Week 10 · Reasoning | **Reasoning Models, Test-Time Compute & GRPO** — RLVR verifiable rewards, critic-free group advantage, `trl.GRPOTrainer`, thinking budgets | `flow` (×2), `cmp`, `mindmap`, `summary` | Evaluate RPN Stack (`eval_rpn`) |
| **Day 067** | Thu 25 Feb 2027 | `100-days-of-ai-engineering/day-067-browser-computer-use-agents/` | Week 10 · Browser | **Autonomous Browser & Computer-Use Agents** — Accessibility Tree + Set-of-Mark grounding, Playwright sandbox, domain allowlist, HITL | `flow` (×2), `cmp`, `mindmap`, `summary` | Valid Parentheses Stack (`is_balanced`) |
| **Day 068** | Fri 26 Feb 2027 | `100-days-of-ai-engineering/day-068-synthetic-data-verifiable-rewards/` | Week 10 · Data | **Synthetic Data Generation, Verifiable Rewards & Self-Play** — stratified seeds, RFT sandbox verifiers, MinHash dedup, avoiding model collapse | `flow` (×2), `cmp`, `mindmap`, `summary` | Generate Parentheses (`gen_parens`) |
| **Day 069** | Sat 27 Feb 2027 | `100-days-of-ai-engineering/day-069-project-graphrag-a2a-mesh/` | Week 10 Project | **Week 10 Recap + Project 9: Hybrid GraphRAG + A2A Research Mesh** — mixed recap of Days 64–68 + `/.well-known/agent.json`, auth, `max_hops`, `DataPart` | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 9 (Part 1) + Bipartite Graph (`is_bipartite`) |
| **Day 070** | Sun 28 Feb 2027 | `100-days-of-ai-engineering/day-070-ship-graphrag-a2a-mesh/` | Week 10 Project | **Project 9 Day 2: Ship GraphRAG + A2A Mesh & Week 10 Interview Prep** — `X-Trace-Id`, Docker Compose healthchecks, benchmark + 5 Technical Q&As + 1 HR | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 9 (Part 2) + Kruskal MST (`min_connect_cost`) |
| **Day 071** | Mon 1 Mar 2027 | `100-days-of-ai-engineering/day-071-multimodal-doc-vision-rag/` | Week 11 · Multimodal | **Multimodal Document Understanding & Vision-Language RAG** — ColPali page-image patches, MaxSim + binary quant, `google-genai` visual PDF QA | `flow` (×2), `cmp`, `mindmap`, `summary` | 2D Matrix Binary Search (`search_matrix`) |
| **Day 072** | Tue 2 Mar 2027 | `100-days-of-ai-engineering/day-072-code-agents-sandbox-swebench/` | Week 11 · Code Agents | **Code Generation Agents, Sandboxed Execution & SWE-Bench Patterns** — `network_disabled` Docker/E2B sandboxes, AST/rg localization, search-replace diffs | `flow` (×2), `cmp`, `mindmap`, `summary` | Daily Temperatures (`next_warmer`) |
| **Day 073** | Wed 3 Mar 2027 | `100-days-of-ai-engineering/day-073-edge-on-device-ai-webgpu/` | Week 11 · Edge AI | **Edge & On-Device AI: WebGPU, CoreML, llama.cpp & Small Models** — GGUF Q4_K_M RAM math, MLX/WebGPU, hybrid local-cloud routing | `flow` (×2), `cmp`, `mindmap`, `summary` | O(1) Min Stack (`simulate_min_stack`) |
| **Day 074** | Thu 4 Mar 2027 | `100-days-of-ai-engineering/day-074-personalization-hybrid-retrieval/` | Week 11 · Personalization | **Real-Time Personalization, Recommendation & Hybrid Retrieval** — Two-Tower ANN → cross-encoder funnel, exponential recency decay, MMR diversity | `flow` (×2), `cmp`, `mindmap`, `summary` | Kth Largest Min-Heap (`kth_largest`) |
| **Day 075** | Fri 5 Mar 2027 | `100-days-of-ai-engineering/day-075-ai-product-ux-streaming-citations/` | Week 11 · Product UX | **AI Product Engineering: UX Streaming, Citations & Trust** — typed SSE status/token events, clickable `[1]` excerpts, progressive disclosure, Undo | `flow` (×2), `cmp`, `mindmap`, `summary` | Task Scheduler Greedy (`least_interval`) |
| **Day 076** | Sat 6 Mar 2027 | `100-days-of-ai-engineering/day-076-project-grpo-reasoning-slm/` | Week 11 Project | **Week 11 Recap + Project 10: GRPO Reasoning SLM & Verifiable Reward Harness** — mixed recap of Days 71–75 + unit-tested rewards + `GRPOTrainer` + LoRA | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 10 (Part 1) + Coin Change DP (`min_coins`) |
| **Day 077** | Sun 7 Mar 2027 | `100-days-of-ai-engineering/day-077-ship-grpo-reasoning-model/` | Week 11 Project | **Project 10 Day 2: Ship GRPO Reasoning Model & Week 11 Interview Prep** — Base vs SFT vs GRPO eval, `<think>`/`<answer>` parser + 5 Technical Q&As + 1 HR | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 10 (Part 2) + House Robber DP (`max_non_adjacent`) |
| **Day 078** | Mon 8 Mar 2027 | `100-days-of-ai-engineering/day-078-distributed-training-ddp-fsdp-tp/` | Week 12 · Distributed | **Distributed Training & Inference: DDP, FSDP & Tensor Parallelism** — ~16B/param AdamW VRAM, FSDP sharding, NVLink TP for 70B+ vLLM | `flow` (×2), `cmp`, `mindmap`, `summary` | Subarray Sum Equals K (`subarray_sum_k`) |
| **Day 079** | Tue 9 Mar 2027 | `100-days-of-ai-engineering/day-079-agentic-evals-tau-swebench/` | Week 12 · Evals | **Structured Reasoning, Tool-Use Benchmarks & Agentic Evals** — `pass@k` vs `pass^k` reliability, TAU-bench state grading, seeded sandbox harnesses | `flow` (×2), `cmp`, `mindmap`, `summary` | Group Anagrams (`group_anagrams`) |
| **Day 080** | Wed 10 Mar 2027 | `100-days-of-ai-engineering/day-080-enterprise-governance-eu-ai-act/` | Week 12 · Governance | **Enterprise Governance: Model Risk, EU AI Act & Provenance** — risk tiers, immutable `DecisionLineage`, meaningful HITL, C2PA / SynthID | `flow` (×2), `cmp`, `mindmap`, `summary` | Product Except Self (`product_except_self`) |
| **Day 081** | Thu 11 Mar 2027 | `100-days-of-ai-engineering/day-081-coding-sprint-1-arrays-sliding-window/` | Week 12 · Coding | **AI Coding Interview Sprint 1: Arrays, Hashing & Sliding Window** — 20-min UMPC clock, Hash/Prefix/Window triggers, Pythonic trace discipline | `flow` (×2), `cmp`, `mindmap`, `summary` | Longest Unique Substring (`longest_unique`) |
| **Day 082** | Fri 12 Mar 2027 | `100-days-of-ai-engineering/day-082-coding-sprint-2-trees-graphs-dp/` | Week 12 · Coding | **AI Coding Interview Sprint 2: Trees, Graphs, Heaps & DP** — `deque` BFS snapshots, `heapq` tie-breakers, DP state-recurrence templates | `flow` (×2), `cmp`, `mindmap`, `summary` | Level-Order BFS (`level_order`) |
| **Day 083** | Sat 13 Mar 2027 | `100-days-of-ai-engineering/day-083-project-browser-vision-agent/` | Week 12 Project | **Week 12 Recap + Project 11: Self-Correcting Browser & Vision Agent** — mixed recap of Days 78–82 + `urlparse` allowlist, A11y/SoM, loop guard, HTML fixtures | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 11 (Part 1) + Word Ladder BFS (`ladder_length`) |
| **Day 084** | Sun 14 Mar 2027 | `100-days-of-ai-engineering/day-084-ship-browser-vision-agent/` | Week 12 Project | **Project 11 Day 2: Ship Browser Agent & Week 12 Interview Prep** — visual step traces, `pass^3` consistency, 60s GIF + 5 Technical Q&As + 1 HR | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 11 (Part 2) + Two-Heap Median (`running_medians`) |
| **Day 085** | Mon 15 Mar 2027 | `100-days-of-ai-engineering/day-085-system-design-100m-rag/` | Week 13 · System Design | **System Design Deep Dive 1: Enterprise RAG at 100M Docs** — int8/binary RAM + FP32 rescore, tenant sharding, pre-filter ACLs, CDC hash diff | `flow` (×2), `cmp`, `mindmap`, `summary` | Rotated Binary Search (`search_rotated`) |
| **Day 086** | Tue 16 Mar 2027 | `100-days-of-ai-engineering/day-086-system-design-multi-tenant-billing/` | Week 13 · System Design | **System Design Deep Dive 2: Multi-Tenant Agent Platform & Billing** — Redis RPM+TPM quotas, `Idempotency-Key`, fair queues, HMAC webhooks, ledger | `flow` (×2), `cmp`, `mindmap`, `summary` | Two-Stack Queue (`simulate_queue`) |
| **Day 087** | Wed 17 Mar 2027 | `100-days-of-ai-engineering/day-087-system-design-voice-copilot/` | Week 13 · System Design | **System Design Deep Dive 3: Low-Latency Voice & Multimodal Copilot** — regional WebRTC SFUs, semantic VAD, 1-fps keyframe diffs, async tool acks, TTFA | `flow` (×2), `cmp`, `mindmap`, `summary` | Trapping Rain Water (`trap_water`) |
| **Day 088** | Thu 18 Mar 2027 | `100-days-of-ai-engineering/day-088-debugging-incidents-postmortems-canary/` | Week 13 · Ops | **Debugging Production AI Incidents: Postmortems, Rollbacks & Canaries** — shadow traffic, 5% canary auto-rollback, `<60s` flag revert, 5-Whys + CI | `flow` (×2), `cmp`, `mindmap`, `summary` | First Bad Version (`first_bad_version`) |
| **Day 089** | Fri 19 Mar 2027 | `100-days-of-ai-engineering/day-089-resume-outreach-hiring-funnel/` | Week 13 · Career | **Resume, LinkedIn, Cold Outreach & AI Engineer Hiring Funnel** — Google XYZ bullets, 1-col ATS PDF, 4-line HM outreach + 60s demo, funnel metrics | `flow` (×2), `cmp`, `mindmap`, `summary` | Two Sum II Sorted (`two_sum_sorted`) |
| **Day 090** | Sat 20 Mar 2027 | `100-days-of-ai-engineering/day-090-project-multimodal-voice-copilot/` | Week 13 Project | **Week 13 Recap + Project 12: Multimodal Voice & Vision Copilot** — mixed recap of Days 85–89 + Gemini Live, `PlaybackBuffer` flush, keyframe diff, TTFA | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 12 (Part 1) + Container Most Water (`max_area`) |
| **Day 091** | Sun 21 Mar 2027 | `100-days-of-ai-engineering/day-091-ship-multimodal-voice-copilot/` | Week 13 Project | **Project 12 Day 2: Ship Multimodal Copilot & Week 13 Interview Prep** — p50/p95 TTFA, `%` frames skipped, 60s barge-in demo + 5 Technical Q&As + 1 HR | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Project 12 (Part 2) + Permutations (`permute`) |
| **Day 092** | Mon 22 Mar 2027 | `100-days-of-ai-engineering/day-092-behavioral-star-stories/` | Week 14 · Behavioral | **Behavioral & Leadership Interviews: STAR Stories for AI Engineers** — 5-story STAR matrix, AIMR 2-min arc, `"I"` ownership + systemic CI lessons | `flow` (×2), `cmp`, `mindmap`, `summary` | Valid Palindrome (`is_palindrome`) |
| **Day 093** | Tue 23 Mar 2027 | `100-days-of-ai-engineering/day-093-coding-mock-1-streaming-parsers/` | Week 14 · Mock 1 | **Live Coding Mock 1: Pythonic Data Structures & Streaming Parsers** — carryover SSE/NDJSON line buffer, EOF flush, nested frame stacks | `flow` (×2), `cmp`, `mindmap`, `summary` | Decode String Stack (`decode_string`) |
| **Day 094** | Wed 24 Mar 2027 | `100-days-of-ai-engineering/day-094-coding-mock-2-rate-limiters-async/` | Week 14 · Mock 2 | **Live Coding Mock 2: Rate Limiters, Caches & Async Concurrency** — Token Bucket O(1) + `monotonic()`, bounded `asyncio.Semaphore(k)` | `flow` (×2), `cmp`, `mindmap`, `summary` | Time-Based KV Store (`simulate_timemap`) |
| **Day 095** | Thu 25 Mar 2027 | `100-days-of-ai-engineering/day-095-take-home-assignment-playbook/` | Week 14 · Take-Home | **Take-Home Assignment Playbook: Scope, Evals, Tests & Polish** — `typing.Protocol` `MockLLM`, 10-case eval, fresh-venv test, "Next Steps" | `flow` (×2), `cmp`, `mindmap`, `summary` | Spiral Matrix (`spiral_order`) |
| **Day 096** | Fri 26 Mar 2027 | `100-days-of-ai-engineering/day-096-fullstack-ai-architecture-review/` | Week 14 · Review | **Full-Stack AI Architecture Review: End-to-End Checklist** — unified 5-layer GCRSF stack, PRR checklist, cheapest-lever-first escalation | `flow` (×2), `cmp`, `mindmap`, `summary` | Rotate Image 90° (`rotate_matrix`) |
| **Day 097** | Sat 27 Mar 2027 | `100-days-of-ai-engineering/day-097-project-final-portfolio-audit/` | Week 14 Project | **Week 14 Recap + Final Capstone Polish: Live Demo & Portfolio Audit** — mixed recap of Days 92–96 + pin top 4, `/tmp` fresh-clone CI, rate-limited Space | `flow` (×2), `cmp`, `mindmap`, `summary` | Portfolio Polish + Tree Codec (`codec_roundtrip`) |
| **Day 098** | Sun 28 Mar 2027 | `100-days-of-ai-engineering/day-098-final-interview-prep-mastery/` | Week 14 Project | **Final Interview Prep: Rapid-Fire System, ML & HR Mastery** — timed onsite dress rehearsal, reverse-interview Qs + 5 Final Technical Q&As + 1 HR | `flow` (×2), `cmp`, `mindmap`, `summary` | Onsite Rehearsal + Word Search Grid (`exist_word`) |
| **Day 099** | Mon 29 Mar 2027 | `100-days-of-ai-engineering/day-099-negotiation-first-90-days/` | Week 14 · Career | **Salary Negotiation, Offer Evaluation & First 90 Days** — defer comp early, annualized Total Comp + option haircut, Week 1 PR + 30-60-90 plan | `flow` (×2), `cmp`, `mindmap`, `summary` | Buy & Sell Stock (`max_profit`) |
| **Day 100** | Tue 30 Mar 2027 | `100-days-of-ai-engineering/day-100-graduation-showcase-growth/` | Graduation | **Graduation: 100 Days Complete, Showcase &amp; Weekly AI Engineering Radar (CPET)** — 100-day synthesis, 12 flagship systems, 2-hr weekly radar (changelogs, Pass-1 papers, golden eval sandbox) + Daily Review | `flow` (×2), `cmp`, `mindmap`, `summary` | Merge K Sorted Lists (`merge_k_lists`) |
| **Review** | Daily | `100-days-of-ai-engineering/review/` | Spaced Repetition | **Daily Review** — serves up to 20 due cards across Leitner boxes (1, 3, 7, 21, 45 days) | — | Leitner card session |
| **Recap M1** | Dec 2026 | `100-days-of-ai-engineering/recap-month-1/` | Month 1 Recap | **Month 1 Recap** — dynamically fetches December notes (`2026-12-01` to `2026-12-31`) into a mixed quiz + flip-card deck | — | Mixed quiz & flip cards |
| **Recap M2** | Jan 2027 | `100-days-of-ai-engineering/recap-month-2/` | Month 2 Recap | **Month 2 Recap** — dynamically fetches January notes (`2027-01-01` to `2027-01-31`, Days 12–42) into a mixed quiz + flip-card deck | — | Mixed quiz & flip cards |
| **Recap M3** | Feb 2027 | `100-days-of-ai-engineering/recap-month-3/` | Month 3 Recap | **Month 3 Recap** — dynamically fetches February notes (`2027-02-01` to `2027-02-28`, Days 43–70) into a mixed quiz + flip-card deck | — | Mixed quiz & flip cards |
| **Recap M4** | Mar 2027 | `100-days-of-ai-engineering/recap-month-4/` | Month 4 Recap | **Month 4 Recap** — dynamically fetches March notes (`2027-03-01` to `2027-03-31`, Days 71–100) into a mixed quiz + flip-card deck | — | Mixed quiz & flip cards |

---

## Repository Structure

```text
index.html                         Home page (single course card + day count)
README.md                          This project guide
assets/
  style.css                        Shared styles (centered 760px layout, color roles, dark/light tokens)
  app.js                           Interactive engine: XP/streak HUD, Leitner boxes (localStorage),
                                   flip cards, quizzes, memory palace, Pyodide runner, recaps, review
  visuals.js                       Spec-driven SVG diagram generator (SP[dayId]) & step animations
  days.js                          Registry (window.DAYS) of all published days and card counts
  favicon.svg                      Site icon
100-days-of-ai-engineering/
  index.html                       Track page (day list, progress bar, links to review & month recap)
  day-001-.../index.html           One folder per day (zero-padded)
  ...
  day-016-prompt-templates-four-pillars/index.html
  day-017-zero-shot-few-shot-cot/
  day-018-system-prompts-and-debugging/
  day-019-prompt-injection-and-guardrails/
  day-020-project-prompt-eval-runner/
  day-021-ship-prompt-eval-runner/
  day-022-embeddings-and-vector-similarity/
  day-023-chunking-and-metadata-filtering/
  day-024-vector-dbs-and-hybrid-search/
  day-025-rag-retrieve-rerank-cite/
  day-026-evaluating-rag/
  day-027-project-rag-assistant/
  day-028-ship-rag-assistant/
  day-029-agents-and-react-loop/
  day-030-langgraph-state-and-memory/
  day-031-hitl-and-error-recovery/
  day-032-multi-agent-patterns/
  day-033-evaluating-agents/
  day-034-project-support-agent/
  day-035-ship-support-agent/
  day-036-mcp-tools-resources-prompts/
  day-037-observability-tracing-latency/
  day-038-caching-and-model-routing/
  day-039-gateways-fallbacks-circuit-breakers/
  day-040-deploying-docker-sse-ci/
  day-041-project-mcp-gateway/
  day-042-ship-mcp-gateway/
  day-043-finetune-vs-rag-distillation/
  day-044-lora-qlora-peft/
  day-045-data-curation-and-dpo/
  day-046-vllm-quantization-serving/
  day-047-multimodal-voice-realtime/
  day-048-project-finetuned-model/
  day-049-ship-finetuned-model/
  day-050-scaling-multiregion-dr/
  day-051-ai-security-redteam-pii/
  day-052-data-feedback-flywheels/
  day-053-ai-economics-build-vs-buy/
  day-054-ai-system-design-interview/
  day-055-project-production-capstone/
  day-056-ship-production-capstone/
  day-057-reading-implementing-papers/
  day-058-speculative-decoding-kv-compression/
  day-059-context-engineering-memory-compaction/
  day-060-open-source-ai-contributions/
  day-061-portfolio-polish-case-studies/
  day-062-project-paper-graphrag/
  day-063-ship-paper-graphrag/
  day-064-knowledge-graphs-graphrag/
  day-065-a2a-protocol-multi-agent-interop/
  day-066-reasoning-models-grpo-test-time/
  day-067-browser-computer-use-agents/
  day-068-synthetic-data-verifiable-rewards/
  day-069-project-graphrag-a2a-mesh/
  day-070-ship-graphrag-a2a-mesh/
  day-071-multimodal-doc-vision-rag/
  day-072-code-agents-sandbox-swebench/
  day-073-edge-on-device-ai-webgpu/
  day-074-personalization-hybrid-retrieval/
  day-075-ai-product-ux-streaming-citations/
  day-076-project-grpo-reasoning-slm/
  day-077-ship-grpo-reasoning-model/
  day-078-distributed-training-ddp-fsdp-tp/
  day-079-agentic-evals-tau-swebench/
  day-080-enterprise-governance-eu-ai-act/
  day-081-coding-sprint-1-arrays-sliding-window/
  day-082-coding-sprint-2-trees-graphs-dp/
  day-083-project-browser-vision-agent/
  day-084-ship-browser-vision-agent/
  day-085-system-design-100m-rag/
  day-086-system-design-multi-tenant-billing/
  day-087-system-design-voice-copilot/
  day-088-debugging-incidents-postmortems-canary/
  day-089-resume-outreach-hiring-funnel/
  day-090-project-multimodal-voice-copilot/
  day-091-ship-multimodal-voice-copilot/
  day-092-behavioral-star-stories/
  day-093-coding-mock-1-streaming-parsers/
  day-094-coding-mock-2-rate-limiters-async/
  day-095-take-home-assignment-playbook/
  day-096-fullstack-ai-architecture-review/
  day-097-project-final-portfolio-audit/
  day-098-final-interview-prep-mastery/
  day-099-negotiation-first-90-days/
  day-100-graduation-showcase-growth/
  review/index.html                Longer daily spaced-repetition review session (up to 20 cards)
  recap-month-1/index.html         Month 1 mixed quiz & flip-card recap
skills/kwik-brain/
  SKILL.md                         Full Kwik-Brain authoring skill & quality checklist
  assets/template-day.html         Starter template for a new day page
  references/                      Detailed specs: note-anatomy.md, components.md,
                                   memory-techniques.md, plan-template.md, delivery-workflow.md
  scripts/
    check_day.py                   Validates page structure, quiz JSON, solution tests, and days.js sync
    register_day.py                Registers a new day in days.js, track page, home page, and README
```

---

## Workflow for Adding or Updating a Day (For Agents)

1. Read `skills/kwik-brain/SKILL.md`, `references/note-anatomy.md`, and `references/components.md`.
2. Copy `skills/kwik-brain/assets/template-day.html` into `100-days-of-ai-engineering/day-NNN-slug/index.html` and fill every section in the exact order and tone above.
3. Add SVG diagram specs for `dN` in `assets/visuals.js` (`SP` table).
4. Validate with:
   ```bash
   python3 skills/kwik-brain/scripts/check_day.py 100-days-of-ai-engineering/day-NNN-slug/index.html --days-js assets/days.js
   ```
   (Pass `--weekend` for Saturday/Sunday project days.)
5. Register the day with `skills/kwik-brain/scripts/register_day.py` (which updates `assets/days.js`, `100-days-of-ai-engineering/index.html`, and `index.html`), and update the **Implemented Topics** table in this `README.md`.
6. **Rolling 10-Day Consistency Audit:** After implementing any new day or 5-day batch (e.g., Days 26–30), audit the **previous 10 days** (e.g., Days 21–30) against every rule above (official SDK `<pre>` snippet, beginner-friendly DSA Primer + 3 animated `<svg data-steps>`, `3–7` `<mark>` highlights, `mindmap` + `summary` in `assets/visuals.js`, heading-prefix matches, Weekly Interview + HR questions on Project Day 2, and `check_day.py`). Fix any drift and re-validate before moving to the next batch.
7. Note on persistence: XP, streaks, notes, and Leitner card boxes are stored in browser `localStorage` (`ml-progress`) and do not sync across devices.

---

## Known Issues & Gotchas

- **`visuals.js` heading-prefix matching:** `place(sp)` matches `sp.at` using `h.textContent.trim().startsWith(sp.at)` across `main h2, main h3`. If a day uses a different numbering or unnumbered heading (for example, `12 ·` vs `11 ·`, or `Memory hooks` / `Spaced revision` on project days `day-005` and `day-012`), the `at` prefix must match that exact heading or the visual is silently skipped.
- **`day-015` `check_day.py` class-starter quirk:** `check_day.py` strips `def ...(): pass` stubs from `.starter` before executing the solution, which leaves a bare `class CostLog:` header on Day 15 and triggers an `IndentationError` in the checker script itself even though the page's in-browser Pyodide solution + tests are valid.
- **Standalone raster/SVG images vs. `visuals.js`:** Avoid embedding standalone `<img>` files for diagrams; keep all diagrams inside `assets/visuals.js` so they automatically inherit dark/light CSS variables and interactive features.
