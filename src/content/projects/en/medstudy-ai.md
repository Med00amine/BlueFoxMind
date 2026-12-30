---
title: MedStudy AI
tagline: A private revision assistant that answers medical students from their own courses, and shows the exact slide or page.
kind: personal
status: completed
year: 2026
tags: [RAG]
featured: true
order: 2
cover: ../../../assets/projects/medstudy-answer.png
coverAlt: MedStudy AI answering a question on emergency treatment of hyperkalaemia, with numbered citations and the pages to revise.
plain:
  what: "A study assistant that answers medical students from their own courses, and shows the exact page."
  why: "A class shares thousands of files that nobody can search. An ordinary chatbot answers from the internet and gives no way to check."
  built: "It has read 180 course documents, scanned pages included. Ask a question and it answers in French, with the page to open. When the courses do not cover it, it says so."
  proof: "We asked it 26 questions a student would ask. The right lecture came up first for 23 of them, and among the first five for 25."
problem: >-
  Every year a medical class shares thousands of files (slides, polycopiés, scanned notes, textbooks) across
  Google Drives nobody can search. Generic chatbots answer confidently from the internet, not from the faculty's
  material, and give no way to check where an answer came from.
solution: >-
  A local retrieval-augmented assistant that indexes every format (scans included), answers in French from the
  course material only, and cites each fact with the exact slide or page, or says plainly when the courses do not
  cover the question.
results:
  - value: '180'
    label: documents indexed, including 12 textbooks
  - value: '35,443'
    label: passages, each tied to its lecture and slide or page
  - value: '~30 ms'
    label: retrieval per question, on CPU
  - value: '0.88 / 0.96'
    label: hit@1 / hit@5 on a 26-question French evaluation set
stack: [Python, FastAPI, ChromaDB, multilingual-e5, EasyOCR, Ollama · Qwen2.5 7B, Docker, Nginx, GitHub Actions]
architecture:
  - title: Indexing (once per new drive or year)
    steps:
      - label: Class Google Drives
        note: sync_drive, re-runs skip existing files
      - label: Loaders + OCR
        note: PDF, PPTX, legacy PPT, DOCX, images
      - label: Chunk + embed
        note: multilingual-e5-base
      - label: ChromaDB
        note: 35,443 passages
  - title: Answering (every question)
    steps:
      - label: Student question
      - label: Retriever
        note: similarity threshold, courses before textbooks
      - label: Qwen2.5 7B (local)
        note: answers from numbered excerpts only
      - label: Web app
        note: streamed answer + exact slide or page
links:
  github: https://github.com/Med00amine/RAG-For-MedStudy-AI
gallery:
  - src: ../../../assets/projects/medstudy-sources.png
    alt: The sources panel showing the cited passage from page 268 of the nephrology polycopié, with an "Open at page 268" button.
    caption: Every citation opens the exact passage, with a button that opens the PDF at the right page.
---

The assistant is built like a careful classmate who has read everything: short, structured answers, each fact
followed by the number of its source.

**Every format in the drives.** PDF, PPTX, DOCX, images, and even legacy binary `.ppt` files read straight from the
PowerPoint record stream. About one file in five had no extractable text, so pages with little text are OCR'd on the
GPU and cached by image hash, so re-indexing never redoes OCR.

**Citations the model cannot invent.** The model only sees numbered excerpts. The "Where to revise" list is built by
the application from the retrieved passages' metadata, so slide and page numbers never come from the language model.
A citation badge is shown only if that passage was really retrieved.

**Measured, not guessed.** We built a French evaluation set of 26 student-style questions mapped to the lectures that
answer them, plus off-topic questions. It chose the embedding model:

| Embedding model | hit@1 | hit@5 | MRR |
|---|---|---|---|
| all-MiniLM-L6-v2 (English baseline) | 0.65 | 0.81 | 0.73 |
| multilingual-e5-small | 0.85 | 0.96 | 0.90 |
| **multilingual-e5-base (used)** | **0.88** | **1.00** | **0.91** |

On the full 35k-passage index it keeps hit@1 0.88 and hit@5 0.96. It was also the only model whose weakest real
question still scored above every off-topic question, which is what lets the assistant say "this is not in your
courses" instead of improvising.

**Private by design.** Everything runs on one PC with free, open models: no course material leaves the machine.
Conversations stay in the browser. Admin actions need a token, and textbooks are quoted, never handed out whole.

**What this means for a business.** Swap "medical courses" for contracts, procedures, product manuals or support
tickets: the same pipeline gives your team answers they can verify in one click, on your own infrastructure.
