import { useEffect } from 'react';
import H from '../config/hotel.js';
import { src } from '../lib/utils.js';

function setTag(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement(create); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/* Per-page title, description, canonical, Open Graph and JSON-LD */
export default function Seo({ title, description, path = '/', jsonLd = [] }) {
  const ldKey = JSON.stringify(jsonLd);
  useEffect(() => {
    const url = H.siteUrl + path;
    document.title = title;
    setTag('meta[name="description"]', 'meta', { name: 'description', content: description });
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    setTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
    setTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
    setTag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
    setTag('meta[property="og:type"]', 'meta', { property: 'og:type', content: 'website' });
    setTag('meta[property="og:image"]', 'meta', { property: 'og:image', content: src(H.hero.images[0], 1200) });
    setTag('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: 'summary_large_image' });
    const scripts = JSON.parse(ldKey).map(obj => {
      const s = document.createElement('script');
      s.type = 'application/ld+json'; s.dataset.seo = '1'; s.textContent = JSON.stringify(obj);
      document.head.appendChild(s); return s;
    });
    return () => scripts.forEach(s => s.remove());
  }, [title, description, path, ldKey]);
  return null;
}
