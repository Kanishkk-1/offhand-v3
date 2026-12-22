/* One article in a list. */
import Link from 'next/link';

export const PostRow = ({ post: p, arrow }) => (
  <Link className="post-row" href={`/articles/${p.slug}`}>
    <small>{p.date}<br />{p.read}</small><div><h3>{p.title}</h3><p>{p.sum}</p></div>
    {arrow && <span className="arr" aria-hidden="true" style={{ fontWeight: 800, fontSize: 27 }}>→</span>}
  </Link>
);
