import type { IconName } from './components/Icon.astro';

export const contactEmail = 'support@romety.com';
export const tagline = 'Zie wie er vanavond ook uitgaat waar jij naartoe gaat, match en chat. Voor volwassenen (18+).';

export type PageKey = 'home' | 'privacy' | 'terms' | 'delete' | 'child';

/** Pagina's in menu en voet. `short` is het label in de mobiele navigatiebalk. */
export const nav: { key: PageKey; href: string; label: string; short: string; icon: IconName }[] = [
  { key: 'home', href: '/', label: 'Home', short: 'Home', icon: 'home' },
  { key: 'privacy', href: '/privacy', label: 'Privacy', short: 'Privacy', icon: 'lock' },
  { key: 'terms', href: '/voorwaarden', label: 'Voorwaarden', short: 'Voorwaarden', icon: 'file' },
  { key: 'child', href: '/kinderveiligheid', label: 'Veiligheid', short: 'Veiligheid', icon: 'shield' },
  { key: 'delete', href: '/account-verwijderen', label: 'Account', short: 'Account', icon: 'trash' },
];
