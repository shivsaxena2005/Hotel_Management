import { useEffect, useRef, useState } from 'react';
import H from '../config/hotel.js';
import Icon from './Icon.jsx';
import Slider from './Slider.jsx';
import { Reveal } from './ui.jsx';
import { money, waLink } from '../lib/utils.js';
import { useStartEnquiry } from '../lib/BookingContext.jsx';

function Meta({ room }) {
  return (
    <div className="meta">
      <span><Icon name="ruler" />{room.size}</span>
      <span><Icon name="users" />Up to {room.guests} guests</span>
      <span><Icon name="bed" />{room.bed}</span>
    </div>
  );
}

function RoomDialog({ room, onClose, onBook }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (room && !d.open) d.showModal();
    if (!room && d.open) d.close();
  }, [room]);

  return (
    <dialog
      ref={ref} className="dlg" aria-label="Room details" onClose={onClose}
      onClick={e => { if (e.target === ref.current) ref.current.close(); }}
    >
      {room && (
        <>
          <button type="button" className="dlg__x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
          <Slider images={room.images} alt={room.name} tall />
          <div className="dlg__body">
            <p className="room__cat">{room.category}</p>
            <h3>{room.name}</h3>
            <p>{room.description}</p>
            <Meta room={room} />
            <div className="dlg__cols">
              <div>
                <h4>Room amenities</h4>
                <ul className="tick">{room.amenities.map(a => <li key={a}>{a}</li>)}</ul>
              </div>
              <div>
                <h4>Rate</h4>
                <div className="price"><small>From</small>{money(room.price)} <em>/ night</em></div>
                <p className="tiny" style={{ marginTop: '.6rem' }}>Indicative starting rate; taxes extra. Final price confirmed by the hotel.</p>
              </div>
            </div>
            <div className="room__btns" style={{ marginTop: '1.6rem' }}>
              <button type="button" className="btn btn--gold" onClick={() => { ref.current.close(); onBook(room.id); }}>Book / Enquire</button>
              <a className="btn btn--wa" target="_blank" rel="noopener noreferrer" href={waLink(`Hello ${H.name}, I'd like to ask about the ${room.name}.`)}>
                <Icon name="wa" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

export default function RoomList({ rooms }) {
  const [view, setView] = useState(null);
  const start = useStartEnquiry();
  const book = id => start({ room: id });

  return (
    <>
      {rooms.map(r => (
        <Reveal as="article" className="room" key={r.id}>
          <Slider images={r.images} alt={r.name} />
          <div>
            <p className="room__cat">{r.category}</p>
            <h3>{r.name}</h3>
            <p>{r.blurb}</p>
            <Meta room={r} />
            <ul className="chips">{r.amenities.slice(0, 4).map(a => <li key={a}>{a}</li>)}</ul>
            <div className="room__foot">
              <div className="price"><small>From</small>{money(r.price)} <em>/ night</em></div>
              <div className="room__btns">
                <button type="button" className="btn btn--gold btn--sm" onClick={() => book(r.id)}>Book / Enquire</button>
                <button type="button" className="btn btn--line btn--sm" onClick={() => setView(r)}>View Details</button>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
      <RoomDialog room={view} onClose={() => setView(null)} onBook={book} />
    </>
  );
}
