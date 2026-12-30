---
title: "Writing tools that must quote their source"
tagline: Two internal tools where the AI researches and drafts, but every claim must be backed by a verified quote, and a human approves every word.
kind: personal
status: completed
year: 2026
tags: [Tools]
featured: false
order: 6
cover: ../../../assets/projects/guardrails-research.png
coverAlt: Company research screen listing verbatim quotes with their source URL and date, with inferences kept apart.
plain:
  what: "Writing tools where the AI has to quote its source, and a person approves every word before it goes out."
  why: "AI writes smoothly even when it invents a figure or a compliment. One false line to a client costs more trust than the tool saves time."
  built: "Two tools for our own use. They read a company’s public pages, keep only facts they can quote word for word, and draft a message from those facts."
  proof: "Every fact carries its quote, its web address and its date. Change one word of an approved message and it has to be approved again."
problem: >-
  Language models write fluent text that may be false: an invented result, a made-up compliment, a wrong figure.
  In anything a business sends to a client, one unsupported claim costs more trust than the tool saves time.
solution: >-
  Guardrails built into the workflow: facts are extracted as exact quotes and verified against the source page,
  drafts are written only from facts a person approved, an unsupported-claim checker flags invented numbers,
  certifications, URLs and compliments, and nothing is ever sent automatically.
results:
  - value: 'Every'
    label: research finding carries a verbatim quote, source URL and date
  - value: '0'
    label: messages sent without human approval of the exact text, by design
  - value: '3 switches'
    label: plus a typed confirmation required before any real sending
stack: [Python, FastAPI, Claude API, PostgreSQL, SQLAlchemy, Alembic, React, TypeScript, Playwright, Docker]
architecture:
  - steps:
      - label: Public sources
        note: robots.txt respected
      - label: AI extraction
        note: facts + exact quotes
      - label: Quote verification
        note: quote must exist on the page
      - label: Human approval
        note: only approved facts are usable
      - label: Draft + claim checker
        note: flags anything unsupported
links:
  github: https://github.com/Med00amine/ClientHunt
gallery:
  - src: ../../../assets/projects/guardrails-draft.png
    alt: Draft built only from approved facts, with each claim pointing back to its source.
    caption: Drafts are built only from approved facts; editing a word cancels the approval. (Synthetic demo data.)
---

We built these tools for our own business development, and they apply the same principle as every assistant we build
for clients: **the AI may propose, but it must show its evidence, and a person decides.**

**ClientHunt** finds companies hiring for AI and Python work from permitted sources, ranks them with a transparent
score, researches each company from its own public pages, and drafts proposals. Every draft, template or LLM,
passes an unsupported-claim checker that flags invented years, results, certifications, URLs and off-platform
contact details. Only portfolio items marked *verified* can be cited.

**Neurogrid** is a B2B research and outreach workspace. An AI model reads a company's pages and extracts facts, each
with an exact quote that the app verifies against the page. Emails can only use approved facts, and approval is tied
to the exact text: change a word and it must be approved again. Real sending needs three separate switches plus a
typed confirmation, and opt-outs are enforced inside the database, not just in code.

**Why a client should care.** The same patterns (quote verification, approved-facts-only generation, claim
checking and human approval gates) are what make an AI assistant safe to put in front of customers or regulators.

*Screenshots use synthetic demo data: fictional companies and addresses.*
