import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

const EVENT_TYPES = [
  { id: 'brollop', label: { sv: 'Bröllop', en: 'Wedding' } },
  { id: 'foretag', label: { sv: 'Så mycket bättre', en: 'Corporate Event' } },
  { id: 'retreat', label: { sv: 'Retreat', en: 'Retreat' } },
  { id: 'familjefest', label: { sv: 'Familjefest', en: 'Family Celebration' } },
  { id: 'annat', label: { sv: 'Annat', en: 'Other' } }
];

const OPTION_GROUPS = [
  {
    key: 'lokal',
    title: { sv: 'Lokaler, utrustning & möblering', en: 'Venues, Equipment & Seating' },
    items: [
      { sv: 'Dukning', en: 'Table setting' },
      { sv: 'Projektor och whiteboard', en: 'Projector and whiteboard' },
      { sv: 'Stolar och bord', en: 'Chairs and tables' },
      { sv: 'Högtalare, mikrofon', en: 'Speakers & microphone' },
      { sv: 'Öppen golvyta för rörelse', en: 'Open floor space for movement' },
      { sv: 'Plats ute i naturen med sittplatser', en: 'Outdoor nature spot with seating' }
    ]
  },
  {
    key: 'mat',
    title: { sv: 'Mat & dryck', en: 'Food & Drinks' },
    items: [
      { sv: 'Öppen bar', en: 'Open bar' },
      { sv: 'Middag två eller tre rätters', en: 'Two- or three-course dinner' },
      { sv: 'Lunch buffe', en: 'Lunch buffet' },
      { sv: 'Fika, frukt och snax', en: 'Fika, fruit and snacks' },
      { sv: 'Nått från grillen', en: 'Something from the grill' },
      { sv: 'Mat över öppen eld', en: 'Open-fire cooking' }
    ]
  },
  {
    key: 'aktiviteter',
    title: { sv: 'Aktiviteter & upplevelser', en: 'Activities & Experiences' },
    items: [
      {
        sv: 'Lär dig göra din egen vedugnsbakad pizza – guidning i bästa värmen, degen och godaste pizzan av Zanichellis vedugnar',
        en: 'Learn to make your own wood-fired pizza – guidance on heat, dough and pizza with Zanichellis wood ovens'
      },
      {
        sv: 'Slå ut några golfbollar – vem slår längsta bollen på sanden? Få coaching av ett proffs',
        en: 'Hit some golf balls – who hits the longest drive on the sand? Coaching by a pro'
      },
      {
        sv: 'Hopp och lek med dramapedagogen – gruppstärkande övningar, lära känna varandra- eller värderingsövningar för fördjupande samtal & kunskapsutjämning',
        en: 'Play and workshops with a drama educator – team-building, get-to-know-you, or value exercises'
      },
      { sv: 'Kreativ konstworkshop', en: 'Creative art workshop' },
      { sv: 'Skapande dansworkshop', en: 'Creative dance workshop' },
      { sv: 'Dans för hälsa – alla kan dansa workshop', en: 'Dance for health – everyone can dance workshop' },
      { sv: 'Meditation', en: 'Meditation' },
      { sv: 'Yoga på klipporna', en: 'Yoga on the coastal rocks' },
      { sv: 'Naturvandring', en: 'Nature hike' },
      { sv: 'Svampplockning (höst) / vilda växter (vår) / bärplockning (sommar)', en: 'Mushroom foraging (autumn) / wild plants (spring) / berry picking (summer)' },
      { sv: 'Cykelvandring', en: 'Guided bike tour' },
      { sv: 'Berguddens fyr', en: 'Bergudden Lighthouse' },
      { sv: 'Tur till Fjäderägg', en: 'Boat trip to Stora Fjäderägg' },
      { sv: 'Båtmuseet', en: 'The Boat Museum' },
      { sv: 'Havsdopp', en: 'Sea plunge' },
      { sv: 'Bastubad', en: 'Sauna session' },
      { sv: 'Quiz', en: 'Quiz' },
      { sv: 'Dart och Biljard', en: 'Darts and Billiards' },
      { sv: 'Brädspel', en: 'Board games' },
      { sv: 'Femkamp', en: 'Pentathlon' },
      { sv: 'Disco', en: 'Disco' }
    ]
  }
];

const MONTHS_SV = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function InquiryPage({ onSaveBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';

  const [eventType, setEventType] = useState('');
  const [openMenus, setOpenMenus] = useState({ lokal: false, mat: false, aktiviteter: false });
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [datePeriod, setDatePeriod] = useState('');
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December 2026

  const firstDayWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells = [...Array(firstDayWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const formatIsoDate = (day) => `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const [guests, setGuests] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submittedId, setSubmittedId] = useState(null);

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleOption = (svLabel) => {
    setSelectedOptions((prev) =>
      prev.includes(svLabel) ? prev.filter((item) => item !== svLabel) : [...prev, svLabel]
    );
  };

  const canSubmit = Boolean(eventType) && name.trim() !== '' && email.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    const summaryNotes = [
      selectedOptions.length > 0 ? `Valda önskemål (${selectedOptions.length} st): ${selectedOptions.join(', ')}` : '',
      details.trim() ? `Meddelande: ${details.trim()}` : ''
    ].filter(Boolean).join(' | ');

    const created = onSaveBooking({
      category: 'Hela Loimos / Företag',
      title: `Intresseanmälan: ${eventType}`,
      date: datePeriod || 'Enligt överenskommelse',
      time: 'Heldag / Dygn',
      guests: Number(guests) || 10,
      price: 'Offert / Intresseanmälan',
      name,
      email,
      phone: phone || 'Ej angivet',
      notes: summaryNotes,
      status: 'Ny intresseanmälan'
    });

    setSubmittedId(created.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div style={{ marginBottom: '1.25rem' }}>
            <Link to="/boka-hela-loimos" className="btn-outline" style={{ textDecoration: 'none' }}>
              &larr; {isEn ? 'Back to Book all of Loimos' : 'Tillbaka till Boka hela Loimos'}
            </Link>
          </div>

          <div style={{ marginBottom: '2rem', maxWidth: 740 }}>
            <span className="section-eyebrow">{isEn ? 'Tailored Proposal & Quote' : 'Skräddarsydd offert & upplägg'}</span>
            <h1 className="section-title">
              {isEn ? 'Submit an inquiry for your event' : 'Skicka intresseanmälan'}
            </h1>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              {isEn
                ? 'Describe your wishes and plans for the event, and we will get back to you within two business days with a tailored quote and proposal.'
                : 'Beskriv era önskemål och tankar kring arrangemanget så återkommer vi inom en arbetsdag med en skräddarsydd offert och ett förslag på upplägg.'}
            </p>
          </div>

          {submittedId ? (
            <div className="card" style={{ maxWidth: 680, padding: '2.5rem 2rem' }}>
              <span className="status-badge confirmed" style={{ marginBottom: '0.85rem' }}>
                {isEn ? 'Inquiry registered' : 'Intresseanmälan registrerad'} &bull; #{submittedId}
              </span>
              <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.85rem', marginBottom: '0.65rem' }}>
                {isEn ? `Thank you ${name}!` : `Tack ${name}!`}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.35rem', lineHeight: 1.6 }}>
                {isEn
                  ? 'We have received your inquiry. Loimos will review your preferences and get back to you within two business days with pricing and a tailored quote.'
                  : 'Vi har tagit emot er förfrågan. Loimos går nu igenom era önskemål och återkommer inom två arbetsdagar med prisförslag och en personlig offert.'}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
                  {isEn ? 'Back to home' : 'Tillbaka till startsidan'}
                </Link>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => { setSubmittedId(null); setEventType(''); setSelectedOptions([]); setDetails(''); }}
                >
                  {isEn ? 'Send another inquiry' : 'Skicka en ny förfrågan'}
                </button>
              </div>
            </div>
          ) : (
            <div className="booking-layout">
              <form className="card booking-form-card" onSubmit={handleSubmit}>
                <div className="form-row" style={{ marginBottom: '1.5rem' }}>
                  <label>{isEn ? '1. Type of arrangement *' : '1. Typ av arrangemang *'}</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.6rem' }}>
                    {EVENT_TYPES.map((ev) => {
                      const active = eventType === ev.label.sv;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => setEventType(ev.label.sv)}
                          style={{
                            padding: '0.78rem 0.9rem',
                            borderRadius: '10px',
                            border: active ? '2px solid var(--forest)' : '1.5px solid var(--border)',
                            background: active ? 'var(--forest)' : '#FFFFFF',
                            color: active ? '#FFFFFF' : 'var(--text-dark)',
                            fontFamily: 'var(--sans)',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                        >
                          {active ? '✓ ' : ''}{ev.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-row" style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <label style={{ marginBottom: 0 }}>
                      {isEn ? '2. Select desired venues, food & activities' : '2. Välj önskade lokaler, mat & aktiviteter'}
                    </label>
                    {selectedOptions.length > 0 && (
                      <span className="badge-pill">
                        {isEn ? `${selectedOptions.length} selected` : `${selectedOptions.length} valda`}
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {OPTION_GROUPS.map((group) => {
                      const isOpen = openMenus[group.key];
                      const countInGroup = group.items.filter((i) => selectedOptions.includes(i.sv)).length;
                      return (
                        <div
                          key={group.key}
                          style={{
                            border: isOpen ? '1.5px solid var(--forest)' : '1.5px solid var(--border)',
                            borderRadius: '12px',
                            background: 'var(--bg-sand)',
                            overflow: 'hidden'
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => toggleMenu(group.key)}
                            aria-expanded={isOpen}
                            style={{
                              width: '100%',
                              padding: '0.95rem 1.15rem',
                              background: isOpen ? '#FFFFFF' : 'transparent',
                              border: 'none',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              cursor: 'pointer',
                              fontFamily: 'var(--sans)',
                              fontWeight: 700,
                              fontSize: '0.96rem',
                              color: 'var(--forest)'
                            }}
                          >
                            <span>
                              {group.title[lang]}{' '}
                              {countInGroup > 0 && (
                                <span style={{ color: 'var(--copper)', fontSize: '0.85rem' }}>
                                  ({countInGroup} {isEn ? 'chosen' : 'valda'})
                                </span>
                              )}
                            </span>
                            <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                              {isOpen ? '▴' : '▾'}
                            </span>
                          </button>

                                                   {isOpen && (
                            <div
                              style={{
                                padding: '0.85rem 1.15rem 1.1rem',
                                background: '#FFFFFF',
                                borderTop: '1px solid var(--border)',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: '0.5rem'
                              }}
                            >
                              {group.items.map((opt) => {
                                const checked = selectedOptions.includes(opt.sv);
                                return (
                                  <button
                                    key={opt.sv}
                                    type="button"
                                    onClick={() => toggleOption(opt.sv)}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '0.6rem',
                                      padding: '0.65rem 0.8rem',
                                      borderRadius: '10px',
                                      border: checked ? '1.5px solid var(--forest)' : '1px solid var(--border)',
                                      background: checked ? '#ECFDF5' : 'var(--bg-sand)',
                                      color: 'var(--text-dark)',
                                      textAlign: 'left',
                                      fontFamily: 'var(--sans)',
                                      fontSize: '0.87rem',
                                      lineHeight: 1.4,
                                      cursor: 'pointer'
                                    }}
                                  >
                                    <span
                                      style={{
                                        width: 18,
                                        height: 18,
                                        borderRadius: 5,
                                        border: checked ? 'none' : '1.5px solid var(--text-muted)',
                                        background: checked ? 'var(--forest)' : '#FFFFFF',
                                        color: '#FFFFFF',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.75rem',
                                        fontWeight: 800,
                                        flexShrink: 0,
                                        marginTop: '1px'
                                      }}
                                    >
                                      {checked ? '✓' : ''}
                                    </span>
                                    <span>{opt[lang]}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                                <div className="form-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <label style={{ marginBottom: 0 }}>
                      {isEn ? 'Select preferred date in calendar' : 'Välj önskat datum i kalendern'}
                    </label>
                    {datePeriod && (
                      <button
                        type="button"
                        className="spot-pill"
                        style={{ fontSize: '0.78rem', padding: '0.2rem 0.65rem' }}
                        onClick={() => setDatePeriod('')}
                      >
                        {isEn ? 'Clear date ×' : 'Rensa datum ×'}
                      </button>
                    )}
                  </div>

                  <div className="cal-box">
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
                      <strong style={{ color: 'var(--forest)' }}>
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
                      {calendarCells.map((day, i) => {
                        if (!day) return <div key={`empty-${i}`} />;
                        const iso = formatIsoDate(day);
                        const isPast = iso < '2026-12-14';
                        return (
                          <button
                            key={iso}
                            type="button"
                            disabled={isPast}
                            className={`cal-day ${datePeriod === iso ? 'active' : ''}`}
                            onClick={() => setDatePeriod(iso)}
                          >
                            <span>{day}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <label>{isEn ? 'Estimated number of guests' : 'Uppskattat antal gäster'}</label>
                  <input
                    type="number"
                    min="1"
                    max="150"
                    placeholder={isEn ? 'Enter count' : 'Ange antal'}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-row">
                    <label>{isEn ? 'Full name / Company *' : 'Namn / Företag *'}</label>
                    <input
                      type="text"
                      placeholder={isEn ? 'Your name' : 'Ditt namn'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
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
                </div>

                <div className="form-row">
                  <label>{isEn ? 'Phone (optional)' : 'Telefon (valfritt)'}</label>
                  <input
                    type="tel"
                    placeholder="+46 70-123 45 67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <label>{isEn ? 'Additional details & wishes' : 'Beskrivning & särskilda önskemål'}</label>
                  <textarea
                    rows="3"
                    placeholder={isEn ? 'Accommodation, ferry times, dietary preferences...' : 'Övernattning, färjetider, specialkost eller andra önskemål...'}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.95rem 1.5rem', fontSize: '1rem', opacity: canSubmit ? 1 : 0.55 }}
                  disabled={!canSubmit}
                >
                  {isEn ? 'Send inquiry →' : 'Skicka intresseanmälan →'}
                </button>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.8rem', textAlign: 'center', lineHeight: 1.5 }}>
                  {isEn
                    ? 'This inquiry is non-binding. Loimos will review your preferences and return with pricing and a tailored quote before any booking is confirmed.'
                    : 'Intresseanmälan är inte bindande. Loimos går igenom era önskemål och återkommer med prisförslag och offert innan någon bokning fastställs.'}
                </p>
              </form>

              <aside className="booking-summary-sticky">
                <span className="section-eyebrow">{isEn ? 'Inquiry Overview' : 'Förfrågningsöversikt'}</span>
                <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.4rem', marginBottom: '0.9rem' }}>
                  {isEn ? 'Your selected preferences' : 'Era valda önskemål'}
                </h3>

                <div className="summary-box" style={{ marginTop: 0 }}>
                  <p style={{ marginBottom: '0.4rem' }}>
                    <strong>{isEn ? 'Arrangement:' : 'Arrangemang:'}</strong> {eventType || '—'}
                  </p>
                  <p style={{ marginBottom: '0.4rem' }}>
                    <strong>{isEn ? 'Date / Period:' : 'Datum / Period:'}</strong> {datePeriod || '—'}
                  </p>
                  <p style={{ marginBottom: '0.4rem' }}>
                    <strong>{isEn ? 'Guests:' : 'Antal gäster:'}</strong> {guests ? `${guests} ${isEn ? 'ppl' : 'pers'}` : '—'}
                  </p>
                  <p style={{ marginBottom: '0.4rem' }}>
                    <strong>{isEn ? 'Chosen options:' : 'Valda tillval:'}</strong> {selectedOptions.length > 0 ? `${selectedOptions.length} st` : '—'}
                  </p>
                  {selectedOptions.length > 0 && (
                    <ul style={{ marginTop: '0.5rem', paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {selectedOptions.map((item) => (
                        <li key={item} style={{ marginBottom: '0.2rem' }}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  <p style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: 'var(--forest)' }}>{isEn ? 'Pricing & tailored quote:' : 'Pris & offert:'}</strong><br />
                    {isEn
                      ? 'Because every group arrangement is unique, Loimos will compile a transparent price estimate and tailored quote based on your selections within 2 business days.'
                      : 'Eftersom varje grupparrangemang är unikt sammanställer Loimos en tydlig prisbild och skräddarsydd offert utifrån era val inom två arbetsdagar.'}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--forest)' }}>{isEn ? 'Personal planning:' : 'Personlig planering:'}</strong><br />
                    {isEn
                      ? 'We coordinate ferry times from Norrfjärden, local food producers on Holmön, and accommodation together with you.'
                      : 'Vi hjälper er att samordna färjetider från Norrfjärden, lokala matproducenter på Holmön och boende.'}
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
