import H from '../config/hotel.js';
import Seo from '../components/Seo.jsx';
import RoomList from '../components/RoomList.jsx';
import Gallery from '../components/Gallery.jsx';
import BookingSection from '../components/BookingSection.jsx';
import Contact from '../components/Contact.jsx';
import { Attractions, Faq } from '../components/Sections.jsx';
import { faqJsonLd, hotelJsonLd } from '../lib/utils.js';

export default function RoomsBooking() {
  return (
    <>
      <Seo
        title={`Rooms, Gallery & Booking Enquiry | ${H.name}, ${H.city}`}
        description={`Explore rooms and suites at ${H.name} in ${H.city}, browse the photo gallery, read our policies and send a direct booking enquiry.`}
        path="/rooms-and-booking"
        jsonLd={[hotelJsonLd(), faqJsonLd()]}
      />

      <header className="pagehead">
        <div className="wrap">
          <p className="eyebrow">Rooms &amp; Booking</p>
          <h1>Find your room</h1>
          <p>Compare our rooms and suites, then send a direct enquiry. The hotel replies with availability and the final rate.</p>
        </div>
      </header>

      <section className="sec" id="rooms">
        <div className="wrap">
          <RoomList rooms={H.rooms} />
        </div>
      </section>

      <Attractions />
      <Gallery />
      <Faq />
      <BookingSection />
      <Contact />
    </>
  );
}
