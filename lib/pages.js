/* Every address on the site, for the sitemap. New industries, services and articles are added by themselves. */
import { INDUSTRIES, POSTS, SERVICES } from '@/content';
import { TRADES } from '@/content-custom';

export const PAGES = [
  '', '/services', '/industries', '/demo', '/calculator', '/systems', '/how-it-works', '/articles', '/about', '/start', '/book', '/data', '/privacy',
  ...INDUSTRIES.map(i => `/industries/${i.slug}`), ...SERVICES.map(s => `/services/${s.slug}`), ...POSTS.map(p => `/articles/${p.slug}`),
  // the custom side
  '/custom', '/custom/industries', '/custom/build', '/custom/the-96', '/custom/clients', '/custom/start', ...TRADES.map(t => `/custom/industries/${t.id}`),
];
