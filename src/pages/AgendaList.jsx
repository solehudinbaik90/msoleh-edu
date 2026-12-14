import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePageHeader from '../hooks/usePageHeader';
import { getAgendaList } from '../services/api';
import AgendaCard from '../components/AgendaCard';

export default function AgendaList() {
  useBodyClass('archive post-type-archive post-type-archive-agenda post-image-below-header infinite-scroll');
  useDocumentTitle('Agenda');
  usePageHeader('Agenda');
  const { data } = useAsync(getAgendaList);
  return <>{data?.map((a) => <AgendaCard key={a.slug} item={a} />)}</>;
}
