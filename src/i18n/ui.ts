export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_LABEL: Record<Lang, string> = { en: 'English', fr: 'Français' };

/** Shared interface strings. Page-specific copy lives next to each view in src/views/. */
export const ui = {
  en: {
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.research': 'Research',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'cta.book': 'Book a call',
    'cta.work': 'See the work',
    'cta.email': 'Email me',
    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Menu',
    'a11y.theme': 'Toggle dark mode',
    'a11y.lang': 'Language',
    'footer.tagline': 'AI assistants that cite their sources.',
    'footer.rights': 'All rights reserved.',
    'footer.based': 'Founder-led AI studio · Tunis · UTC+1 · Working with Europe and the USA',
    'tag.all': 'All',
    'status.live': 'Live',
    'status.in-progress': 'In progress',
    'status.completed': 'Completed',
    'kind.client': 'Client project',
    'kind.personal': 'Own product',
    'kind.research': 'Research',
    'case.problem': 'The problem',
    'case.built': 'What I built',
    'case.architecture': 'How it works',
    'case.results': 'Results',
    'case.stack': 'Stack',
    'case.links': 'Links',
    'case.back': 'All work',
    'case.next': 'Next case study',
    'case.github': 'Source code',
    'case.demo': 'Live demo',
    'case.video': 'Video',
    'case.paper': 'Paper',
    'case.read': 'Read the case study',
    'case.fallback': 'This case study is not translated yet; showing the English version.',
    'price.from': 'Starting from',
    'price.quote': 'Fixed quote after a 30-minute call',
  },
  fr: {
    'nav.work': 'Réalisations',
    'nav.services': 'Services',
    'nav.research': 'Recherche',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'cta.book': 'Réserver un appel',
    'cta.work': 'Voir les réalisations',
    'cta.email': 'M’écrire',
    'a11y.skip': 'Aller au contenu',
    'a11y.menu': 'Menu',
    'a11y.theme': 'Basculer le mode sombre',
    'a11y.lang': 'Langue',
    'footer.tagline': 'Des assistants IA qui citent leurs sources.',
    'footer.rights': 'Tous droits réservés.',
    'footer.based': 'Studio IA dirigé par son fondateur · Tunis · UTC+1 · Clients en Europe et aux États-Unis',
    'tag.all': 'Tout',
    'status.live': 'En ligne',
    'status.in-progress': 'En cours',
    'status.completed': 'Terminé',
    'kind.client': 'Projet client',
    'kind.personal': 'Produit maison',
    'kind.research': 'Recherche',
    'case.problem': 'Le problème',
    'case.built': 'Ce que j’ai construit',
    'case.architecture': 'Fonctionnement',
    'case.results': 'Résultats',
    'case.stack': 'Technologies',
    'case.links': 'Liens',
    'case.back': 'Toutes les réalisations',
    'case.next': 'Étude de cas suivante',
    'case.github': 'Code source',
    'case.demo': 'Démo en ligne',
    'case.video': 'Vidéo',
    'case.paper': 'Article',
    'case.read': 'Lire l’étude de cas',
    'case.fallback': 'Cette étude de cas n’est pas encore traduite ; voici la version anglaise.',
    'price.from': 'À partir de',
    'price.quote': 'Devis ferme après un appel de 30 minutes',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}

/** Build a localized path: localePath('fr', '/projects') → '/fr/projects'. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Strip the locale prefix from a pathname: '/fr/projects' → '/projects'. */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(fr)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
}

export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  return (LANGS as readonly string[]).includes(seg) ? (seg as Lang) : DEFAULT_LANG;
}
