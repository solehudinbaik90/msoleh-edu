import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePageHeader from '../hooks/usePageHeader';
import { getPage } from '../services/api';
import HtmlContent from '../components/HtmlContent';
import NotFound from './NotFound';

// Halaman statis: profil, fasilitas, gallery, kontak, jurusan, dokumen
export default function StaticPage({ pageKey }) {
  const { data, loading } = useAsync(() => getPage(pageKey), [pageKey]);
  useBodyClass('wp-singular page-template-default page');
  useDocumentTitle(data?.title);
  usePageHeader(data?.heading || data?.title, data?.image);
  if (loading) return null;
  if (!data) return <NotFound />;
  return (
    <article id={`page-${pageKey}`} className="page type-page status-publish">
      <div className="inside-article">
        <HtmlContent className="entry-content" html={data.html} />
      </div>
    </article>
  );
}
