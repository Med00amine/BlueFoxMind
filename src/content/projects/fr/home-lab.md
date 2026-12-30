---
title: "Le vieux portable qui héberge ce site"
tagline: Un portable de 2011 sous Ubuntu Server et Docker sert ce site et un agent IA personnel, derrière un CGNAT, sans aucun port ouvert.
kind: personal
status: live
year: 2026
tags: [Tools]
featured: false
order: 9
cover: ../../../assets/projects/homelab-cover.png
coverAlt: "Couverture : sortie réelle du terminal du serveur maison (un Dell Inspiron N7110 de 2011) avec le conteneur du site en bonne santé, 8,7 Mo de RAM et le tunnel Cloudflare actif, à côté du chemin d’une visite, sans aucun port ouvert."
plain:
  what: "Un portable de 2011 qui héberge ce site, sans aucune porte ouverte sur internet."
  why: "Certains documents ne doivent jamais quitter les locaux. La même installation permet de faire tourner un assistant IA sur une machine qui vous appartient."
  built: "Le portable appelle internet, et rien ne peut l’appeler. La page que vous lisez vient de lui."
  proof: "Le routeur n’a aucun port ouvert, et l’hébergement ne coûte rien en dehors du nom de domaine."
problem: >-
  Les petits services n’ont pas besoin d’une facture cloud. Mais une connexion domestique derrière un CGNAT n’a pas
  d’IP publique et ne peut pas recevoir de connexions entrantes, et exposer une machine domestique à internet est un
  risque de sécurité.
solution: >-
  Un vieux portable transformé en hôte Docker. Ce site est servi par nginx dans un conteneur et publié via un
  Cloudflare Tunnel, une connexion uniquement sortante, sans ouvrir de port sur le routeur. L’administration passe
  par Tailscale. Le même hôte fait tourner un agent IA Telegram qui utilise le long polling pour la même raison.
results:
  - value: '0'
    label: port ouvert sur le routeur
  - value: '0 $'
    label: d’hébergement pour le site (hors nom de domaine)
  - value: '1–3 $'
    label: par mois d’API LLM pour l’agent IA personnel
stack: [Ubuntu Server, Docker Compose, nginx, Cloudflare Tunnel, Tailscale, GitHub Actions, Cloudflare Pages (miroir)]
architecture:
  - title: Trafic public (uniquement sortant)
    steps:
      - label: Visiteur
      - label: Réseau Cloudflare
        note: TLS, cache, protection DDoS
      - label: Service cloudflared
        note: tunnel sortant depuis le portable
      - label: Conteneur nginx
        note: site statique, gzip, en-têtes de cache
  - title: Administration
    steps:
      - label: PC ou téléphone d’administration
      - label: Tailscale
        note: VPN maillé privé
      - label: SSH vers le serveur
links:
  github: https://github.com/Med00amine/telegram-ai-secretary
---

**La machine.** Un Dell Inspiron de 2011 (Core i7-2670QM, 3,2 Go de mémoire utilisable, un vieux disque dur) sous Ubuntu
Server et Docker Compose. Trop faible pour un modèle de langage, mais ce n’est pas un problème : ce qui a besoin d’un
modèle appelle une API peu coûteuse, et tout le reste, bases de données comprises, reste en local.

**Publier sans ouvrir de port.** La connexion est un routeur 5G derrière un CGNAT. Le site est un build Astro statique
servi par `nginx:alpine`, avec gzip et des en-têtes de cache longs pour les fichiers versionnés. Un service
`cloudflared` sur le portable ouvre un tunnel sortant vers Cloudflare, qui gère le TLS et sert le domaine. Le conteneur
du site n’écoute que sur le portable lui-même (`127.0.0.1:8080`), et le tunnel lui transmet les visites.

**Une sauvegarde gratuite.** GitHub Actions construit le site à chaque push et peut déployer le même build sur
Cloudflare Pages en miroir : le site reste en ligne si le portable est éteint.

**Ce qui tourne aussi dessus.** Un agent IA Telegram avec appels d’outils qui planifie la journée autour d’un
agenda, suit les dépenses, résume les e-mails (il prépare les réponses, n’envoie jamais) et répond à des questions
sur les PDF qu’on lui donne. Il utilise le long polling (uniquement des connexions sortantes), et son conteneur ne
publie lui non plus aucun port. 44 tests, SQLite, licence MIT.

**Pourquoi c’est sur un site client.** Cette même configuration (Docker Compose, tunnels sortants, réseau
d’administration privé) est celle que nous utilisons pour déployer des assistants IA privés sur le matériel d’un client
quand ses documents ne doivent pas quitter ses locaux.
