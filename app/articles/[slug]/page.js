import Link from 'next/link';
import { Band, Bands, Btn, Html, Page, Phead } from '@/components/blocks';
import { PostRow } from '@/components/post-row';
import { POSTS } from '@/content';

// One page for each entry in POSTS. Any other address here is a 404
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

async function find(params) {
  const { slug } = await params;
  return POSTS.find(p => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { title, sum } = await find(params);
  return { title, description: sum };
}

export default async function ArticlePage({ params }) {
  const p = await find(params);
  return (
    <Page>
      <Phead className="folder-m" h={p.title} crumb={<><Link href="/articles">Articles</Link>{` / ${p.read}`}</>}><p className="by">{`Offhand, ${p.date}`}</p></Phead>
      <Bands>
        <Band bg="white" tab="Article"><article className="article">
          <p style={{ fontWeight: 600 }}>{p.sum}</p>
          <Html as="div" html={p.body} />
          <p className="row-btns"><Btn href="/articles" kind="ghost sm">All articles</Btn></p>
        </article></Band>
        <Band bg="sky" tab="Read next"><div className="posts">{POSTS.filter(q => q !== p).slice(0, 2).map(q => <PostRow post={q} key={q.slug} />)}</div></Band>
      </Bands>
    </Page>
  );
}
