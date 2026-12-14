import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePageHeader from '../hooks/usePageHeader';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { getPostsByCategory, getPostsByTag, getCategoryLabel, getTagLabel } from '../services/api';
import { SITE } from '../data/site';
import { PostCardFeatured, PostCardRow } from '../components/PostCard';
import { Pagination, LoadMore } from '../components/Pagination';
import NotFound from './NotFound';

// type: 'blog' (/artikel) | 'category' | 'tag'
export default function Archive({ type }) {
  const { slug, page: pageParam } = useParams();
  const page = Math.max(1, parseInt(pageParam || '1', 10));
  const per = SITE.postsPerPage;
  const [extra, setExtra] = useState(0);

  const fetcher = type === 'tag' ? () => getPostsByTag(slug) : () => getPostsByCategory(type === 'blog' ? 'artikel' : slug);
  const { data, loading } = useAsync(fetcher, [type, slug]);

  useEffect(() => setExtra(0), [type, slug, page]);

  const base = type === 'blog' ? '/artikel' : `/${type}/${slug}`;
  const label = type === 'tag' ? getTagLabel(slug) : type === 'category' ? getCategoryLabel(slug) : 'Artikel';
  useBodyClass(
    type === 'blog' ? 'blog post-image-below-header generate-columns-activated infinite-scroll'
      : `archive ${type} ${type}-${slug} post-image-below-header generate-columns-activated infinite-scroll`
  );
  useDocumentTitle(label);
  const heading = type === 'tag' ? data?.[0]?.tags.find((t) => t.slug === slug)?.name || label : label;
  usePageHeader(heading);

  const total = data ? Math.max(1, Math.ceil(data.length / per)) : 1;
  const loaded = page + extra;
  const hasMore = !!data && loaded < total;
  const loadMore = useCallback(() => setExtra((e) => e + 1), []);
  const sentinel = useInfiniteScroll(loadMore, hasMore);

  if (loading) return <div className="generate-columns-container" />;
  if (!data || (data.length === 0 && type !== 'blog') || page > total) return <NotFound />;

  const items = data.slice((page - 1) * per, loaded * per);
  return (
    <>
      <div className="generate-columns-container">
        {items.map((p, i) => (page === 1 && i === 0 ? <PostCardFeatured key={p.slug} post={p} columns /> : <PostCardRow key={p.slug} post={p} columns />))}
        <Pagination base={base} page={page} totalPages={total} />
      </div>
      <LoadMore onClick={loadMore} hasMore={hasMore} sentinelRef={sentinel} />
    </>
  );
}
