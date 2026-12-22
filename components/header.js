/* The menu, and what goes in its two panels. Both are built from content.js */
import Link from 'next/link';
import { INDUSTRIES, SERVICES } from '@/content';
import { NUM } from '@/lib/trades';
import { Art } from './art';
import { Menu } from './menu';

const industries = <>
  {INDUSTRIES.map(i => <Link className="ddi" style={{ '--c': i.c, '--cd': i.cd }} href={`/industries/${i.slug}`} key={i.slug}><Art name={i.art} /><b>{i.n}</b><span>{i.who}</span></Link>)}
  <Link className="ddi plain" href="/industries"><b>{`See all ${NUM.toLowerCase()}`}</b><span>Or tell us what lands on your desk</span></Link>
</>;

const services = SERVICES.map(s => <Link className="ddi plain" href={`/services/${s.slug}`} key={s.slug}><b>{s.name}</b><span>{s.line}</span></Link>);

export const Header = () => <Menu industries={industries} services={services} />;
