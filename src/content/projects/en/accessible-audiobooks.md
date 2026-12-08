---
# TODO(amine): confirm (1) this can be shown as a client project, (2) whether the client can be named,
# (3) whether the GitHub link should stay public. Until then the client is described, not named.
title: "Soni2: accessible Spanish audiobooks"
tagline: A production pipeline that turns books into Spanish DAISY audiobooks for blind and low-vision readers, with every sentence checked by machine.
kind: client
status: in-progress
year: 2026
tags: [Speech]
featured: true
order: 2
problem: >-
  An accessibility organisation in Spain needs audiobooks in the DAISY 3 standard: narration synchronised with the
  text, navigable by chapter and page, in Peninsular Spanish. Studio narration is slow and expensive, and synthetic
  voices fail silently: a skipped line or a misread number goes unnoticed until a reader hits it.
solution: >-
  An end-to-end pipeline (extraction, Spanish text normalisation, neural narration, two independent speech
  recognisers to verify every sentence, automatic repair, DAISY packaging and a release gate that refuses to ship a
  book while anything is unverified), plus a web editor and a costed AWS design.
results:
  - value: '61 / 61'
    label: units verified on a 15.5k-character literary text, WER 0.26 %
  - value: '34 ms'
    label: median text–audio synchronisation error (max 133 ms)
  - value: '0'
    label: real narration errors found by either recogniser in the measured runs
  - value: '$8–17'
    label: narration cost per 2-hour book, from a measured cost model
stack: [Python, FastAPI, React, TypeScript, ElevenLabs TTS, Deepgram + ElevenLabs Scribe ASR, ffmpeg, Tesseract, SQLite, Docker, AWS EC2 + S3]
architecture:
  - title: Production
    steps:
      - label: Upload
        note: DTBook, EPUB, HTML, PDF (OCR for scans)
      - label: Extraction + coverage report
      - label: Spanish normalisation
        note: numbers, dates, units → spoken form
      - label: Narration
        note: neural TTS, Peninsular voice
  - title: Verification and delivery
    steps:
      - label: Audio integrity checks
        note: silence, clipping, cut-offs, speaking rate
      - label: Recogniser 1 → recogniser 2
        note: differences diagnosed and repaired
      - label: DAISY 3 package
        note: SMIL sync, NCX, official DTDs
      - label: Release gate
        note: PASSED only when every check passes
links:
  github: https://github.com/Med00amine/Soni2
---

**The hard part is not the voice. It is proving the book is complete and correct.** Speech synthesis and speech
recognition are both probabilistic, so the system never claims an error-free book. It detects errors, repairs what it
can, escalates the rest to a person, and refuses to mark a book `PASSED` while anything required is missing or
unresolved.

**Choosing the voice with evidence.** I benchmarked three narration models on six difficult Spanish passages
(dialogue, names, numbers and abbreviations, a very long sentence), each take transcribed by two recognisers. The
chosen model was the only one with no detected content error, and it read raw dates, prices and units correctly even
without normalisation, and at the same price as the previous default.

**Every sentence verified twice.** After narration, each segment goes through stream and signal checks, then a first
speech recogniser compares what was said with the expected spoken text. On any difference, a second recogniser and
word timings decide where the fault is (synthesis, audio, normalisation, source text or the recogniser itself), and
the pipeline retakes, accepts, or flags the segment for a human listener.

**A standard, not just an MP3.** The output is a DAISY 3 package: chapter files, SMIL synchronisation measured on the
real audio, navigation by chapter and page, and validation against the official DTDs. A completeness chain proves that
every paragraph of the source reached the audio and the package.

**Costs a client can plan with.** A measured cost model (speech rate, retakes, storage) shows that at 10 books a week
the AWS bill is about $50/month while narration is the real cost. It also shows which infrastructure to add only when volume
requires it.

**Honest limits.** The official DAISY Pipeline validator and a real DAISY player have not been run yet, and a sampled
human listening check remains part of every delivery.
