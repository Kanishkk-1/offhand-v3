import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Besley, Bricolage_Grotesque, Caveat } from 'next/font/google';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Shell } from '@/components/shell';
import { SiteState } from '@/components/site-state';
import { SITE } from '@/settings';
import './styles.css';

/* Next.js downloads the fonts when the site is built and serves them itself. The :root block in site.css says which one is used where.
   adjustFontFallback is off so that signs a font does not have, such as arrows, still come from the fallbacks listed there. */
const head = Besley({ variable: '--font-head', subsets: ['latin'], adjustFontFallback: false });
const body = Atkinson_Hyperlegible_Next({ variable: '--font-body', subsets: ['latin'], adjustFontFallback: false });
const mono = Atkinson_Hyperlegible_Mono({ variable: '--font-mono', subsets: ['latin'], adjustFontFallback: false });
const hand = Caveat({ variable: '--font-hand', subsets: ['latin'], adjustFontFallback: false });
const logo = Bricolage_Grotesque({ variable: '--font-logo', subsets: ['latin'], axes: ['opsz'], adjustFontFallback: false });

// Every page sets its own title and description. " | Offhand" is added here. The tab icon and the picture for shared links are the image files in this folder
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { template: '%s | Offhand', default: 'Offhand' },
  alternates: { canonical: './' },
  openGraph: { siteName: 'Offhand', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={[head, body, mono, hand, logo].map(f => f.variable).join(' ')}>
      <SiteState><Shell header={<Header />} footer={<Footer />}>{children}</Shell></SiteState>
    </html>
  );
}
