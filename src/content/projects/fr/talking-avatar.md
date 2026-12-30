---
title: "Des vidéos de présentateur parlant, sur votre ordinateur"
tagline: Transforme un court clip de présentateur et une piste vocale en vidéo synchronisée sur les lèvres, sur votre propre GPU, avec des contrôles de qualité objectifs.
kind: personal
status: completed
year: 2026
tags: [Speech]
featured: false
order: 7
cover: ../../../assets/projects/avatar-cover.png
coverAlt: "Illustration : le fondateur en présentateur, avec la zone de la bouche que la chaîne redessine, à côté du rapport qualité : confiance de synchronisation 6,24, décalage audio-vidéo d’une image, environ 0,06 $ par minute de vidéo sur une RTX 4090 dans le cloud."
plain:
  what: "Prend un court film d’un présentateur et un nouvel enregistrement de voix, et fait correspondre les lèvres, sur votre propre ordinateur."
  why: "Les services en ligne facturent à la minute, et le visage et la voix de votre présentateur quittent votre entreprise. Personne ne vous dit si le résultat est vraiment bon."
  built: "Seule la bouche est redessinée ; le reste du film ne change pas. Une carte graphique ordinaire suffit, et toujours avec l’accord écrit du présentateur."
  proof: "Chaque vidéo est livrée avec un rapport. Sur notre vidéo de test, le son et les lèvres étaient calés à une image près."
problem: >-
  Les services SaaS d’avatars parlants facturent à la minute, envoient le visage et la voix de votre présentateur à
  un tiers, et ne donnent aucune mesure objective de qualité : on juge la synchronisation à l’œil.
solution: >-
  Une chaîne Docker fondée sur des modèles sous licence permissive : MuseTalk 1.5 pour la synchronisation labiale,
  RealBasicVSR appliqué uniquement au bas du visage, et des rapports de qualité automatiques (confiance de synchro,
  décalage audio-vidéo, préservation de l’identité, scintillement). Elle tourne sur un GPU grand public de 8 Go ou en
  worker RunPod Serverless.
results:
  - value: '8 Go'
    label: de GPU suffisent (testé sur RTX 4060)
  - value: '2 vidéos'
    label: par exécution, avec et sans amélioration du visage, pour comparer côte à côte
  - value: '4 mesures'
    label: LSE-C, LSE-D, décalage AV, PSNR hors bouche + taux de scintillement
stack: [Python, PyTorch, MuseTalk 1.5, RealBasicVSR, MMagic, SyncNet, ffmpeg, Docker, RunPod Serverless]
architecture:
  - steps:
      - label: Clip du présentateur + piste vocale
        note: avec son consentement écrit
      - label: Synchronisation labiale MuseTalk 1.5
        note: fp16
      - label: Super-résolution du visage
        note: bas du visage uniquement, réintégré
      - label: Rapport de qualité
        note: scores SyncNet, PSNR, scintillement, coût par seconde
links:
  github: https://github.com/Med00amine/talking-avatar-pipeline
---

**Mesuré, pas jugé à l’œil.** Chaque exécution produit un résumé (durée, facteur temps réel, coût GPU estimé par
seconde de vidéo, scores SyncNet) et un rapport de stabilité : PSNR hors de la bouche (le reste de l’image doit
rester la vidéo d’origine) et taux de scintillement du bas du visage. Les critères d’acceptation sont écrits :
décalage audio-vidéo d’au plus une image, confiance de synchro ≥ 6, PSNR hors bouche ≥ 40 dB.

**Licences vérifiées composant par composant.** MuseTalk est sous MIT, RealBasicVSR et MMagic sous Apache-2.0. Un
modèle de segmentation du visage entraîné sur un jeu de données non commercial est signalé comme réservé à la preuve
de concept, avec son remplacement prévu avant la production. Aucun poids ni média source n’est stocké dans le dépôt.

**Conçu pour reprendre et pour passer à l’échelle.** L’image se construit en trois étapes étiquetées pour reprendre
une construction interrompue, et la même image tourne en worker serverless qui lit et écrit via des URL signées.
