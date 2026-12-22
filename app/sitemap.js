/* /sitemap.xml, so Google finds every page */
import { PAGES } from '@/lib/pages';
import { SITE } from '@/settings';

export default function sitemap() {
  return PAGES.map(path => ({ url: SITE.url + path }));
}
