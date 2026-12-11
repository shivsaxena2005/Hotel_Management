import { Route, Routes } from 'react-router-dom';
import { BookingProvider } from './lib/BookingContext.jsx';
import { DemoRibbon, Footer, Navbar, ScrollManager, WhatsAppFab } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import RoomsBooking from './pages/RoomsBooking.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <BookingProvider>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms-and-booking" element={<RoomsBooking />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
      <DemoRibbon />
    </BookingProvider>
  );
}
