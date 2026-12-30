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
    'nav.about': 'Company',
    'nav.contact': 'Contact',
    'cta.book': 'Book a call',
    'cta.work': 'See our work',
    'cta.email': 'Email us',
    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Menu',
    'a11y.theme': 'Light or dark colours',
    'footer.tagline': 'AI that works, and proves it.',
    'footer.founded': 'Founded by Amine Bouzoffara.',
    'footer.based': 'An AI company in Tunis, for clients in Europe and the USA.',
    'footer.type': 'This site is set in Atkinson Hyperlegible, a typeface the Braille Institute made for people with low vision.',
    'tag.all': 'All',
    'tag.RAG': 'Documents',
    'tag.MLOps': 'Predictions',
    'tag.Speech': 'Voice',
    'tag.Research': 'Research',
    'tag.Tools': 'Tools',
    'status.live': 'Running',
    'status.in-progress': 'In progress',
    'status.completed': 'Completed',
    'kind.client': 'Client project',
    'kind.personal': 'Our own project',
    'kind.research': 'Research',
    'plain.title': 'In plain words',
    'plain.why': 'Why it matters',
    'plain.built': 'What we built',
    'plain.proof': 'How we know it works',
    'case.full': 'The full story',
    'case.fullLead': 'For those who want the details: how it was built, what was measured, and what is not verified yet.',
    'case.problem': 'The problem',
    'case.built': 'What we built',
    'case.architecture': 'How it works',
    'case.results': 'Results',
    'case.stack': 'Technologies',
    'case.links': 'Links',
    'case.back': 'All work',
    'case.next': 'Next project',
    'case.github': 'Source code',
    'case.demo': 'Live demo',
    'case.video': 'Video',
    'case.paper': 'Paper',
    'case.read': 'Read the full story',
    'case.try': 'See it for yourself',
    'case.similar': 'Do you have a similar problem?',
    'case.fallback': 'This project is not translated yet; showing the English version.',
    'price.from': 'Starting from',
    'price.quote': 'A fixed quote after a free call',
  },
  fr: {
    'nav.work': 'Réalisations',
    'nav.services': 'Services',
    'nav.research': 'Recherche',
    'nav.about': 'L’entreprise',
    'nav.contact': 'Contact',
    'cta.book': 'Réserver un appel',
    'cta.work': 'Voir nos réalisations',
    'cta.email': 'Nous écrire',
    'a11y.skip': 'Aller au contenu',
    'a11y.menu': 'Menu',
    'a11y.theme': 'Couleurs claires ou sombres',
    'footer.tagline': 'Une IA qui fonctionne, et qui le prouve.',
    'footer.founded': 'Fondée par Amine Bouzoffara.',
    'footer.based': 'Une entreprise d’IA à Tunis, pour des clients en Europe et aux États-Unis.',
    'footer.type': 'Ce site est composé en Atkinson Hyperlegible, un caractère créé par le Braille Institute pour les personnes malvoyantes.',
    'tag.all': 'Tout',
    'tag.RAG': 'Documents',
    'tag.MLOps': 'Prédictions',
    'tag.Speech': 'Voix',
    'tag.Research': 'Recherche',
    'tag.Tools': 'Outils',
    'status.live': 'En service',
    'status.in-progress': 'En cours',
    'status.completed': 'Terminé',
    'kind.client': 'Projet client',
    'kind.personal': 'Projet maison',
    'kind.research': 'Recherche',
    'plain.title': 'En mots simples',
    'plain.why': 'Pourquoi c’est important',
    'plain.built': 'Ce que nous avons construit',
    'plain.proof': 'Comment nous savons que ça marche',
    'case.full': 'L’histoire complète',
    'case.fullLead': 'Pour ceux qui veulent les détails : comment c’est construit, ce qui a été mesuré, et ce qui n’est pas encore vérifié.',
    'case.problem': 'Le problème',
    'case.built': 'Ce que nous avons construit',
    'case.architecture': 'Fonctionnement',
    'case.results': 'Résultats',
    'case.stack': 'Technologies',
    'case.links': 'Liens',
    'case.back': 'Toutes les réalisations',
    'case.next': 'Projet suivant',
    'case.github': 'Code source',
    'case.demo': 'Démo en ligne',
    'case.video': 'Vidéo',
    'case.paper': 'Article',
    'case.read': 'Lire l’histoire complète',
    'case.try': 'Voyez par vous-même',
    'case.similar': 'Vous avez un problème similaire ?',
    'case.fallback': 'Ce projet n’est pas encore traduit ; voici la version anglaise.',
    'price.from': 'À partir de',
    'price.quote': 'Un devis ferme après un appel gratuit',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}

/**
 * Build a localized path: localePath('fr', '/contact#book') → '/fr/contact/#book'.
 * The final slash is the address the server answers at; without it every click costs a redirect.
 */
export function localePath(lang: Lang, path = '/'): string {
  const cut = path.search(/[#?]/);
  const page = (cut < 0 ? path : path.slice(0, cut)).replace(/^\/+|\/+$/g, '');
  const rest = cut < 0 ? '' : path.slice(cut);
  const parts = [lang === DEFAULT_LANG ? '' : lang, page].filter(Boolean);
  return `/${parts.map((part) => `${part}/`).join('')}${rest}`;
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
