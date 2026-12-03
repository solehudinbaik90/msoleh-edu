import { Link } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getHeroPosts, getLatestPosts, getGuruList } from '../services/api';
import { HeroSlider, SchoolIntro, JurusanSlider } from '../components/Sliders';
import { PostCardFeatured, PostCardRow } from '../components/PostCard';
import GuruCard from '../components/GuruCard';
import Icon from '../components/Icon';

export default function Home() {
  useBodyClass('home wp-singular page-template-default page page-id-10986 full-width-content');
  useDocumentTitle('');
  const hero = useAsync(getHeroPosts);
  const news = useAsync(() => getLatestPosts(6));
  const guru = useAsync(getGuruList);

  return (
    <article id="post-10986" className="post-10986 page type-page status-publish">
      <div className="inside-article">
        <div className="entry-content">
          {hero.data && <HeroSlider posts={hero.data} />}
          <SchoolIntro />
          <JurusanSlider />

          <div className="gb-element-04e46856">
            <div className="gb-element-ddf48cd7">
              <h2 className="gb-text gb-text-15ff5f7e">Berita Sekolah</h2>
              <Link className="gb-text-ab562818" to="/artikel"><span className="gb-text">Lihat Semua</span><span className="gb-shape"><Icon name="arrowRight" /></span></Link>
            </div>
            {news.data && (
              <>
                <div><div><PostCardFeatured post={news.data[0]} /></div></div>
                <div><div>{news.data.slice(1).map((p) => <PostCardRow key={p.slug} post={p} />)}</div></div>
              </>
            )}
          </div>

          <div className="gb-element-4a3caf9e">
            <div className="gb-element-52ded70d">
              <h2 className="gb-text gb-text-b5144e21">Tenaga Pengajar</h2>
              <Link className="gb-text-0eef147a" to="/guru"><span className="gb-text">Lihat Semua</span><span className="gb-shape"><Icon name="arrowRight" /></span></Link>
            </div>
            <div>
              <div className="gb-looper-add94c6f">{guru.data?.slice(0, 6).map((g) => <GuruCard key={g.slug} guru={g} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
