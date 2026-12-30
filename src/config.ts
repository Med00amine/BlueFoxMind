/**
 * Everything you are likely to change lives here.
 * Search the repo for "TODO(amine)" (or run `npm run todos`) to see what is still open.
 */

export const SITE = {
  name: 'BlueFox Mind',
  // If the domain ever changes: here, astro.config.mjs and public/robots.txt.
  url: 'https://bluefoxmind.com',
  founder: 'Amine Bouzoffara',
  location: 'Tunis, Tunisia',
  timezone: 'UTC+1',
};

export const CONTACT = {
  // TODO(amine): send a test message to this address and check that it arrives (Cloudflare routes the domain's mail).
  email: 'hello@bluefoxmind.com',
  linkedin: 'https://www.linkedin.com/in/amine-bsf/',
  github: 'https://github.com/Med00amine',
  whatsappNumber: '+216 27 537 943',
  whatsappLink: 'https://wa.me/21627537943',
};

/**
 * Cal.com (or Calendly) booking link, e.g. "https://cal.com/bluefoxmind/intro".
 * Leave null until it exists: the site then shows an email/WhatsApp fallback instead of the calendar.
 * TODO(amine): create a free Cal.com account, a 30-minute "Intro call" event, and paste its URL here.
 */
export const BOOKING_URL: string | null = null;

/**
 * Where the contact form posts (Formspree, Web3Forms, Basin, your own endpoint…).
 * While it is not a URL, the form opens the visitor's email app with the message pre-filled.
 * TODO(amine): FORM_ENDPOINT_TBD, e.g. create a free Formspree form and paste "https://formspree.io/f/xxxx".
 */
export const FORM_ENDPOINT = 'FORM_ENDPOINT_TBD';

/**
 * "Starting from" prices per service. null shows "A fixed quote after a free call".
 * TODO(amine): PRICE_TBD, decide your starting prices (e.g. "€2,500"). Keep them in EUR for EU/US clients.
 */
export const PRICES: Record<'docs' | 'mlops' | 'speech' | 'workshop', string | null> = {
  docs: null,
  mlops: null,
  speech: null,
  workshop: null,
};
