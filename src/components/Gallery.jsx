import { useEffect, useRef, useState } from 'react';
import H from '../config/hotel.js';
import { Img, SectionHead } from './ui.jsx';
import { src } from '../lib/utils.js';

export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState(null);
  const ref = useRef(null);
  const sx = useRef(null);
  const shown = H.gallery.filter(g => cat === 'All' || g.cat === cat);
  const n = shown.length;
  const go = k => setIdx((k + n) % n);

  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (idx !== null && !d.open) d.showModal();
    if (idx === null && d.open) d.close();
  }, [idx]);

  const g = idx !== null ? shown[idx] : null;
  return (
    <section className="sec" id="gallery">
      <div className="wrap">
        <SectionHead eyebrow="Gallery" title="A look inside" />
        <div className="filters" role="tablist" aria-label="Gallery categories">
          {H.galleryCategories.map(c => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="gal">
          {shown.map((p, i) => (
            <figure key={cat + p.img + i} style={{ animationDelay: `${i * 40}ms` }}>
              <button type="button" aria-label={`Open photo: ${p.alt}`} onClick={() => setIdx(i)}>
                <Img src={src(p.img, 700)} alt={p.alt} />
              </button>
              <figcaption>{p.cat}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={ref} className="lb" aria-label="Photo viewer" onClose={() => setIdx(null)}
        onClick={e => { if (e.target === ref.current) ref.current.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') go(idx - 1); if (e.key === 'ArrowRight') go(idx + 1); }}
        onTouchStart={e => { sx.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (sx.current === null) return;
          const dx = e.changedTouches[0].clientX - sx.current;
          if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
          sx.current = null;
        }}
      >
        {g && (
          <>
            <button type="button" className="dlg__x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
            <button type="button" className="lb__nav lb__prev" aria-label="Previous photo" onClick={() => go(idx - 1)}>‹</button>
            <figure>
              <img src={src(g.img, 1800)} alt={g.alt} />
              <figcaption>{g.alt} · {idx + 1} / {n}</figcaption>
            </figure>
            <button type="button" className="lb__nav lb__next" aria-label="Next photo" onClick={() => go(idx + 1)}>›</button>
          </>
        )}
      </dialog>
    </section>
  );
}
