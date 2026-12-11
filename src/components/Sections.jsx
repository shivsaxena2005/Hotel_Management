import { useEffect, useRef, useState } from 'react';
import H from '../config/hotel.js';
import Icon from './Icon.jsx';
import { Img, Reveal, SectionHead, useParallax } from './ui.jsx';
import { prefersReducedMotion, src } from '../lib/utils.js';
import { useStartEnquiry } from '../lib/BookingContext.jsx';

export function Strip() {
  const items = [
    ['shield', 'Book direct with the hotel'], ['clock', H.contact.hours],
    ['pin', `${H.city}, ${H.region}`], ['wa', 'Fast replies on WhatsApp']
  ];
  return (
    <section className="strip" aria-label="Highlights">
      <div className="wrap strip__in">
        {items.map(([i, t]) => <div key={t}><Icon name={i} /><span>{t}</span></div>)}
      </div>
    </section>
  );
}

export function Facilities() {
  return (
    <section className="sec sec--dark" id="facilities">
      <div className="wrap">
        <SectionHead light eyebrow="Facilities" title="Everything within reach">
          Comforts designed around the way guests actually stay.
        </SectionHead>
        <div className="fac">
          {H.facilities.map((f, i) => (
            <Reveal as="article" key={f.title} delay={(i % 4) * 70}>
              <Icon name={f.icon} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offers() {
  const start = useStartEnquiry();
  return (
    <section className="sec" id="offers">
      <div className="wrap">
        <SectionHead eyebrow="Special Offers" title="Packages worth asking about" />
        <ol className="offers">
          {H.offers.map(o => (
            <Reveal as="li" key={o.title}>
              <div>
                <span className="tag">{o.tag}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <p className="tiny">{o.terms}</p>
              </div>
              <button type="button" className="btn btn--line btn--sm" onClick={() => start({ message: `I'm interested in the offer: ${o.title}.` })}>Enquire</button>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  const imgRef = useRef(null);
  useParallax(imgRef, 0.08);
  const A = H.about;
  return (
    <section className="sec sec--sand" id="about">
      <div className="wrap about">
        <Reveal className="about__media">
          <div className="about__img1"><Img ref={imgRef} src={src(A.image, 900)} alt={`${H.name} exterior`} /></div>
          <div className="about__img2"><Img src={src(A.image2, 600)} alt={`${H.name} dining`} /></div>
        </Reveal>
        <Reveal className="about__text">
          <p className="eyebrow">Our Story</p>
          <h2>{A.title}</h2>
          {A.story.map((p, i) => <p key={i}>{p}</p>)}
          <blockquote>{A.philosophy}</blockquote>
          <ul className="usp">
            {A.points.map(p => <li key={p.title}><h4>{p.title}</h4><p>{p.text}</p></li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Attractions() {
  return (
    <section className="sec sec--sand" id="explore">
      <div className="wrap explore">
        <SectionHead left eyebrow="Explore the Area" title="Nearby places worth your time">
          Distances are approximate and shown from the hotel.
        </SectionHead>
        <ul className="att">
          {H.attractions.map((a, i) => (
            <Reveal as="li" key={a.name} delay={i * 60}>
              <strong>{a.distance}<small>{a.time}</small></strong>
              <div><h3>{a.name}</h3><p>{a.text}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Reviews: unverified entries are clearly labelled SAMPLE – never presented as real */
export function Reviews() {
  const rv = H.reviews;
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  const swap = k => { setFade(true); setTimeout(() => { setI((k + rv.length) % rv.length); setFade(false); }, 300); };

  useEffect(() => {
    if (prefersReducedMotion() || rv.length < 2) return;
    const t = setInterval(() => swap(i + 1), 7000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const r = rv[i];
  return (
    <section className="sec" id="reviews">
      <div className="wrap reviews">
        <p className="eyebrow">Guest Voices</p>
        {H.rating?.value && (
          <div id="rating-summary"><b>{H.rating.value}</b> / 5 on {H.rating.source} · {H.rating.count} reviews</div>
        )}
        <div className={`quote ${fade ? 'out' : ''}`} aria-live="polite">
          <div className="stars" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
          <p>“{r.text}”</p>
          <div className="who">
            {r.name}{r.place ? `, ${r.place}` : ''}
            {r.verified ? (r.source ? ` · ${r.source}` : '') : <span className="badge">SAMPLE</span>}
          </div>
        </div>
        <div className="quote__nav">
          {rv.map((_, k) => <button type="button" key={k} className={k === i ? 'on' : ''} aria-label={`Review ${k + 1}`} onClick={() => swap(k)} />)}
        </div>
        {rv.some(x => !x.verified) && (
          <p className="tiny">Reviews labelled SAMPLE are placeholders, not real guest feedback. Replace them with verified reviews before launch.</p>
        )}
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="sec sec--sand" id="faq">
      <div className="wrap faq">
        <SectionHead left eyebrow="FAQ" title="Good questions" />
        <div>
          {H.faqs.map((f, k) => (
            <details key={f.q} open={open === k}>
              <summary onClick={e => { e.preventDefault(); setOpen(open === k ? -1 : k); }}>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
