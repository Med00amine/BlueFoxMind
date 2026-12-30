---
title: "Des outils d’écriture obligés de citer leur source"
tagline: Deux outils internes où l’IA recherche et rédige, mais chaque affirmation doit s’appuyer sur une citation vérifiée, et une personne approuve chaque mot.
kind: personal
status: completed
year: 2026
tags: [Tools]
featured: false
order: 6
cover: ../../../assets/projects/guardrails-research.png
coverAlt: Écran de recherche d’entreprise listant des citations exactes avec URL source et date, les déductions étant séparées.
plain:
  what: "Des outils d’écriture où l’IA doit citer sa source, et où une personne approuve chaque mot avant l’envoi."
  why: "Une IA écrit bien, même quand elle invente un chiffre ou un compliment. Une seule phrase fausse à un client coûte plus de confiance que l’outil ne fait gagner de temps."
  built: "Deux outils pour notre propre usage. Ils lisent les pages publiques d’une entreprise, ne gardent que les faits qu’ils peuvent citer mot pour mot, et rédigent un message à partir de ces faits."
  proof: "Chaque fait porte sa citation, son adresse web et sa date. Changez un mot d’un message approuvé, et il faut l’approuver de nouveau."
problem: >-
  Les modèles de langage écrivent des textes fluides qui peuvent être faux : un résultat inventé, un compliment
  fabriqué, un chiffre erroné. Dans tout ce qu’une entreprise envoie à un client, une seule affirmation non étayée
  coûte plus de confiance que l’outil ne fait gagner de temps.
solution: >-
  Des garde-fous intégrés au processus : les faits sont extraits sous forme de citations exactes vérifiées sur la
  page source, les brouillons ne s’appuient que sur des faits approuvés par une personne, un vérificateur signale les
  chiffres, certifications, URL et compliments inventés, et rien n’est jamais envoyé automatiquement.
results:
  - value: 'Chaque'
    label: information de recherche porte une citation exacte, son URL et sa date
  - value: '0'
    label: message envoyé sans approbation humaine du texte exact, par conception
  - value: '3 interrupteurs'
    label: plus une confirmation saisie avant tout envoi réel
stack: [Python, FastAPI, Claude API, PostgreSQL, SQLAlchemy, Alembic, React, TypeScript, Playwright, Docker]
architecture:
  - steps:
      - label: Sources publiques
        note: robots.txt respecté
      - label: Extraction par l’IA
        note: faits + citations exactes
      - label: Vérification des citations
        note: la citation doit exister sur la page
      - label: Approbation humaine
        note: seuls les faits approuvés sont utilisables
      - label: Brouillon + vérificateur
        note: signale toute affirmation non étayée
links:
  github: https://github.com/Med00amine/ClientHunt
gallery:
  - src: ../../../assets/projects/guardrails-draft.png
    alt: Brouillon construit uniquement à partir de faits approuvés, chaque affirmation renvoyant à sa source.
    caption: Les brouillons n’utilisent que des faits approuvés ; modifier un mot annule l’approbation. (Données de démonstration fictives.)
---

Nous avons construit ces outils pour notre propre développement commercial, et ils appliquent le même principe que
chaque assistant que nous concevons pour nos clients : **l’IA peut proposer, mais elle doit montrer ses preuves, et c’est une
personne qui décide.**

**ClientHunt** repère les entreprises qui recrutent en IA et Python à partir de sources autorisées, les classe avec
un score transparent, étudie chaque entreprise à partir de ses propres pages publiques et rédige des propositions.
Chaque brouillon, modèle ou LLM, passe par un vérificateur qui signale années, résultats, certifications, URL et
coordonnées inventés. Seules les réalisations marquées *vérifiées* peuvent être citées.

**Neurogrid** est un espace de recherche et de prospection B2B. Un modèle d’IA lit les pages d’une entreprise et en
extrait des faits, chacun avec une citation exacte que l’application vérifie sur la page. Les e-mails ne peuvent
utiliser que des faits approuvés, et l’approbation est liée au texte exact : un mot modifié, et il faut réapprouver.
L’envoi réel exige trois interrupteurs distincts et une confirmation saisie ; les désinscriptions sont garanties par
la base de données elle-même, pas seulement par le code.

**Pourquoi c’est important pour un client.** Ces mêmes mécanismes (vérification des citations, génération à partir
de faits approuvés uniquement, contrôle des affirmations, validation humaine) rendent un assistant IA sûr face aux
clients comme aux régulateurs.

*Les captures d’écran utilisent des données de démonstration fictives.*
