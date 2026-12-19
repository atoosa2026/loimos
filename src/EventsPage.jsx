import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';
import FerryDrawer from './FerryDrawer';

const EVENT_PROGRAM = [
  // 19 december 2026 (5 event – visar 3 först + "Visa fler event"-knapp!)
  {
    id: 'ev-dec-19-1',
    date: '2026-12-19',
    time: '11.00–13.30',
    location: { sv: 'Skogsgläntan & Kusten', en: 'Forest Glade & Coast' },
    title: { sv: 'Guidad vintervandring & Sälspaning', en: 'Guided Winter Walk & Seal Spotting' },
    desc: {
      sv: 'Följ med vår lokala guide längs vinterstigen ut mot klipporna. Vi spanar efter gråsäl och vikare i Kvarken och avslutar med varm buljong.',
      en: 'Join our local guide along the winter trail toward the coastal rocks. Spot grey and ringed seals in Kvarken and finish with warm broth.'
    },
    images: ['/images/vintervandring-01.jpeg', '/images/vintervandring-02.jpeg'],
    requiresTicket: true,
    price: 160,
    totalSpots: 16
  },
  {
    id: 'ev-dec-19-2',
    date: '2026-12-19',
    time: '14.00–16.30',
    location: { sv: 'Bastuträdgården & Havet', en: 'Sauna Garden & Sea' },
    title: { sv: 'Vintersolståndsbastu & Varm Hjortrondryck', en: 'Winter Solstice Sauna & Warm Cloudberry Drink' },
    desc: {
      sv: 'Värm upp dig i vår vedeldade bastu och rökbastu innan vintersolståndet. Vi serverar varm hjortrondryck vid eldstaden och håller kallbadet öppet.',
      en: 'Warm up in our wood-fired and smoke saunas ahead of the winter solstice. Warm cloudberry drink served by the fire pit with open sea plunges.'
    },
    images: ['/images/vintersolstand-01.jpeg', '/images/vintersolstand-02.jpeg', '/images/vintersolstand-03.jpeg'],
    requiresTicket: true,
    price: 180,
    totalSpots: 12
  },
  {
    id: 'ev-dec-19-3',
    date: '2026-12-19',
    time: '17.00–22.00',
    location: { sv: 'Uteköket & Innergården', en: 'Outdoor Kitchen & Courtyard' },
    title: { sv: 'Pizza & bärs i uteköket', en: 'Pizza & Beer in the Outdoor Kitchen' },
    desc: {
      sv: 'Vedugnsbakad pizza med lokala råvaror från Holmön och hantverksöl. Boka biljett för garanterad sittplats och valfri surdegspizza.',
      en: 'Wood-fired sourdough pizza with local Holmön ingredients and craft beer. Reserve a ticket for guaranteed seating and your choice of pizza.'
    },
    images: ['/images/pizza-01.jpeg', '/images/pizza-02.jpeg', '/images/pizza-03.jpeg'],
    requiresTicket: true,
    price: 220,
    totalSpots: 24
  },
  {
    id: 'ev-dec-19-4',
    date: '2026-12-19',
    time: '19.30–21.30',
    location: { sv: 'Logen', en: 'The Barn' },
    title: { sv: 'Julkonsert & Berättarkväll i Logen', en: 'Christmas Concert & Storytelling in the Barn' },
    desc: {
      sv: 'Stämningsfull akustisk musik och lokala skrönor från Holmöns historia i skenet av levande ljus.',
      en: 'Atmospheric acoustic music and local tales from Holmön’s history by candlelight.'
    },
    images: ['/images/julkonsert-01.jpeg', '/images/julkonsert-02.jpeg'],
    requiresTicket: true,
    price: 150,
    totalSpots: 35
  },
  {
    id: 'ev-dec-19-5',
    date: '2026-12-19',
    time: '21.30–23.30',
    location: { sv: 'Stranden & Eldstaden', en: 'Beach & Fire Pit' },
    title: { sv: 'Stjärnskådning & Glögg vid elden', en: 'Stargazing & Mulled Wine by the Fire' },
    desc: {
      sv: 'Öppen kvällsstund nere vid stranden. Vi tänder eldstaden och spanar efter norrsken och vinterstjärnhimlen över Kvarken.',
      en: 'Open evening gathering down by the beach. We light the fire pit and watch for northern lights and the winter sky over Kvarken.'
    },
    images: ['/images/stjarnskadning-01.jpeg', '/images/stjarnskadning-02.jpeg'],
    requiresTicket: false,
    price: 0,
    totalSpots: 40
  },

  // 28 december 2026 (2 event)
  {
    id: 'ev-dec-28-1',
    date: '2026-12-28',
    time: '11.00–14.00',
    location: { sv: 'Yogastudion', en: 'Yoga Studio' },
    title: { sv: 'Mellandagsyoga & Meditation vid brasan', en: 'Holiday Yoga & Fireside Meditation' },
    desc: {
      sv: 'Mjuk, återhämtande yoga och andningsövningar i vår varma studio med sprakande braskamin och utsikt mot det vinterklädda havet.',
      en: 'Gentle restorative yoga and breathwork in our warm studio with a crackling wood stove and views over the wintry sea.'
    },
    images: ['/images/yoga-meditation-01.jpeg', '/images/yoga-meditation-02.jpeg'],
    requiresTicket: true,
    price: 250,
    totalSpots: 15
  },
  {
    id: 'ev-dec-28-2',
    date: '2026-12-28',
    time: '18.00–22.30',
    location: { sv: 'Logen & Baren', en: 'The Barn & Bar' },
    title: { sv: 'Vinterquiz & Akustisk Musik i Logen', en: 'Winter Quiz & Acoustic Music in the Barn' },
    desc: {
      sv: 'Samla vännerna till ett klurigt skärgårds- och musikquiz följt av akustisk livemusik. Boka lagplats i förväg!',
      en: 'Gather friends for an archipelago and music quiz followed by live acoustic music. Book your team spot in advance!'
    },
    images: ['/images/vinterquiz-01.jpeg', '/images/vinterquiz-02.jpeg'],
    requiresTicket: true,
    price: 120,
    totalSpots: 30
  },

  // 16 januari 2027 (2 event)
  {
    id: 'ev-jan-16-1',
    date: '2027-01-16',
    time: '13.00–16.00',
    location: { sv: 'Kvarkens is & Kusten', en: 'Kvarken Ice & Coast' },
    title: { sv: 'Månskensskidtur & Kolbullar över öppen eld', en: 'Moonlit Ice Ski Tour & Open-Fire Pancakes' },
    desc: {
      sv: 'Vi skidar längs den frusna kustlinjen i skymningen och steker nygräddade kolbullar med fläsk och lingon över öppen eld.',
      en: 'Ski along the frozen coastline at dusk and cook traditional open-fire bacon pancakes with lingonberries.'
    },
    images: ['/images/manskensskidtur-01.jpeg', '/images/manskensskidtur-02.jpeg'],
    requiresTicket: true,
    price: 240,
    totalSpots: 14
  },
  {
    id: 'ev-jan-16-2',
    date: '2027-01-16',
    time: '17.00–20.30',
    location: { sv: 'Bastuträdgården', en: 'Sauna Garden' },
    title: { sv: 'Mörkerbastu & Tystnadens afton', en: 'Dark Sauna & Evening of Silence' },
    desc: {
      sv: 'Djup återhämtning i vår mörkerbastu med doft av tjära och gran, varvat med lugna kallbad under vinterhimlen.',
      en: 'Deep recovery in our dark sauna scented with pine and tar, paired with calm cold plunges under the winter sky.'
    },
    images: ['/images/morkerbastu-01.jpeg', '/images/morkerbastu-02.jpeg'],
    requiresTicket: true,
    price: 190,
    totalSpots: 10
  },

  // 14 februari 2027 (3 event)
  {
    id: 'ev-feb-14-1',
    date: '2027-02-14',
    time: '11.00–15.00',
    location: { sv: 'Innergården & Uteköket', en: 'Courtyard & Outdoor Kitchen' },
    title: { sv: 'Skotervåffelcafé', en: 'Snowmobile Waffle Café' },
    desc: {
      sv: 'Nybakade våfflor med hjortronsylt och grädde, kokkaffe över öppen eld och öppen bastu för både öbor och skoterbesökare.',
      en: 'Freshly baked waffles with cloudberry jam and cream, open-fire coffee, and open sauna for islanders and snowmobile visitors.'
    },
    images: ['/images/skotervaffelcafe-01.jpeg', '/images/skotervaffelcafe-02.jpeg'],
    requiresTicket: false,
    price: 0,
    totalSpots: 50
  },
  {
    id: 'ev-feb-14-2',
    date: '2027-02-14',
    time: '15.30–18.00',
    location: { sv: 'Bastuträdgården', en: 'Sauna Garden' },
    title: { sv: 'Alla hjärtans bastu & isvak', en: 'Valentine’s Sauna & Ice Plunge' },
    desc: {
      sv: 'Stämningsfull bastukväll med tända lyktor i snön, björkris, eteriska oljor och uppfriskande dopp i isvaken.',
      en: 'Atmospheric sauna evening with lanterns in the snow, birch whisks, essential oils, and refreshing ice plunges.'
    },
    images: ['/images/alla-hjartans-dag-01.jpeg', '/images/alla-hjartans-dag-02.jpeg'],
    requiresTicket: true,
    price: 200,
    totalSpots: 10
  },
  {
    id: 'ev-feb-14-3',
    date: '2027-02-14',
    time: '19.00–22.30',
    location: { sv: 'Logen', en: 'The Barn' },
    title: { sv: 'Trerätters skärgårdsmiddag i stearinljus', en: 'Three-Course Candlelit Archipelago Dinner' },
    desc: {
      sv: 'Romantisk middag med lokala råvaror från Holmön – rökt sik, vilt och hjortrondessert. Begränsat antal kuvert.',
      en: 'Romantic dinner featuring local Holmön ingredients – smoked whitefish, game, and cloudberry dessert. Limited seats.'
    },
    images: ['/images/skargardsmiddag-01.jpeg', '/images/skargardsmiddag-02.jpeg'],
    requiresTicket: true,
    price: 595,
    totalSpots: 16
  },

  // 24 april 2027 (2 event)
  {
    id: 'ev-apr-24-1',
    date: '2027-04-24',
    time: '10.00–14.00',
    location: { sv: 'Paviljongen & Växthuset', en: 'Pavilion & Greenhouse' },
    title: { sv: 'Vårbruk & Vilda växter-workshop', en: 'Spring Gardening & Wild Plants Workshop' },
    desc: {
      sv: 'Lär dig känna igen och ta tillvara vårens första ätbara skott och örter på Holmön, följt av gemensam sopplunch.',
      en: 'Learn to identify and harvest spring’s first edible shoots and herbs on Holmön, followed by a shared soup lunch.'
    },
    images: ['/images/innergarden-04.jpeg', '/images/garden-04.jpeg'],
    requiresTicket: true,
    price: 280,
    totalSpots: 16
  },
  {
    id: 'ev-apr-24-2',
    date: '2027-04-24',
    time: '16.00–19.00',
    location: { sv: 'Uteköket', en: 'Outdoor Kitchen' },
    title: { sv: 'Pizzabakarskola med Zanichellis vedugnar', en: 'Wood-Fired Pizza Workshop with Zanichellis' },
    desc: {
      sv: 'Lär dig hemligheterna bakom den perfekta surdegen, elden och gräddningen i vedugnen.',
      en: 'Learn the secrets behind the perfect sourdough, fire management, and baking in our wood-fired oven.'
    },
    images: ['/images/innergarden-03.jpeg', '/images/innergarden-02.jpeg'],
    requiresTicket: true,
    price: 390,
    totalSpots: 12
  },

    // 18 juni 2027 (4 event – visar 3 först + "Visa fler event"-knapp!)
  {
    id: 'ev-jun-18-1',
    date: '2027-06-18',
    time: '10.30–12.30',
    location: { sv: 'Klipporna vid havet', en: 'Coastal Rocks' },
    title: { sv: 'Morgonyoga & Havsdopp i midnattssolens skärgård', en: 'Morning Yoga & Sea Dip' },
    desc: {
      sv: 'Starta midsommarafton med mjuk yoga på de solvarmade klipporna och ett uppfriskande dopp i Kvarken.',
      en: 'Start Midsummer Eve with gentle yoga on the sun-warmed coastal rocks and a refreshing dip in Kvarken.'
    },
    images: ['/images/natur-hav-02.jpeg', '/images/garden-02.jpeg'],
        requiresTicket: true,
    price: 180,
    totalSpots: 20
  },
  {
    id: 'ev-jun-18-2',
    date: '2027-06-18',
  },

];

const MONTHS_SV = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function EventCardWithSlider({ ev, lang, isEn, remainingSpots, onOpenTicketModal }) {
  const [imgIdx, setImgIdx] = useState(0);

  const prevImg = () => setImgIdx((prev) => (prev === 0 ? ev.images.length - 1 : prev - 1));
  const nextImg = () => setImgIdx((prev) => (prev + 1) % ev.images.length);

  return (
    <article className="event-card-row">
      {/* Kvadratiskt mini-bildspel till vänster */}
      <div className="event-mini-slider">
             {/* Kvadratiskt mini-bildspel till vänster med mjuk crossfade */}
      <div className="event-mini-slider">
        {ev.images.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={ev.title[lang]}
            className={idx === imgIdx ? 'active' : ''}
          />
        ))}
        {ev.images.length > 1 && (
          <div className="event-mini-nav">
            <button type="button" className="event-mini-btn" onClick={prevImg} aria-label="Föregående bild">&larr;</button>
            <span style={{ background: 'rgba(11,37,56,0.72)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '0.18rem 0.55rem', borderRadius: 99 }}>
              {imgIdx + 1} / {ev.images.length}
            </span>
            <button type="button" className="event-mini-btn" onClick={nextImg} aria-label="Nästa bild">&rarr;</button>
          </div>
        )}
      </div>

      </div>

      {/* Beskrivning, tid, plats, platser kvar & biljettbokning till höger */}
      <div className="event-card-body">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', margin: 0 }}>
              {ev.title[lang]}
            </h3>
            <span className={`spots-badge ${remainingSpots <= 4 ? 'low' : ''}`}>
              {remainingSpots > 0
                ? (isEn ? `${remainingSpots} spots left` : `${remainingSpots} platser kvar`)
                : (isEn ? 'Sold out' : 'Fullbokat')}
            </span>
          </div>

          <div className="event-meta-row">
            <span className="badge-pill">🕒 {ev.time}</span>
            <span className="badge-pill">📍 {ev.location[lang]}</span>
            <span className="badge-pill" style={{ background: '#FFF5F0', color: 'var(--copper)' }}>
              {ev.requiresTicket
                ? `${ev.price} ${isEn ? 'SEK / ticket' : 'kr / biljett'}`
                : (isEn ? 'Free entry • Drop-in' : 'Fri entré • Drop-in')}
            </span>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.55 }}>
            {ev.desc[lang]}
          </p>
        </div>

        <div style={{ marginTop: '1.15rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          {ev.requiresTicket ? (
            <>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {isEn ? 'Ticket reservation required' : 'Kräver förbokning av plats/biljett'}
              </span>
              <button
                type="button"
                className="btn-primary"
                disabled={remainingSpots <= 0}
                style={{ opacity: remainingSpots <= 0 ? 0.5 : 1 }}
                onClick={() => onOpenTicketModal(ev, remainingSpots)}
              >
                {remainingSpots <= 0
                  ? (isEn ? 'Sold out' : 'Slutsålt')
                  : (isEn ? 'Book ticket →' : 'Boka plats / biljett →')}
              </button>
            </>
          ) : (
            <span style={{ fontSize: '0.88rem', color: 'var(--forest)', fontWeight: 700 }}>
              ✓ {isEn ? 'No ticket needed – warm welcome!' : 'Ingen biljett krävs – varmt välkommen på drop-in!'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function EventsPage({ bookings, onSaveBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';

  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December 2026
  const [selectedDate, setSelectedDate] = useState('');
  const [showAllForDate, setShowAllForDate] = useState(false);

  // Pop-up modal state för biljettbokning i steg
  const [modalEvent, setModalEvent] = useState(null);
  const [modalMaxSpots, setModalMaxSpots] = useState(10);
  const [modalStep, setModalStep] = useState(1); // 1: Antal, 2: Uppgifter & betalning, 3: Granska, 4: Bekräftad
  const [tickets, setTickets] = useState(2);
  const [payment, setPayment] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const eventDatesSet = new Set(EVENT_PROGRAM.map((e) => e.date));
  const eventsForSelectedDate = EVENT_PROGRAM.filter((e) => e.date === selectedDate);

  const getRemainingForEvent = (ev) => {
    const booked = bookings
      .filter((b) => b.date === ev.date && b.title.includes(ev.title.sv))
      .reduce((sum, b) => sum + (Number(b.guests) || 0), 0);
    return Math.max(0, ev.totalSpots - booked);
  };

  const openTicketModal = (ev, spotsLeft) => {
    setModalEvent(ev);
    setModalMaxSpots(spotsLeft);
    setModalStep(1);
    setTickets(Math.min(2, spotsLeft));
    setPayment('');
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setConfirmedBooking(null);
  };

  const handleConfirmTicket = () => {
    const totalSum = tickets * modalEvent.price;
    const created = onSaveBooking({
      category: 'Event & Kultur',
      title: `Event: ${modalEvent.title.sv}`,
      date: modalEvent.date,
      time: modalEvent.time,
      guests: tickets,
      price: `${totalSum.toLocaleString('sv-SE')} kr (${tickets} × ${modalEvent.price} kr)`,
      name: guestName,
      email: guestEmail,
      phone: guestPhone,
      notes: `[Betalning: ${payment}] Plats: ${modalEvent.location.sv}`,
      status: 'Bekräftad'
    });
    setConfirmedBooking(created);
    setModalStep(4);
  };

  const firstDayWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells = [...Array(firstDayWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const formatIso = (day) => `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const modalSteps = [
    { num: 1, label: isEn ? 'Tickets' : 'Biljetter' },
    { num: 2, label: isEn ? 'Details' : 'Uppgifter' },
    { num: 3, label: isEn ? 'Review' : 'Granska' },
    { num: 4, label: isEn ? 'Done' : 'Klar' }
  ];

  const paymentChoices = isEn
    ? ['Swish on arrival', 'Card on site', 'Swish now']
    : ['Swish vid entrén', 'Kortbetalning på plats', 'Swish i förväg'];

  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div style={{ marginBottom: '1.25rem' }}>
            <Link to="/" className="btn-outline" style={{ textDecoration: 'none' }}>
              &larr; {isEn ? 'Back to home' : 'Tillbaka till startsidan'}
            </Link>
          </div>

          <div style={{ marginBottom: '2rem', maxWidth: 860 }}>
            <span className="section-eyebrow">{isEn ? 'Events & Culture on Holmön' : 'Event & Kultur på Holmön'}</span>
            <h1 className="section-title">
              {isEn ? 'Event Calendar at Loimos' : 'Eventkalender på Loimos'}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '150%', marginTop: '0.4rem' }}>
              {isEn
                ? 'Select a highlighted date in the calendar to view the day’s program, browse photos, and reserve a spot or ticket.'
                : 'Välj ett markerat datum i kalendern för att se dagens program, bläddra bland bilder och boka plats eller biljett.'}
            </p>
          </div>

          <div className="events-page-layout">
            {/* KOMPAKT EVENTKALENDER TILL VÄNSTER */}
            <aside className="card event-cal-sticky" style={{ padding: '1.25rem' }}>
              <div className="cal-header">
                <button
                  type="button"
                  className="spot-pill"
                  onClick={() => {
                    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
                    else setViewMonth(viewMonth - 1);
                  }}
                >
                  &larr;
                </button>
                <strong style={{ color: 'var(--forest)', fontSize: '1rem' }}>
                  {(isEn ? MONTHS_EN : MONTHS_SV)[viewMonth]} {viewYear}
                </strong>
                <button
                  type="button"
                  className="spot-pill"
                  onClick={() => {
                    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
                    else setViewMonth(viewMonth + 1);
                  }}
                >
                  &rarr;
                </button>
              </div>

              <div className="cal-grid">
                {(isEn ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön']).map((d) => (
                  <div key={d} className="cal-weekday">{d}</div>
                ))}
                {calendarCells.map((day, idx) => {
                  if (!day) return <div key={`empty-${idx}`} />;
                  const iso = formatIso(day);
                  const hasEv = eventDatesSet.has(iso);
                  const isActive = selectedDate === iso;
                  return (
                    <button
                      key={iso}
                      type="button"
                      className={`event-day-btn ${hasEv ? 'has-events' : ''} ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedDate(iso)}
                    >
                      <span>{day}</span>
                      {hasEv && (
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: isActive ? '#34D399' : '#0F766E'
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border)' }}>
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  {isEn ? 'Quick jump to event dates:' : 'Snabbval – datum med event:'}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
               {[
                 { iso: '2026-12-19', y: 2026, m: 11, label: '19 dec 2026' },
                 { iso: '2026-12-28', y: 2026, m: 11, label: '28 dec 2026' },
                 { iso: '2027-01-16', y: 2027, m: 0, label: '16 jan 2027' },
                 { iso: '2027-02-14', y: 2027, m: 1, label: '14 feb 2027' },
                 { iso: '2027-04-24', y: 2027, m: 3, label: '24 apr 2027' },
                 { iso: '2027-06-18', y: 2027, m: 5, label: '18 jun 2027' },
               ].map((d) => (
                 <button
                   key={d.iso}
                   type="button"
                   className={`spot-pill ${selectedDate === d.iso ? 'active' : ''}`}
                   style={{ fontSize: '0.78rem', padding: '0.28rem 0.65rem' }}
                   onClick={() => { setSelectedDate(d.iso); setViewYear(d.y); setViewMonth(d.m); setShowAllForDate(false); }}
                 >
                   {d.label}
                 </button>
               ))}
             </div>

              </div>
            </aside>

            {/* EVENTLISTA FÖR VALT DATUM TILL HÖGER */}
            <div>
              {!selectedDate ? (
                <div className="card" style={{ padding: '2.5rem 2rem', textAlign: 'center', background: 'var(--bg-card)' }}>
                  <span className="section-eyebrow" style={{ marginBottom: '0.4rem' }}>
                    {isEn ? 'Program & Experiences' : 'Program & Upplevelser'}
                  </span>
                  <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.65rem', marginBottom: '0.6rem' }}>
                    {isEn ? 'Select a date in the calendar' : 'Välj ett datum i kalendern'}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', maxWidth: 480, margin: '0 auto 1.35rem', lineHeight: 1.6 }}>
                    {isEn
                      ? 'Click any highlighted date in the calendar—or use the quick shortcuts—to view scheduled events, times, availability, and ticket options at Loimos.'
                      : 'Klicka på ett markerat datum i kalendern – eller använd snabbvalen – för att ta del av dagens program, tider, platser kvar och biljettbokning på Loimos.'}
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => { setSelectedDate('2026-12-19'); setViewYear(2026); setViewMonth(11); setShowAllForDate(false); }}
                  >
                    {isEn ? 'Explore next event date (Dec 19) →' : 'Visa närmaste eventdatum (19 dec) →'}
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.55rem' }}>
                      {isEn ? `Events on ${selectedDate}` : `Program den ${selectedDate}`}
                    </h2>
                    <span className="badge-pill">
                      {eventsForSelectedDate.length} {isEn ? 'events' : 'event'}
                    </span>
                  </div>

                  {eventsForSelectedDate.length === 0 ? (
                    <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                      <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', marginBottom: '0.4rem' }}>
                        {isEn ? 'No scheduled public events on this date' : 'Inga planerade öppna event detta datum'}
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                        {isEn
                          ? 'Select one of the highlighted dates in the calendar to explore upcoming events.'
                          : 'Välj ett av de markerade datumen i kalendern för att se kommande aktiviteter.'}
                      </p>
                    </div>
                  ) : (

                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {(showAllForDate ? eventsForSelectedDate : eventsForSelectedDate.slice(0, 3)).map((ev) => (
                      <EventCardWithSlider
                        key={ev.id}
                        ev={ev}
                        lang={lang}
                        isEn={isEn}
                        remainingSpots={getRemainingForEvent(ev)}
                        onOpenTicketModal={openTicketModal}
                      />
                    ))}
                  </div>

                  {eventsForSelectedDate.length > 3 && (
                    <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => setShowAllForDate(!showAllForDate)}
                      >
                        {showAllForDate
                          ? (isEn ? 'Show fewer events ↑' : 'Visa färre event ↑')
                          : (isEn
                            ? `Show more events (+${eventsForSelectedDate.length - 3} more) ↓`
                            : `Visa fler event (+${eventsForSelectedDate.length - 3} till) ↓`)}
                      </button>
                                       </div>
                  )}
                </>
              )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* POP-UP MODAL FÖR BILJETTBOKNING I STEG */}
      {modalEvent && (
        <div className="event-modal-backdrop" role="dialog" aria-modal="true" aria-label={modalEvent.title[lang]}>
          <div className="event-modal-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.15rem' }}>
                  {modalEvent.date} &bull; {modalEvent.time}
                </span>
                <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.45rem', margin: 0 }}>
                  {modalEvent.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalEvent(null)}
                style={{ background: 'var(--bg-sand)', border: '1px solid var(--border)', width: 32, height: 32, borderRadius: '50%', fontSize: '1.2rem', cursor: 'pointer', flexShrink: 0 }}
                aria-label={isEn ? 'Close' : 'Stäng'}
              >
                &times;
              </button>
            </div>

            {/* Stegindikator i popupen */}
            <div className="stepper-wrap stepper-wrap-4" style={{ marginBottom: '1.35rem' }}>
              {modalSteps.map((s, idx) => (
                <div key={s.num} style={{ display: 'contents' }}>
                  <div className={`stepper-step ${modalStep === s.num ? 'active' : modalStep > s.num ? 'done' : ''}`} style={{ width: 68 }}>
                    <div className="stepper-circle" style={{ width: 34, height: 34, fontSize: '0.9rem' }}>
                      {modalStep > s.num || modalStep === 4 ? '✓' : s.num}
                    </div>
                    <span className="stepper-label" style={{ fontSize: '0.74rem' }}>{s.label}</span>
                  </div>
                  {idx < modalSteps.length - 1 && (
                    <div className={`stepper-line ${modalStep > s.num ? 'done' : ''}`} style={{ marginTop: 16 }} />
                  )}
                </div>
              ))}
            </div>

            {modalStep === 1 && (
              <>
                <div className="summary-box" style={{ marginTop: 0 }}>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Location:' : 'Plats:'}</strong> {modalEvent.location[lang]}</p>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Ticket price:' : 'Biljettpris:'}</strong> {modalEvent.price} {isEn ? 'SEK / person' : 'kr / person'}</p>
                  <p><strong>{isEn ? 'Availability:' : 'Platser kvar:'}</strong> {modalMaxSpots} {isEn ? 'spots' : 'platser'}</p>
                </div>

                <div className="form-row">
                  <label>{isEn ? 'Number of tickets *' : 'Antal platser / biljetter *'}</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div className="counter-box">
                      <button type="button" className="counter-btn" disabled={tickets <= 1} onClick={() => setTickets((t) => Math.max(1, t - 1))}>
                        &minus;
                      </button>
                      <span className="counter-val">{tickets}</span>
                      <button type="button" className="counter-btn" disabled={tickets >= modalMaxSpots} onClick={() => setTickets((t) => Math.min(modalMaxSpots, t + 1))}>
                        +
                      </button>
                    </div>
                    <strong style={{ color: 'var(--copper)', fontSize: '1.05rem' }}>
                      {isEn ? 'Total:' : 'Totalt:'} {(tickets * modalEvent.price).toLocaleString('sv-SE')} {isEn ? 'SEK' : 'kr'}
                    </strong>
                  </div>
                </div>

                <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => setModalStep(2)}>
                  {isEn ? 'Continue to details →' : 'Vidare till uppgifter →'}
                </button>
              </>
            )}

            {modalStep === 2 && (
              <>
                <div className="form-row">
                  <label>{isEn ? 'Payment option *' : 'Betalningsalternativ *'}</label>
                  <div className="payment-btn-grid">
                    {paymentChoices.map((pm) => (
                      <button
                        key={pm}
                        type="button"
                        className={`payment-choice-btn ${payment === pm ? 'active' : ''}`}
                        onClick={() => setPayment(pm)}
                      >
                        {payment === pm ? '✓ ' : ''}{pm}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <label>{isEn ? 'Full name *' : 'För- och efternamn *'}</label>
                  <input type="text" placeholder={isEn ? 'Your name' : 'Ditt namn'} value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                </div>

                <div className="form-grid-2">
                  <div className="form-row">
                    <label>{isEn ? 'Email *' : 'E-post *'}</label>
                    <input type="email" placeholder="namn@exempel.se" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
                  </div>
                  <div className="form-row">
                    <label>{isEn ? 'Mobile phone *' : 'Mobilnummer *'}</label>
                    <input type="tel" placeholder="+46 70-123 45 67" value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} required />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setModalStep(1)}>
                    &larr; {isEn ? 'Back' : 'Tillbaka'}
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: 2, opacity: payment && guestName.trim() && guestEmail.trim() && guestPhone.trim() ? 1 : 0.5 }}
                    disabled={!payment || !guestName.trim() || !guestEmail.trim() || !guestPhone.trim()}
                    onClick={() => setModalStep(3)}
                  >
                    {isEn ? 'Review →' : 'Granska →'}
                  </button>
                </div>
              </>
            )}

            {modalStep === 3 && (
              <>
                <div className="summary-box" style={{ marginTop: 0 }}>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Event:' : 'Event:'}</strong> {modalEvent.title[lang]}</p>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Date & Time:' : 'Datum & tid:'}</strong> {modalEvent.date} &bull; {modalEvent.time}</p>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Tickets:' : 'Antal biljetter:'}</strong> {tickets} st</p>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Payment:' : 'Betalning:'}</strong> {payment}</p>
                  <p style={{ marginBottom: '0.3rem' }}><strong>{isEn ? 'Contact:' : 'Kontakt:'}</strong> {guestName} ({guestEmail})</p>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.5rem 0' }} />
                  <p style={{ color: 'var(--copper)', fontWeight: 700 }}>
                    {isEn ? 'Total:' : 'Att betala:'} {(tickets * modalEvent.price).toLocaleString('sv-SE')} {isEn ? 'SEK' : 'kr'}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setModalStep(2)}>
                    &larr; {isEn ? 'Edit' : 'Ändra'}
                  </button>
                  <button type="button" className="btn-primary" style={{ flex: 2 }} onClick={handleConfirmTicket}>
                    {isEn ? 'Confirm tickets ✓' : 'Slutför bokning ✓'}
                  </button>
                </div>
              </>
            )}

                       {modalStep === 4 && confirmedBooking && (
              <div style={{ textAlign: 'center', padding: '0.75rem 0' }}>
                <span className="status-badge confirmed" style={{ marginBottom: '0.65rem' }}>
                  {isEn ? 'Confirmed' : 'Bekräftad'} &bull; #{confirmedBooking.id}
                </span>
                <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.5rem', marginBottom: '0.45rem' }}>
                  {isEn ? `See you at Loimos, ${guestName}!` : `Välkommen till Loimos, ${guestName}!`}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                  {isEn
                    ? `Your ${tickets} ticket(s) for ${modalEvent.title.en} are reserved.`
                    : `Dina ${tickets} platser till ${modalEvent.title.sv} är nu reserverade.`}
                </p>
                <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => setModalEvent(null)}>
                  {isEn ? 'Close window' : 'Stäng fönster'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

