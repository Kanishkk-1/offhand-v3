import { Band, Bands, Page, Phead } from '@/components/blocks';
import { PostRow } from '@/components/post-row';
import { POSTS } from '@/content';

export const metadata = {
  title: 'Articles: plain talk about AI and paperwork',
  description: 'Short pieces for owners and office managers. No jargon, and nothing you have to buy to use them.',
};

export default function ArticlesPage() {
  return (
    <Page>
      <Phead h="Plain talk about <mark>AI and paperwork.</mark>" p="Short pieces for owners and office managers. No jargon, and nothing you have to buy to use them." />
      <Bands>
        <Band bg="white" tab="Articles"><div className="posts">{POSTS.map(p => <PostRow post={p} key={p.slug} arrow />)}</div></Band>
      </Bands>
    </Page>
  );
}
