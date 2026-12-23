import { Btn, Page, Phead } from '@/components/blocks';

export const metadata = { title: 'Page not found' };

// Next.js sends this along with every page, so keep it small
export default function NotFound() {
  return (
    <Page>
      <Phead h="That page <mark>isn’t here.</mark>" p="The address may have a typo in it, or the page may have moved.">
        <div className="row-btns"><Btn href="/" kind="hi">Go to the home page</Btn><Btn href="/industries" kind="ghost">See it in my line of work</Btn></div>
      </Phead>
    </Page>
  );
}
