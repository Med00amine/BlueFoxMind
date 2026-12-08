/**
 * Everything you are likely to change lives here.
 * Search the repo for "TODO(amine)" (or run `npm run todos`) to see what is still open.
 */

export const SITE = {
  name: 'BlueFox Mind',
  // TODO(amine): confirm once bluefoxmind.com is bought (also update astro.config.mjs and public/robots.txt).
  url: 'https://bluefoxmind.com',
  founder: 'Mohamed Amine Bouzoffara',
  founderShort: 'Mohamed Amine',
  location: 'Tunis, Tunisia',
  timezone: 'UTC+1',
};

export const CONTACT = {
  // TODO(amine): create this mailbox when the domain is live (Cloudflare Email Routing → your Gmail is free).
  email: 'hello@bluefoxmind.com',
  linkedin: 'https://www.linkedin.com/in/amine-bsf/',
  github: 'https://github.com/Med00amine',
  whatsappNumber: '+216 23 189 776',
  whatsappLink: 'https://wa.me/21623189776',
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
 * TODO(amine): FORM_ENDPOINT_TBD — e.g. create a free Formspree form and paste "https://formspree.io/f/xxxx".
 */
export const FORM_ENDPOINT = 'FORM_ENDPOINT_TBD';

/**
 * "Starting from" prices per service. null → "Fixed quote after a 30-minute call".
 * TODO(amine): PRICE_TBD — decide your starting prices (e.g. "€2,500"). Keep them in EUR for EU/US clients.
 */
export const PRICES: Record<'docs' | 'mlops' | 'speech' | 'workshop', string | null> = {
  docs: null,
  mlops: null,
  speech: null,
  workshop: null,
};

/**
 * Founder photo. Put a square-ish JPG/PNG at src/assets/founder.jpg and set this to true.
 * TODO(amine): add a real photo (natural light, plain background, shoulders up).
 */
export const HAS_FOUNDER_PHOTO = false;
