import { useEffect, useRef, useState } from 'react';
import H from '../config/hotel.js';
import Icon from './Icon.jsx';
import { Reveal } from './ui.jsx';
import { useBooking } from '../lib/BookingContext.jsx';
import { addDays, fmtDate, money, nightsBetween, submitEnquiry, today, waLink } from '../lib/utils.js';

const MAX_ADULTS = Math.max(...H.rooms.map(r => r.guests), 2) * 2;

/* Shows the honest outcome of an enquiry: ready-to-send, received by endpoint, or failed. */
export function ResultBox({ res, light }) {
  if (!res) return null;
  const C = H.contact;
  const mail = `mailto:${C.email}?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.text)}`;
  return (
    <div className={`result ${light ? 'result--light' : ''} ${res.status === 'error' ? 'err' : ''}`} role="status" aria-live="polite">
      {res.status === 'sent' && (
        <><strong>Thank you — your enquiry has been received.</strong><br />
          The hotel will contact you to confirm availability and the final rate. This is not yet a confirmed booking.</>
      )}
      {res.status === 'ready' && (
        <><strong>Your enquiry is ready — it has not been sent yet.</strong><br />
          Choose how you would like to send it. The hotel will reply to confirm availability; nothing is booked until you receive written confirmation.</>
      )}
      {res.status === 'error' && <>Sorry, we could not submit the form just now. Please send it using one of the options below.</>}
      {res.status !== 'sent' && (
        <div className="btns">
          <a className="btn btn--wa btn--sm" target="_blank" rel="noopener noreferrer" href={waLink(res.text)}><Icon name="wa" /> Send on WhatsApp</a>
          <a className={`btn ${light ? 'btn--dark' : 'btn--ghost'} btn--sm`} href={mail}><Icon name="mail" /> Send by Email</a>
        </div>
      )}
    </div>
  );
}

const blank = () => ({
  name: '', phone: '', email: '', room: '',
  checkIn: addDays(today(), 1), checkOut: addDays(today(), 2),
  adults: 2, children: 0, message: ''
});

export default function BookingSection() {
  const { draft } = useBooking();
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const [f, setF] = useState(blank);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [dateErr, setDateErr] = useState('');
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const C = H.contact;

  /* apply a pre-fill request from a room card, offer or the hero availability bar */
  useEffect(() => {
    if (!draft.id) return;
    const p = draft.patch || {};
    setF(s => {
      const n = { ...s, ...p };
      if (!n.checkOut || n.checkOut <= n.checkIn) n.checkOut = addDays(n.checkIn, 1);
      return n;
    });
    setRes(null);
    const t = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 900);
    return () => clearTimeout(t);
  }, [draft.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const setIn = v => setF(s => ({ ...s, checkIn: v, checkOut: !s.checkOut || s.checkOut <= v ? addDays(v, 1) : s.checkOut }));

  const room = H.rooms.find(r => r.id === f.room);
  const valid = f.checkIn && f.checkOut && f.checkOut > f.checkIn;
  const n = valid ? nightsBetween(f.checkIn, f.checkOut) : 0;

  const submit = async e => {
    e.preventDefault();
    if (!formRef.current.reportValidity()) return;
    if (!valid) { setDateErr('Check-out must be after check-in.'); return; }
    setDateErr(''); setBusy(true);
    const out = await submitEnquiry(`Booking enquiry – ${H.name}`, [
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Email: ${f.email}`,
      `Check-in: ${fmtDate(f.checkIn)}`, `Check-out: ${fmtDate(f.checkOut)} (${n} night${n > 1 ? 's' : ''})`,
      `Guests: ${f.adults} adults, ${f.children} children`,
      `Room: ${room ? room.name : 'No preference'}`, `Requests: ${f.message || '—'}`
    ]);
    setRes(out); setBusy(false);
  };

  return (
    <section className="sec sec--dark" id="book">
      <div className="wrap book">
        <Reveal className="book__form">
          <p className="eyebrow eyebrow--light">Booking Enquiry</p>
          <h2>Plan your stay</h2>
          <p className="lead">Send us your dates and we will reply with availability and the final rate. <strong>This is an enquiry, not a confirmed reservation.</strong></p>
          <form ref={formRef} onSubmit={submit} noValidate>
            <div className="grid2">
              <label>Full name<input ref={nameRef} required autoComplete="name" value={f.name} onChange={e => set('name', e.target.value)} /></label>
              <label>Phone / WhatsApp<input type="tel" required autoComplete="tel" value={f.phone} onChange={e => set('phone', e.target.value)} /></label>
              <label>Email<input type="email" required autoComplete="email" value={f.email} onChange={e => set('email', e.target.value)} /></label>
              <label>Room preference
                <select value={f.room} onChange={e => set('room', e.target.value)}>
                  <option value="">No preference</option>
                  {H.rooms.map(r => <option key={r.id} value={r.id}>{r.name} – from {money(r.price)}</option>)}
                </select>
              </label>
              <label>Check-in<input type="date" required min={today()} value={f.checkIn} onChange={e => setIn(e.target.value)} /></label>
              <label>Check-out<input type="date" required min={addDays(f.checkIn || today(), 1)} value={f.checkOut} onChange={e => set('checkOut', e.target.value)} /></label>
              <label>Adults
                <select value={f.adults} onChange={e => set('adults', +e.target.value)}>
                  {Array.from({ length: MAX_ADULTS }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                </select>
              </label>
              <label>Children
                <select value={f.children} onChange={e => set('children', +e.target.value)}>
                  {Array.from({ length: 7 }, (_, i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </label>
            </div>
            <label>Special requests
              <textarea rows="3" value={f.message} onChange={e => set('message', e.target.value)}
                placeholder="Bed type, early check-in, celebrations, airport pick-up…" />
            </label>
            {dateErr && <p role="alert" style={{ color: '#f0a09d' }}>{dateErr}</p>}
            {room && valid && (
              <div className="estimate">
                <strong>Indicative estimate:</strong> {n} night{n > 1 ? 's' : ''} × {money(room.price)} = <strong>{money(n * room.price)}</strong>{' '}
                <span className="tiny">(taxes extra; not a quote or confirmation)</span>
              </div>
            )}
            <button type="submit" className="btn btn--gold btn--block" disabled={busy}>{busy ? 'Sending…' : 'Prepare My Enquiry'}</button>
            <ResultBox res={res} />
          </form>
        </Reveal>

        <Reveal as="aside" className="book__side">
          <h3>Direct contact</h3>
          <div className="direct">
            <a className="btn btn--wa" target="_blank" rel="noopener noreferrer" href={waLink(`Hello ${H.name}, I'd like to enquire about a stay.`)}><Icon name="wa" /> WhatsApp Us</a>
            <a className="btn btn--ghost" href={`tel:${C.phoneRaw}`} style={{ color: '#fff' }}><Icon name="phone" /> Call {C.phone}</a>
          </div>
          <h3>Pricing &amp; policies</h3>
          <dl className="pol">
            {H.policies.map(p => <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>)}
          </dl>
          <p className="tiny">{H.policyNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
