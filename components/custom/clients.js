'use client';
import { HeadRing, Page } from './ui';

export const Clients = ({ people }) => (
  <Page className="p-clients">
    <section className="wrap head" data-hero><HeadRing /><h1 data-in="focus .1">Seven people who <em>let go.</em></h1><p className="lede" data-up="" data-delay=".7">Real businesses, in their own words. Each has a site you can visit.</p></section>
    {people.map((p) => <section className="voice wrap" key={p.n}><blockquote data-read="">“{p.say}”</blockquote><div data-up=""><b>{p.n}</b><a href={p.url} target="_blank" rel="noopener">{p.site}</a></div></section>)}
  </Page>);
