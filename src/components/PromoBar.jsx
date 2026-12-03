import { useSite } from '../context/SiteContext';
import Icon from './Icon';

// Bar hitam di paling atas (demo theme.co.id) - bisa ditutup
export default function PromoBar() {
  const { promoVisible, hidePromo } = useSite();
  if (!promoVisible) return null;
  return (
    <div className="gb-element-fcaa99d5" id="myDIV">
      <a className="gb-text-fb7e7bac" href="https://theme.co.id/product/mobischool" target="_blank" rel="noopener noreferrer">
        <span className="gb-shape"><Icon name="promoLogo" /></span>
        <span className="gb-text"><strong>theme.</strong>co.id</span>
      </a>
      <div className="gb-element-8d8f408b">
        <a className="gb-text gb-text-1ce48987" href="https://theme.co.id/product/mobischool" target="_blank" rel="noopener noreferrer">Buy Now</a>
        <button className="gb-text-3fbf57ca no_but" onClick={hidePromo} aria-label="Tutup">
          <span className="gb-shape"><Icon name="promoClose" /></span>
        </button>
      </div>
    </div>
  );
}
