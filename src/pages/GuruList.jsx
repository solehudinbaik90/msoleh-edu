import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePageHeader from '../hooks/usePageHeader';
import { getGuruList } from '../services/api';
import GuruCard from '../components/GuruCard';

export default function GuruList() {
  useBodyClass('wp-singular page-template-default page page-id-11032');
  useDocumentTitle('Guru');
  usePageHeader('Guru');
  const { data } = useAsync(getGuruList);
  return (
    <article id="post-11032" className="post-11032 page type-page status-publish">
      <div className="inside-article">
        <div className="entry-content">
          <div><div><div className="gb-looper-add94c6f">{data?.map((g) => <GuruCard key={g.slug} guru={g} />)}</div></div></div>
        </div>
      </div>
    </article>
  );
}
