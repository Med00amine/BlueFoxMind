---
# TODO(amine): voir la version anglaise (dépôt public ? extrait audio de la page d'accueil ?).
title: "Soni2 × ONCE : des livres audio pour lecteurs aveugles"
tagline: Une chaîne de production qui transforme des livres en livres audio DAISY en espagnol pour les lecteurs aveugles et malvoyants de l’ONCE, chaque phrase vérifiée par la machine.
kind: client
status: live
year: 2026
tags: [Speech]
featured: true
order: 1
cover: ../../../assets/projects/soni2-cover.png
coverAlt: "L’éditeur Soni2 lisant un chapitre dont chaque phrase est marquée correcte, à côté du rapport qualité : toutes les vérifications automatiques réussies, 26 correctes, 0 à revoir."
plain:
  what: "Des livres pour les lecteurs aveugles en Espagne, lus par une voix de synthèse et vérifiés passage par passage avant toute écoute."
  why: "Quand on ne voit pas la page, on ne peut pas savoir qu’une ligne a été sautée ou qu’un nombre a été mal lu. L’erreur reste cachée."
  built: "Un système qui reçoit un livre, le lit à voix haute en espagnol, écoute son propre enregistrement et le compare au texte. Ce qui ne correspond pas est relu. S’il reste un doute, une personne écoute."
  proof: "Sur un livre complet de plus de deux heures, les 660 passages ont réussi le contrôle. Une personne a dû en écouter un."
problem: >-
  L’ONCE, l’organisation nationale des aveugles d’Espagne, fournit à ses lecteurs des livres audio au standard
  DAISY 3 : narration synchronisée avec le texte, navigation par chapitre et par page, en espagnol péninsulaire.
  Soni2 (Sonidos S-2 Productions), studio audio espagnol qui enregistre des livres pour le service bibliographique
  de l’ONCE, devait les produire plus vite sans perdre en qualité. La narration en studio est lente et
  coûteuse, et les voix de synthèse échouent en silence : une ligne sautée ou un nombre mal lu passe inaperçu
  jusqu’à ce qu’un lecteur tombe dessus.
solution: >-
  Une chaîne complète (extraction, normalisation du texte espagnol, narration neuronale, deux systèmes de
  reconnaissance vocale indépendants pour vérifier chaque phrase, réparation automatique, empaquetage DAISY et une
  validation finale qui refuse de livrer un livre tant qu’un point n’est pas vérifié), avec un éditeur web et une
  architecture AWS chiffrée.
results:
  - value: '660 / 660'
    label: passages vérifiés sur un livre complet de plus de deux heures, WER 0,92 %, dont un accepté par une personne
  - value: '34 ms'
    label: d’écart médian de synchronisation texte–audio (max 133 ms)
  - value: '0 échec'
    label: signalé par ZedVal 2.0.1, le validateur du DAISY Consortium
  - value: '8–17 $'
    label: de coût de narration par livre de 2 heures, d’après un modèle de coût mesuré
stack: [Python, FastAPI, React, TypeScript, ElevenLabs TTS, Deepgram + ElevenLabs Scribe ASR, ffmpeg, Tesseract, SQLite, Docker, AWS EC2 + S3]
architecture:
  - title: Production
    steps:
      - label: Import
        note: DTBook, EPUB, HTML, PDF (OCR des scans)
      - label: Extraction + rapport de couverture
      - label: Normalisation de l’espagnol
        note: nombres, dates et unités, écrits comme on les dit
      - label: Narration
        note: synthèse neuronale, voix péninsulaire
  - title: Vérification et livraison
    steps:
      - label: Contrôles d’intégrité audio
        note: silences, saturation, coupures, débit
      - label: Reconnaissance 1, puis reconnaissance 2
        note: écarts diagnostiqués et réparés
      - label: Paquet DAISY 3
        note: synchro SMIL, NCX, DTD officielles
      - label: Validation finale
        note: PASSED seulement si tout est vérifié
links:
  github: https://github.com/Med00amine/Soni2
gallery:
  - src: ../../../assets/projects/soni2-editor.png
    alt: L’éditeur Soni2 sur le livre d’exemple El faro de la isla Almendra, avec la structure du livre, la phrase en lecture et sa vérification.
    caption: L’écran de révision. Chaque phrase a son audio, son minutage et son statut de vérification (Correcta), et le pied de page indique la structure ONCE et la qualité validée.
  - src: ../../../assets/projects/soni2-report.png
    alt: Rapport qualité du livre audio d’exemple. Toutes les vérifications automatiques réussies, 26 correctes, 1 acceptée automatiquement, 0 à revoir.
    caption: Le rapport qualité livré avec chaque livre. Il dit aussi ce que la machine ne peut pas garantir, pour qu’une personne écoute les paragraphes signalés.
---

**Le plus difficile n’est pas la voix, c’est prouver que le livre est complet et juste.** Synthèse et
reconnaissance vocales sont probabilistes : le système ne prétend jamais livrer un livre sans erreur. Il détecte les
erreurs, répare ce qu’il peut, transmet le reste à une personne, et refuse de marquer un livre `PASSED` tant qu’un
élément requis manque ou reste non résolu.

**Choisir la voix sur preuves.** Nous avons comparé trois modèles de narration sur six passages espagnols difficiles
(dialogues, noms propres, nombres et abréviations, une très longue phrase), chaque prise transcrite par deux
systèmes de reconnaissance. Le modèle retenu est le seul sans erreur de contenu détectée, et il lit correctement
dates, prix et unités même sans normalisation, et au même prix que le modèle précédent.

**Une erreur qui mérite d’être montrée.** Une voix précédente lisait `2,5 metros` (deux mètres et demi) « veinticinco
metros » (vingt-cinq), et `3.500 euros` « tres punto cinco euros ». Le contrôle a signalé les deux, à raison. Ces formats
sont désormais écrits en toutes lettres dans la copie lue par la voix ; le texte du livre n’est jamais modifié.

**Chaque phrase vérifiée deux fois.** Après la narration, chaque segment passe des contrôles de flux et de signal,
puis un premier système de reconnaissance compare ce qui a été dit au texte oral attendu. En cas d’écart, un second
système et les horodatages des mots situent l’erreur (synthèse, audio, normalisation, texte source ou reconnaissance),
et la chaîne refait la prise, accepte, ou signale le segment pour une écoute humaine.

**Un standard, pas seulement un MP3.** Le résultat est un paquet DAISY 3 : fichiers par chapitre, synchronisation
SMIL mesurée sur l’audio réel, navigation par chapitre et par page, validation selon les DTD officielles. Une chaîne
de complétude prouve que chaque paragraphe de la source se retrouve dans l’audio et dans le paquet.

**Des coûts planifiables.** Un modèle de coût mesuré (débit de parole, reprises, stockage) montre qu’à 10 livres
par semaine, AWS coûte environ 50 $/mois tandis que la narration est le vrai poste de dépense. Il indique aussi quelle
infrastructure ajouter seulement quand le volume l’exige.

**Limites assumées.** Sur un premier texte littéraire, 61 segments sur 61 ont été vérifiés (WER 0,26 %) ; sur un livre
complet, 660 sur 660 (WER 0,92 %), dont un après l’écoute d’une personne. Le paquet passe le validateur du DAISY
Consortium, mais il n’a pas encore été essayé sur un vrai lecteur DAISY, et une écoute humaine par échantillonnage reste
prévue à chaque livraison.
