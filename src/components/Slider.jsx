import { useRef, useState } from 'react';
import { Img } from './ui.jsx';
import { src } from '../lib/utils.js';

export default function Slider({ images, alt, tall = false }) {
  const [i, setI] = useState(0);
  const n = images.length;
  const sx = useRef(null);
  const go = k => setI((k + n) % n);

  return (
    <div
      className={`slider ${tall ? 'slider--tall' : ''}`}
      onTouchStart={e => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (sx.current === null) return;
        const dx = e.changedTouches[0].clientX - sx.current;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        sx.current = null;
      }}
    >
      <div className="slider__track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {images.map((im, k) => (
          <div key={k}><Img src={src(im, 1100)} alt={`${alt} – photo ${k + 1}`} /></div>
        ))}
      </div>
      {n > 1 && (
        <>
          <button type="button" className="slider__btn slider__prev" aria-label="Previous photo" onClick={() => go(i - 1)}>‹</button>
          <button type="button" className="slider__btn slider__next" aria-label="Next photo" onClick={() => go(i + 1)}>›</button>
          <div className="slider__dots">
            {images.map((_, k) => (
              <button type="button" key={k} className={k === i ? 'on' : ''} aria-label={`Photo ${k + 1}`} onClick={() => go(k)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
