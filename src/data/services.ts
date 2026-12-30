import type { Lang } from '@/i18n/ui';
import { PRICES } from '@/config';

export type ServiceId = 'docs' | 'mlops' | 'speech' | 'workshop';

export interface Service {
  id: ServiceId;
  icon: 'doc' | 'api' | 'wave' | 'people';
  /** The problem, in the client's own words. */
  problem: string;
  /** What it is, without technical words. */
  name: string;
  short: string;
  getList: string[];
  /** For the client's own engineers: shown behind "Technical details". */
  tech?: string[];
  timeline: string;
  price: string | null;
  proof?: { label: string; slug: string };
}

const en: Service[] = [
  {
    id: 'docs',
    icon: 'doc',
    problem: 'The answer is somewhere in our files. Nobody can find it.',
    name: 'An assistant that knows your documents',
    short: 'Your team asks a question in everyday words. The answer comes from your own files, with the exact page to check.',
    getList: [
      'Answers that come only from your documents, each with its page',
      'It reads French, English and Arabic, scanned pages included',
      'It says “not in your documents” instead of guessing',
      'We test it on your team’s real questions and show you the score before you start using it',
      'It can run on your own servers, so nothing leaves the building',
      'A guide and a handover session for your team',
    ],
    tech: [
      'Retrieval-augmented generation with a local open model or a cloud API under your account',
      'Vector search with a similarity threshold, OCR for scans',
      'Evaluation set built from your questions, measured before go-live',
      'Docker deployment with an admin guide',
    ],
    timeline: 'Usually 3 to 6 weeks',
    price: PRICES.docs,
    proof: { label: 'MedStudy AI', slug: 'medstudy-ai' },
  },
  {
    id: 'speech',
    icon: 'wave',
    problem: 'We have hours of audio to produce, and nobody to check it all.',
    name: 'Audio that checks itself',
    short: 'A voice reads your texts aloud. A second system listens for mistakes before your audience does.',
    getList: [
      'Your texts read aloud in a natural voice, with numbers and dates written out so they are read correctly',
      'Every passage compared with the text, and read again when it does not match',
      'A person listens to the few passages the system is unsure about',
      'The files you need: MP3, subtitles, or audiobooks for blind readers',
      'The cost per hour of audio, worked out before you decide',
      'Also: writing down speech, and videos with a talking presenter',
    ],
    tech: [
      'Text-to-speech with text normalisation for your language',
      'Verification by two independent speech recognisers, with automatic retakes',
      'DAISY 3 packages with SMIL synchronisation, checked with the DAISY Consortium’s validator',
      'Self-hosted options for voice and video models',
    ],
    timeline: 'Usually 4 to 8 weeks',
    price: PRICES.speech,
    proof: { label: 'Soni2 × ONCE', slug: 'accessible-audiobooks' },
  },
  {
    id: 'mlops',
    icon: 'api',
    problem: 'We have years of data. What is it trying to tell us?',
    name: 'Predictions your team can use',
    short: 'Who may leave, what to check first, what is in a picture. We turn your data into a tool people use every day.',
    getList: [
      'An online service your team and your own software can ask for an answer',
      'When it says “90% sure”, it is right about 9 times out of 10. We measure that',
      'Tests on your real cases, not only on the examples it learned from',
      'Automatic checks at every change, so an update cannot quietly break it',
      'A simple way to teach it again when your data changes',
      'A short written record of what we chose, and why',
    ],
    tech: [
      'FastAPI service with input validation and interactive documentation',
      'Calibration, robustness and external validation',
      'Docker image, automated tests and CI on every change',
      'Deployment on AWS, your cloud or your servers, with a health endpoint and one-command retraining',
    ],
    timeline: 'Usually 2 to 4 weeks',
    price: PRICES.mlops,
    proof: { label: 'TerraLens', slug: 'terralens' },
  },
];

const enWorkshop: Service = {
  id: 'workshop',
  icon: 'people',
  problem: 'Everyone here uses ChatGPT. Nobody checks the answers.',
  name: 'A workshop for your team',
  short: 'How to ask an AI well, and how to check its answer before you rely on it.',
  getList: [
    'Ways of asking that fit your team’s real tasks',
    'How to spot a claim with nothing behind it',
    'What must never be typed into a public AI tool',
    'Exercises on your own documents, in English or French',
  ],
  timeline: 'Half a day or a full day, online or at your office',
  price: PRICES.workshop,
};

const fr: Service[] = [
  {
    id: 'docs',
    icon: 'doc',
    problem: 'La réponse est quelque part dans nos fichiers. Personne ne la trouve.',
    name: 'Un assistant qui connaît vos documents',
    short: 'Votre équipe pose sa question avec des mots de tous les jours. La réponse vient de vos fichiers, avec la page exacte à vérifier.',
    getList: [
      'Des réponses tirées uniquement de vos documents, chacune avec sa page',
      'Il lit le français, l’anglais et l’arabe, pages scannées comprises',
      'Il dit « absent de vos documents » au lieu de deviner',
      'Nous le testons sur les vraies questions de votre équipe et vous montrons le score avant la mise en service',
      'Il peut tourner sur vos propres serveurs : rien ne sort de vos locaux',
      'Un guide et une séance de prise en main pour votre équipe',
    ],
    tech: [
      'Génération augmentée par récupération (RAG), avec un modèle ouvert en local ou une API cloud sous votre compte',
      'Recherche vectorielle avec seuil de similarité, OCR pour les scans',
      'Jeu d’évaluation construit à partir de vos questions, mesuré avant la mise en service',
      'Déploiement Docker avec guide d’administration',
    ],
    timeline: 'En général 3 à 6 semaines',
    price: PRICES.docs,
    proof: { label: 'MedStudy AI', slug: 'medstudy-ai' },
  },
  {
    id: 'speech',
    icon: 'wave',
    problem: 'Nous avons des heures d’audio à produire, et personne pour tout vérifier.',
    name: 'De l’audio qui se vérifie lui-même',
    short: 'Une voix lit vos textes. Un second système écoute et repère les erreurs avant votre public.',
    getList: [
      'Vos textes lus par une voix naturelle, avec les nombres et les dates écrits en toutes lettres pour être bien lus',
      'Chaque passage comparé au texte, et relu quand il ne correspond pas',
      'Une personne écoute les quelques passages dont le système n’est pas sûr',
      'Les fichiers dont vous avez besoin : MP3, sous-titres ou livres audio pour lecteurs aveugles',
      'Le coût par heure d’audio, calculé avant que vous ne décidiez',
      'Aussi : la transcription de la parole et les vidéos avec un présentateur parlant',
    ],
    tech: [
      'Synthèse vocale avec normalisation du texte pour votre langue',
      'Vérification par deux systèmes de reconnaissance vocale indépendants, avec reprises automatiques',
      'Paquets DAISY 3 avec synchronisation SMIL, contrôlés par le validateur du DAISY Consortium',
      'Options auto-hébergées pour les modèles de voix et de vidéo',
    ],
    timeline: 'En général 4 à 8 semaines',
    price: PRICES.speech,
    proof: { label: 'Soni2 × ONCE', slug: 'accessible-audiobooks' },
  },
  {
    id: 'mlops',
    icon: 'api',
    problem: 'Nous avons des années de données. Que nous disent-elles ?',
    name: 'Des prévisions utilisables par votre équipe',
    short: 'Qui risque de partir, que vérifier en premier, que montre une image. Nous faisons de vos données un outil de tous les jours.',
    getList: [
      'Un service en ligne que votre équipe et vos logiciels peuvent interroger',
      'Quand il se dit « sûr à 90 % », il a raison environ 9 fois sur 10. Nous le mesurons',
      'Des tests sur vos cas réels, pas seulement sur les exemples qu’il a appris',
      'Des contrôles automatiques à chaque modification, pour qu’une mise à jour ne casse rien en silence',
      'Un moyen simple de lui réapprendre quand vos données changent',
      'Une courte note écrite sur ce que nous avons choisi, et pourquoi',
    ],
    tech: [
      'Service FastAPI avec validation des entrées et documentation interactive',
      'Calibration, robustesse et validation externe',
      'Image Docker, tests automatisés et CI à chaque modification',
      'Déploiement sur AWS, votre cloud ou vos serveurs, avec endpoint de santé et réentraînement en une commande',
    ],
    timeline: 'En général 2 à 4 semaines',
    price: PRICES.mlops,
    proof: { label: 'TerraLens', slug: 'terralens' },
  },
];

const frWorkshop: Service = {
  id: 'workshop',
  icon: 'people',
  problem: 'Tout le monde utilise ChatGPT ici. Personne ne vérifie les réponses.',
  name: 'Un atelier pour votre équipe',
  short: 'Bien poser ses questions à une IA, et vérifier sa réponse avant de s’y fier.',
  getList: [
    'Des façons de demander adaptées aux vraies tâches de votre équipe',
    'Comment repérer une affirmation que rien n’appuie',
    'Ce qu’il ne faut jamais écrire dans un outil d’IA public',
    'Des exercices sur vos propres documents, en français ou en anglais',
  ],
  timeline: 'Une demi-journée ou une journée, en ligne ou dans vos bureaux',
  price: PRICES.workshop,
};

export function getServices(lang: Lang): { core: Service[]; workshop: Service } {
  return lang === 'fr' ? { core: fr, workshop: frWorkshop } : { core: en, workshop: enWorkshop };
}
