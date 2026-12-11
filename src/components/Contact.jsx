import { useState } from 'react';
import H from '../config/hotel.js';
import Icon from './Icon.jsx';
import { Reveal } from './ui.jsx';
import { ResultBox } from './BookingSection.jsx';
import { submitEnquiry, waLink } from '../lib/utils.js';

export default function Contact() {
  const C = H.contact;
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const d = 0.008; // map bounding-box half-size

  const submit = async e => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setBusy(true);
    setRes(await submitEnquiry(`Website message – ${H.name}`, [`Name: ${f.name}`, `Email: ${f.email}`, `Message: ${f.message}`]));
    setBusy(false);
  };

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${C.lng - d},${C.lat - d / 1.5},${C.lng + d},${C.lat + d / 1.5}&layer=mapnik&marker=${C.lat},${C.lng}`;

  return (
    <section className="sec" id="contact">
      <div className="wrap contact">
        <Reveal className="contact__info">
          <p className="eyebrow">Contact</p>
          <h2>We'd love to hear from you</h2>
          <ul className="clist">
            <li><Icon name="pin" /><span>{C.address}</span></li>
            <li><Icon name="phone" /><a href={`tel:${C.phoneRaw}`}>{C.phone}</a></li>
            <li><Icon name="wa" /><a href={waLink('Hello!')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            <li><Icon name="mail" /><a href={`mailto:${C.email}`}>{C.email}</a></li>
            <li><Icon name="clock" /><span>{C.hours}</span></li>
          </ul>
          <form onSubmit={submit} noValidate>
            <label>Name<input required autoComplete="name" value={f.name} onChange={e => set('name', e.target.value)} /></label>
            <label>Email<input type="email" required autoComplete="email" value={f.email} onChange={e => set('email', e.target.value)} /></label>
            <label>Message<textarea rows="4" required value={f.message} onChange={e => set('message', e.target.value)} /></label>
            <button type="submit" className="btn btn--dark" disabled={busy}>{busy ? 'Sending…' : 'Send Message'}</button>
            <ResultBox res={res} light />
          </form>
        </Reveal>
        <Reveal className="contact__map">
          <iframe title="Hotel location map" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="tiny" target="_blank" rel="noopener noreferrer"
            href={`https://www.openstreetmap.org/?mlat=${C.lat}&mlon=${C.lng}#map=${H.mapZoom}/${C.lat}/${C.lng}`}>Open in OpenStreetMap ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
