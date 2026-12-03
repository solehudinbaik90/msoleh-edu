import { Link, useParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getPost } from '../services/api';
import ShareButtons from '../components/ShareButtons';
import Breadcrumb from '../components/Breadcrumb';
import HtmlContent from '../components/HtmlContent';
import Icon from '../components/Icon';
import NotFound from './NotFound';

export default function SinglePost() {
  const { slug } = useParams();
  const { data: post, loading } = useAsync(() => getPost(slug), [slug]);
  useBodyClass('wp-singular post-template-default single single-post single-format-standard post-image-above-header featured-image-active');
  useDocumentTitle(post?.title);

  if (loading) return null;
  if (!post) return <NotFound />;

  return (
    <article id={`post-${post.slug}`} className="dynamic-content-template post has-post-thumbnail">
      <div className="gb-element-7f6df8aa single_content">
        <div className="gb-element-e19a450a">
          <div className="gb-element-8a555194" />
          <p className="gb-text gb-text-394a8b95">Share</p>
          <ShareButtons title={post.title} path={`/${post.slug}`} />
        </div>
        <div className="gb-container gb-container-9d453962 entry-content" id="post-content">
          <div className="gb-element-61b6c8b2">
            {post.image && (
              <div className="gb-element-71fccca4">
                <figure className="gb-block-image gb-block-image-289d05d7"><img src={post.image} className="gb-image-289d05d7" alt={post.title} /></figure>
              </div>
            )}
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Artikel', to: '/artikel' }, { label: post.category.name, to: `/category/${post.category.slug}` }, { label: post.title }]} />
            <div className="gb-container gb-container-f5921ff7" id="title">
              <h1 className="gb-headline gb-headline-4c329f9e gb-headline-text gb-headline-4c859f9e">{post.title}</h1>
              <div className="gb-container gb-container-420ed5bf">
                <div className="gb-container gb-container-8988e7fd">
                  <p className="gb-headline gb-headline-4a979c52"><span className="gb-icon"><Icon name="user" /></span><span className="gb-headline-text">{post.author}</span></p>
                  <p className="gb-headline gb-headline-a98e691c"><span className="gb-icon"><Icon name="date" /></span><span className="gb-headline-text"><time className="entry-date" dateTime={post.date}>{post.dateLong}</time></span></p>
                </div>
                <div className="gb-container gb-container-370ba6fe">
                  <a className="gb-button gb-button-1d617e5d" href="#comments"><span className="gb-icon"><Icon name="comment" /></span><span className="gb-button-text">No Comments</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="gb-element-b83aed53">
            <HtmlContent html={post.content} />
            {post.tags.length > 0 && (
              <div>
                <div className="taxonomy-post_tag wp-block-post-terms">
                  {post.tags.map((t) => <Link key={t.slug} to={`/tag/${t.slug}`}>{t.name}</Link>)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="gb-element-5de167d3">
        <div className="gb-container gb-container-b7a5dd40" id="comments">
          <h2 className="gb-headline gb-headline-7314e701 gb-headline-text">No comments</h2>
        </div>
      </div>
    </article>
  );
}
