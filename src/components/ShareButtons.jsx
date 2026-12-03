import { useState } from 'react';
import { SITE } from '../data/site';
import Icon from './Icon';

export default function ShareButtons({ title, path }) {
  const [copied, setCopied] = useState(false);
  const url = encodeURIComponent(`${SITE.origin}${path}`);
  const t = encodeURIComponent(title);
  const plus = title.replace(/ /g, '+');

  const copy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard tidak tersedia */ }
  };
  const rel = 'nofollow noreferrer';
  return (
    <div className="ss-wrapper">
      <a className="ss cp" href={path} aria-label="Copy Url" onClick={copy} title={copied ? 'Tersalin!' : 'Copy link'}>
        <Icon name={copied ? 'share_cp2' : 'share_cp1'} />
      </a>
      <a className="ss fb" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel={rel} aria-label="Share to Facebook"><Icon name="share_fb" /></a>
      <a className="ss tw" href={`https://twitter.com/intent/tweet?text=${plus}&url=${url}`} target="_blank" rel={rel} aria-label="Tweet This Article"><Icon name="share_tw" /></a>
      <a className="ss wa" href={`https://api.whatsapp.com/send?text=${plus}%20${url}`} target="_blank" rel={rel} aria-label="Share on WhatsApp"><Icon name="share_wa" /></a>
      <a className="ss email" href={`mailto:?subject=${t}&body=${url}`} target="_blank" rel={rel} aria-label="Email this article"><Icon name="share_email" /></a>
      <a className="ss tg" href={`https://t.me/share/url?url=${url}&text=${plus}`} target="_blank" rel={rel} aria-label="Share on Telegram"><Icon name="share_tg" /></a>
    </div>
  );
}
