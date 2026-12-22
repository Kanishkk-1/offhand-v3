import { notFound } from 'next/navigation';
import { Band, Bands, Page, Phead } from '@/components/blocks';
import { DeskForm } from '@/components/forms/desk-form';
import { INDUSTRIES } from '@/content';

export const metadata = { title: 'Your own desk', robots: { index: false } };

/* For you, not for visitors: drop in a customer's document and records, and the same AI reads them. Made for the free teardowns.
   It only exists with `npm run dev`. On the finished site this address shows "That page isn't here". */
export default function DeskPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return (
    <Page>
      <Phead h="Your own <mark>desk.</mark>" p="Only on this computer. Visitors never see this page. The document goes to Claude, made by Anthropic, which keeps it for up to 30 days, so only use papers you are allowed to share." />
      <Bands><Band bg="white" tab="Read a real document"><DeskForm trades={INDUSTRIES.map(i => [i.slug, i.n])} /></Band></Bands>
    </Page>
  );
}
