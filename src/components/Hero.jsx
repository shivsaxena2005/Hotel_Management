import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import H from '../config/hotel.js';
import { addDays, prefersReducedMotion, src, today } from '../lib/utils.js';
import { useStartEnquiry } from '../lib/BookingContext.jsx';

const MAX_GUESTS = Math.max(...H.rooms.map(r => r.guests), 2) * 2;

export default function Hero() {
  const start = useStartEnquiry();
  const mediaRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const [word, setWord] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [bar, setBar] = useState({ checkIn: addDays(today(), 1), checkOut: addDays(today(), 2), adults: 2 });
  const imgs = H.hero.images;
  const words = H.hero.rotating;

  /* background slideshow */
  useEffect(() => {
    if (H.hero.video || imgs.length < 2 || prefersReducedMotion()) return;
    const t = setInterval(() => setSlide(s => (s + 1) % imgs.length), 6500);
    return () => clearInterval(t);
  }, [imgs.length]);

  /* rotating phrase */
  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return;
    let to;
    const t = setInterval(() => {
      setFadeOut(true);
      to = setTimeout(() => { setWord(w => (w + 1) % words.length); setFadeOut(false); }, 500);
    }, 3500);
    return () => { clearInterval(t); clearTimeout(to); };
  }, [words.length]);

  /* parallax (background drifts slower than the page) */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let queued = false;
    const run = () => {
      queued = false;
      if (mediaRef.current && scrollY < innerHeight * 1.2) mediaRef.current.style.transform = `translate3d(0,${scrollY * 0.22}px,0)`;
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  const setIn = v => setBar(b => ({ ...b, checkIn: v, checkOut: !b.checkOut || b.checkOut <= v ? addDays(v, 1) : b.checkOut }));
  const submit = e => {
    e.preventDefault();
    if (!bar.checkIn || !bar.checkOut || bar.checkOut <= bar.checkIn) return;
    start({ checkIn: bar.checkIn, checkOut: bar.checkOut, adults: bar.adults });
  };

  return (
    <section className="hero" id="home" aria-label="Welcome">
      <div className="hero__media" ref={mediaRef} aria-hidden="true">
        {H.hero.video ? (
          <video className="on" src={H.hero.video} poster={src(imgs[0], 1600)} autoPlay muted loop playsInline />
        ) : (
          imgs.map((id, i) => (
            <img key={id} src={src(id, 1800)} alt="" className={i === slide ? 'on' : ''}
              loading={i ? 'lazy' : 'eager'} {...(i ? {} : { fetchpriority: 'high' })} />
          ))
        )}
      </div>
      <div className="hero__shade" />
      <div className="wrap hero__content">
        <p className="eyebrow eyebrow--light">{H.hero.eyebrow}</p>
        <h1>{H.hero.title}</h1>
        <p className="hero__rot" aria-live="off"><span className={fadeOut ? 'out' : ''}>{words[word]}</span></p>
        <p className="hero__text">{H.hero.text}</p>
        <div className="hero__cta">
          <Link to="/rooms-and-booking#book" className="btn btn--gold">Book Your Stay</Link>
          <Link to="/rooms-and-booking#rooms" className="btn btn--ghost">Explore Rooms</Link>
        </div>
      </div>

      <form className="hbar wrap" onSubmit={submit} aria-label="Check availability">
        <label>Check-in
          <input type="date" required min={today()} value={bar.checkIn} onChange={e => setIn(e.target.value)} />
        </label>
        <label>Check-out
          <input type="date" required min={addDays(bar.checkIn || today(), 1)} value={bar.checkOut}
            onChange={e => setBar(b => ({ ...b, checkOut: e.target.value }))} />
        </label>
        <label>Guests
          <select value={bar.adults} onChange={e => setBar(b => ({ ...b, adults: +e.target.value }))}>
            {Array.from({ length: MAX_GUESTS }, (_, i) => <option key={i} value={i + 1}>{i + 1} guest{i ? 's' : ''}</option>)}
          </select>
        </label>
        <button type="submit" className="btn btn--dark">Check Availability</button>
      </form>
    </section>
  );
}
