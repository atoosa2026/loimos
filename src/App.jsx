import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './HomePage';
import WholeLoimosPage from './WholeLoimosPage';
import PriceListPage from './PriceListPage';
import ContactPage from './ContactPage';
import BookingPage from './BookingPage';
import AdminView from './AdminView';
import ChatWidget from './ChatWidget';
import AboutPage from './AboutPage';
import BookWholeOverviewPage from './BookWholeOverviewPage';
import InquiryPage from './InquiryPage';
import EventsPage from './EventsPage'
import Snowfall from './Snowfall';
import { LanguageProvider } from './LanguageContext';
import './App.css';

const INITIAL_BOOKINGS = [
  { id: 'LM101', category: 'Bastu & Kallbad', title: 'Gemensam bastu (Drop-in)', date: '2026-12-12', time: '16.00–18.00', guests: 3, price: '450 kr', name: 'Maja Lindgren', email: 'maja@exempel.se', phone: '070-112 23 34', status: 'Bekräftad', notes: '' },
  { id: 'LM102', category: 'Bastu & Kallbad', title: 'Privat bastu (Hela bastun)', date: '2026-12-13', time: '18.30–21.00', guests: 8, price: '1 200 kr', name: 'Erik Norén', email: 'erik.noren@foretag.se', phone: '070-987 65 43', status: 'Bekräftad', notes: 'Önskar extra björkved' },
  { id: 'LM103', category: 'Boka hela Loimos', title: 'Företag & ”Så Mycket Bättre” (Intresseanmälan)', date: '2027-01-22', time: 'Heldag / Dygn', guests: 18, price: '28 500 (Offert)', name: 'Sara Holm, Umeå Tech', email: 'sara@umeatech.se', phone: '070-555 44 33', status: 'Ny intresseanmälan', notes: 'Middag i logen + vedugnspizza' }
];

const INITIAL_EVENTS = [
  { id: 1, title: { sv: 'Pizza & bärs i uteköket', en: 'Pizza & Beer in the Outdoor Kitchen' }, date: '2026-12-19', time: '17.00–22.00', info: { sv: 'Vedugnsbakad pizza och lokal dryck – drop-in för öbor & gäster.', en: 'Wood-fired pizza and local drinks – drop-in for locals & guests.' } },
  { id: 2, title: { sv: 'Skotervåffelcafé', en: 'Snowmobile Waffle Café' }, date: '2027-02-14', time: '11.00–15.00', info: { sv: 'Nybakade våfflor, kokkaffe över öppen eld och öppen bastu.', en: 'Fresh waffles, open-fire coffee, and open sauna.' } },
  { id: 3, title: { sv: 'Musik på sanden', en: 'Music on the Sand' }, date: '2027-06-18', time: '19.00–23.30', info: { sv: 'Livemusik vid stranden, dans i logen och midnattssol.', en: 'Live music by the beach, barn dancing, and midnight sun.' } }
];

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [events, setEvents] = useState(INITIAL_EVENTS);

  const saveBooking = (newItem) => {
    const created = { id: `LM${101 + bookings.length}`, ...newItem };
    setBookings((prev) => [created, ...prev]);
    return created;
  };
  const deleteBooking = (id) => setBookings((prev) => prev.filter((b) => b.id !== id));
  const updateStatus = (id, status) => setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  const addEvent = (ev) => setEvents((prev) => [...prev, ev]);
  const deleteEvent = (id) => setEvents((prev) => prev.filter((e) => e.id !== id));

  return (
    <LanguageProvider>
      <BrowserRouter>
        <Snowfall />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage events={events} />} />
          <Route path="/boka" element={<BookingPage bookings={bookings} onSaveBooking={saveBooking} />} />
          <Route path="/boka-hela-loimos" element={<BookWholeOverviewPage />} />
          <Route path="/intresseanmalan" element={<InquiryPage onSaveBooking={saveBooking} />} />
          <Route path="/brollop" element={<WholeLoimosPage type="brollop" />} />
          <Route path="/foretag" element={<WholeLoimosPage type="foretag" />} />
          <Route path="/retreats" element={<WholeLoimosPage type="retreats" />} />
          <Route path="/prislista" element={<PriceListPage />} />
          <Route path="/om-oss" element={<AboutPage />} />
          <Route path="/kontakta-oss" element={<ContactPage />} />
          <Route path="/event" element={<EventsPage bookings={bookings} onSaveBooking={saveBooking} />} />
          <Route
            path="/admin"
            element={
              <AdminView
                bookings={bookings}
                onDeleteBooking={deleteBooking}
                onUpdateStatus={updateStatus}
                events={events}
                onAddEvent={addEvent}
                onDeleteEvent={deleteEvent}
              />
            }
          />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
    </LanguageProvider>
  );

}