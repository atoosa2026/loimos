import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useLang } from './LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';
import FerryDrawer from './FerryDrawer';

const CATEGORIES = [
  { key: 'bastu', title: { sv: 'Bastu & kallbad', en: 'Sauna & cold plunge' } },
  { key: 'paket', title: { sv: 'Upplevelsepaket', en: 'Experience packages' } },
  { key: 'camping', title: { sv: 'Camping & tältplats', en: 'Camping & tent pitch' } },
  { key: 'stranden', title: { sv: 'Stranden & havet', en: 'The beach & sea' } },
  { key: 'boende', title: { sv: 'Boende', en: 'Accommodation' } },
  { key: 'lokaler', title: { sv: 'Lokaler & gård', en: 'Venues & farm' } },
  { key: 'event', title: { sv: 'Event & kvällar', en: 'Events & evenings' } }
];

const ITEMS_BY_CAT = {
  bastu: [
    { id: 'bastu-gemensam', price: 150, perPerson: true, title: { sv: 'Gemensam bastu & kallbad (Drop-in)', en: 'Shared sauna & cold plunge (Drop-in)' }, meta: { sv: '2 tim • 150 kr/pers', en: '2 hrs • 150 SEK/pp' } },
    { id: 'bastu-privat', price: 1200, perPerson: false, title: { sv: 'Privat bastu (Hela bastun)', en: 'Private sauna (Exclusive)' }, meta: { sv: '2,5 tim • upp till 10 pers • 1 200 kr', en: '2.5 hrs • up to 10 guests • 1,200 SEK' } }
  ],
  paket: [
    { id: 'reset', price: 2450, perPerson: true, title: { sv: 'Reset – 24 timmars återhämtning', en: 'Reset – 24h recovery' }, meta: { sv: 'Övernattning, bastu, somatics & middag • 2 450 kr/pers', en: 'Stay, sauna, somatics & dinner • 2,450 SEK/pp' } },
    { id: 'sot-tand', price: 1150, perPerson: true, title: { sv: 'Söt Tand – smakvandring & cykeltur', en: 'Sweet Tooth – tasting & bike tour' }, meta: { sv: 'Heldag med lokal mat & bastu • 1 150 kr/pers', en: 'Full day with local food & sauna • 1,150 SEK/pp' } },
    { id: 'romantisk', price: 2950, perPerson: false, title: { sv: 'Romantisk getaway (för två)', en: 'Romantic getaway (for two)' }, meta: { sv: 'Privat bastu, middag & övernattning • 2 950 kr/par', en: 'Private sauna, dinner & stay • 2,950 SEK/couple' } },
    { id: 'kalaset', price: 890, perPerson: true, title: { sv: 'Kalaset mitt på dan', en: 'Midday celebration' }, meta: { sv: 'Vedugnspizza, bastu & lunchbeat • 890 kr/pers', en: 'Wood-fired pizza, sauna & lunch-beat • 890 SEK/pp' } }
  ],
  camping: [
    { id: 'talt-sanden', price: 150, perPerson: true, title: { sv: 'Tältplats vid stranden', en: 'Tent pitch by the beach' }, meta: { sv: 'Slå upp tältet på sanden nära havet inkl. servicehus & dusch • 150 kr/pers/dygn', en: 'Pitch your tent on the sand near the sea incl. service house & shower • 150 SEK/pp/night' } },
    { id: 'camping-glantan', price: 150, perPerson: true, title: { sv: 'Camping i skogsgläntan', en: 'Camping in the forest glade' }, meta: { sv: 'Vindskyddat läge bland granar och blåbärsris inkl. servicehus & dusch • 150 kr/pers/dygn', en: 'Sheltered spot among spruces & bilberries incl. service house & shower • 150 SEK/pp/night' } }
  ],
  stranden: [
    { id: 'kajak-sup', price: 250, perPerson: true, title: { sv: 'Kajak & SUP vid stranden', en: 'Kayak & SUP by the beach' }, meta: { sv: 'Paddla längs Holmöns kust och skärgård • 250 kr/pers', en: 'Paddle along the coast and archipelago of Holmön • 250 SEK/pp' } },
    { id: 'cykel-picknick', price: 200, perPerson: true, title: { sv: 'Cykel & picknickkorg', en: 'Bicycle & picnic basket' }, meta: { sv: 'Upptäck ön i egen takt med lokal picknickkorg • 200 kr/pers', en: 'Explore the island at your own pace with a local picnic basket • 200 SEK/pp' } },
    { id: 'boule-beachvolley', price: 200, perPerson: false, title: { sv: 'Boule & Beachvolleyboll', en: 'Boules & Beach Volleyball' }, meta: { sv: 'Bana och utrustning för kompisgänget vid stranden • 200 kr', en: 'Court and equipment for your group by the beach • 200 SEK' } }
  ],
  boende: [
    { id: 'gardshuset', price: 3200, perPerson: false, title: { sv: 'Gårdshuset (Hela huset)', en: 'The Farmhouse (Entire house)' }, meta: { sv: 'Plats för större sällskap • 3 200 kr/dygn', en: 'Space for larger groups • 3,200 SEK/night' } },
    { id: 'lagenhet-3rok', price: 2250, perPerson: false, title: { sv: 'Boende – Lägenhet (3 rok)', en: 'Stay – Apartment (2 bedrooms)' }, meta: { sv: 'Upp till 6 bäddar • 2 250 kr/dygn', en: 'Up to 6 beds • 2,250 SEK/night' } },
    { id: 'rum-2badd', price: 750, perPerson: false, title: { sv: 'Boende – Enstaka rum (2 bäddar)', en: 'Stay – Single room (2 beds)' }, meta: { sv: 'Privat rum i boendedelen • 750 kr/dygn', en: 'Private room • 750 SEK/night' } }
  ],
  lokaler: [
    { id: 'yogastudio', price: 2200, perPerson: false, title: { sv: 'Yoga- och dansstudio med havsutsikt', en: 'Sea-view yoga & dance studio' }, meta: { sv: 'Halvdag inkl. mattor (eller 350 kr/tim) • 2 200 kr', en: 'Half-day incl. mats (or 350 SEK/hr) • 2,200 SEK' } },
    { id: 'logen', price: 4500, perPerson: false, title: { sv: 'Logen – fest, middag & dans', en: 'The Barn – dinner & celebration' }, meta: { sv: 'Upp till 80 gäster (eller 450 kr/tim) • 4 500 kr/dag', en: 'Up to 80 guests (or 450 SEK/hr) • 4,500 SEK/day' } },
    { id: 'restaurangkok-tim', price: 450, perPerson: false, title: { sv: 'Restaurangkök & terrass (Timhyra)', en: 'Restaurant kitchen & terrace (Hourly)' }, meta: { sv: 'Fullt utrustat kök inkl. el • 450 kr/tim', en: 'Fully equipped kitchen incl. electricity • 450 SEK/hr' } },
    { id: 'restaurangkok-dygn', price: 1500, perPerson: false, title: { sv: 'Restaurangkök & terrass (Heldag / Dygn)', en: 'Restaurant kitchen & terrace (Full day)' }, meta: { sv: 'Fullt utrustat kök & terrass (ca 50 pers) • 1 500 kr/dygn', en: 'Fully equipped kitchen & terrace • 1,500 SEK/day' } },
    { id: 'paviljong', price: 1800, perPerson: false, title: { sv: 'Paviljongen', en: 'The Pavilion' }, meta: { sv: 'Inglasad samlingsplats i trädgården • 1 800 kr', en: 'Glazed garden pavilion • 1,800 SEK' } },
    { id: 'utekok', price: 2500, perPerson: false, title: { sv: 'Utekök & vedeldad pizzaugn', en: 'Outdoor kitchen & wood-fired oven' }, meta: { sv: 'Halvdag/kväll • 2 500 kr', en: 'Half-day/evening • 2,500 SEK' } }
  ],
  event: [
    { id: 'bastukvall', price: 250, perPerson: true, title: { sv: 'Öppen bastukväll & eldstad', en: 'Open sauna night & fire pit' }, meta: { sv: 'Fredagar & lördagar • 250 kr/pers', en: 'Fridays & Saturdays • 250 SEK/pp' } },
    { id: 'pizza-bars', price: 295, perPerson: true, title: { sv: 'Vedugnsbakad pizza & skärgårdskväll', en: 'Wood-fired pizza & archipelago evening' }, meta: { sv: 'Inkl. valfri pizza • 295 kr/pers', en: 'Incl. choice of pizza • 295 SEK/pp' } }
  ]
};

const ITEM_ALIASES = {
  'sweet-tooth': 'sot-tand',
  'sottand': 'sot-tand',
  'sot_tand': 'sot-tand',
  'romantic': 'romantisk',
  'romantisk-getaway': 'romantisk',
  'kalaset-mitt-pa-dan': 'kalaset',
  'reset-24h': 'reset',
  'tent': 'talt-sanden',
  'talt': 'talt-sanden',
  'taltplats': 'talt-sanden',
  'camping': 'camping-glantan',
  'kayak': 'kajak-sup',
  'kajak': 'kajak-sup',
  'bike': 'cykel-picknick',
  'cykel': 'cykel-picknick',
  'boule': 'boule-beachvolley',
  'beachvolley': 'boule-beachvolley',
  'studio': 'yogastudio',
  'yoga': 'yogastudio',
  'yoga-studio': 'yogastudio',
  'barn': 'logen',
  'loge': 'logen',
  'farmhouse': 'gardshuset',
  'lagenhet': 'gardshuset',
  'boende': 'gardshuset'
};

const BOOKING_EXTRAS = {
  bastu: [
    { id: 'towel-robe', price: 95, perPerson: true, title: { sv: 'Handduk & badrockspaket', en: 'Towel & bathrobe set' } },
    { id: 'birch-whisk', price: 120, perPerson: false, title: { sv: 'Färsk björkruska & eterisk bastuolja', en: 'Fresh birch whisk & essential sauna oil' } },
    { id: 'cold-drink', price: 75, perPerson: true, title: { sv: 'Kall norrländsk dryck & snacks vid elden', en: 'Cold Nordic drink & snacks by the fire' } }
  ],
  paket: [
    { id: 'late-checkout', price: 350, perPerson: false, title: { sv: 'Sen utcheckning & extra bastutimme', en: 'Late check-out & extra sauna hour' } },
    { id: 'bike-rental', price: 180, perPerson: true, title: { sv: 'Cykelhyra för utflykt till Berguddens fyr', en: 'Bicycle rental to Bergudden Lighthouse' } }
  ],
  camping: [
    { id: 'breakfast-basket', price: 145, perPerson: true, title: { sv: 'Norrländsk frukostkorg till tältet', en: 'Nordic breakfast basket delivered' } },
    { id: 'firewood-pack', price: 110, perPerson: false, title: { sv: 'Extra vedkorg & tändmaterial till eldstaden', en: 'Extra firewood & kindling for fire pit' } },
    { id: 'sauna-addon', price: 120, perPerson: true, title: { sv: 'Kvällspass i vedeldad bastu', en: 'Evening wood-fired sauna session' } }
  ],
  stranden: [
    { id: 'picnic-upgrade', price: 145, perPerson: true, title: { sv: 'Utökad norrländsk fikakorg', en: 'Deluxe Nordic picnic basket' } },
    { id: 'sauna-addon', price: 120, perPerson: true, title: { sv: 'Bastu & kallbad efter aktiviteten', en: 'Sauna & cold plunge after activity' } }
  ],
  boende: [
    { id: 'breakfast-basket', price: 145, perPerson: true, title: { sv: 'Norrländsk frukostkorg vid dörren', en: 'Nordic breakfast basket at your door' } },
    { id: 'linen-pack', price: 150, perPerson: true, title: { sv: 'Sänglinne & badlakan', en: 'Bed linen & bath towels' } },
    { id: 'bike-rental', price: 180, perPerson: true, title: { sv: 'Cykelhyra (heldag på Holmön)', en: 'Full-day bicycle rental on Holmön' } }
  ],
  lokaler: [
    { id: 'pizza-oven-prep', price: 450, perPerson: false, title: { sv: 'Färdigeldad vedugn & degpaket', en: 'Pre-heated wood oven & dough kit' } },
    { id: 'extra-sauna', price: 850, perPerson: false, title: { sv: 'Lägg till 2 timmar privat bastu', en: 'Add 2 hours private sauna' } }
  ],
  event: [
    { id: 'sauna-addon', price: 120, perPerson: true, title: { sv: 'Kvällsbastu efter eventet', en: 'Evening sauna after the event' } },
    { id: 'welcome-drink', price: 85, perPerson: true, title: { sv: 'Alkoholfri välkomstdrink vid ankomst', en: 'Non-alcoholic welcome drink on arrival' } }
  ]
};

const TIME_SLOTS = {
  bastu: ['09:30–11:30', '12:00–14:00', '15:00–17:00', '17:30–19:30', '20:00–22:00'],
  paket: ['Ankomst 10:00 (Förmiddag)', 'Ankomst 12:00 (Lunchstart)', 'Ankomst 14:00 (Eftermiddag)', 'Ankomst 16:00 (Kvällsstart)'],
  camping: ['Incheckning från 14:00', 'Incheckning från 16:00', 'Incheckning från 18:00'],
  stranden: ['09:00–12:00', '12:00–15:00', '15:00–18:00', '18:00–21:00', 'Heldag från 10:00'],
  boende: ['Incheckning från 15:00', 'Sen incheckning (efter 18:00)'],
  lokaler: ['Förmiddag 09:00–13:00', 'Eftermiddag 13:00–17:00', 'Kväll 17:00–22:00', 'Heldag 09:00–22:00'],
  event: ['16:00–19:00', '17:30–20:30', '19:00–22:00', '20:00–23:00']
};

const WEEKDAYS_SV = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS_SV = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getTodayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export default function BookingPage() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(1);
  const rawCat = (searchParams.get('cat') || '').toLowerCase();
  const rawItem = (searchParams.get('item') || '').toLowerCase();

    const resolveFromUrl = (catParam, itemParam) => {
    const combined = `${catParam} ${itemParam}`;

    // 1. Upplevelsepaket (kontrolleras i specifik ordning så att "kalas" och "romantisk" aldrig tas för "sot-tand")
    if (combined.includes('kalas')) return { cat: 'paket', item: 'kalaset' };
    if (combined.includes('romantisk')) return { cat: 'paket', item: 'romantisk' };
    if (combined.includes('reset')) return { cat: 'paket', item: 'reset' };
    if (combined.includes('sot-tand') || combined.includes('sottand') || catParam === 'paket') {
      return { cat: 'paket', item: itemParam ? 'sot-tand' : '' };
    }

        // 2. Camping & tältplats (inget förvalt när man klickar "Välj datum" på Camping & Tältplats)
    if (catParam === 'camping' && !itemParam) {
      return { cat: 'camping', item: '' };
    }
    if (combined.includes('camping-glantan')) {
      return { cat: 'camping', item: 'camping-glantan' };
    }
    if (combined.includes('talt-sanden') || combined.includes('taltplats')) {
      return { cat: 'camping', item: 'talt-sanden' };
    }
    if (combined.includes('camping') || combined.includes('talt')) {
      return { cat: 'camping', item: '' };
    }

    // 3. Stranden & havet (aktiviteter: Kajak, Cykel, Boule)
    if (combined.includes('kajak') || combined.includes('sup')) return { cat: 'stranden', item: 'kajak-sup' };
    if (combined.includes('cykel') || combined.includes('picknick')) return { cat: 'stranden', item: 'cykel-picknick' };
    if (combined.includes('boule') || combined.includes('beachvolley')) return { cat: 'stranden', item: 'boule-beachvolley' };
    if (catParam === 'stranden' || combined.includes('aktivitet')) {
      return { cat: 'stranden', item: '' };
    }

    // 4. Boende & Gårdshuset (inget förvalt när man klickar "Boka gårdshuset / boende")
    if (combined.includes('gardshus') || combined.includes('lagenhet') || combined.includes('boende') || catParam === 'boende') {
      return { cat: 'boende', item: '' };
    }

    // 5. Lokaler & gård
    if (combined.includes('paviljong')) return { cat: 'lokaler', item: 'paviljong' };
    if (combined.includes('utekok')) return { cat: 'lokaler', item: 'utekok' };
    if (combined.includes('restaurang') || combined.includes('kok')) return { cat: 'lokaler', item: '' };
    if (combined.includes('studio') || combined.includes('yoga')) return { cat: 'lokaler', item: 'yogastudio' };
    if (combined.includes('loge')) return { cat: 'lokaler', item: 'logen' };
    if (catParam === 'lokaler') return { cat: 'lokaler', item: '' };


    // 6. Bastu
    if (catParam === 'bastutradgarden' || catParam === 'bastu' || combined.includes('bastu')) {
      return {
        cat: 'bastu',
        item: combined.includes('privat') ? 'bastu-privat' : combined.includes('gemensam') ? 'bastu-gemensam' : ''
      };
    }

    return { cat: catParam, item: itemParam };
  };

  const resolvedUrl = resolveFromUrl(rawCat, rawItem);

  const [selectedCat, setSelectedCat] = useState(resolvedUrl.cat);
  const [selectedItemId, setSelectedItemId] = useState(resolvedUrl.item);
  const urlItem = ITEM_ALIASES[rawItem] || rawItem;

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedExtras, setSelectedExtras] = useState(new Array(0));

  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNote, setGuestNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const todayIso = useMemo(() => getTodayIso(), new Array(0));
  const catObj = CATEGORIES.find((c) => c.key === selectedCat);
  const availableItems = ITEMS_BY_CAT[selectedCat] || new Array(0);
  const activeItem = availableItems.find((i) => i.id === selectedItemId) || null;
  const availableExtras = BOOKING_EXTRAS[selectedCat] || new Array(0);
  const availableTimes = TIME_SLOTS[selectedCat] || new Array(0);
  const chosenExtras = availableExtras.filter((ex) => selectedExtras.includes(ex.id));

  const baseTotal = activeItem ? (activeItem.perPerson ? activeItem.price * guests : activeItem.price) : 0;
  const extrasTotal = chosenExtras.reduce((sum, ex) => sum + (ex.perPerson ? ex.price * guests : ex.price), 0);
  const totalPrice = baseTotal + extrasTotal;

  const canGoStep2 = Boolean(selectedCat && activeItem && selectedDate && selectedTime);
  const canConfirm = Boolean(guestName.trim() && guestEmail.trim() && guestPhone.trim() && paymentMethod);

  const handleSelectCategory = (catKey) => {
  setSelectedCat(catKey);
  setSelectedItemId('');
  setSelectedDate('');
  setSelectedTime('');
  setSelectedExtras(new Array(0));
};


  const toggleExtra = (extraId) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

    const calendarDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const cells = new Array(0);
    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) {
      const iso = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isPast = iso < todayIso;
      let status = 'available';
      let spotsLeft = 5 + (d % 5); // 5–9 platser kvar på gröna dagar
      if (isPast) {
        spotsLeft = 0;
      } else if (d % 6 === 1) {
        status = 'full';
        spotsLeft = 0;
      } else if (d % 5 === 0 || d % 7 === 1) {
        status = 'few';
        spotsLeft = (d % 3) + 1; // 1–3 platser kvar på gula dagar
      }
      cells.push({ day: d, iso, isPast, status, spotsLeft });
    }
    return cells;
  }, [calYear, calMonth, todayIso]);

  const selectedDayObj = calendarDays.find((c) => c && c.iso === selectedDate) || null;
const handlePrevMonth = () => {
if (calMonth === 0) { setCalYear((y) => y - 1); setCalMonth(11); }
else { setCalMonth((m) => m - 1); }
};
const handleNextMonth = () => {
if (calMonth === 11) { setCalYear((y) => y + 1); setCalMonth(0); }
else { setCalMonth((m) => m + 1); }
};
const handleCompleteBooking = () => {
if (!canConfirm || !activeItem) return;
const ref = 'LOI-' + Math.floor(100000 + Math.random() * 900000);
setBookingRef(ref);
try {
const raw = localStorage.getItem('loimos_bookings');
const existing = raw ? JSON.parse(raw) : new Array(0);
const record = {
id: ref, category: selectedCat, item: activeItem.title.sv, date: selectedDate,
time: selectedTime, guests, extras: chosenExtras.map((e) => e.title.sv),
total: totalPrice, name: guestName.trim(), email: guestEmail.trim(),
phone: guestPhone.trim(), note: guestNote.trim(), payment: paymentMethod,
status: 'Bekräftad', createdAt: new Date().toISOString()
};
localStorage.setItem('loimos_bookings', JSON.stringify([record, ...existing]));
} catch { /* ignore */ }
setStep(4);
window.scrollTo({ top: 0, behavior: 'smooth' });
};

  return (
    <>
      <Navbar />
      <main className="section" style={{ minHeight: '75vh' }}>
        <div className="container">
          
          <div style={{ maxWidth: 1040, margin: '0 auto 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <button type="button" className="btn-outline" onClick={() => navigate('/')}>
                &larr; {isEn ? 'Back to home page' : 'Tillbaka till huvudsidan'}
              </button>
              {selectedCat && step === 1 && (
                <button type="button" className="btn-outline" onClick={() => handleSelectCategory('')}>
                  {isEn ? 'Show all categories' : 'Visa alla kategorier'}
                </button>
              )}
            </div>

            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span className="section-eyebrow">{isEn ? 'Online Booking • Holmön' : 'Onlinebokning • Holmön'}</span>
              <h1 className="section-title" style={{ marginBottom: 0 }}>
                {isEn ? 'Book your experience at Loimos' : 'Boka din upplevelse på Loimos'}
              </h1>
            </div>

           <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { num: 1, label: isEn ? 'Choose slot' : 'Välj tillfälle' },
                { num: 2, label: isEn ? 'Details' : 'Uppgifter' },
                { num: 3, label: isEn ? 'Review' : 'Granska' },
                { num: 4, label: isEn ? 'Confirmation' : 'Bekräftelse' }
              ].map((s, idx) => {
                const isActive = step === s.num;
                const isDone = step > s.num || (step === 4 && s.num === 4);
                return (
                  <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.88rem',
                        background: isActive || isDone ? 'var(--forest)' : '#FFFFFF',
                        color: isActive || isDone ? '#FFFFFF' : 'var(--forest)',
                        border: isActive || isDone ? '2px solid var(--forest)' : '1.5px solid var(--border)'
                      }}>
                        {isDone ? '✓' : s.num}
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: isActive ? 700 : 500, color: isActive ? 'var(--forest)' : 'var(--text-muted)' }}>
                        {s.label}
                      </span>
                    </div>
                    {idx < 3 && <div style={{ width: 36, height: 1.5, background: isDone ? 'var(--forest)' : 'var(--border)', marginBottom: '1.1rem' }} />}
                  </div>
                );
             })}
            </div>
          </div>

          <div className="booking-layout" style={step === 4 ? { gridTemplateColumns: 'minmax(0, 680px)', justifyContent: 'center' } : undefined}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {step === 1 && (
                <>
                  <div className="card">
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', marginTop: 0 }}>
                      {isEn ? '1. Choose category' : '1. Välj kategori'}
                    </h2>
                    <div className="booking-cat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.65rem' }}>
                      {CATEGORIES.map((cat) => {
                        const isSelected = selectedCat === cat.key;
                        return (
                          <button
                            key={cat.key}
                            type="button"
                            className="cat-card"
                            onClick={() => handleSelectCategory(cat.key)}
                            style={{
                              padding: '0.85rem 1rem', borderRadius: '12px',
                              border: isSelected ? '2px solid var(--forest)' : '1px solid var(--border)',
                              background: isSelected ? '#F3F7F4' : '#FFFFFF',
                              color: isSelected ? 'var(--forest)' : 'var(--text-dark)',
                              fontWeight: isSelected ? 700 : 600, fontSize: '0.92rem', textAlign: 'left', cursor: 'pointer'
                            }}
                          >
                            {cat.title[lang]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {selectedCat && (
                    <>
                      <div className="card">
                        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', marginTop: 0 }}>
                          {isEn ? '2. Select option & date' : '2. Välj alternativ & datum'}
                        </h2>

                        <div className="booking-item-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.65rem', marginBottom: '1.75rem' }}>
                          {availableItems.map((item) => {
                            const active = activeItem && activeItem.id === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className="item-card"
                                onClick={() => setSelectedItemId(item.id)}
                                style={{
                                  padding: '0.9rem 1rem', borderRadius: '12px',
                                  border: active ? '2px solid var(--forest)' : '1px solid var(--border)',
                                  background: active ? '#F3F7F4' : '#FFFFFF', textAlign: 'left', cursor: 'pointer'
                                }}
                              >
                                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--forest)' }}>{item.title[lang]}</div>
                                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{item.meta[lang]}</div>
                              </button>
                            );
                          })}
                        </div>

                        <div style={{ marginBottom: '1.75rem' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--forest)', marginBottom: '0.45rem' }}>
                            {isEn ? 'Number of guests' : 'Antal gäster'}
                          </div>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.85rem', border: '1px solid var(--border)', borderRadius: '10px', padding: '0.35rem 0.75rem' }}>
                            <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} style={{ border: 'none', background: 'none', fontSize: '1.15rem', fontWeight: 700, cursor: 'pointer', padding: '0.1rem 0.45rem' }}>−</button>
                            <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{guests}</span>
                            <button type="button" onClick={() => setGuests((g) => Math.min(20, g + 1))} style={{ border: 'none', background: 'none', fontSize: '1.15rem', fontWeight: 700, cursor: 'pointer', padding: '0.1rem 0.45rem' }}>+</button>
                          </div>
                        </div>

                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>

                                                    {/* Piller-bricka som tillhör kalendern och ändras efter valt datums färg */}
                        <div style={{ marginBottom: '0.85rem' }}>
                          {selectedDayObj ? (
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '0.35rem 0.9rem',
                                borderRadius: '999px',
                                background: selectedDayObj.status === 'few' ? '#FEF3C7' : '#DCFCE7',
                                color: selectedDayObj.status === 'few' ? '#92400E' : '#14532D',
                                fontWeight: 700,
                                fontSize: '0.84rem'
                              }}
                            >
                              {isEn
                                ? `${selectedDayObj.spotsLeft} ${selectedDayObj.spotsLeft === 1 ? 'spot' : 'spots'} left`
                                : `${selectedDayObj.spotsLeft} ${selectedDayObj.spotsLeft === 1 ? 'plats' : 'platser'} kvar`}
                            </span>
                          ) : (
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '0.35rem 0.9rem',
                                borderRadius: '999px',
                                background: '#F3F4F6',
                                color: '#4B5563',
                                fontWeight: 600,
                                fontSize: '0.82rem'
                              }}
                            >
                              {isEn ? 'Select a date in the calendar to see availability' : 'Välj datum i kalendern för att se antal platser'}
                            </span>
                          )}
                        </div>

                            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--forest)' }}>
                              {isEn ? `${MONTHS_EN[calMonth]} ${calYear}` : `${MONTHS_SV[calMonth]} ${calYear}`}
                            </span>
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              <button type="button" className="btn-outline" style={{ padding: '0.3rem 0.7rem' }} onClick={handlePrevMonth}>←</button>
                              <button type="button" className="btn-outline" style={{ padding: '0.3rem 0.7rem' }} onClick={handleNextMonth}>→</button>
                            </div>
                          </div>

                          <div className="cal-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '0.35rem', textAlign: 'center' }}>
                            {(isEn ? WEEKDAYS_EN : WEEKDAYS_SV).map((wd) => (
                              <div key={wd} className="cal-weekday" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', paddingBottom: '0.3rem' }}>{wd}</div>
                            ))}
                            {calendarDays.map((cell, idx) => {
                              if (!cell) return <div key={`empty-${idx}`} />;
                              const isPicked = selectedDate === cell.iso;
                              const isFull = !cell.isPast && cell.status === 'full';
                              const isDisabled = cell.isPast || isFull;
                              const dotColor = cell.isPast ? 'transparent' : isFull ? '#EF4444' : cell.status === 'few' ? '#F59E0B' : '#16A34A';
                              return (
                                <button
                                  key={cell.iso}
                                  type="button"
                                  className="cal-day-btn"
                                  disabled={isDisabled}
                                  onClick={() => setSelectedDate(cell.iso)}
                                  style={{
                                    padding: '0.45rem 0.2rem', borderRadius: '9px',
                                    border: isPicked ? '2px solid var(--forest)' : isFull ? '1px solid #FCA5A5' : '1px solid var(--border)',
                                    background: cell.isPast ? '#E5E7EB' : isFull ? '#FEE2E2' : isPicked ? 'var(--forest)' : '#FFFFFF',
                                    color: cell.isPast ? '#9CA3AF' : isFull ? '#B91C1C' : isPicked ? '#FFFFFF' : 'var(--text-dark)',
                                    fontWeight: isPicked ? 700 : 600, fontSize: '0.86rem',
                                    cursor: isDisabled ? 'not-allowed' : 'pointer', opacity: cell.isPast ? 0.65 : 1,
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem'
                                  }}
                                >
                                  <span>{cell.day}</span>
                                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor }} />
                                </button>
                              );
                            })}
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.95rem', marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#16A34A' }} />
                              {isEn ? 'Plenty of spots' : 'Gott om platser'}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
                              {isEn ? 'Few spots left (1–3)' : 'Få platser kvar (1–3)'}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
                              {isEn ? 'Fully booked' : 'Fullbokat'}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#9CA3AF' }} />
                              {isEn ? 'Passed' : 'Passerat'}
                            </span>
                          </div>
                        </div>

                        {selectedDate && availableTimes.length > 0 && (
                          <div style={{ marginTop: '1.5rem' }}>
                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--forest)', marginBottom: '0.55rem' }}>
                              {isEn ? 'Suggested times' : 'Förslag på tider'}
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                              {availableTimes.map((t) => {
                                const activeTime = selectedTime === t;
                                return (
                                  <button
                                    key={t}
                                    type="button"
                                    onClick={() => setSelectedTime(t)}
                                    style={{
                                      padding: '0.5rem 0.9rem', borderRadius: '10px',
                                      border: activeTime ? '2px solid var(--forest)' : '1px solid var(--border)',
                                      background: activeTime ? '#F3F7F4' : '#FFFFFF',
                                      color: activeTime ? 'var(--forest)' : 'var(--text-dark)',
                                      fontWeight: activeTime ? 700 : 500, fontSize: '0.86rem', cursor: 'pointer'
                                    }}
                                  >
                                    {t}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {availableExtras.length > 0 && (
                          <div style={{ marginTop: '2.25rem', paddingTop: '1.75rem', borderTop: '1px solid var(--border)' }}>
                            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--forest)', marginBottom: '0.75rem' }}>
                              {isEn ? '3. Optional extras for your visit' : '3. Valfria tillval för ditt besök'}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                              {availableExtras.map((ex) => {
                                const checked = selectedExtras.includes(ex.id);
                                const linePrice = ex.perPerson ? ex.price * guests : ex.price;
                                return (
                                  <div
                                    key={ex.id}
                                    onClick={() => toggleExtra(ex.id)}
                                    style={{
                                      display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem',
                                      padding: '0.7rem 0.9rem', borderRadius: '10px',
                                      border: checked ? '1.5px solid var(--forest)' : '1px solid var(--border)',
                                      background: checked ? '#F3F7F4' : '#FFFFFF', cursor: 'pointer'
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                                      <input type="checkbox" checked={checked} readOnly style={{ width: 'auto', margin: 0 }} />
                                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-dark)' }}>{ex.title[lang]}</span>
                                    </div>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--forest)', whiteSpace: 'nowrap' }}>
                                      +{linePrice} kr {ex.perPerson ? (isEn ? `(${guests} pp)` : `(${guests} pers)`) : ''}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        className="btn-primary"
                        style={{ width: '100%', padding: '0.95rem', opacity: canGoStep2 ? 1 : 0.5 }}
                        disabled={!canGoStep2}
                        onClick={() => { setStep(2); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      >
                        {isEn ? 'Continue to details →' : 'Vidare till uppgifter →'}
                      </button>
                    </>
                  )}
                </>
              )}
              {step === 2 && (
                <div className="card">
                  <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', marginTop: 0 }}>
                    {isEn ? 'Your contact details' : 'Dina kontaktuppgifter'}
                  </h2>
                  <div className="form-row">
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Full name *' : 'För- och efternamn *'}</div>
                    <input type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder={isEn ? 'First and last name' : 'För- och efternamn'} />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-row">
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Email *' : 'E-postadress *'}</div>
                      <input type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="namn@exempel.se" />
                    </div>
                    <div className="form-row">
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Mobile phone *' : 'Mobilnummer *'}</div>
                      <input type="tel" value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="070-123 45 67" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Notes or dietary preferences' : 'Önskemål eller allergier (valfritt)'}</div>
                    <textarea rows="3" value={guestNote} onChange={(e) => setGuestNote(e.target.value)} placeholder={isEn ? 'Arrival ferry time, allergies, etc.' : 'T.ex. vilken färja ni tar eller specialkost...'} />
                  </div>
                  <div className="form-row">
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.45rem' }}>{isEn ? 'Payment method' : 'Betalsätt'}</div>
                  <div className="payment-btn-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
                      {[
                        { id: 'swish', label: 'Swish' },
                        { id: 'card', label: isEn ? 'Card' : 'Kortbetalning' },
                        { id: 'onsite', label: isEn ? 'Pay on arrival' : 'Betala på plats' },
                        { id: 'invoice', label: isEn ? 'Invoice (Company)' : 'Faktura (Företag)' }
                      ].map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          style={{
                            padding: '0.65rem 0.75rem',
                            borderRadius: '10px',
                            border: paymentMethod === pm.id ? '2px solid var(--forest)' : '1px solid var(--border)',
                            background: paymentMethod === pm.id ? '#F3F7F4' : '#FFFFFF',
                            color: paymentMethod === pm.id ? 'var(--forest)' : 'var(--text-dark)',
                            fontWeight: paymentMethod === pm.id ? 700 : 500,
                            cursor: 'pointer'
                          }}
                        >
                          {pm.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-outline" onClick={() => setStep(1)}>← {isEn ? 'Back' : 'Tillbaka'}</button>
                    <button type="button" className="btn-primary" style={{ flex: 1, opacity: canConfirm ? 1 : 0.5 }} disabled={!canConfirm} onClick={() => { setStep(3); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                      {isEn ? 'Review booking →' : 'Granska bokning →'}
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="card">
                  <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', marginTop: 0 }}>
                    {isEn ? 'Review your details' : 'Granska dina uppgifter'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                    <div><strong>{isEn ? 'Name:' : 'Namn:'}</strong> {guestName}</div>
                    <div><strong>{isEn ? 'Email:' : 'E-post:'}</strong> {guestEmail}</div>
                    <div><strong>{isEn ? 'Phone:' : 'Telefon:'}</strong> {guestPhone}</div>
                    {guestNote && <div><strong>{isEn ? 'Note:' : 'Meddelande:'}</strong> {guestNote}</div>}
                  </div>
                  <div>
                    <strong>{isEn ? 'Payment:' : 'Betalsätt:'}</strong>{' '}
                    {paymentMethod === 'swish' ? 'Swish' : paymentMethod === 'card' ? (isEn ? 'Card' : 'Kortbetalning') : paymentMethod === 'invoice' ? (isEn ? 'Invoice (Company)' : 'Faktura (Företag)') : (isEn ? 'Pay on arrival' : 'Betala på plats')}
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-outline" onClick={() => setStep(2)}>← {isEn ? 'Edit details' : 'Ändra uppgifter'}</button>
                    <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={handleCompleteBooking}>
                      {isEn ? 'Confirm booking ✓' : 'Slutför bokning ✓'}
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="card">
                  {/* Grön statusremsa högst upp */}
                  <div
                    style={{
                      background: '#DCFCE7',
                      color: '#14532D',
                      padding: '0.45rem 0.9rem',
                      borderRadius: '999px',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      marginBottom: '1.1rem'
                    }}
                  >
                    {isEn ? `Confirmed • #${bookingRef}` : `Bekräftad • #${bookingRef}`}
                  </div>

                  <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', color: 'var(--forest)', marginTop: 0, marginBottom: '0.6rem' }}>
                    {isEn ? `Thank you ${guestName}!` : `Tack ${guestName}!`}
                  </h2>

                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginTop: 0, marginBottom: '1.35rem' }}>
                    {isEn
                      ? `Your booking is now registered and visible directly in our booking system. A confirmation has been sent to ${guestEmail}.`
                      : `Din bokning är nu registrerad och syns direkt i vårt bokningssystem. En bekräftelse har skickats till ${guestEmail}.`}
                  </p>

                  {/* Grå sammanfattningsruta med alla uppgifter från bokningsöversikten */}
                  <div
                    style={{
                      background: '#F3F4F6',
                      border: '1px solid #D1D5DB',
                      borderRadius: '12px',
                      padding: '1.15rem 1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      fontSize: '0.94rem',
                      color: 'var(--text-dark)',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div>
                      <strong>{isEn ? 'Category:' : 'Kategori:'}</strong> {catObj ? catObj.title[lang] : ''}
                    </div>
                    {activeItem && (
                      <div>
                        <strong>{isEn ? 'Selection:' : 'Val:'}</strong> {activeItem.title[lang]}
                      </div>
                    )}
                    <div>
                      <strong>{isEn ? 'Date:' : 'Datum:'}</strong> {selectedDate}
                    </div>
                    {selectedTime && (
                      <div>
                        <strong>{isEn ? 'Time:' : 'Tid:'}</strong> {selectedTime}
                      </div>
                    )}
                    <div>
                      <strong>{isEn ? 'Guests:' : 'Antal gäster:'}</strong> {guests} {isEn ? 'guests' : 'pers'}
                    </div>
                    {chosenExtras.length > 0 && (
                      <div>
                        <strong>{isEn ? 'Extras:' : 'Tillval:'}</strong>{' '}
                        {chosenExtras.map((ex) => ex.title[lang]).join(', ')}
                      </div>
                    )}
                    <div>
                      <strong>{isEn ? 'Payment:' : 'Betalning:'}</strong>{' '}
                      {paymentMethod === 'swish'
                        ? (isEn ? 'Swish on arrival' : 'Swish vid ankomst')
                        : paymentMethod === 'card'
                          ? (isEn ? 'Card on arrival' : 'Kortbetalning vid ankomst')
                          : paymentMethod === 'invoice'
                            ? (isEn ? 'Invoice (Company)' : 'Faktura (Företag)')
                            : (isEn ? 'Pay on arrival' : 'Betala på plats')}
                    </div>
                    <div style={{ marginTop: '0.2rem' }}>
                      <strong>{isEn ? 'Total:' : 'Totalt:'}</strong> {totalPrice} kr
                    </div>
                  </div>

                  {/* Knappar längst ner */}
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-primary" onClick={() => navigate('/')}>
                      {isEn ? 'Return to home page' : 'Tillbaka till startsidan'}
                    </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => {
                      setStep(1);
                      setSelectedCat('');
                      setSelectedItemId('');
                      setSelectedDate('');
                      setSelectedTime('');
                      setSelectedExtras(new Array(0));
                      setPaymentMethod('');
                      setGuestName('');
                      setGuestEmail('');
                      setGuestPhone('');
                      setGuestNote('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {isEn ? 'Make a new booking' : 'Gör en ny bokning'}
                  </button>

                  </div>
                </div>
              )}

            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'sticky', top: '95px', alignSelf: 'start' }}>
              <aside className="card booking-summary-card">
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--forest)', marginTop: 0 }}>
                  {isEn ? 'Your booking summary' : 'Din bokningssammanfattning'}
                </h2>
                {!selectedCat ? (
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', margin: 0 }}>
                    {isEn ? 'Select a category on the left to start building your visit.' : 'Välj en kategori till vänster för att påbörja din bokning.'}
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.92rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{isEn ? 'Category:' : 'Kategori:'}</span>
                      <strong style={{ color: 'var(--forest)', textAlign: 'right' }}>{catObj ? catObj.title[lang] : ''}</strong>
                    </div>
                    {activeItem && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>{isEn ? 'Selection:' : 'Val:'}</span>
                        <strong style={{ color: 'var(--text-dark)', textAlign: 'right' }}>{activeItem.title[lang]}</strong>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{isEn ? 'Date:' : 'Datum:'}</span>
                      <strong style={{ color: selectedDate ? 'var(--text-dark)' : 'var(--copper)' }}>
                        {selectedDate || (isEn ? 'Not selected yet' : 'Välj datum i kalendern')}
                      </strong>
                    </div>
                    {selectedTime && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>{isEn ? 'Time:' : 'Tid:'}</span>
                        <strong>{selectedTime}</strong>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{isEn ? 'Guests:' : 'Antal gäster:'}</span>
                      <strong>{guests} {isEn ? 'guests' : 'pers'}</strong>
                    </div>

                    {chosenExtras.length > 0 && (
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.35rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                          {isEn ? 'Selected extras' : 'Valda tillval'}
                        </div>
                        {chosenExtras.map((ex) => {
                          const linePrice = ex.perPerson ? ex.price * guests : ex.price;
                          return (
                            <div key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: 'var(--text-dark)' }}>
                              <span>+ {ex.title[lang]}</span>
                              <span style={{ fontWeight: 600 }}>{linePrice} kr</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div style={{ borderTop: '1.5px solid var(--border)', paddingTop: '0.85rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontWeight: 700, color: 'var(--forest)' }}>{isEn ? 'Total:' : 'Totalt:'}</span>
                      <span style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--forest)' }}>{totalPrice} kr</span>
                    </div>
                  </div>
                )}
              </aside>

              <div className="card" style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
                <div style={{ fontWeight: 700, color: 'var(--forest)', marginBottom: '0.25rem' }}>
                  {isEn ? 'How payment works:' : 'Så fungerar betalningen:'}
                </div>
                <p style={{ color: 'var(--text-muted)', marginTop: 0, marginBottom: '1rem' }}>
                  {isEn
                    ? 'No charge is made online today. You pay easily with Swish or card upon arrival at Loimos, or by invoice for companies.'
                    : 'Ingen dragning sker online idag. Du betalar smidigt med Swish eller kort vid ankomst till Loimos, eller mot faktura för företag.'}
                </p>
                <div style={{ fontWeight: 700, color: 'var(--forest)', marginBottom: '0.25rem' }}>
                  {isEn ? 'Cancellation policy:' : 'Avbokningsvillkor:'}
                </div>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                  {isEn
                    ? 'Free cancellation up to 48 hours before arrival. When booking all of Loimos or larger corporate packages, free cancellation applies up to 14 days prior.'
                    : 'Fri avbokning fram till 48 timmar före ankomst. Vid bokning av hela Loimos eller större företagspaket gäller fri avbokning fram till 14 dagar före.'}
                </p>
              </div>

                {step < 4 && (
                  <div className="booking-sticky-col">
                    
                  </div>
                )}
          </div>
        </div>
      </div>
      </main>
      <Footer />
      <FerryDrawer selectedTime={selectedTime} />
      <ChatWidget />
    </>
  );
}