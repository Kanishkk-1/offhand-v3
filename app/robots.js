/* /robots.txt: search engines may read everything except the addresses the forms send to */
import { SITE } from '@/settings';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE.url}/sitemap.xml` };
}
