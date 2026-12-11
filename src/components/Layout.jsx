import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import H from '../config/hotel.js';
import Icon from './Icon.jsx';
import { waLink } from '../lib/utils.js';

const BOOK = '/rooms-and-booking';
const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#facilities', label: 'Facilities' },
  { to: '/#offers', label: 'Offers' },
  { to: '/#about', label: 'About' },
  { to: BOOK, label: 'Rooms' },
  { to: BOOK + '#gallery', label: 'Gallery' },
  { to: BOOK + '#contact', label: 'Contact' }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const cur = loc.pathname + loc.hash;

  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => setOpen(false), [loc.key]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const k = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', k); };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="wrap nav__in">
        <Link to="/" className="brand" aria-label={`${H.name} – home`}>{H.name}<small>{H.city}</small></Link>
        <nav id="nav-links" className={`nav__links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {LINKS.map(l => (
            <Link key={l.to} to={l.to} className={cur === l.to ? 'active' : ''}>{l.label}</Link>
          ))}
          <Link to={BOOK + '#book'} className="btn btn--sm btn--gold nav__cta">Book Your Stay</Link>
        </nav>
        <button
          type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(o => !o)}
        ><span /><span /></button>
      </div>
    </header>
  );
}

export function Footer() {
  const C = H.contact;
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div>
          <Link to="/" className="brand brand--foot">{H.name}<small>{H.city}</small></Link>
          <p>{H.description}</p>
          <div className="social">
            {Object.entries(H.social).filter(([, u]) => u).map(([k, u]) => (
              <a key={k} href={u} target="_blank" rel="noopener noreferrer" aria-label={k}>{k.slice(0, 2)}</a>
            ))}
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to={BOOK}>Rooms &amp; Suites</Link></li>
            <li><Link to="/#facilities">Facilities</Link></li>
            <li><Link to="/#offers">Offers</Link></li>
            <li><Link to={BOOK + '#gallery'}>Gallery</Link></li>
            <li><Link to={BOOK + '#faq'}>FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{C.address}</li>
            <li><a href={`tel:${C.phoneRaw}`}>{C.phone}</a></li>
            <li><a href={`mailto:${C.email}`}>{C.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot__bar">
        <span>© {new Date().getFullYear()} {H.name}. All rights reserved.</span>
        <span>Prices are indicative. Bookings are confirmed only by the hotel.</span>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="wafab" href={waLink(`Hello ${H.name}, I have a question.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Icon name="wa" />
    </a>
  );
}

export function DemoRibbon() {
  const [show, setShow] = useState(H.demoMode);
  if (!show) return null;
  return (
    <div className="ribbon">
      Demo preview — placeholder content &amp; sample photos. Replace in <code>src/config/hotel.js</code>.
      <button type="button" aria-label="Dismiss" onClick={() => setShow(false)}>×</button>
    </div>
  );
}

/* Scrolls to top on page change, or to the #section after navigation */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    if (prev.current !== pathname) { scrollTo({ top: 0, behavior: 'instant' }); prev.current = pathname; }
    if (!hash) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
    let tries = 0;
    const t = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 12) { clearInterval(t); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
    }, 60);
    return () => clearInterval(t);
  }, [pathname, hash, key]);
  return null;
}
