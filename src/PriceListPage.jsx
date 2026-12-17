import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

const PRICE_ROWS = [
  {
    place: { sv: 'Yoga- och dansstudio', en: 'Yoga & Dance Studio' },
    details: {
      sv: 'Upp till 25 personer, med braskamin och fönster mot havet. 350 kr per timme eller 1 200 kr för en heldag. Ved och uppvärmning tillkommer.',
      en: 'Up to 25 people, with wood stove and windows facing the sea. 350 SEK per hour or 1,200 SEK for a full day. Firewood and heating extra.'
    },
    price: { sv: '350 kr/tim • 1 200 kr/heldag', en: '350 SEK/hr • 1,200 SEK/day' }
  },
  {
    place: { sv: 'Loge', en: 'The Barn' },
    details: {
      sv: 'Bar, scen, projektor och öppen golvyta. Cirka 40 personer för måltid eller konferens. 450 kr per timme, 1 500 kr för en heldag eller 2 500 kr per dygn med övervåning och sovplatser. Ved och uppvärmning tillkommer vintertid.',
      en: 'Bar, stage, projector, and open floor space. Approx. 40 guests for dining or conferences. 450 SEK/hr, 1,500 SEK/day, or 2,500 SEK/24h with upstairs sleeping loft. Firewood and heating extra in winter.'
    },
    price: { sv: '450 kr/tim • 1 500 kr/heldag • 2 500 kr/dygn', en: '450 SEK/hr • 1,500 SEK/day • 2,500 SEK/24h' }
  },
  {
    place: { sv: 'Restaurangkök och terrass', en: 'Restaurant Kitchen & Terrace' },
    details: {
      sv: 'Köket kostar 450 kr per timme eller 1 500 kr per dygn inklusive el. Terrassen rymmer cirka 50 personer och ingår vid hyra av studion eller köket.',
      en: 'The kitchen costs 450 SEK per hour or 1,500 SEK per 24h including electricity. The terrace accommodates approx. 50 guests and is included with studio or kitchen rental.'
    },
    price: { sv: '450 kr/tim • 1 500 kr/dygn', en: '450 SEK/hr • 1,500 SEK/24h' }
  },
  {
    place: { sv: 'Lägenhet', en: 'Apartment' },
    details: {
      sv: 'Två sovrum, sex bäddar, dusch, toalett och kokvrå. Jennies prisexempel är 2 250 kr för hela lägenheten eller 750 kr för ett rum med två bäddar.',
      en: 'Two bedrooms, six beds, shower, WC, and kitchenette. 2,250 SEK for the entire apartment or 750 SEK for a two-bed room.'
    },
    price: { sv: '2 250 kr hela lägenheten • 750 kr/rum', en: '2,250 SEK entire • 750 SEK/room' }
  },
  {
    place: { sv: 'Tältplats', en: 'Tent Pitch / Camping' },
    details: {
      sv: 'Nära stranden, med tillgång till servicehus. 150 kr per person och dygn.',
      en: 'Close to the beach, with access to service facilities. 150 SEK per person and night.'
    },
    price: { sv: '150 kr / person och dygn', en: '150 SEK / person & night' }
  },
  {
    place: { sv: 'Bastuträdgården & Kallbad', en: 'Sauna Garden & Cold Plunge' },
    details: {
      sv: 'Gemensam drop-in-plats (150 kr/person) eller abonnera hela bastun privat för ert eget sällskap (1 200 kr/pass).',
      en: 'Shared drop-in spot (150 SEK/person) or book the entire sauna privately for your own group (1,200 SEK/session).'
    },
    price: { sv: '150 kr/pers • 1 200 kr privat', en: '150 SEK/pp • 1,200 SEK private' }
  }
];

export default function PriceListPage({ onOpenBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';

  return (
    <>
      <Navbar onOpenBooking={onOpenBooking} />

      <main className="section">
        <div className="container">
          <span className="section-eyebrow">{isEn ? 'Capacity & Price Examples' : 'Kapacitet & Prisexempel'}</span>
          <h1 className="section-title">{isEn ? 'Price List – Available at the farm today' : 'Prislista – Det här finns på gården i dag'}</h1>
          <p className="section-lead">
            {isEn
              ? 'Here is an overview of venues, accommodation, camping, and sauna sessions at Loimos Sauna Garden.'
              : 'Här hittar du en samlad översikt över lokaler, boende, camping och bastubad på Loimos Bastuträdgård.'}
          </p>

          <div className="admin-table-wrap" style={{ marginBottom: '2rem' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '24%' }}>{isEn ? 'Location' : 'Plats'}</th>
                  <th style={{ width: '50%' }}>{isEn ? 'Capacity & price details' : 'Kapacitet och prisexempel'}</th>
                  <th style={{ width: '26%' }}>{isEn ? 'Price' : 'Pris'}</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((row) => (
                  <tr key={row.place.sv}>
                    <td data-label={isEn ? 'Location' : 'Plats'}><strong>{row.place[lang]}</strong></td>
                    <td data-label={isEn ? 'Details' : 'Beskrivning'} style={{ color: 'var(--text-muted)' }}>{row.details[lang]}</td>
                    <td data-label={isEn ? 'Price' : 'Pris'} style={{ whiteSpace: 'nowrap' }}>
                      <strong style={{ color: 'var(--copper)' }}>{row.price[lang]}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/boka" className="btn-primary" style={{ textDecoration: 'none' }}>
              {isEn ? 'Go to booking →' : 'Gå till bokning →'}
            </Link>

            <Link to="/" className="btn-outline">{isEn ? '← Back to home' : '← Tillbaka till startsidan'}</Link>
          </div>
        </div>
      </main>

      <Footer onOpenBooking={onOpenBooking} />
    </>
  );
}