import { useSite } from '../context/SiteContext';

export default function PageHeader() {
  const { pageHeader } = useSite();
  if (!pageHeader) return null;
  return (
    <>
      {pageHeader.image && (
        <div className="featured-image page-header-image grid-container grid-parent">
          <img width="1200" height="655" src={pageHeader.image} className="attachment-full size-full" alt="" />
        </div>
      )}
      <div className="gb-element-e750f9fb">
        <div className="gb-element-e54417d4">
          <h1 className="gb-headline gb-headline-7284cd8f gb-headline-text">{pageHeader.title}</h1>
        </div>
      </div>
    </>
  );
}
