import H from '../config/hotel.js';

/* Image helper: URLs / local paths pass through, otherwise treated as an Unsplash photo id */
export const src = (id, w = 1200) =>
  /^(https?:|\/|\.\/|images\/|data:)/.test(id)
    ? id
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const money = n => H.currency + Number(n).toLocaleString('en-IN');
export const waLink = msg => `https://wa.me/${H.contact.whatsapp}?text=${encodeURIComponent(msg)}`;

export const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const today = () => iso(new Date());
export const addDays = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
export const nightsBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
export const fmtDate = d => (d ? new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
export const prefersReducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Sends an enquiry. Never pretends success: 'sent' only when the endpoint answered OK. */
export async function submitEnquiry(subject, lines) {
  const text = `${subject}\n\n${lines.join('\n')}`;
  if (!H.formEndpoint) return { status: 'ready', subject, text };
  try {
    const res = await fetch(H.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, message: text })
    });
    if (!res.ok) throw new Error(String(res.status));
    return { status: 'sent', subject, text };
  } catch {
    return { status: 'error', subject, text };
  }
}

/* Structured data */
export function hotelJsonLd() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Hotel', name: H.name, description: H.description, url: H.siteUrl,
    image: H.hero.images.map(i => src(i, 1200)), telephone: H.contact.phoneRaw, email: H.contact.email,
    address: { '@type': 'PostalAddress', streetAddress: H.contact.address, addressLocality: H.city, addressRegion: H.region, addressCountry: H.country },
    geo: { '@type': 'GeoCoordinates', latitude: H.contact.lat, longitude: H.contact.lng },
    checkinTime: '14:00', checkoutTime: '11:00',
    amenityFeature: H.facilities.map(f => ({ '@type': 'LocationFeatureSpecification', name: f.title, value: true })),
    sameAs: Object.values(H.social).filter(Boolean)
  };
  if (H.starRating) ld.starRating = { '@type': 'Rating', ratingValue: H.starRating };
  if (H.rating?.value && H.rating?.count)
    ld.aggregateRating = { '@type': 'AggregateRating', ratingValue: H.rating.value, reviewCount: H.rating.count };
  return ld;
}
export const faqJsonLd = () => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: H.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});
