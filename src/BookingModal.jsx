import { useState } from 'react';
import { useLang } from './LanguageContext';

export default function BookingModal({ initialCategory, initialTitle, onClose, onSaveBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';

  const [step, setStep] = useState('form');
  const [category, setCategory] = useState(initialCategory || '');
  const [saunaMode, setSaunaMode] = useState('');
  const [title, setTitle] = useState(initialTitle && initialTitle !== 'Vedeldad bastu & kallbad' ? initialTitle : '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const isWholeLoimos = category === 'Hela Loimos / Företag';
  const needsTimeSlot = Boolean(category) && !isWholeLoimos && category !== 'Camping';
  const guestCount = Number(guests) || 0;

  const finalTitle = category === 'Bastu'
    ? (saunaMode === 'gemensam'
      ? (isEn ? 'Shared Sauna (Drop-in)' : 'Gemensam bastu (Drop-in)')
      : saunaMode === 'privat'
        ? (isEn ? 'Private Sauna (Entire sauna & cold plunge)' : 'Privat bastu (Hela bastun & kallbad)')
        : '')
    : title;

  const calculatedPrice = () => {
    if (isWholeLoimos) return isEn ? 'Quote / Inquiry' : 'Offert / Intresseanmälan';
    if (category === 'Bastu') {
      if (!saunaMode) return isEn ? 'Select shared or private sauna' : 'Välj gemensam eller privat bastu';
      return saunaMode === 'gemensam'
        ? `${guestCount * 150} SEK (${guestCount} × 150 SEK)`
        : (isEn ? '1,200 SEK (entire sauna private)' : '1 200 kr (hela bastun privat)');
    }
    if (category === 'Camping') {
      return `${guestCount * 150} ${isEn ? 'SEK / night' : 'kr / dygn'} (${guestCount} × 150)`;
    }
    return isEn ? 'According to price list / confirmation' : 'Enligt prislista / bekräftelse';
  };

  const canProceed =
    Boolean(category) &&
    (category !== 'Bastu' || Boolean(saunaMode)) &&
    (!needsTimeSlot || Boolean(time)) &&
    (isWholeLoimos || Boolean(date)) &&
    guestCount >= 1 &&
    name.trim() !== '' &&
    email.trim() !== '' &&
    phone.trim() !== '';

  const handleGoToReview = (e) => {
    e.preventDefault();
    if (!canProceed) return;
    setStep('review');
  };

  const handleConfirm = () => {
    const created = onSaveBooking({
      category,
      title: finalTitle || category,
      date: date || (isEn ? 'Preferred date noted in message' : 'Önskat datum anges i meddelande'),
      time: needsTimeSlot ? time : (isEn ? 'Full day / Night' : 'Heldag / Dygn'),
      guests: guestCount,
      price: calculatedPrice(),
      name,
      email,
      phone,
      notes,
      status: isWholeLoimos ? (isEn ? 'New inquiry' : 'Ny intresseanmälan') : (isEn ? 'Confirmed' : 'Bekräftad')
    });
    setConfirmedBooking(created);
    setStep('confirmed');
  };

  const categoryOptions = [
    { key: 'Bastu', label: isEn ? 'Sauna' : 'Bastu' },
    { key: 'Paket', label: isEn ? 'Packages' : 'Paket' },
    { key: 'Camping', label: 'Camping' },
    { key: 'Boende & Lokaler', label: isEn ? 'Stay & Venues' : 'Boende & Lokaler' },
    { key: 'Hela Loimos / Företag', label: isEn ? 'All of Loimos / Corporate' : 'Hela Loimos / Företag' }
  ];
  return (
    <div className="modal-backdrop">
      <div className="modal-panel">
        <div className="modal-header">
          <h2>
            {step === 'confirmed'
              ? (isEn ? 'Booking confirmed!' : 'Bokning bekräftad!')
              : step === 'review'
                ? (isEn ? 'Review your booking' : 'Granska din bokning')
                : isWholeLoimos
                  ? (isEn ? 'Inquiry – Entire Loimos' : 'Intresseanmälan – Hela Loimos')
                  : (isEn ? 'Book at Loimos' : 'Boka på Loimos')}
          </h2>
          <button type="button" className="close-btn" onClick={onClose}>&times;</button>
        </div>

        {step === 'confirmed' && confirmedBooking ? (
          <div>
            <p style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>
              {isEn ? (
                <>Thank you <strong>{confirmedBooking.name}</strong>! We have registered your {isWholeLoimos ? 'inquiry' : 'booking'} (Booking ID <strong>{confirmedBooking.id}</strong>).</>
              ) : (
                <>Tack <strong>{confirmedBooking.name}</strong>! Vi har registrerat din {isWholeLoimos ? 'intresseanmälan' : 'bokning'} (Boknings-ID <strong>{confirmedBooking.id}</strong>).</>
              )}
            </p>
            <div className="summary-box">
              <p><strong>{isEn ? 'What:' : 'Vad:'}</strong> {confirmedBooking.title}</p>
              <p><strong>{isEn ? 'Date & time:' : 'Datum & tid:'}</strong> {confirmedBooking.date} &bull; {confirmedBooking.time}</p>
              <p><strong>{isEn ? 'Guests:' : 'Antal personer:'}</strong> {confirmedBooking.guests} {isEn ? 'ppl' : 'pers'}</p>
              <p><strong>{isEn ? 'Price:' : 'Pris:'}</strong> {confirmedBooking.price}</p>
            </div>
            <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
              {isEn ? 'Back to Loimos' : 'Tillbaka till Loimos'}
            </button>
          </div>
        ) : step === 'review' ? (
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {isEn ? 'Please review your choices and contact details before completing.' : 'Kontrollera att dina uppgifter och val stämmer innan du slutför bokningen.'}
            </p>
            <div className="summary-box">
              <p><strong>{isEn ? 'Category:' : 'Kategori:'}</strong> {category}</p>
              <p><strong>{isEn ? 'Selection:' : 'Val:'}</strong> {finalTitle || category}</p>
              <p><strong>{isEn ? 'Date:' : 'Datum:'}</strong> {date || (isEn ? 'To be agreed' : 'Enligt överenskommelse')}</p>
              {needsTimeSlot && <p><strong>{isEn ? 'Time:' : 'Tid:'}</strong> {time}</p>}
              <p><strong>{isEn ? 'Guests:' : 'Antal personer:'}</strong> {guestCount} {isEn ? 'ppl' : 'pers'}</p>
              <p><strong>{isEn ? 'Total price:' : 'Totalpris:'}</strong> {calculatedPrice()}</p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0.65rem 0' }} />
              <p><strong>{isEn ? 'Name:' : 'Namn:'}</strong> {name}</p>
              <p><strong>{isEn ? 'Email:' : 'E-post:'}</strong> {email}</p>
              <p><strong>{isEn ? 'Phone:' : 'Telefon:'}</strong> {phone}</p>
              {notes && <p><strong>{isEn ? 'Message:' : 'Meddelande:'}</strong> {notes}</p>}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setStep('form')}>
                &larr; {isEn ? 'Edit details' : 'Ändra uppgifter'}
              </button>
              <button type="button" className="btn-primary" style={{ flex: 2 }} onClick={handleConfirm}>
                {isWholeLoimos ? (isEn ? 'Send inquiry ✓' : 'Skicka intresseanmälan ✓') : (isEn ? 'Confirm booking ✓' : 'Slutför bokning ✓')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleGoToReview}>
            <div className="form-row">
              <label>{isEn ? 'What would you like to book? *' : 'Vad vill du boka? *'}</label>
              <div className="slot-pills">
                {categoryOptions.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={`slot-pill ${category === opt.key ? 'active' : ''}`}
                    onClick={() => { setCategory(opt.key); setTitle(''); setSaunaMode(''); }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {category === 'Bastu' && (
              <div className="form-row">
                <label>{isEn ? 'Choose sauna option *' : 'Välj bastuupplägg *'}</label>
                <div className="sauna-mode-grid">
                  <div className={`mode-card ${saunaMode === 'gemensam' ? 'active' : ''}`} onClick={() => setSaunaMode('gemensam')}>
                    <strong>{isEn ? 'Shared sauna (Drop-in)' : 'Gemensam bastu (Drop-in)'}</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {isEn ? 'Individual spots in the wood-fired sauna & cold plunge. ' : 'Enskilda platser i den vedeldade bastun & kallbadet. '}
                      <strong>{isEn ? '150 SEK / person' : '150 kr / person'}</strong>.
                    </p>
                  </div>
                  <div className={`mode-card ${saunaMode === 'privat' ? 'active' : ''}`} onClick={() => setSaunaMode('privat')}>
                    <strong>{isEn ? 'Private sauna (Entire sauna)' : 'Privat bastu (Hela bastun)'}</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {isEn ? 'Exclusive access to the sauna & cold plunge (up to 12 guests). ' : 'Hela bastun och kallbadet privat för ert sällskap (upp till 12 pers). '}
                      <strong>{isEn ? '1,200 SEK' : '1 200 kr'}</strong>.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {category && category !== 'Bastu' && (
              <div className="form-row">
                <label>{isEn ? 'Selected package / request' : 'Valt upplägg / önskemål'}</label>
                <input
                  type="text"
                  placeholder={isEn ? 'Describe what you would like to book...' : 'Skriv vad ni önskar boka eller lämna tomt...'}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              <div className="form-row">
                <label>{isWholeLoimos ? (isEn ? 'Preferred date (optional)' : 'Önskat datum (valfritt)') : (isEn ? 'Date *' : 'Datum *')}</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required={!isWholeLoimos} />
              </div>
              <div className="form-row">
                <label>{isEn ? 'Number of guests *' : 'Antal personer *'}</label>
                <input type="number" min="1" max="60" placeholder={isEn ? 'Enter count' : 'Ange antal'} value={guests} onChange={(e) => setGuests(e.target.value)} required />
              </div>
            </div>

            {needsTimeSlot && (
              <div className="form-row">
                <label>{isEn ? 'Select time slot *' : 'Välj tidslott *'}</label>
                <div className="slot-pills">
                  {['10.00–12.30', '13.00–15.30', '16.00–18.00', '18.30–21.00'].map((slot) => (
                    <button key={slot} type="button" className={`slot-pill ${time === slot ? 'active' : ''}`} onClick={() => setTime(slot)}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="form-row">
              <label>{isEn ? 'Full name / Contact person *' : 'Namn / Kontaktperson *'}</label>
              <input type="text" placeholder={isEn ? 'First and last name' : 'För- och efternamn'} value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              <div className="form-row">
                <label>{isEn ? 'Email *' : 'E-post *'}</label>
                <input type="email" placeholder={isEn ? 'name@example.com' : 'namn@exempel.se'} value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="form-row">
                <label>{isEn ? 'Mobile phone *' : 'Mobilnummer *'}</label>
                <input type="tel" placeholder="+46 70-123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </div>
            </div>

            <div className="form-row">
              <label>{isEn ? 'Special requests (event type, food, ferry times, etc.)' : 'Önskemål (typ av evenemang, mat, båttider m.m.)'}</label>
              <textarea rows="2" placeholder={isEn ? 'Tell us about your wishes...' : 'Berätta gärna om era önskemål...'} value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', opacity: canProceed ? 1 : 0.5 }} disabled={!canProceed}>
              {isEn ? 'Review booking →' : 'Granska bokning →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}