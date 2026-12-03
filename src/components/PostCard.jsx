import { Link } from 'react-router-dom';

const catPath = (c) => `/category/${c.slug}`;

// Kartu besar (item pertama): teks di atas, gambar 16:9 di bawah
export function PostCardFeatured({ post, columns = false }) {
  return (
    <article id={`post-${post.slug}`} className={`dynamic-content-template post has-post-thumbnail${columns ? ' generate-columns tablet-grid-50 mobile-grid-100 grid-parent grid-50' : ''}`}>
      <div className="gb-element-8587ba7a">
        <div className="gb-element-8f83a2d7">
          <p className="gb-text gb-text-cd8f19f1"><Link to={catPath(post.category)} rel="tag">{post.category.name}</Link></p>
          <h2 className="gb-text gb-text-9cbdsd50"><Link to={`/${post.slug}`}>{post.title}</Link></h2>
          <p className="gb-text gb-text-9695c6bb">{post.dateShort}</p>
        </div>
        <figure className="wp-block-post-featured-image">
          <img loading="lazy" src={post.thumb || post.image} alt={post.title} className="attachment-large size-large wp-post-image"
               style={{ aspectRatio: '16/9', width: '100%', objectFit: 'cover' }} />
        </figure>
      </div>
    </article>
  );
}

// Kartu baris: thumbnail bulat kiri, teks kanan
export function PostCardRow({ post, columns = false }) {
  return (
    <article id={`post-${post.slug}`} className={`dynamic-content-template post has-post-thumbnail${columns ? ' generate-columns tablet-grid-50 mobile-grid-100 grid-parent grid-50' : ''}`}>
      <div className="gb-element-b6716981">
        <div className="gb-element-a62518a2">
          <figure className="round wp-block-post-featured-image">
            <Link to={`/${post.slug}`}>
              <img loading="lazy" src={post.thumb || post.image} alt={post.title} className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                   style={{ aspectRatio: '1', width: '100%', objectFit: 'cover' }} />
            </Link>
          </figure>
        </div>
        <div className="gb-element-67ac8b6e">
          <p className="gb-text gb-text-c8e5aff6"><Link to={catPath(post.category)}>{post.category.name}</Link></p>
          <h2 className="gb-text gb-text-f3c4fbf2 limit_mob"><Link to={`/${post.slug}`}>{post.title}</Link></h2>
          <p className="gb-text gb-text-2711bbfa">{post.dateShort}</p>
          <p className="gb-text gb-text-3f67ba30">{post.excerpt}</p>
        </div>
      </div>
    </article>
  );
}
