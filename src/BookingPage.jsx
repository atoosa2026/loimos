import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

const CATALOG = [
  {
    catKey: 'bastu',
    catLabel: { sv: 'Bastu & Kallbad', en: 'Sauna & Cold Plunge' },
    items: [
      { id: 'bastu-gemensam', name: { sv: 'Gemensam bastu (Drop-in)', en: 'Shared sauna (Drop-in)' }, unitPrice: 150, unitType: 'person', baseSpots: 8, maxGuests: 8, hasTime: true, desc: { sv: 'Enskild plats i vedeldad bastu & kallbad (max 8 pers).', en: 'Individual spot in wood-fired sauna & cold plunge (max 8 guests).' } },
      { id: 'bastu-privat', name: { sv: 'Privat bastu (Hela bastun)', en: 'Private sauna (Entire sauna)' }, unitPrice: 1200, unitType: 'flat', baseSpots: 1, maxGuests: 8, hasTime: true, desc: { sv: 'Hela bastun & kallbadet privat (max 8 pers).', en: 'Entire sauna & cold plunge privately (max 8 guests).' } }
    ]
  },
  {
    catKey: 'gardshuset',
    catLabel: { sv: 'Gårdshuset & Boende', en: 'Farmhouse & Stay' },
    items: [
      { id: 'boende-lagenhet', name: { sv: 'Hela lägenheten (3 rok, 6 bäddar)', en: 'Entire Apartment (3 rooms, 6 beds)' }, unitPrice: 2250, unitType: 'flat', baseSpots: 1, maxGuests: 6, hasTime: false, desc: { sv: 'Två sovrum, sex bäddar, dusch, toalett och kokvrå (dygn).', en: 'Two bedrooms, six beds, shower, WC & kitchenette (24h).' } },
      { id: 'boende-rum', name: { sv: 'Ett rum i lägenheten (2 bäddar)', en: 'One Room in Apartment (2 beds)' }, unitPrice: 750, unitType: 'flat', baseSpots: 3, maxGuests: 2, hasTime: false, desc: { sv: 'Privat sovrum med delad dusch, toalett & kokvrå (dygn).', en: 'Private bedroom with shared shower, WC & kitchenette (24h).' } },
      { id: 'lokal-kok', name: { sv: 'Restaurangkök & terrass (dygn)', en: 'Restaurant Kitchen & Terrace (24h)' }, unitPrice: 1500, unitType: 'flat', baseSpots: 1, maxGuests: 50, hasTime: true, desc: { sv: 'Fullt utrustat kök inkl. el + terrass för 50 pers (även 450 kr/tim).', en: 'Equipped kitchen incl. electricity + terrace for 50 (or 450 SEK/hr).' } }
    ]
  },
  {
    catKey: 'lokaler',
    catLabel: { sv: 'Gården & Lokaler', en: 'Farm & Venues' },
    items: [
      { id: 'lokal-studio', name: { sv: 'Yoga- och dansstudio', en: 'Yoga & Dance Studio' }, unitPrice: 1200, unitType: 'flat', baseSpots: 1, maxGuests: 25, hasTime: true, desc: { sv: 'Upp till 25 pers, braskamin & havsutsikt (heldag).', en: 'Up to 25 guests, wood stove & sea view (full day).' } },
      { id: 'lokal-loge', name: { sv: 'Logen & Dansbanan', en: 'The Barn & Dance Floor' }, unitPrice: 2500, unitType: 'flat', baseSpots: 1, maxGuests: 40, hasTime: true, desc: { sv: 'Ca 40 pers, scen, bar, projektor & sovplatser (dygn).', en: 'Approx. 40 guests, stage, bar, projector & loft (24h).' } },
      { id: 'lokal-paviljong', name: { sv: 'Paviljongen & Växthuset', en: 'Pavilion & Greenhouse' }, unitPrice: 600, unitType: 'flat', baseSpots: 4, maxGuests: 15, hasTime: true, desc: { sv: 'Grönskande oas i innergården för mindre grupper & samtal.', en: 'Lush courtyard oasis for smaller groups & gatherings.' } },
      { id: 'lokal-utekok', name: { sv: 'Utekök med grill & vedugn', en: 'Outdoor Kitchen & Wood Oven' }, unitPrice: 950, unitType: 'flat', baseSpots: 2, maxGuests: 20, hasTime: true, desc: { sv: 'Matlagning över öppen eld & vedugnsbakad pizza.', en: 'Open-fire cooking & wood-fired pizza oven.' } }
    ]
  },
  {
    catKey: 'paket',
    catLabel: { sv: 'Upplevelsepaket', en: 'Experience Packages' },
    items: [
      { id: 'paket-reset', name: { sv: 'Reset – 24h återhämtning', en: 'Reset – 24h Recovery' }, unitPrice: 2400, unitType: 'person', baseSpots: 10, maxGuests: 10, hasTime: false, desc: { sv: 'Boende på Prästgården, somatics, bastu, picknick, middag & cykel.', en: 'Stay at Prästgården, somatics, sauna, picnic, dinner & bike.' } },
      { id: 'paket-sot-tand', name: { sv: 'Söt Tand – smakvandring', en: 'Sweet Tooth – tasting walk' }, unitPrice: 580, unitType: 'person', baseSpots: 14, maxGuests: 14, hasTime: true, desc: { sv: 'Hemrökt sik, tre smakstopp, cykel & middag över öppen eld.', en: 'Smoked whitefish, three tasting stops, bike & open-fire dinner.' } },
      { id: 'paket-romantisk', name: { sv: 'Romantisk getaway (för två)', en: 'Romantic Getaway (for two)' }, unitPrice: 4250, unitType: 'flat', baseSpots: 4, maxGuests: 2, hasTime: false, desc: { sv: 'Enskild bastu, övernattning, cyklar, bubbel & middag.', en: 'Private sauna, overnight stay, bikes, bubbly & dinner.' } },
      { id: 'paket-kalaset', name: { sv: 'Kalaset mitt på dan', en: 'Midday Celebration' }, unitPrice: 420, unitType: 'person', baseSpots: 20, maxGuests: 20, hasTime: true, desc: { sv: 'Fika, guidad tur, bastu, vedugnspizza & lunchbeat-disco.', en: 'Fika, guided tour, sauna, wood-fired pizza & lunch-beat disco.' } }
    ]
  },
  
  {
    catKey: 'stranden',
    catLabel: { sv: 'Stranden, Havet & Camping', en: 'Beach, Sea & Camping' },
    items: [
      { id: 'camping-strand', name: { sv: 'Tältplats vid stranden', en: 'Tent pitch near the beach' }, unitPrice: 150, unitType: 'person', baseSpots: 50, maxGuests: 50, hasTime: false, desc: { sv: 'Slå upp tältet på sanden nära havet inkl. servicehus och dusch (150 kr/pers/dygn).', en: 'Pitch your tent on the sand near the sea incl. service house & showers (150 SEK/pp/night).' } },
      { id: 'camping-glantan', name: { sv: 'Camping i skogsgläntan', en: 'Camping in the Forest Glade' }, unitPrice: 150, unitType: 'person', baseSpots: 50, maxGuests: 50, hasTime: false, desc: { sv: 'Vindskyddad tältplats bland granar och blåbärsris inkl. servicehus och dusch (150 kr/pers/dygn).', en: 'Sheltered tent pitch among spruces & bilberry bushes incl. service house & showers (150 SEK/pp/night).' } },
      { id: 'aktivitet-kajak-sup', name: { sv: 'Kajak & SUP vid stranden', en: 'Kayak & SUP by the beach' }, unitPrice: 250, unitType: 'person', baseSpots: 8, maxGuests: 8, hasTime: true, desc: { sv: 'Paddla längs Holmöns kust och skärgård (från 250 kr/pers).', en: 'Paddle along Holmön’s coast and archipelago (from 250 SEK/pp).' } },
      { id: 'aktivitet-cykel', name: { sv: 'Cykel & picknickkorg', en: 'Bike & Picnic Basket' }, unitPrice: 200, unitType: 'person', baseSpots: 12, maxGuests: 12, hasTime: true, desc: { sv: 'Upptäck ön i egen takt med lokal picknickkorg (från 200 kr/pers).', en: 'Explore the island at your own pace with a local picnic basket (from 200 SEK/pp).' } },
      { id: 'aktivitet-boule-volley', name: { sv: 'Boule & Beachvolleyboll', en: 'Pétanque & Beach Volleyball' }, unitPrice: 200, unitType: 'flat', baseSpots: 4, maxGuests: 16, hasTime: true, desc: { sv: 'Bana och utrustning för kompisgänget vid stranden (från 200 kr/pass).', en: 'Court and equipment for friends by the beach (from 200 SEK/session).' } }
    ]
  },

 
];

const ALL_TIME_SLOTS = [
  '09.00–11.00',
  '11.30–13.30',
  '14.00–16.00',
  '16.30–18.30',
  '19.00–21.00',
  '21.15–23.00'
];

const MONTHS_SV = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getDayAvailability(isoDate, item, bookings) {
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  if (isoDate < todayIso) {
    return { status: 'past', spots: 0, disabled: true };
  }  if (!item) return { spots: 0, slots: [], status: 'red', unlimited: false };
  const dayNum = Number(isoDate.split('-')[2]);
  const seed = (dayNum * 7 + item.id.length * 3) % 10;
  const booked = bookings
    .filter((b) => b.date === isoDate && b.title.toLowerCase().includes(item.name.sv.slice(0, 8).toLowerCase()))
    .reduce((sum, b) => sum + (item.unitType === 'person' ? (Number(b.guests) || 1) : 1), 0);

  if (item.id === 'camping-strand' || item.id === 'camping-glantan') {
    const spots = Math.max(0, 50 - booked);
    return { spots, slots: [], status: 'green', unlimited: true };
  }

  let spots = item.baseSpots;
  if (item.unitType === 'person') {
    if (seed === 0 || seed === 5) spots = 0; // röd (0 platser)
    else if (seed === 1 || seed === 6) spots = 1; // gul (1 plats)
    else if (seed === 2) spots = 2; // gul (2 platser)
    else if (seed === 7) spots = 3; // gul (3 platser)
    else if (seed === 3 || seed === 8) spots = Math.min(5, item.baseSpots); // grön
    else if (seed === 4) spots = Math.min(7, item.baseSpots); // grön
    else spots = item.baseSpots; // grön (8 platser)
  } else {
    // Variation även för lokaler, boende, privat bastu, boule & paket (0 = röd, 1–3 = gul, 4+ = grön)
    if (seed === 0 || seed === 6) spots = 0; // röd (fullbokat)
    else if (seed === 1 || seed === 5) spots = 1; // gul (1 plats/pass kvar)
    else if (seed === 2) spots = 2; // gul (2 platser/pass kvar)
    else if (seed === 7) spots = 3; // gul (3 platser/pass kvar)
    else if (seed === 3 || seed === 8) spots = 4; // grön (4 platser/pass)
    else spots = Math.max(5, item.baseSpots); // grön (5+ platser/pass)
  }
  spots = Math.max(0, spots - booked);

  const slots = spots === 0
    ? []
    : ALL_TIME_SLOTS.filter((_, idx) => (dayNum + idx) % 4 !== 0);

  // Enhetlig färgregel för allt: 0 = röd, 1–3 = gul, 4+ = grön
  const status = spots === 0 ? 'red' : spots <= 3 ? 'yellow' : 'green';

  return {
    spots,
    slots: slots.length > 0 ? slots : ['11.30–13.30', '14.00–16.00', '16.30–18.30', '19.00–21.00'],
    status,
    unlimited: false
  };
}


export default function BookingPage({ bookings, onSaveBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [searchParams, setSearchParams] = useSearchParams();

  const lockedCatParam = searchParams.get('cat') || '';
  const lockedItemParam = searchParams.get('item') || '';

  const [step, setStep] = useState(1); // 1: Välj tillfälle, 2: Uppgifter, 3: Granska, 4: Bekräftelse
  const [selectedCat, setSelectedCat] = useState(searchParams.get('cat') || '');
  const [selectedItemId, setSelectedItemId] = useState(lockedItemParam);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    setSelectedCat(lockedCatParam);
    setSelectedItemId(lockedItemParam);
    setStep(1);
    setConfirmed(null);
  }, [lockedCatParam, lockedItemParam]);

  const currentCatObj = CATALOG.find((c) => c.catKey === selectedCat);
  const currentItem = currentCatObj?.items.find((i) => i.id === selectedItemId) || null;
  const dayAvail = selectedDate && currentItem ? getDayAvailability(selectedDate, currentItem, bookings) : null;

  const maxAllowedGuests = currentItem
    ? currentItem.unitType === 'person'
      ? Math.max(1, Math.min(currentItem.maxGuests, dayAvail ? dayAvail.spots : currentItem.maxGuests))
      : currentItem.maxGuests
    : 8;

  const totalPriceText = () => {
    if (!currentItem) return '—';
    if (currentItem.unitType === 'quote') return isEn ? 'Custom quote' : 'Offert / enligt överenskommelse';
    if (currentItem.unitType === 'person') {
      const sum = guests * currentItem.unitPrice;
      return isEn
        ? `${sum.toLocaleString('sv-SE')} SEK (${guests} × ${currentItem.unitPrice} SEK)`
        : `${sum.toLocaleString('sv-SE')} kr (${guests} × ${currentItem.unitPrice} kr)`;
    }
    return isEn ? `${currentItem.unitPrice.toLocaleString('sv-SE')} SEK` : `${currentItem.unitPrice.toLocaleString('sv-SE')} kr`;
  };

  const firstDayWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells = [...Array(firstDayWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const formatIsoDate = (day) => `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const canGoStep2 =
    Boolean(currentItem) &&
    Boolean(selectedDate) &&
    dayAvail &&
    dayAvail.spots > 0 &&
    (!currentItem.hasTime || Boolean(selectedTime)) &&
    guests >= 1;

  const canGoStep3 =
    Boolean(paymentMethod) &&
    name.trim() !== '' &&
    email.trim() !== '' &&
    phone.trim() !== '';

  const handleConfirmBooking = () => {
    const created = onSaveBooking({
      category: currentCatObj.catLabel.sv,
      title: currentItem.name.sv,
      date: selectedDate,
      time: currentItem.hasTime ? selectedTime : 'Heldag / Dygn',
      guests,
      price: totalPriceText(),
      name,
      email,
      phone,
      notes: `${paymentMethod ? `[Betalning: ${paymentMethod}] ` : ''}${notes}`,
      status: currentItem.unitType === 'quote' ? 'Ny intresseanmälan' : 'Bekräftad'
    });
    setConfirmed(created);
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const steps = [
    { num: 1, label: isEn ? 'Choose date' : 'Välj tillfälle' },
    { num: 2, label: isEn ? 'Details' : 'Uppgifter' },
    { num: 3, label: isEn ? 'Review' : 'Granska' },
    { num: 4, label: isEn ? 'Confirmation' : 'Bekräftelse' }
  ];

  const paymentOptions = isEn
    ? ['Swish on arrival', 'Card on site', 'Invoice (Corporate)']
    : ['Swish vid ankomst', 'Kortbetalning på plats', 'Faktura (Företag)'];

  return (
    <>
      <Navbar />
      <main className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <Link to="/" className="btn-outline" style={{ textDecoration: 'none' }}>
              &larr; {isEn ? 'Back to home' : 'Tillbaka till huvudsidan'}
            </Link>
            {lockedCatParam && (
              <button type="button" className="spot-pill" onClick={() => setSearchParams({})}>
                {isEn ? 'Show all categories' : 'Visa alla kategorier'}
              </button>
            )}
          </div>

          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span className="section-eyebrow">{isEn ? 'Online Booking • Holmön' : 'Onlinebokning • Holmön'}</span>
            <h1 className="section-title">
              {lockedItemParam && currentItem
                ? `${isEn ? 'Book' : 'Boka'}: ${currentItem.name[lang]}`
                : (isEn ? 'Book your experience at Loimos' : 'Boka din upplevelse på Loimos')}
            </h1>
          </div>

          {/* 4-STEGS INDIKATOR */}
          <div className="stepper-wrap stepper-wrap-4" aria-label="Bokningssteg">
            {steps.map((s, index) => (
              <div key={s.num} style={{ display: 'contents' }}>
                <div className={`stepper-step ${step === s.num ? 'active' : step > s.num ? 'done' : ''}`}>
                  <div className="stepper-circle">{step > s.num || (step === 4 && s.num === 4) ? '✓' : s.num}</div>
                  <span className="stepper-label">{s.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`stepper-line ${step > s.num ? 'done' : ''}`} />
                )}
              </div>
            ))}
          </div>

          {step === 4 && confirmed ? (
            <div className="card" style={{ maxWidth: 680, margin: '0 auto', padding: '2.25rem' }}>
              <span className="status-badge confirmed" style={{ marginBottom: '0.85rem' }}>
                {isEn ? 'Confirmed' : 'Bekräftad'} &bull; #{confirmed.id}
              </span>
              <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.85rem', marginBottom: '0.65rem' }}>
                {isEn ? `Thank you ${confirmed.name}!` : `Tack ${confirmed.name}!`}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                {isEn
                  ? 'Your booking is now registered and visible in our staff system. A confirmation has been sent to your email.'
                  : 'Din bokning är nu registrerad och syns direkt i vårt bokningssystem. En bekräftelse har skickats till din e-post.'}
              </p>
              <div className="summary-box">
                <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Selection:' : 'Val:'}</strong> {confirmed.title}</p>
                <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Date & Time:' : 'Datum & tid:'}</strong> {confirmed.date} &bull; {confirmed.time}</p>
                <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Guests:' : 'Antal personer:'}</strong> {confirmed.guests} {isEn ? 'ppl' : 'pers'}</p>
                <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Payment:' : 'Betalning:'}</strong> {paymentMethod}</p>
                <p><strong>{isEn ? 'Total:' : 'Totalpris:'}</strong> {confirmed.price}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>{isEn ? 'Back to home' : 'Tillbaka till startsidan'}</Link>
                <button type="button" className="btn-outline" onClick={() => { setStep(1); setConfirmed(null); }}>
                  {isEn ? 'Make another booking' : 'Gör en ny bokning'}
                </button>
              </div>
            </div>
          ) : (
            <div className="booking-layout">
              <div className="card booking-form-card">
                {step === 1 && (
                  <>
                    {!lockedCatParam && (
                      <div className="form-row">
                        <label>{isEn ? 'Choose category *' : 'Välj kategori *'}</label>
                        <div className="slot-pills">
                          {CATALOG.map((cat) => (
                            <button
                              key={cat.catKey}
                              type="button"
                              className={`slot-pill ${selectedCat === cat.catKey ? 'active' : ''}`}
                              onClick={() => {
                                setSelectedCat(cat.catKey);
                                setSelectedItemId(cat.items.length === 1 ? cat.items[0].id : '');
                                setSelectedDate('');
                                setSelectedTime('');
                                setGuests(1);
                              }}
                            >
                              {cat.catLabel[lang]}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentCatObj && !lockedItemParam && (
                      <div className="form-row">
                        <label>{isEn ? 'Select place or package *' : 'Välj plats eller upplägg *'}</label>
                                                <div className="sauna-mode-grid">
                          {currentCatObj.items.map((item) => (
                            <div
                              key={item.id}
                              className={`mode-card ${selectedItemId === item.id ? 'active' : ''}`}
                              onClick={() => { setSelectedItemId(item.id); setSelectedTime(''); setGuests(1); }}
                            >
                              <strong>{item.name[lang]}</strong>
                              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{item.desc[lang]}</p>
                              <div style={{ fontWeight: 700, color: 'var(--copper)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                                {item.unitPrice === 0
                                  ? (isEn ? 'Custom quote' : 'Offert')
                                  : `${item.unitPrice} ${isEn ? 'SEK' : 'kr'}${item.unitType === 'person' ? (isEn ? ' / person' : ' / pers') : ''}`}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentItem && (
                      <>
                        <div className="form-row">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                            <label style={{ marginBottom: 0 }}>{isEn ? 'Select date *' : 'Välj datum i kalendern *'}</label>
                            {selectedDate && dayAvail && (
                              <span className={`spots-badge ${dayAvail.status === 'yellow' ? 'low' : ''}`}>
                                {dayAvail.unlimited
                                  ? (isEn ? 'Plentiful spots available' : 'Gott om tältplatser lediga')
                                  : dayAvail.spots === 0
                                    ? (isEn ? 'Fully booked' : 'Fullbokat')
                                    : (isEn ? `${dayAvail.spots} spots available` : `${dayAvail.spots} platser kvar`)}
                              </span>
                            )}
                          </div>

                          <div className="cal-box">
                            <div className="cal-header">
                              <button type="button" className="spot-pill" onClick={() => { if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); } else setViewMonth(viewMonth - 1); }}>&larr;</button>
                              <strong style={{ color: 'var(--forest)' }}>{(isEn ? MONTHS_EN : MONTHS_SV)[viewMonth]} {viewYear}</strong>
                              <button type="button" className="spot-pill" onClick={() => { if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); } else setViewMonth(viewMonth + 1); }}>&rarr;</button>
                            </div>

                            <div className="cal-grid">
                              {(isEn ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön']).map((d) => (
                                <div key={d} className="cal-weekday">{d}</div>
                              ))}
                              {calendarCells.map((day, i) => {
                                if (!day) return <div key={`empty-${i}`} />;
                                const iso = formatIsoDate(day);
                                const isPast = iso < '2026-12-10';
                                const avail = getDayAvailability(iso, currentItem, bookings);
                                return (
                                  <button
                                    key={iso}
                                    type="button"
                                    disabled={isPast || avail.spots === 0}
                                    className={`cal-day ${selectedDate === iso ? 'active' : ''}`}
                                    onClick={() => { setSelectedDate(iso); setSelectedTime(''); setGuests(1); }}
                                  >
                                    <span>{day}</span>
                                    {!isPast && <span className={`cal-dot ${avail.status}`} />}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="cal-legend">
                              <span><i className="cal-dot green" /> {isEn ? 'Good availability' : 'Gott om platser'}</span>
                              <span><i className="cal-dot yellow" /> {isEn ? 'Few spots left (1–3)' : 'Få platser kvar (1–3)'}</span>
                              <span><i className="cal-dot red" /> {isEn ? 'Fully booked' : 'Fullbokat'}</span>
                            </div>

                          </div>
                        </div>

                        {currentItem.hasTime && selectedDate && dayAvail && dayAvail.spots > 0 && (
                          <div className="form-row">
                            <label>{isEn ? 'Select available time *' : 'Välj tillgänglig tid *'}</label>
                            <div className="slot-pills">
                              {dayAvail.slots.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  className={`slot-pill ${selectedTime === slot ? 'active' : ''}`}
                                  onClick={() => setSelectedTime(slot)}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="form-row">
                          <label>{isEn ? 'Number of guests *' : 'Antal personer *'}</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                            <div className="counter-box">
                              <button
                                type="button"
                                className="counter-btn"
                                disabled={guests <= 1}
                                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                              >
                                &minus;
                              </button>
                              <span className="counter-val">{guests}</span>
                              <button
                                type="button"
                                className="counter-btn"
                                disabled={guests >= maxAllowedGuests}
                                onClick={() => setGuests((g) => Math.min(maxAllowedGuests, g + 1))}
                              >
                                +
                              </button>
                            </div>
                            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                              {dayAvail?.unlimited
                                ? (isEn ? 'No strict limit on tent pitches' : 'Gott om plats på strandängen')
                                : (isEn ? `Max ${maxAllowedGuests} guests for this selection` : `Max ${maxAllowedGuests} personer för detta val`)}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="form-row">
                      <label>{isEn ? 'Choose payment option *' : 'Välj betalningsalternativ *'}</label>
                      <div className="payment-btn-grid">
                        {paymentOptions.map((pm) => {
                          const isSelected = paymentMethod === pm;
                          return (
                            <button
                              key={pm}
                              type="button"
                              className={`payment-choice-btn ${isSelected ? 'active' : ''}`}
                              onClick={() => setPaymentMethod(pm)}
                            >
                              {isSelected ? '✓ ' : ''}{pm}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="form-row">
                      <label>{isEn ? 'Full name / Contact person *' : 'Namn / Kontaktperson *'}</label>
                      <input
                        type="text"
                        placeholder={isEn ? 'First and last name' : 'För- och efternamn'}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-grid-2">
                      <div className="form-row">
                        <label>{isEn ? 'Email *' : 'E-post *'}</label>
                        <input
                          type="email"
                          placeholder={isEn ? 'name@example.com' : 'namn@exempel.se'}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-row">
                        <label>{isEn ? 'Mobile phone *' : 'Mobilnummer *'}</label>
                        <input
                          type="tel"
                          placeholder="+46 70-123 45 67"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <label>{isEn ? 'Additional notes (optional)' : 'Övriga önskemål (valfritt)'}</label>
                      <textarea
                        rows="2"
                        placeholder={isEn ? 'Allergies, ferry arrival time, firewood...' : 'Allergier, färjetid, extra ved...'}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}>
                        &larr; {isEn ? 'Back' : 'Tillbaka'}
                      </button>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ flex: 2, opacity: canGoStep3 ? 1 : 0.5 }}
                        disabled={!canGoStep3}
                        onClick={() => { setStep(3); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      >
                        {isEn ? 'Review booking →' : 'Granska bokning →'}
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                      {isEn ? 'Review your booking' : 'Granska din bokning'}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', marginBottom: '1.15rem' }}>
                      {isEn ? 'Please verify that all details are correct before completing.' : 'Kontrollera att allt stämmer innan du slutför bokningen.'}
                    </p>

                    <div className="summary-box">
                      <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Selection:' : 'Val:'}</strong> {currentItem?.name[lang]}</p>
                      <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Date:' : 'Datum:'}</strong> {selectedDate}</p>
                      {currentItem?.hasTime && <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Time:' : 'Tid:'}</strong> {selectedTime}</p>}
                      <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Guests:' : 'Antal:'}</strong> {guests} {isEn ? 'ppl' : 'pers'}</p>
                      <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Payment:' : 'Betalning:'}</strong> {paymentMethod}</p>
                      <p style={{ marginBottom: '0.35rem' }}><strong>{isEn ? 'Contact:' : 'Kontakt:'}</strong> {name} ({email}, {phone})</p>
                      {notes && <p><strong>{isEn ? 'Notes:' : 'Önskemål:'}</strong> {notes}</p>}
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(2)}>
                        &larr; {isEn ? 'Edit details' : 'Ändra uppgifter'}
                      </button>
                      <button type="button" className="btn-primary" style={{ flex: 2 }} onClick={handleConfirmBooking}>
                        {isEn ? 'Complete booking ✓' : 'Slutför bokning ✓'}
                      </button>
                    </div>
                  </>
                )}
              </div>

              <aside className="booking-summary-sticky">
                <span className="section-eyebrow">{isEn ? 'Summary' : 'Bokningsöversikt'}</span>
                <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.45rem', marginBottom: '1rem' }}>
                  {isEn ? 'Your booking summary' : 'Din bokningssammanfattning'}
                </h3>

                <div className="summary-box" style={{ marginTop: 0 }}>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Category:' : 'Kategori:'}</strong> {currentCatObj ? currentCatObj.catLabel[lang] : '—'}</p>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Selection:' : 'Val:'}</strong> {currentItem ? currentItem.name[lang] : '—'}</p>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Date:' : 'Datum:'}</strong> {selectedDate || '—'}</p>
                  {currentItem?.hasTime && <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Time:' : 'Tid:'}</strong> {selectedTime || '—'}</p>}
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Guests:' : 'Antal:'}</strong> {guests > 0 ? `${guests} ${isEn ? 'ppl' : 'pers'}` : '—'}</p>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Payment:' : 'Betalning:'}</strong> {paymentMethod || '—'}</p>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.65rem 0' }} />
                  <p style={{ fontSize: '1.08rem', color: 'var(--copper)', fontWeight: 700 }}>
                    {isEn ? 'Total:' : 'Totalpris:'} {totalPriceText()}
                  </p>
                </div>

                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  <p style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: 'var(--forest)' }}>{isEn ? 'How payment works:' : 'Så fungerar betalningen:'}</strong><br />
                    {isEn
                      ? 'No money is charged online today. You pay smoothly via Swish or card upon arrival at Loimos, or by invoice for companies.'
                      : 'Ingen dragning sker online idag. Du betalar smidigt med Swish eller kort vid ankomst till Loimos, eller mot faktura för företag.'}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--forest)' }}>{isEn ? 'Cancellation policy:' : 'Avbokningsvillkor:'}</strong><br />
                    {isEn
                      ? 'Free cancellation up to 48 hours before arrival. For whole-venue bookings and corporate packages, free cancellation applies up to 14 days in advance.'
                      : 'Fri avbokning fram till 48 timmar före ankomst. Vid bokning av hela Loimos eller större företagspaket gäller fri avbokning fram till 14 dagar före.'}
                  </p>
                </div>
              </aside>

            {selectedCat && (
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', opacity: canGoStep2 ? 1 : 0.5 }}
                  disabled={!canGoStep2}
                  onClick={() => { setStep(2); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                >
                  {isEn ? 'Continue to details →' : 'Vidare till uppgifter →'}
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
