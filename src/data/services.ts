import type { Lang } from '@/i18n/ui';
import { PRICES } from '@/config';

export type ServiceId = 'docs' | 'mlops' | 'speech' | 'workshop';

export interface Service {
  id: ServiceId;
  icon: 'doc' | 'api' | 'wave' | 'people';
  name: string;
  short: string;
  /** Who it is for / the problem. */
  forWho: string;
  getList: string[];
  timeline: string;
  price: string | null;
  proof?: { label: string; slug: string };
}

const en: Service[] = [
  {
    id: 'docs',
    icon: 'doc',
    name: 'Private document assistant with citations',
    short: 'Your team asks questions in plain language and gets answers from your own documents, each one linked to the exact page.',
    forWho: 'For teams that lose hours searching contracts, procedures, manuals or reports, and cannot risk an AI that makes things up.',
    getList: [
      'An assistant that answers from your documents only, with a citation to the exact page or slide',
      'French, English and Arabic documents, scanned PDFs included (OCR)',
      'An evaluation set built from your real questions, with measured accuracy before go-live',
      '"Not in the documents" when the answer is not there, instead of a guess',
      'Runs on your servers with a local model, or on a cloud API: your choice',
      'Docker deployment, admin guide and a handover session',
    ],
    timeline: 'Typically 3–6 weeks',
    price: PRICES.docs,
    proof: { label: 'MedStudy AI', slug: 'medstudy-ai' },
  },
  {
    id: 'mlops',
    icon: 'api',
    name: 'ML model to production API',
    short: 'Your notebook model becomes a tested, documented API your product can call: deployed, monitored and easy to retrain.',
    forWho: 'For companies with a promising model stuck in a notebook, or a prototype that needs to become reliable.',
    getList: [
      'A FastAPI service with input validation and interactive documentation',
      'Model checks that matter: calibration, robustness, validation on real data',
      'Docker image, automated tests and CI on every change',
      'Deployment on AWS (or your cloud / servers) with a health endpoint',
      'A one-command retraining path and a written decision record',
    ],
    timeline: 'Typically 2–4 weeks',
    price: PRICES.mlops,
    proof: { label: 'TerraLens', slug: 'terralens' },
  },
  {
    id: 'speech',
    icon: 'wave',
    name: 'Speech & audio AI pipelines',
    short: 'Narration, transcription and voice pipelines that check their own output, so errors are caught before your users hear them.',
    forWho: 'For publishers, e-learning, media and accessibility teams producing audio at scale.',
    getList: [
      'Text-to-speech pipelines with text normalisation for your language',
      'Automatic verification with speech recognition, and repair of detected errors',
      'Standard outputs (MP3, DAISY, subtitles, synced text) validated before delivery',
      'A measured cost model per hour of audio, and the cheapest architecture that fits',
      'Self-hosted options for voice and video models',
    ],
    timeline: 'Typically 4–8 weeks',
    price: PRICES.speech,
    proof: { label: 'Soni2 × ONCE', slug: 'accessible-audiobooks' },
  },
];

const enWorkshop: Service = {
  id: 'workshop',
  icon: 'people',
  name: 'AI training workshops for teams',
  short: 'Half-day or full-day workshops: how to prompt well, and how to check an AI answer before you rely on it.',
  forWho: 'For teams who already use ChatGPT, Claude or Copilot and want to use them faster and more safely.',
  getList: [
    'Prompting patterns for your team’s real tasks',
    'How to spot and verify unsupported claims',
    'What data must never go into a public AI tool',
    'Exercises on your own documents, in English or French',
  ],
  timeline: 'Half a day or a full day, remote or on site',
  price: PRICES.workshop,
};

const fr: Service[] = [
  {
    id: 'docs',
    icon: 'doc',
    name: 'Assistant documentaire privé, avec citations',
    short: 'Votre équipe pose ses questions en langage courant et obtient des réponses tirées de vos documents, chacune liée à la page exacte.',
    forWho: 'Pour les équipes qui perdent des heures à chercher dans des contrats, procédures, manuels ou rapports, et ne peuvent pas risquer une IA qui invente.',
    getList: [
      'Un assistant qui répond uniquement à partir de vos documents, avec la page ou la diapo exacte',
      'Documents en français, anglais et arabe, PDF scannés compris (OCR)',
      'Un jeu d’évaluation construit à partir de vos vraies questions, avec une précision mesurée avant la mise en service',
      '« Absent des documents » quand la réponse n’y est pas, au lieu d’une supposition',
      'Sur vos serveurs avec un modèle local, ou via une API cloud : au choix',
      'Déploiement Docker, guide d’administration et séance de passation',
    ],
    timeline: 'En général 3 à 6 semaines',
    price: PRICES.docs,
    proof: { label: 'MedStudy AI', slug: 'medstudy-ai' },
  },
  {
    id: 'mlops',
    icon: 'api',
    name: 'Du modèle ML à l’API en production',
    short: 'Le modèle de votre notebook devient une API testée et documentée que votre produit peut appeler : déployée, surveillée, facile à réentraîner.',
    forWho: 'Pour les entreprises dont un modèle prometteur reste bloqué dans un notebook, ou dont le prototype doit devenir fiable.',
    getList: [
      'Un service FastAPI avec validation des entrées et documentation interactive',
      'Les vérifications qui comptent : calibration, robustesse, validation sur données réelles',
      'Image Docker, tests automatisés et CI à chaque modification',
      'Déploiement sur AWS (ou votre cloud / vos serveurs) avec un endpoint de santé',
      'Un réentraînement en une commande et une note de décision écrite',
    ],
    timeline: 'En général 2 à 4 semaines',
    price: PRICES.mlops,
    proof: { label: 'TerraLens', slug: 'terralens' },
  },
  {
    id: 'speech',
    icon: 'wave',
    name: 'Pipelines IA pour la voix et l’audio',
    short: 'Narration, transcription et chaînes vocales qui vérifient leur propre production : les erreurs sont détectées avant que vos utilisateurs ne les entendent.',
    forWho: 'Pour l’édition, l’e-learning, les médias et les équipes accessibilité qui produisent de l’audio à grande échelle.',
    getList: [
      'Synthèse vocale avec normalisation du texte pour votre langue',
      'Vérification automatique par reconnaissance vocale, et réparation des erreurs détectées',
      'Formats standard (MP3, DAISY, sous-titres, texte synchronisé) validés avant livraison',
      'Un modèle de coût mesuré par heure d’audio, et l’architecture la plus économique qui convient',
      'Options auto-hébergées pour les modèles de voix et de vidéo',
    ],
    timeline: 'En général 4 à 8 semaines',
    price: PRICES.speech,
    proof: { label: 'Soni2 × ONCE', slug: 'accessible-audiobooks' },
  },
];

const frWorkshop: Service = {
  id: 'workshop',
  icon: 'people',
  name: 'Ateliers IA pour les équipes',
  short: 'Ateliers d’une demi-journée ou d’une journée : bien formuler ses demandes, et vérifier une réponse d’IA avant de s’y fier.',
  forWho: 'Pour les équipes qui utilisent déjà ChatGPT, Claude ou Copilot et veulent s’en servir plus vite et plus sûrement.',
  getList: [
    'Des méthodes de prompt pour les tâches réelles de votre équipe',
    'Repérer et vérifier les affirmations non étayées',
    'Les données à ne jamais confier à un outil d’IA public',
    'Des exercices sur vos propres documents, en français ou en anglais',
  ],
  timeline: 'Une demi-journée ou une journée, à distance ou sur site',
  price: PRICES.workshop,
};

export function getServices(lang: Lang): { core: Service[]; workshop: Service } {
  return lang === 'fr' ? { core: fr, workshop: frWorkshop } : { core: en, workshop: enWorkshop };
}
