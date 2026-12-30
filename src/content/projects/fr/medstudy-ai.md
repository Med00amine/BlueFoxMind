---
title: MedStudy AI
tagline: Un assistant de révision privé qui répond aux étudiants en médecine à partir de leurs propres cours, et indique la diapo ou la page exacte.
kind: personal
status: completed
year: 2026
tags: [RAG]
featured: true
order: 2
cover: ../../../assets/projects/medstudy-answer.png
coverAlt: MedStudy AI répond à une question sur le traitement d’urgence de l’hyperkaliémie, avec des citations numérotées et les pages à réviser.
plain:
  what: "Un assistant de révision qui répond aux étudiants en médecine à partir de leurs propres cours, et montre la page exacte."
  why: "Une promotion partage des milliers de fichiers où personne ne peut chercher. Un chatbot ordinaire répond à partir d’internet, sans moyen de vérifier."
  built: "Il a lu 180 documents de cours, pages scannées comprises. Posez une question : il répond en français, avec la page à ouvrir. Quand les cours n’en parlent pas, il le dit."
  proof: "Nous lui avons posé 26 questions d’étudiants. Le bon cours est arrivé en premier pour 23 d’entre elles, et parmi les cinq premiers pour 25."
problem: >-
  Chaque année, une promotion de médecine partage des milliers de fichiers (diapos, polycopiés, notes scannées,
  manuels) dans des Google Drive où personne ne peut chercher. Les chatbots génériques répondent avec assurance à
  partir d’internet, pas des cours de la faculté, et sans moyen de vérifier d’où vient la réponse.
solution: >-
  Un assistant RAG local qui indexe tous les formats (scans compris), répond en français uniquement à partir des
  cours et cite chaque fait avec la diapo ou la page exacte, ou dit clairement quand les cours ne couvrent pas la
  question.
results:
  - value: '180'
    label: documents indexés, dont 12 manuels
  - value: '35 443'
    label: passages, chacun relié à son cours et à sa diapo ou page
  - value: '~30 ms'
    label: de recherche par question, sur CPU
  - value: '0,88 / 0,96'
    label: hit@1 / hit@5 sur un jeu d’évaluation de 26 questions en français
stack: [Python, FastAPI, ChromaDB, multilingual-e5, EasyOCR, Ollama · Qwen2.5 7B, Docker, Nginx, GitHub Actions]
architecture:
  - title: Indexation (une fois par nouveau Drive ou nouvelle année)
    steps:
      - label: Google Drive de la promo
        note: sync_drive, sans re-télécharger l’existant
      - label: Lecteurs + OCR
        note: PDF, PPTX, PPT ancien format, DOCX, images
      - label: Découpage + embeddings
        note: multilingual-e5-base
      - label: ChromaDB
        note: 35 443 passages
  - title: Réponse (à chaque question)
    steps:
      - label: Question de l’étudiant
      - label: Recherche
        note: seuil de similarité, cours avant manuels
      - label: Qwen2.5 7B (local)
        note: répond uniquement à partir d’extraits numérotés
      - label: Application web
        note: réponse en flux + diapo ou page exacte
links:
  github: https://github.com/Med00amine/RAG-For-MedStudy-AI
gallery:
  - src: ../../../assets/projects/medstudy-sources.png
    alt: Le panneau des sources montre le passage cité du polycopié de néphrologie, page 268, avec un bouton « Ouvrir à la page 268 ».
    caption: Chaque citation ouvre le passage exact, avec un bouton qui ouvre le PDF à la bonne page.
---

L’assistant se comporte comme un camarade attentif qui a tout lu : des réponses courtes et structurées, chaque fait
suivi du numéro de sa source.

**Tous les formats des Drive.** PDF, PPTX, DOCX, images, et même les anciens fichiers `.ppt` binaires lus
directement dans le flux PowerPoint. Environ un fichier sur cinq n’avait pas de texte extractible : les pages peu
textuelles passent par l’OCR sur GPU, mis en cache par empreinte d’image : une réindexation ne refait jamais l’OCR.

**Des citations que le modèle ne peut pas inventer.** Le modèle ne voit que des extraits numérotés. La liste « Où
réviser » est construite par l’application à partir des métadonnées des passages retrouvés : les numéros de diapo et
de page ne viennent jamais du modèle de langage. Un badge de citation n’apparaît que si le passage a réellement été
retrouvé.

**Mesuré, pas supposé.** Nous avons construit un jeu d’évaluation de 26 questions d’étudiants reliées aux cours qui y
répondent, plus des questions hors sujet. C’est lui qui a choisi le modèle d’embeddings :

| Modèle d’embeddings | hit@1 | hit@5 | MRR |
|---|---|---|---|
| all-MiniLM-L6-v2 (référence anglaise) | 0,65 | 0,81 | 0,73 |
| multilingual-e5-small | 0,85 | 0,96 | 0,90 |
| **multilingual-e5-base (retenu)** | **0,88** | **1,00** | **0,91** |

Sur l’index complet de 35 000 passages, il conserve hit@1 0,88 et hit@5 0,96. C’est aussi le seul modèle dont la
plus faible vraie question obtenait un score supérieur à toutes les questions hors sujet, ce qui permet à
l’assistant de dire « ce n’est pas dans vos cours » au lieu d’improviser.

**Privé par conception.** Tout tourne sur un seul PC avec des modèles ouverts et gratuits : aucun cours ne quitte la
machine. Les conversations restent dans le navigateur. Les actions d’administration exigent un jeton, et les manuels
sont cités, jamais distribués en entier.

**Ce que cela signifie pour une entreprise.** Remplacez « cours de médecine » par contrats, procédures, manuels
produits ou tickets de support : la même chaîne donne à vos équipes des réponses vérifiables en un clic, sur votre
propre infrastructure.
