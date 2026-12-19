import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from './LanguageContext';

const LEGAL_CONTENT = {
  avbokning: {
    title: { sv: 'Avbokningsregler & Bokningsvillkor', en: 'Cancellation Policy & Booking Terms' },
    sections: [
      {
        heading: { sv: '1. Fri avbokning upp till 48 timmar före ankomst', en: '1. Free cancellation up to 48 hours before arrival' },
        body: {
          sv: 'För enskilda bokningar av bastu, camping, tältplats, studio, loge och aktiviteter gäller kostnadsfri avbokning eller ombokning fram till 48 timmar före bokad starttid. Avbokning sker enkelt via e-post eller telefon.',
          en: 'For individual bookings of sauna, camping, tent pitch, studio, barn, and activities, free cancellation or rescheduling applies up to 48 hours before the scheduled start time via email or phone.'
        }
      },
      {
        heading: { sv: '2. Upplevelsepaket & Gårdshusets lägenhet', en: '2. Experience packages & Farmhouse apartment' },
        body: {
          sv: 'För färdiga upplevelsepaket och övernattning i Gårdshusets lägenhet gäller fri avbokning fram till 7 dagar före ankomst. Vid avbokning senare än 7 dagar före ankomst debiteras 50 % av bokningsbeloppet.',
          en: 'For curated experience packages and overnight stays in the Farmhouse apartment, free cancellation applies up to 7 days before arrival. Cancellations made less than 7 days prior are charged 50% of the booking total.'
        }
      },
      {
        heading: { sv: '3. Större sällskap, Bröllop, Företag & Retreats', en: '3. Larger groups, Weddings, Corporate & Retreats' },
        body: {
          sv: 'Vid abonnering av hela Loimos eller grupparrangemang fastställs avbokningsvillkoren i den skriftliga offerten. Generellt gäller fri avbokning fram till 30 dagar före arrangemanget.',
          en: 'When booking all of Loimos exclusively or for group events, cancellation terms are specified in your written quote. Generally, free cancellation applies up to 30 days prior to the event.'
        }
      },
      {
        heading: { sv: '4. Inställd färjetrafik & force majeure', en: '4. Cancelled ferry traffic & force majeure' },
        body: {
          sv: 'Om Trafikverkets vägfärja till Holmön ställs in på grund av hårt väder eller isläge har du alltid rätt till kostnadsfri ombokning eller full återbetalning.',
          en: 'If the public ferry to Holmön is cancelled due to severe weather or ice conditions, you are always entitled to free rescheduling or a full refund.'
        }
      }
    ]
  },
  integritet: {
    title: { sv: 'Integritetspolicy (GDPR)', en: 'Privacy Policy (GDPR)' },
    sections: [
      {
        heading: { sv: '1. Personuppgiftsansvarig', en: '1. Data Controller' },
        body: {
          sv: 'Loimos Bastuträdgård (Byvägen, 918 03 Holmön) ansvarar för att dina personuppgifter behandlas tryggt och i enlighet med EU:s dataskyddsförordning (GDPR).',
          en: 'Loimos Bastuträdgård (Byvägen, 918 03 Holmön) is responsible for ensuring your personal data is processed securely in accordance with the EU General Data Protection Regulation (GDPR).'
        }
      },
      {
        heading: { sv: '2. Vilka uppgifter vi samlar in & varför', en: '2. What data we collect & why' },
        body: {
          sv: 'När du gör en bokning eller skickar en intresseanmälan sparar vi namn, e-postadress, telefonnummer samt bokningsdetaljer (datum, antal gäster och önskemål) enbart för att kunna administrera din bokning, skicka bekräftelse och kontakta dig inför ditt besök.',
          en: 'When you make a booking or send an inquiry, we store your name, email address, phone number, and booking details solely to administer your reservation, send confirmations, and contact you prior to your visit.'
        }
      },
      {
        heading: { sv: '3. Lagringstid & delning', en: '3. Retention period & sharing' },
        body: {
          sv: 'Vi säljer eller delar aldrig dina uppgifter vidare till tredje part i marknadsföringssyfte. Uppgifterna raderas när de inte längre behövs för att fullfölja bokningen eller uppfylla bokföringslagen.',
          en: 'We never sell or share your personal data with third parties for marketing purposes. Data is deleted once it is no longer required to fulfill your booking or comply with accounting laws.'
        }
      },
      {
        heading: { sv: '4. Dina rättigheter', en: '4. Your rights' },
        body: {
          sv: 'Du har när som helst rätt att begära utdrag, rättelse eller radering av dina personuppgifter genom att kontakta oss på info@loimos.se.',
          en: 'You have the right at any time to request access to, correction of, or deletion of your personal data by contacting us at info@loimos.se.'
        }
      }
    ]
  }
};

export default function Footer() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [legalModal, setLegalModal] = useState(null); // 'avbokning' | 'integritet' | null

  const activeDoc = legalModal ? LEGAL_CONTENT[legalModal] : null;

  return (
    <>
      <footer className="site-footer">
        <div className="aurora-curtain" aria-hidden="true">
          <div className="aurora-wave-1"></div>
          <div className="aurora-wave-2"></div>
          <div className="aurora-wave-3"></div>
        </div>

        <div className="container footer-grid" style={{ position: 'relative', zIndex: 2 }}>
          <div>
            <h4>Loimos Bastuträdgård</h4>
            <p>
              {isEn
                ? 'Sauna garden, culture, food & sea in Holmön’s archipelago, Kvarken.'
                : 'Bastuträdgård, kultur, mat & hav i Holmöns skärgård, Kvarken.'}
            </p>
            <p style={{ marginTop: '0.5rem' }}>Byvägen, 918 03 Holmön</p>
            <p>
              <a href="https://google.com" target="_blank" rel="noreferrer">
                {isEn ? 'Open in Google Maps →' : 'Öppna i Google Maps →'}
              </a>
            </p>
          </div>

          <div>
            <h4>{isEn ? 'Quick Links' : 'Snabblänkar'}</h4>
            <p><Link to="/boka-hela-loimos">{isEn ? 'Book all of Loimos' : 'Boka hela Loimos'}</Link></p>
            <p><Link to="/prislista">{isEn ? 'Price List' : 'Prislista'}</Link></p>
            <p><Link to="/om-oss">{isEn ? 'About Us' : 'Om oss'}</Link></p>
            <p><Link to="/kontakta-oss">{isEn ? 'Contact Us' : 'Kontakta oss'}</Link></p>
          </div>

          <div>
            <h4>{isEn ? 'Getting to Holmön' : 'Resa till Holmön'}</h4>
            <p>
              {isEn
                ? 'Free public ferry from Norrfjärden (approx. 45 min). About 500 m walk from the harbour to Loimos.'
                : 'Avgiftsfri vägfärja från Norrfjärden (ca 45 min). Ca 500 m promenad från hamnen till Loimos.'}
            </p>
          </div>
        </div>

                {/* NEDRE RAD: AVBOKNINGSREGLER • INTEGRITETSPOLICY + SOCIALA IKONER & © 2026 */}
        <div
          className="container"
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: '2.25rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.86rem',
            color: 'rgba(255, 255, 255, 0.78)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setLegalModal('avbokning')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'rgba(255, 255, 255, 0.88)',
                fontFamily: 'var(--sans)',
                fontSize: '0.86rem',
                fontWeight: 500,
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              {isEn ? 'Cancellation Policy' : 'Avbokningsregler'}
            </button>
            <span aria-hidden="true" style={{ opacity: 0.55 }}>&bull;</span>
            <button
              type="button"
              onClick={() => setLegalModal('integritet')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'rgba(255, 255, 255, 0.88)',
                fontFamily: 'var(--sans)',
                fontSize: '0.86rem',
                fontWeight: 500,
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              {isEn ? 'Privacy Policy' : 'Integritetspolicy'}
            </button>
            <span aria-hidden="true" style={{ opacity: 0.55 }}>&bull;</span>
            <Link
              to="/admin"
              style={{
                color: 'rgba(255, 255, 255, 0.65)',
                fontSize: '0.84rem',
                textDecoration: 'none'
              }}
            >
              {isEn ? 'Staff' : 'Personal / Admin'}
            </Link>

            <span aria-hidden="true" style={{ opacity: 0.35, margin: '0 0.15rem' }}>|</span>

            {/* Här ligger dina Instagram- och Facebook-ikoner kvar */}

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Loimos på Instagram"
                title="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Loimos på Facebook"
                title="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            &copy; 2026 Loimos Bastuträdg&aring;rd &bull; Holm&ouml;n
          </div>
        </div>
      </footer>

         {/* POP-UP MODAL FÖR AVBOKNINGSREGLER & INTEGRITETSPOLICY */}
      {activeDoc && (
        <div
          className="event-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title[lang]}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalModal(null);
          }}
        >
          <div className="event-modal-box" style={{ maxWidth: 620 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem' }}>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>
                  Loimos Bastuträdgård &bull; Holmön
                </span>
                <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.6rem', margin: 0 }}>
                  {activeDoc.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                style={{ background: 'var(--bg-sand)', border: '1px solid var(--border)', width: 34, height: 34, borderRadius: '50%', fontSize: '1.25rem', cursor: 'pointer', flexShrink: 0 }}
                aria-label={isEn ? 'Close' : 'Stäng'}
              >
                &times;
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {activeDoc.sections.map((sec) => (
                <div key={sec.heading.sv}>
                  <h3 style={{ fontFamily: 'var(--sans)', fontSize: '0.96rem', fontWeight: 700, color: 'var(--forest)', marginBottom: '0.25rem' }}>
                    {sec.heading[lang]}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>
                    {sec.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => setLegalModal(null)}>
              {isEn ? 'Close' : 'Stäng'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
