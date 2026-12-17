import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const MONTHS_SV = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];

function parseAmount(priceStr) {
  if (!priceStr) return 0;
  const cleaned = String(priceStr).replace(/\s/g, '');
  const match = cleaned.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function formatKr(num) {
  return `${Number(num || 0).toLocaleString('sv-SE')} kr`;
}

function txt(val) {
  if (!val) return '';
  if (typeof val === 'object') return val.sv || val.en || '';
  return String(val);
}

export default function AdminView({
  bookings = [],
  onSaveBooking,
  onDeleteBooking,
  onUpdateStatus,
  events = [],
  onAddEvent,
  onDeleteEvent
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem('loimos_admin_auth') === 'true');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [activeTab, setActiveTab] = useState('oversikt');
  const [catFilter, setCatFilter] = useState('Alla');
  const [monthFilter, setMonthFilter] = useState('Alla');
  const [statusFilter, setStatusFilter] = useState('Alla');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState(bookings[0]?.id || null);

  const [infoDrawerBookingId, setInfoDrawerBookingId] = useState(null);
  const [reminderSentMsg, setReminderSentMsg] = useState('');
  const [paidIds, setPaidIds] = useState(['LM101']);

  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11);
  const [calViewMode, setCalViewMode] = useState('Månad');
  const [selectedCalItem, setSelectedCalItem] = useState({ type: 'event', data: events[0] || null });

  const [newEvTitle, setNewEvTitle] = useState('');
  const [newEvDate, setNewEvDate] = useState('');
  const [newEvTime, setNewEvTime] = useState('');
  const [newEvNote, setNewEvNote] = useState('');

  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [nbName, setNbName] = useState('');
  const [nbEmail, setNbEmail] = useState('');
  const [nbPhone, setNbPhone] = useState('');
  const [nbCategory, setNbCategory] = useState('Bastu & Kallbad');
  const [nbTitle, setNbTitle] = useState('Privat bastu');
  const [nbDate, setNbDate] = useState('2026-12-20');
  const [nbTime, setNbTime] = useState('18.00–20.30');
  const [nbGuests, setNbGuests] = useState(4);
  const [nbPrice, setNbPrice] = useState('1 200 kr');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    sessionStorage.setItem('loimos_admin_auth', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('loimos_admin_auth');
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (!isLoggedIn) {
    return (
      <>
        <Navbar />
        <main className="section" style={{ minHeight: '78vh', display: 'flex', alignItems: 'center' }}>
          <div className="container">
            <div
              className="card"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                maxWidth: 940,
                margin: '0 auto',
                overflow: 'hidden',
                padding: 0
              }}
            >
              <div style={{ minHeight: 360 }}>
                <img
                  src="/images/skargardsmiljo.jpeg"
                  alt="Loimos Bastuträdgård på Holmön"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: '2.5rem 2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#FFFFFF' }}>
                <span className="section-eyebrow">Loimos &bull; Personal &amp; Admin</span>
                <h1 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.9rem', marginBottom: '0.4rem' }}>
                  Logga in i admin
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', marginBottom: '1.5rem' }}>
                  Hantera bokningar, offerter, eventkalender och ekonomi för Loimos Bastuträdgård.
                </p>

                <form onSubmit={handleLogin}>
                  <div className="form-row">
                    <label>Användarnamn</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', border: '1.5px solid var(--border)', borderRadius: '10px', padding: '0 0.85rem', background: '#FFFFFF' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#111827', flexShrink: 0 }}>
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                      </svg>
                      <input
                        type="text"
                        placeholder="Ange ditt användarnamn"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={{ border: 'none', outline: 'none', padding: '0.75rem 0', width: '100%', background: 'transparent', boxShadow: 'none' }}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <label>Lösenord</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', border: '1.5px solid var(--border)', borderRadius: '10px', padding: '0 0.85rem', background: '#FFFFFF' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#111827', flexShrink: 0 }}>
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z" />
                      </svg>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Ange ditt lösenord"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ border: 'none', outline: 'none', padding: '0.75rem 0', width: '100%', background: 'transparent', boxShadow: 'none' }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Dölj lösenord' : 'Visa lösenord'}
                        style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer', color: '#111827', display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
                      >
                        {showPassword ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                    Logga in &rarr;
                  </button>
                </form>

                <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                  <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '0.86rem', textDecoration: 'none' }}>
                    &larr; Tillbaka till startsidan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

    const offerBookings = bookings.filter(
    (b) =>
      b.status?.toLowerCase().includes('intresse') ||
      b.status?.toLowerCase().includes('inväntar') ||
      b.category?.includes('Hela Loimos')
  );
  const regularBookings = bookings.filter((b) => !offerBookings.includes(b));

  const paidTotal = regularBookings
    .filter((b) => paidIds.includes(b.id))
    .reduce((sum, b) => sum + (parseAmount(b.price) || 450), 0);

  const unpaidTotal = regularBookings
    .filter((b) => !paidIds.includes(b.id) && b.status !== 'Avbokad')
    .reduce((sum, b) => sum + (parseAmount(b.price) || 1200), 0);

  const offerTotal = offerBookings
    .filter((b) => b.status !== 'Avbokad')
    .reduce((sum, b) => sum + (parseAmount(b.price) || 28500), 0);

  const categoryTotals = [
    { label: 'Bastu & Kallbad', sum: bookings.filter((b) => b.category?.includes('Bastu')).reduce((s, b) => s + (parseAmount(b.price) || 850), 0) },
    { label: 'Paket', sum: bookings.filter((b) => b.category?.includes('Paket')).reduce((s, b) => s + parseAmount(b.price), 0) },
    { label: 'Camping', sum: bookings.filter((b) => b.category?.includes('Stranden') || b.category?.includes('Camping')).reduce((s, b) => s + parseAmount(b.price), 0) },
    { label: 'Boende & Lokaler', sum: bookings.filter((b) => b.category?.includes('Gårdshuset') || b.category?.includes('Lokaler')).reduce((s, b) => s + parseAmount(b.price), 0) },
    { label: 'Hela Loimos / Företag', sum: offerTotal }
  ];
  const maxCatSum = Math.max(...categoryTotals.map((c) => c.sum), 1);

  const filteredBookings = bookings.filter((b) => {
    const matchesCat = catFilter === 'Alla' || b.category === catFilter;
    const matchesMonth = monthFilter === 'Alla' || (b.date && b.date.startsWith(monthFilter));
    const matchesStatus = statusFilter === 'Alla' || b.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      (b.name && b.name.toLowerCase().includes(q)) ||
      (b.id && b.id.toLowerCase().includes(q)) ||
      (b.title && b.title.toLowerCase().includes(q));
    return matchesCat && matchesMonth && matchesStatus && matchesSearch;
  });

  const activeBooking = bookings.find((b) => b.id === selectedBookingId) || filteredBookings[0] || bookings[0];
  const infoDrawerBooking = bookings.find((b) => b.id === infoDrawerBookingId);

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEvTitle || !newEvDate || !newEvTime || !onAddEvent) return;
    onAddEvent({ title: newEvTitle, date: newEvDate, time: newEvTime, note: newEvNote || 'Öppet för öbor och gäster' });
    setNewEvTitle(''); setNewEvDate(''); setNewEvTime(''); setNewEvNote('');
  };

  const handleCreateManualBooking = (e) => {
    e.preventDefault();
    if (!nbName.trim() || !onSaveBooking) return;
    const created = onSaveBooking({
      category: nbCategory,
      title: nbTitle,
      date: nbDate,
      time: nbTime,
      guests: Number(nbGuests) || 2,
      price: nbPrice,
      name: nbName,
      email: nbEmail || 'bokning@loimos.se',
      phone: nbPhone || 'Ej angivet',
      notes: 'Registrerad manuellt i Admin',
      status: 'Bekräftad'
    });
    if (created?.id) setSelectedBookingId(created.id);
    setShowNewBookingModal(false);
    setNbName(''); setNbEmail(''); setNbPhone('');
  };

  const handleExportCsv = () => {
    const rows = [
      ['Bokningsnr', 'Datum', 'Tid', 'Gäst', 'E-post', 'Kategori', 'Bokning', 'Gäster', 'Belopp', 'Status'],
      ...bookings.map((b) => [b.id, b.date, b.time, b.name, b.email, b.category, b.title, b.guests, b.price, b.status])
    ];
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((r) => r.join(';')).join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `loimos-bokforing-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const firstWeekday = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const prevMonthDays = new Date(calYear, calMonth, 0).getDate();
  const calGridCells = [];
  for (let i = firstWeekday - 1; i >= 0; i--) {
    calGridCells.push({ day: prevMonthDays - i, current: false, iso: '' });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    calGridCells.push({ day: d, current: true, iso });
  }
  while (calGridCells.length % 7 !== 0) {
    calGridCells.push({ day: calGridCells.length - (firstWeekday + daysInMonth) + 1, current: false, iso: '' });
  }

  const monthPrefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
  const monthBookings = bookings.filter((b) => b.date && b.date.startsWith(monthPrefix));
  const monthEvents = events.filter((e) => e.date && e.date.startsWith(monthPrefix));
  const monthGuestsTotal = monthBookings.reduce((s, b) => s + (Number(b.guests) || 0), 0);

  return (
    <>
      <Navbar />
      <div className="admin-shell">
        <div className="admin-topbar" style={{ position: 'static' }}>
          <div className="admin-topbar-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--forest)' }}>
                Loimos Admin
              </span>
              <nav className="admin-tabs">
                {[
                  { id: 'oversikt', label: 'Översikt' },
                  { id: 'bokningar', label: 'Bokningar' },
                  { id: 'kalender', label: 'Kalender' },
                  { id: 'ekonomi', label: 'Ekonomi' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`admin-tab-pill ${activeTab === t.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </nav>
            </div>
            <button type="button" className="admin-tab-pill" onClick={handleLogout}>
              Logga ut &rarr;
            </button>
          </div>
        </div>

        <main className="admin-main">
          {activeTab === 'oversikt' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#9A5B13' }}>Onsdag 16 december</span>
                  <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.1rem', color: '#111827', margin: '0.15rem 0' }}>
                    Översikt &amp; Bokningar
                  </h1>
                  <p style={{ color: '#6B7280', fontSize: '0.94rem' }}>
                    Hantera bastutider, paket, camping, lokaler och gårdens eventkalender.
                  </p>
                </div>
                <button type="button" className="admin-btn-dark" onClick={() => setShowNewBookingModal(true)}>
                  + Ny bokning
                </button>
              </div>

              <div className="admin-kpi-grid">
                <div className="admin-kpi-card highlight">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280', marginBottom: '0.25rem' }}>Att hantera / offert</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#854D0E' }}>
                    {offerBookings.length} kundsvar
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '0.2rem' }}>
                    {offerBookings[0]?.name || 'Inga väntande offerter'}
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280', marginBottom: '0.25rem' }}>Nästa bokning</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#111827' }}>
                    22 januari
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '0.2rem' }}>
                    Hela Loimos, ej bekräftad
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280', marginBottom: '0.25rem' }}>Nästa event</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#111827' }}>
                    19 december
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '0.2rem' }}>
                    {txt(events[0]?.title) || 'Pizza & bärs i uteköket'}
                  </div>
                </div>
              </div>

                           <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: '#111827', marginBottom: '0.75rem' }}>
                Ekonomi, december
              </h2>
              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Inbetalt</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.65rem', fontWeight: 700, color: '#15803D', margin: '0.2rem 0' }}>{formatKr(paidTotal)}</div>
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Betalda bokningar</div>
                </div>
                <div className="admin-kpi-card">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Bekräftat, ej betalt</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.65rem', fontWeight: 700, color: '#111827', margin: '0.2rem 0' }}>{formatKr(unpaidTotal)}</div>
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Att följa upp</div>
                </div>
                <div className="admin-kpi-card">
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Möjlig intäkt</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.65rem', fontWeight: 700, color: '#9A5B13', margin: '0.2rem 0' }}>{formatKr(offerTotal)}</div>
                  <div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Offerter som väntar på svar</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: '#111827' }}>Bokningar ({filteredBookings.length})</h2>
                <div className="admin-tabs">
                  {['Alla', 'Bastu & Kallbad', 'Paket', 'Stranden & Havet', 'Gårdshuset & Lokaler', 'Hela Loimos / Företag'].map((cat) => (
                    <button key={cat} type="button" className={`admin-tab-pill ${catFilter === cat ? 'active' : ''}`} style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }} onClick={() => setCatFilter(cat)}>
                      {cat === 'Bastu & Kallbad' ? 'Bastu' : cat === 'Stranden & Havet' ? 'Camping' : cat === 'Gårdshuset & Lokaler' ? 'Boende & Lokaler' : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-panel-card" style={{ padding: 0, overflowX: 'auto', marginBottom: '1.5rem' }}>
                <div style={{ minWidth: 720 }}>
                  {filteredBookings.map((b) => {
                    const isOffer = offerBookings.includes(b);
                    const displayAmount = parseAmount(b.price) ? formatKr(parseAmount(b.price)) : (isOffer ? '28 500 kr' : '1 200 kr');
                    return (
                      <div key={b.id} style={{ display: 'grid', gridTemplateColumns: '125px 1.2fr 1.5fr 65px 105px 175px 95px', alignItems: 'center', padding: '0.85rem 1rem', borderBottom: '1px solid #E5E7EB', background: isOffer ? '#FFFBEB' : '#FFFFFF', fontSize: '0.88rem' }}>
                        <div><strong>{b.date}</strong><br /><span style={{ color: '#6B7280', fontSize: '0.82rem' }}>{b.time}</span></div>
                        <div><strong>{b.name}</strong>{isOffer && <span style={{ marginLeft: 6, background: '#FEF3C7', color: '#92400E', fontSize: '0.7rem', fontWeight: 800, padding: '0.1rem 0.45rem', borderRadius: 99 }}>Ny</span>}<br /><span style={{ color: '#6B7280', fontSize: '0.8rem' }}>{b.id}</span></div>
                        <div><strong>{b.category}</strong><br /><span style={{ color: '#6B7280', fontSize: '0.82rem' }}>{b.title}</span></div>
                        <div>{b.guests}</div>
                        <div><strong>{displayAmount}</strong></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <span style={{ padding: '0.22rem 0.6rem', borderRadius: 99, fontSize: '0.76rem', fontWeight: 700, background: isOffer ? '#FEF3C7' : '#DCFCE7', color: isOffer ? '#92400E' : '#166534' }}>
                            {isOffer ? 'Inväntar kundsvar' : b.status}
                          </span>
                          {isOffer && (
                            <button type="button" onClick={() => { setReminderSentMsg(''); setInfoDrawerBookingId(infoDrawerBookingId === b.id ? null : b.id); }} style={{ width: 23, height: 23, borderRadius: '50%', border: '1.5px solid #92400E', background: infoDrawerBookingId === b.id ? '#92400E' : '#FFFFFF', color: infoDrawerBookingId === b.id ? '#FFFFFF' : '#92400E', fontWeight: 800, fontSize: '0.76rem', cursor: 'pointer' }}>i</button>
                          )}
                        </div>
                        <div>
                          <button type="button" className="admin-tab-pill" style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem' }} onClick={() => { setSelectedBookingId(b.id); setActiveTab('bokningar'); }}>Detaljer</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {infoDrawerBooking && (
                <div className="admin-panel-card" style={{ marginBottom: '1.75rem', borderColor: '#E8DC9B', background: '#FFFDF7' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', color: '#111827', margin: 0 }}>{infoDrawerBooking.name}: det här väntar vi på</h3>
                      <span style={{ fontSize: '0.82rem', color: '#6B7280' }}>Bokningsnummer #{infoDrawerBooking.id} &bull; {infoDrawerBooking.date}</span>
                    </div>
                    <button type="button" onClick={() => setInfoDrawerBookingId(null)} style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid #D1D5DB', background: '#FFFFFF', fontSize: '1.2rem', cursor: 'pointer' }}>&times;</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.65rem', marginBottom: '1rem' }}>
                    <div style={{ padding: '0.7rem 0.9rem', borderRadius: 10, background: '#DCFCE7', color: '#166534' }}><strong style={{ display: 'block', fontSize: '0.88rem' }}>Anmälan mottagen</strong><span style={{ fontSize: '0.78rem' }}>Klart</span></div>
                    <div style={{ padding: '0.7rem 0.9rem', borderRadius: 10, background: '#DCFCE7', color: '#166534' }}><strong style={{ display: 'block', fontSize: '0.88rem' }}>Godkänd av er</strong><span style={{ fontSize: '0.78rem' }}>Klart</span></div>
                    <div style={{ padding: '0.7rem 0.9rem', borderRadius: 10, background: '#FEF3C7', color: '#92400E', border: '1px solid #F59E0B' }}><strong style={{ display: 'block', fontSize: '0.88rem' }}>Inväntar kundsvar</strong><span style={{ fontSize: '0.78rem' }}>Pågår nu</span></div>
                    <div style={{ padding: '0.7rem 0.9rem', borderRadius: 10, background: '#F3F4F6', color: '#6B7280' }}><strong style={{ display: 'block', fontSize: '0.88rem' }}>Bekräftad</strong><span style={{ fontSize: '0.78rem' }}>Återstår</span></div>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#374151', marginBottom: '0.85rem', lineHeight: 1.6 }}>
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Kunden behöver svara på:</strong>
                    <div>&bull; Godkänner ni offerten på <strong>{formatKr(parseAmount(infoDrawerBooking.price) || 28500)}</strong>?</div>
                    <div>&bull; Slutligt antal personer (anmält: <strong>{infoDrawerBooking.guests}</strong>)</div>
                    <div>&bull; Önskemål om mat och allergier</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button type="button" className="admin-btn-dark" onClick={() => setReminderSentMsg(`Påminnelse skickad till ${infoDrawerBooking.email}!`)}>Skicka påminnelse</button>
                    <button type="button" className="admin-tab-pill" onClick={() => { if (onUpdateStatus) onUpdateStatus(infoDrawerBooking.id, 'Bekräftad'); setInfoDrawerBookingId(null); }}>Markera som bekräftad ✓</button>
                    <button type="button" className="admin-tab-pill" onClick={() => setInfoDrawerBookingId(null)}>Stäng ruta</button>
                    {reminderSentMsg && <span style={{ color: '#15803D', fontWeight: 700, fontSize: '0.88rem' }}>✓ {reminderSentMsg}</span>}
                  </div>
                </div>
              )}

              <div className="cards-2">
                <div className="admin-panel-card">
                  <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', marginBottom: '0.25rem' }}>Eventkalender</h2>
                  <p style={{ color: '#6B7280', fontSize: '0.88rem', marginBottom: '0.85rem' }}>Synka öppna event med kalendern.</p>
                  {events.map((ev) => (
                    <div key={ev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderTop: '1px solid #E5E7EB' }}>
                      <div><strong>{txt(ev.title)}</strong><br /><span style={{ fontSize: '0.84rem', color: '#6B7280' }}>{ev.date}, {ev.time}</span></div>
                      <button type="button" className="admin-tab-pill" style={{ fontSize: '0.8rem' }} onClick={() => onDeleteEvent && onDeleteEvent(ev.id)}>Ta bort</button>
                    </div>
                  ))}
                </div>
                <div className="admin-panel-card">
                  <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', marginBottom: '0.85rem' }}>Lägg till nytt event</h2>
                  <div className="form-row">
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Eventnamn</div>
                    <input type="text" placeholder="T.ex. Pizza & bärs" value={newEvTitle} onChange={(e) => setNewEvTitle(e.target.value)} />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-row">
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Datum</div>
                      <input type="date" value={newEvDate} onChange={(e) => setNewEvDate(e.target.value)} />
                    </div>
                    <div className="form-row">
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Tid</div>
                      <input type="text" placeholder="18.00–22.00" value={newEvTime} onChange={(e) => setNewEvTime(e.target.value)} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Kort info</div>
                    <input type="text" placeholder="Öppet för öbor och gäster" value={newEvNote} onChange={(e) => setNewEvNote(e.target.value)} />
                  </div>
                  <button type="button" className="admin-btn-dark" style={{ width: '100%' }} onClick={handleCreateEvent}>
                    + Lägg till i kalender
                  </button>
                </div>
              </div>
            </>
          )}

          {/* FLIK 2: BOKNINGAR */}
          {activeTab === 'bokningar' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.1rem', color: '#111827', margin: 0 }}>Bokningar</h1>
                <button type="button" className="admin-btn-dark" onClick={() => setShowNewBookingModal(true)}>+ Ny bokning</button>
              </div>

              <div className="admin-filter-bar-4" style={{ display: 'grid', gridTemplateColumns: '1fr 160px 160px 160px', gap: '0.65rem', marginBottom: '1.25rem' }}>
                <input type="text" placeholder="Sök namn eller bokningsnummer" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ padding: '0.65rem 0.9rem', borderRadius: 10, border: '1px solid #D1D5DB', background: '#FFFFFF' }} />
                <select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)} style={{ padding: '0.65rem', borderRadius: 10, border: '1px solid #D1D5DB', background: '#FFFFFF' }}>
                  <option value="Alla">Alla månader</option>
                  <option value="2026-12">December 2026</option>
                  <option value="2027-01">Januari 2027</option>
                </select>
                <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} style={{ padding: '0.65rem', borderRadius: 10, border: '1px solid #D1D5DB', background: '#FFFFFF' }}>
                  <option value="Alla">Alla typer</option>
                  <option value="Bastu & Kallbad">Bastu</option>
                  <option value="Paket">Paket</option>
                  <option value="Hela Loimos / Företag">Hela Loimos</option>
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '0.65rem', borderRadius: 10, border: '1px solid #D1D5DB', background: '#FFFFFF' }}>
                  <option value="Alla">Alla statusar</option>
                  <option value="Bekräftad">Bekräftad</option>
                  <option value="Ny intresseanmälan">Inväntar kundsvar</option>
                </select>
              </div>

              <div className="admin-split-2-1">
                <div className="admin-panel-card" style={{ padding: 0, overflowX: 'auto' }}>
                  <div style={{ minWidth: 560 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '115px 1.2fr 1.4fr 65px 140px', padding: '0.75rem 1rem', background: '#F9FAFB', borderBottom: '1px solid #E5E7EB', fontSize: '0.8rem', fontWeight: 700, color: '#4B5563' }}>
                      <span>Datum</span><span>Gäst</span><span>Bokning</span><span>Pers.</span><span>Status</span>
                    </div>
                    {filteredBookings.map((b) => {
                      const isOffer = offerBookings.includes(b);
                      const isSelected = activeBooking?.id === b.id;
                      return (
                        <div key={b.id} onClick={() => setSelectedBookingId(b.id)} style={{ display: 'grid', gridTemplateColumns: '115px 1.2fr 1.4fr 65px 140px', alignItems: 'center', padding: '0.8rem 1rem', borderBottom: '1px solid #E5E7EB', cursor: 'pointer', background: isSelected ? '#F3F4F6' : '#FFFFFF', fontSize: '0.86rem' }}>
                          <div><strong>{b.date}</strong><br /><span style={{ fontSize: '0.8rem', color: '#6B7280' }}>{b.time}</span></div>
                          <div><strong>{b.name}</strong><br /><span style={{ fontSize: '0.8rem', color: '#6B7280' }}>{b.id}</span></div>
                          <div>{b.title}</div>
                          <div>{b.guests}</div>
                          <div style={{ color: isOffer ? '#92400E' : '#166534', fontWeight: 700 }}>{isOffer ? 'Inväntar kundsvar' : b.status}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {activeBooking && (
                  <aside className="admin-panel-card">
                    <span style={{ fontSize: '0.78rem', color: '#6B7280' }}>{activeBooking.id}, vald bokning</span>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.55rem', margin: '0.15rem 0 0.5rem' }}>{activeBooking.name}</h2>
                    <p style={{ fontSize: '0.88rem', color: '#374151', marginBottom: '0.85rem' }}>
                      <a href={`mailto:${activeBooking.email}`}>{activeBooking.email}</a><br />{activeBooking.phone}
                    </p>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.85rem' }}>
                      <strong>{activeBooking.date}</strong><br />{activeBooking.title}, {activeBooking.guests} personer<br />
                      <strong>Belopp: {formatKr(parseAmount(activeBooking.price) || 28500)}</strong>
                    </p>
                    {activeBooking.notes && (
                      <div style={{ marginBottom: '1.15rem' }}>
                        <strong style={{ display: 'block', fontSize: '0.86rem' }}>Anteckning</strong>
                        <span style={{ fontSize: '0.85rem', color: '#4B5563' }}>{activeBooking.notes}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                      <a href={`mailto:${activeBooking.email}?subject=Bokning ${activeBooking.id}`} className="admin-btn-dark" style={{ flex: 1, textAlign: 'center', textDecoration: 'none' }}>Mejla kunden</a>
                      <button type="button" className="admin-tab-pill" onClick={() => onUpdateStatus && onUpdateStatus(activeBooking.id, activeBooking.status === 'Bekräftad' ? 'Ny intresseanmälan' : 'Bekräftad')}>Ändra status</button>
                    </div>
                    <button type="button" className="admin-tab-pill" style={{ color: '#B91C1C', borderColor: '#FECACA', width: '100%' }} onClick={() => onDeleteBooking && onDeleteBooking(activeBooking.id)}>Avboka</button>
                  </aside>
                )}
              </div>
            </>
          )}

          {/* FLIK 3: KALENDER */}
          {activeTab === 'kalender' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.1rem', color: '#111827', margin: 0 }}>{MONTHS_SV[calMonth]} {calYear}</h1>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button type="button" className="admin-tab-pill" onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); } else setCalMonth(calMonth - 1); }}>&larr;</button>
                  <button type="button" className="admin-tab-pill" onClick={() => { setCalYear(2026); setCalMonth(11); }}>Idag</button>
                  <button type="button" className="admin-tab-pill" onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); } else setCalMonth(calMonth + 1); }}>&rarr;</button>
                  <button type="button" className="admin-tab-pill" onClick={() => setActiveTab('oversikt')}>+ Nytt event</button>
                  <button type="button" className="admin-btn-dark" onClick={() => setShowNewBookingModal(true)}>+ Ny bokning</button>
                </div>
              </div>

                            <div className="admin-panel-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem', padding: '0.9rem 1.25rem' }}>
                <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.92rem', flexWrap: 'wrap' }}>
                  <span><strong>{monthBookings.length}</strong> bokningar</span>
                  <span><strong>{monthGuestsTotal}</strong> gäster</span>
                  <span><strong>{monthEvents.length}</strong> öppna event</span>
                </div>
                <div className="admin-tabs">
                  <button type="button" className={`admin-tab-pill ${calViewMode === 'Månad' ? 'active' : ''}`} style={{ padding: '0.35rem 0.85rem', fontSize: '0.82rem' }} onClick={() => setCalViewMode('Månad')}>Månad</button>
                  <button type="button" className={`admin-tab-pill ${calViewMode === 'Vecka' ? 'active' : ''}`} style={{ padding: '0.35rem 0.85rem', fontSize: '0.82rem' }} onClick={() => setCalViewMode('Vecka')}>Vecka</button>
                  <button type="button" className={`admin-tab-pill ${calViewMode === 'Lista' ? 'active' : ''}`} style={{ padding: '0.35rem 0.85rem', fontSize: '0.82rem' }} onClick={() => setCalViewMode('Lista')}>Lista</button>
                </div>
              </div>

              <div className="admin-split-2-1">
                <div className="admin-panel-card admin-cal-scroll" style={{ padding: 0 }}>
                  <div className="admin-cal-grid">
                    <div className="admin-cal-head">Måndag</div>
                    <div className="admin-cal-head">Tisdag</div>
                    <div className="admin-cal-head">Onsdag</div>
                    <div className="admin-cal-head">Torsdag</div>
                    <div className="admin-cal-head">Fredag</div>
                    <div className="admin-cal-head">Lördag</div>
                    <div className="admin-cal-head">Söndag</div>
                    {calGridCells.map((cell, idx) => {
                      const dayBookings = cell.iso ? bookings.filter((b) => b.date === cell.iso) : [];
                      const dayEvents = cell.iso ? events.filter((e) => e.date === cell.iso) : [];
                      const isToday = cell.iso === '2026-12-16';
                      return (
                        <div key={idx} className={`admin-cal-cell ${cell.current ? '' : 'muted'}`}>
                          <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                            {isToday ? <span style={{ background: '#18222F', color: '#FFFFFF', borderRadius: '50%', width: 22, height: 22, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{cell.day}</span> : cell.day}
                          </div>
                          {dayBookings.map((b) => (
                            <button key={b.id} type="button" className="admin-cal-chip booking" onClick={() => setSelectedCalItem({ type: 'booking', data: b })}>
                              {b.title} ({b.guests})
                            </button>
                          ))}
                          {dayEvents.map((ev) => (
                            <button key={ev.id} type="button" className="admin-cal-chip event" onClick={() => setSelectedCalItem({ type: 'event', data: ev })}>
                              {ev.time} {txt(ev.title)}
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {selectedCalItem?.data && (
                    <div className="admin-panel-card">
                      <span style={{ fontSize: '0.78rem', color: '#6B7280' }}>{selectedCalItem.type === 'event' ? 'Öppet event' : 'Bokning'}</span>
                      <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', margin: '0.2rem 0 0.4rem' }}>{txt(selectedCalItem.data.title)}</h3>
                      <p style={{ fontSize: '0.88rem', color: '#374151', marginBottom: '0.9rem' }}>{selectedCalItem.data.date} &bull; {selectedCalItem.data.time}</p>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button type="button" className="admin-btn-dark" onClick={() => setActiveTab('oversikt')}>Redigera</button>
                        {selectedCalItem.type === 'event' && (
                          <button type="button" className="admin-tab-pill" onClick={() => { if (onDeleteEvent) onDeleteEvent(selectedCalItem.data.id); setSelectedCalItem(null); }}>Ta bort</button>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="admin-panel-card">
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Längre fram</h3>
                    <p style={{ fontSize: '0.88rem', marginBottom: '0.85rem' }}>
                      <strong>22 januari 2027</strong> &bull; Hela Loimos, Sara Holm<br />
                      <span style={{ color: '#92400E' }}>Inväntar kundsvar</span>
                    </p>
                    <button type="button" className="admin-tab-pill" onClick={() => { setCalYear(2027); setCalMonth(0); }}>Visa i januari</button>
                  </div>
                </aside>
              </div>
            </>
          )}
          {/* FLIK 4: EKONOMI */}
          {activeTab === 'ekonomi' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.1rem', color: '#111827', margin: 0 }}>Ekonomi, december 2026</h1>
                <button type="button" className="admin-tab-pill" onClick={handleExportCsv}>Exportera till bokföringen</button>
              </div>

              <div className="admin-kpi-grid">
                <div className="admin-kpi-card"><div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Inbetalt</div><div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#15803D', marginTop: '0.2rem' }}>{formatKr(paidTotal)}</div></div>
                <div className="admin-kpi-card"><div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Obetalt</div><div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#111827', marginTop: '0.2rem' }}>{formatKr(unpaidTotal)}</div></div>
                <div className="admin-kpi-card"><div style={{ fontSize: '0.82rem', color: '#6B7280' }}>Offerter som väntar</div><div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 700, color: '#9A5B13', marginTop: '0.2rem' }}>{formatKr(offerTotal)}</div></div>
              </div>

              <div className="admin-panel-card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', marginBottom: '0.2rem' }}>Intäkter per kategori</h2>
                <p style={{ fontSize: '0.84rem', color: '#6B7280', marginBottom: '1.25rem' }}>Staplarna fylls automatiskt utifrån inkomna bokningar och offerter</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {categoryTotals.map((cat) => (
                    <div key={cat.label} className="admin-cat-bar-row" style={{ display: 'grid', gridTemplateColumns: '170px 1fr 110px', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontSize: '0.88rem', color: '#374151', fontWeight: 600 }}>{cat.label}</span>
                      <div style={{ height: 12, borderRadius: 99, background: '#E5E7EB', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${Math.max(4, Math.round((cat.sum / maxCatSum) * 100))}%`, background: '#18222F', borderRadius: 99 }} />
                      </div>
                      <strong style={{ textAlign: 'right', fontSize: '0.88rem' }}>{formatKr(cat.sum)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', marginBottom: '0.85rem' }}>Betalningar att följa upp</h2>
              <div className="admin-panel-card" style={{ padding: 0, overflowX: 'auto' }}>
                <div style={{ minWidth: 560 }}>
                  {regularBookings.map((b) => {
                    const isPaid = paidIds.includes(b.id);
                    const amount = parseAmount(b.price) || 1200;
                    return (
                      <div key={b.id} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.4fr 110px 100px 110px 140px', alignItems: 'center', padding: '0.85rem 1rem', borderBottom: '1px solid #E5E7EB', fontSize: '0.86rem' }}>
                        <div><strong>{b.name}</strong></div>
                        <div>{b.title}</div>
                        <div>{b.date}</div>
                        <div><strong>{formatKr(amount)}</strong></div>
                        <div style={{ color: isPaid ? '#15803D' : '#92400E', fontWeight: 700 }}>{isPaid ? 'Betald' : 'Kontrollera'}</div>
                        <div>
                          {!isPaid && <button type="button" className="admin-tab-pill" onClick={() => setPaidIds((prev) => [...prev, b.id])}>Markera betald</button>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {showNewBookingModal && (
        <div className="event-modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setShowNewBookingModal(false); }}>
          <div className="event-modal-box" style={{ maxWidth: 480 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.45rem', margin: 0 }}>Lägg till ny bokning</h2>
              <button type="button" onClick={() => setShowNewBookingModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Gästens namn *</div><input type="text" value={nbName} onChange={(e) => setNbName(e.target.value)} /></div>
            <div className="form-grid-2">
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>E-post</div><input type="email" value={nbEmail} onChange={(e) => setNbEmail(e.target.value)} /></div>
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Telefon</div><input type="tel" value={nbPhone} onChange={(e) => setNbPhone(e.target.value)} /></div>
            </div>
            <div className="form-grid-2">
              <div className="form-row">
                <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Kategori</div>
                <select value={nbCategory} onChange={(e) => setNbCategory(e.target.value)}>
                  <option value="Bastu & Kallbad">Bastu &amp; Kallbad</option>
                  <option value="Paket">Paket</option>
                  <option value="Stranden & Camping">Stranden &amp; Camping</option>
                  <option value="Gårdshuset & Lokaler">Gårdshuset &amp; Lokaler</option>
                  <option value="Hela Loimos / Företag">Hela Loimos / Företag</option>
                </select>
              </div>
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Tjänst / Upplägg</div><input type="text" value={nbTitle} onChange={(e) => setNbTitle(e.target.value)} /></div>
            </div>
            <div className="form-grid-2">
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Datum</div><input type="date" value={nbDate} onChange={(e) => setNbDate(e.target.value)} /></div>
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Tid</div><input type="text" value={nbTime} onChange={(e) => setNbTime(e.target.value)} /></div>
            </div>
            <div className="form-grid-2">
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Antal gäster</div><input type="number" min="1" max="150" value={nbGuests} onChange={(e) => setNbGuests(e.target.value)} /></div>
              <div className="form-row"><div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>Belopp</div><input type="text" value={nbPrice} onChange={(e) => setNbPrice(e.target.value)} /></div>
            </div>
            <button type="button" className="admin-btn-dark" style={{ width: '100%', padding: '0.85rem' }} onClick={handleCreateManualBooking}>Spara bokning ✓</button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
