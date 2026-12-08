---
# TODO(amine): mêmes questions que la version anglaise (projet client ? client nommable ? dépôt public ?).
title: "Soni2 : livres audio accessibles en espagnol"
tagline: Une chaîne de production qui transforme des livres en livres audio DAISY en espagnol pour les lecteurs aveugles et malvoyants, chaque phrase vérifiée par la machine.
kind: client
status: in-progress
year: 2026
tags: [Speech]
featured: true
order: 2
problem: >-
  Une organisation d’accessibilité en Espagne a besoin de livres audio au standard DAISY 3 : narration synchronisée
  avec le texte, navigation par chapitre et par page, en espagnol péninsulaire. La narration en studio est lente et
  coûteuse, et les voix de synthèse échouent en silence : une ligne sautée ou un nombre mal lu passe inaperçu
  jusqu’à ce qu’un lecteur tombe dessus.
solution: >-
  Une chaîne complète (extraction, normalisation du texte espagnol, narration neuronale, deux systèmes de
  reconnaissance vocale indépendants pour vérifier chaque phrase, réparation automatique, empaquetage DAISY et une
  validation finale qui refuse de livrer un livre tant qu’un point n’est pas vérifié), avec un éditeur web et une
  architecture AWS chiffrée.
results:
  - value: '61 / 61'
    label: segments vérifiés sur un texte littéraire de 15 500 caractères, WER 0,26 %
  - value: '34 ms'
    label: d’écart médian de synchronisation texte–audio (max 133 ms)
  - value: '0'
    label: vraie erreur de narration détectée par l’un ou l’autre système dans les essais mesurés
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
        note: nombres, dates, unités → forme orale
      - label: Narration
        note: synthèse neuronale, voix péninsulaire
  - title: Vérification et livraison
    steps:
      - label: Contrôles d’intégrité audio
        note: silences, saturation, coupures, débit
      - label: Reconnaissance 1 → reconnaissance 2
        note: écarts diagnostiqués et réparés
      - label: Paquet DAISY 3
        note: synchro SMIL, NCX, DTD officielles
      - label: Validation finale
        note: PASSED seulement si tout est vérifié
links:
  github: https://github.com/Med00amine/Soni2
---

**Le plus difficile n’est pas la voix, c’est prouver que le livre est complet et juste.** Synthèse et
reconnaissance vocales sont probabilistes : le système ne prétend jamais livrer un livre sans erreur. Il détecte les
erreurs, répare ce qu’il peut, transmet le reste à une personne, et refuse de marquer un livre `PASSED` tant qu’un
élément requis manque ou reste non résolu.

**Choisir la voix sur preuves.** J’ai comparé trois modèles de narration sur six passages espagnols difficiles
(dialogues, noms propres, nombres et abréviations, une très longue phrase), chaque prise transcrite par deux
systèmes de reconnaissance. Le modèle retenu est le seul sans erreur de contenu détectée, et il lit correctement
dates, prix et unités même sans normalisation, et au même prix que le modèle précédent.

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

**Limites assumées.** Le validateur officiel DAISY Pipeline et un vrai lecteur DAISY n’ont pas encore été utilisés,
et une écoute humaine par échantillonnage reste prévue à chaque livraison.
