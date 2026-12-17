import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

export default function ContactPage({ onOpenBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [sent, setSent] = useState(false);
  const [senderName, setSenderName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Navbar onOpenBooking={onOpenBooking} />

      <main className="section">
        <div className="container">
          <span className="section-eyebrow">{isEn ? 'Get in touch' : 'Hör av dig till oss'}</span>
          <h1 className="section-title">{isEn ? 'Contact us' : 'Kontakta oss'}</h1>
          <p className="section-lead">
            {isEn
              ? 'Have questions about sauna sessions, ferry times to Holmön, local collaborations, or a custom event? Send a message and the team will get back to you.'
              : 'Har du frågor om bastubad, färjetider till Holmön, lokala samarbeten eller ett skräddarsytt upplägg? Skicka ett meddelande så återkommer teamet.'}
          </p>

          <div className="cards-2" style={{ alignItems: 'stretch' }}>
            <article className="card">
              <img src="/images/ett-stenkast-fran-hamnen.jpg" alt="Loimos Sauna Garden on Holmön" className="card-img" style={{ height: 260 }} />
              <div className="card-body">
                <h3>{isEn ? 'Loimos Sauna Garden on Holmön' : 'Loimos Bastuträdgård på Holmön'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0.5rem 0 1.25rem' }}>
                  {isEn
                    ? 'Located just a stone’s throw from the harbour on Holmön, welcoming locals, visitors, companies, and associations year-round.'
                    : 'Vi finns ett stenkast från hamnen på Holmön och välkomnar både öbor, tillresta besökare, företag och föreningar året runt.'}
                </p>
                <div className="summary-box" style={{ marginTop: 'auto', marginBottom: 0 }}>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Address:' : 'Adress:'}</strong> Byvägen, 918 32 Holmön</p>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Email:' : 'E-post:'}</strong> hej@loimosholmon.se</p>
                  <p style={{ marginBottom: '0.4rem' }}><strong>{isEn ? 'Phone:' : 'Telefon:'}</strong> +46 90-12 34 56</p>
                  <p>
                    <strong>{isEn ? 'Getting here:' : 'Resa hit:'}</strong>{' '}
                    {isEn ? 'Free car ferry from Norrfjärden (approx. 45 min)' : 'Avgiftsfri vägfärja från Norrfjärden (ca 45 min)'}
                  </p>
                </div>
              </div>
            </article>

            <article className="card">
              <div className="card-body">
                <h3>{isEn ? 'Send a message' : 'Skicka ett meddelande'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', margin: '0.35rem 0 1.25rem' }}>
                  {isEn ? 'Fill in the form below and we will usually reply within 24 hours.' : 'Fyll i formuläret nedan så svarar vi vanligtvis inom 24 timmar.'}
                </p>

                {sent ? (
                  <div className="summary-box" style={{ marginTop: '0.5rem' }}>
                    <h4 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', marginBottom: '0.4rem' }}>
                      {isEn ? `Thank you ${senderName || 'for your message'}!` : `Tack ${senderName || 'för ditt meddelande'}!`}
                    </h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.15rem' }}>
                      {isEn
                        ? 'We have received your inquiry and Jennie will get back to you shortly.'
                        : 'Vi har tagit emot din förfrågan och Jennie återkommer till dig så snart som möjligt.'}
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn-outline" onClick={() => { setSent(false); setSenderName(''); }}>
                        {isEn ? 'Send another message' : 'Skicka ett till meddelande'}
                      </button>
                      <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Back to home' : 'Tillbaka till startsidan'}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <label>{isEn ? 'Your name *' : 'Ditt namn *'}</label>
                      <input type="text" placeholder={isEn ? 'First and last name' : 'För- och efternamn'} value={senderName} onChange={(e) => setSenderName(e.target.value)} required />
                    </div>
                    <div className="form-row">
                      <label>{isEn ? 'Email *' : 'E-post *'}</label>
                      <input type="email" placeholder={isEn ? 'name@example.com' : 'namn@exempel.se'} required />
                    </div>
                    <div className="form-row">
                      <label>{isEn ? 'Subject' : 'Ämne'}</label>
                      <input type="text" placeholder={isEn ? 'E.g. Question about sauna, stay, or collaboration' : 'T.ex. Fråga om bastu, boende eller samarbete'} />
                    </div>
                    <div className="form-row">
                      <label>{isEn ? 'Message *' : 'Meddelande *'}</label>
                      <textarea rows="4" placeholder={isEn ? 'Write your message here...' : 'Skriv ditt meddelande här...'} required></textarea>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                      {isEn ? 'Send message →' : 'Skicka meddelande →'}
                    </button>
                  </form>
                )}
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer onOpenBooking={onOpenBooking} />
    </>
  );
}