import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function AgendaCard({ item }) {
  return (
    <article className="agenda has-post-thumbnail">
      <div className="gb-element-6684ad2b">
        <div className="gb-element-4569de35">
          <p className="gb-text gb-text-a01c822c">{item.day}</p>
          <div className="gb-element-36a7715f">
            <p className="gb-text gb-text-4c4a4bd5">{item.month}</p>
            <p className="gb-text gb-text-5396b21d">{item.year}</p>
          </div>
        </div>
        <div>
          <h3 className="gb-text gb-text-1cb82b91"><Link to={`/agenda/${item.slug}`}>{item.title}</Link></h3>
          <div className="gb-element-d4761903">
            <p className="gb-text-7a944900"><span className="gb-shape"><Icon name="clock" /></span><span className="gb-text">{item.time}</span></p>
            <p className="gb-text-14165d5f"><span className="gb-shape"><Icon name="pin" /></span><span className="gb-text">{item.place}</span></p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function AgendaRelated({ item }) {
  return (
    <div className="gb-loop-item gb-loop-item-e835d28f agenda has-post-thumbnail">
      <div className="gb-element-4e23f3e3">
        <p className="gb-text gb-text-eb7da3a6">{item.day}</p>
        <div className="gb-element-36a7715f">
          <p className="gb-text gb-text-d8709b66">{item.month}</p>
          <p className="gb-text gb-text-5396b21d">{item.year}</p>
        </div>
      </div>
      <div>
        <h3 className="gb-text gb-text-1cb82b91"><Link to={`/agenda/${item.slug}`}>{item.title}</Link></h3>
        <div className="gb-element-d47sd3">
          <p className="gb-text-97a75fe4"><span className="gb-shape"><Icon name="clock" /></span><span className="gb-text">{item.time}</span></p>
          <p className="gb-text-f9221083"><span className="gb-shape"><Icon name="pin" /></span><span className="gb-text">{item.place}</span></p>
        </div>
      </div>
    </div>
  );
}
