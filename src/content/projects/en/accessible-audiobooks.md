---
# Client and end client named with Amine's OK (Dec 2026).
# TODO(amine): confirm the GitHub link should stay public, and that the sample audio on the home page can be shown.
title: "Soni2 × ONCE: audiobooks for blind readers"
tagline: A production pipeline that turns books into Spanish DAISY audiobooks for ONCE's blind and low-vision readers, with every sentence checked by machine.
kind: client
status: live
year: 2026
tags: [Speech]
featured: true
order: 1
cover: ../../../assets/projects/soni2-cover.png
coverAlt: "The Soni2 editor playing a chapter with every sentence marked correct, next to the quality report: passed all automatic checks, 26 correct, 0 to review."
plain:
  what: "Books for blind readers in Spain, read aloud by a computer voice and checked passage by passage before anyone hears them."
  why: "If you cannot see the page, you cannot tell that a line was skipped or a number was read wrong. The mistake stays hidden."
  built: "A system that takes in a book, reads it aloud in Spanish, listens to its own recording and compares it with the text. What does not match is read again. If something still looks wrong, a person listens."
  proof: "On a full book of more than two hours, all 660 passages passed the check. A person had to listen to one of them."
problem: >-
  ONCE, Spain's national organisation of blind people, gives its readers books as DAISY 3 audiobooks: narration
  synchronised with the text, navigable by chapter and page, in Peninsular Spanish. Soni2 (Sonidos S-2 Productions),
  a Spanish audio studio that records books for ONCE's library service, needed to produce them faster without losing
  quality. Studio narration is slow and expensive, and synthetic voices fail silently: a skipped line or a misread
  number goes unnoticed until a reader hits it.
solution: >-
  An end-to-end pipeline (extraction, Spanish text normalisation, neural narration, two independent speech
  recognisers to verify every sentence, automatic repair, DAISY packaging and a release gate that refuses to ship a
  book while anything is unverified), plus a web editor and a costed AWS design.
results:
  - value: '660 / 660'
    label: passages verified on a complete book of over two hours, WER 0.92 %, one of them accepted by a person
  - value: '34 ms'
    label: median text–audio synchronisation error (max 133 ms)
  - value: '0 failures'
    label: "reported by ZedVal 2.0.1, the DAISY Consortium's own validator"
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
        note: numbers, dates and units, written as spoken
      - label: Narration
        note: neural TTS, Peninsular voice
  - title: Verification and delivery
    steps:
      - label: Audio integrity checks
        note: silence, clipping, cut-offs, speaking rate
      - label: Recogniser 1, then recogniser 2
        note: differences diagnosed and repaired
      - label: DAISY 3 package
        note: SMIL sync, NCX, official DTDs
      - label: Release gate
        note: PASSED only when every check passes
links:
  github: https://github.com/Med00amine/Soni2
gallery:
  - src: ../../../assets/projects/soni2-editor.png
    alt: The Soni2 editor on the sample book El faro de la isla Almendra, with the book structure, the sentence being played and its verification.
    caption: The review screen. Every sentence has its own audio, timing and verification status (Correcta), and the footer shows the ONCE structure and validated quality.
  - src: ../../../assets/projects/soni2-report.png
    alt: Quality report of the sample audiobook. Passed all automatic checks, 26 correct, 1 accepted automatically, 0 requiring review.
    caption: The quality report delivered with each book. It also says what the machine cannot guarantee, so a person listens to the flagged paragraphs.
---

**The hard part is not the voice. It is proving the book is complete and correct.** Speech synthesis and speech
recognition are both probabilistic, so the system never claims an error-free book. It detects errors, repairs what it
can, escalates the rest to a person, and refuses to mark a book `PASSED` while anything required is missing or
unresolved.

**Choosing the voice with evidence.** We benchmarked three narration models on six difficult Spanish passages
(dialogue, names, numbers and abbreviations, a very long sentence), each take transcribed by two recognisers. The
chosen model was the only one with no detected content error, and it read raw dates, prices and units correctly even
without normalisation, and at the same price as the previous default.

**A mistake worth showing.** An earlier voice read `2,5 metros` (two and a half metres) as "veinticinco metros"
(twenty-five), and `3.500 euros` as "tres punto cinco euros". The checker flagged both, and it was right. These number
formats are now written out in words in the copy the voice reads; the text of the book is never changed.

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

**Honest limits.** On a first literary text, 61 of 61 units were verified (WER 0.26 %); on a complete book, 660 of 660
(WER 0.92 %), one of them after a person listened. The package passes the DAISY Consortium's validator, but it has not
been tried on a physical DAISY player yet, and a sampled human listening check remains part of every delivery.
