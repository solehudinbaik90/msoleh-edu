import { Link } from 'react-router-dom';
import useSplide from '../hooks/useSplide';
import { JURUSAN, STORIES } from '../data/site';
import Icon from './Icon';
import { SITE } from '../data/site';

// Slider utama (hero) - berita pengumuman
export function HeroSlider({ posts }) {
  const ref = useSplide(
    { type: 'loop', autoplay: true, interval: 2500, perPage: 1, perMove: 1, gap: '0px', arrows: false, pagination: true,
      breakpoints: { 1024: { perPage: 1 }, 767: { autoplay: false, perPage: 1 } } },
    [posts.length]
  );
  return (
    <div className="gb-element-0e4cfa25 splide heroslider" ref={ref}>
      <div className="gb-query-10bddebe splide__track">
        <div className="gb-looper-7d998554 splide__list">
          {posts.map((p) => (
            <div key={p.slug} className="gb-loop-item gb-loop-item-39645eed splide__slide post has-post-thumbnail"
                 style={{ '--inline-bg-image': `url(${p.image || p.thumb})` }}>
              <div className="gb-element-56458cd0 gb_wrapper">
                <p className="gb-text gb-text-2f61838d">{p.dateShort}</p>
                <h2 className="gb-text gb-text-9b475c94"><Link to={`/${p.slug}`}>{p.title}</Link></h2>
                <Link className="gb-text gb-text-97033d80" to={`/${p.slug}`}>Selengkapnya …</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Identitas sekolah + slider "story"
export function SchoolIntro() {
  const ref = useSplide(
    { type: 'slide', autoplay: false, interval: 2500, perPage: 5, perMove: 1, gap: '0px', arrows: false, pagination: true,
      breakpoints: { 1024: { perPage: 4 }, 767: { gap: '0px', pagination: false, perPage: 4 } } },
    []
  );
  return (
    <>
      <div className="gb-element-c5c345a5">
        <div className="gb-element-28c4accf">
          <img fetchpriority="high" width="384" height="384" className="gb-media-e3d24860" alt="" title="sch-logo" src={SITE.schoolLogo} />
          <span className="gb-shape gb-shape-10ebb4ec"><Icon name="verified" /></span>
        </div>
        <div className="gb-element-d300742f">
          <h1 className="gb-headline gb-headline-1ab04b2d gb-headline-text">{SITE.name}</h1>
          <p className="gb-headline gb-headline-81fe0fdc gb-headline-text">{SITE.tagline}</p>
        </div>
      </div>
      <div className="gb-element-bb9588c4 splide storyslider" ref={ref}>
        <div className="splide__track">
          <div className="gb-element-4a9792f7 splide__list">
            {STORIES.map((s, i) => (
              <div key={s.to + i} className="gb-element-631b3a1d splide__slide">
                <div className="gb-element-3c1ba98b">
                  <Link to={s.to}><img className="gb-media-b53fabaf" alt={s.alt} src={s.img} title={s.title} loading="lazy" /></Link>
                </div>
                <h2 className="gb-text gb-text-6cd9ce9a">{s.title}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// Slider jurusan
export function JurusanSlider() {
  const ref = useSplide(
    { type: 'slide', autoplay: false, rewind: true, interval: 3100, perPage: 3, perMove: 1, gap: '20px', pauseOnHover: true, pauseOnFocus: true,
      arrows: false, pagination: true, breakpoints: { 1024: { perPage: 3 }, 767: { pagination: false, gap: '10px', perPage: 2 } } },
    []
  );
  return (
    <div className="gb-element-81ff8031 splide jrslide" ref={ref}>
      <div className="gb-element-ab32d8bd">
        <h2 className="gb-text gb-text-1d0a78db">Jurusan</h2>
        <p className="gb-headline gb-headline-4dd9216f gb-headline-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit Quisque viverra ligula purus scelerisque</p>
      </div>
      <div className="splide__track">
        <div className="gb-looper-448091e8 splide__list">
          {JURUSAN.map((j) => (
            <div key={j.to} className="gb-loop-item gb-loop-item-0515ee2f splide__slide page has-post-thumbnail"
                 style={{ '--inline-bg-image': `url(${j.img})` }}>
              <div className="gb-element-6ca0f465">
                <div className="gb-element-a1f5a24f" />
                <h2 className="gb-text gb-text-2b653398 limit limit_three"><Link to={j.to}>{j.title}</Link></h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
