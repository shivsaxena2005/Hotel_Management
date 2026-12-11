import { Link } from 'react-router-dom';
import H from '../config/hotel.js';
import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import RoomList from '../components/RoomList.jsx';
import { About, Facilities, Offers, Reviews, Strip } from '../components/Sections.jsx';
import { SectionHead } from '../components/ui.jsx';
import { hotelJsonLd } from '../lib/utils.js';

export default function Home() {
  return (
    <>
      <Seo
        title={`${H.name} | ${H.tagline} in ${H.city} – Book Direct`}
        description={H.description}
        path="/"
        jsonLd={[hotelJsonLd()]}
      />
      <Hero />
      <Strip />

      <section className="sec" id="featured-rooms">
        <div className="wrap">
          <SectionHead eyebrow="Featured Rooms" title="Rest, in your own way">
            A glimpse of our rooms, each furnished with local craft and thoughtful comfort.
          </SectionHead>
          <RoomList rooms={H.rooms.slice(0, 2)} />
          <div className="center">
            <Link to="/rooms-and-booking#rooms" className="btn btn--line">View All Rooms &amp; Suites</Link>
          </div>
        </div>
      </section>

      <Facilities />
      <Offers />
      <About />
      <Reviews />
    </>
  );
}
