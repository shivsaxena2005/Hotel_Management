import { forwardRef, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/utils.js';

/* Image with a graceful fallback if the photo fails to load (forwards its ref for parallax) */
export const Img = forwardRef(function Img({ src, alt = '', ...rest }, ref) {
  return (
    <img
      ref={ref}
      src={src} alt={alt} loading="lazy" decoding="async"
      onError={e => {
        e.currentTarget.style.opacity = 0;
        if (e.currentTarget.parentElement) e.currentTarget.parentElement.style.background = 'linear-gradient(135deg,#d9ceba,#b9a888)';
      }}
      {...rest}
    />
  );
});

/* Fade/slide-in when scrolled into view */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>;
}

export function SectionHead({ eyebrow, title, children, light, left }) {
  return (
    <Reveal as="header" className={`sec__head ${left ? 'sec__head--left' : ''}`}>
      <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}

/* Subtle parallax for an element inside an overflow-hidden parent */
export function useParallax(ref, speed = 0.06) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let queued = false;
    const run = () => {
      queued = false;
      const el = ref.current; if (!el || !el.parentElement) return;
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) el.style.transform = `translate3d(0,${(r.top - innerHeight / 2) * -speed * 0.6}px,0)`;
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    run();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [ref, speed]);
}
