import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

const FAQ_ITEMS = [
  {
    q: {
      sv: 'Hur tar jag mig till Loimos Bastuträdgård på Holmön?',
      en: 'How do I get to Loimos Sauna Garden on Holmön?'
    },
    a: {
      sv: 'Du kör norrut från Umeå till färjeläget i Norrfjärden och tar den avgiftsfria vägfärjan över Kvarken till Holmön (överfarten tar ca 45 minuter). Från hamnen på Holmön är det bara ett stenkast till Loimos på Byvägen.',
      en: 'Drive north from Umeå to the ferry terminal in Norrfjärden and take the free car ferry across Kvarken to Holmön (approx. 45 minutes). From the Holmön harbour, Loimos on Byvägen is just a short walk away.'
    }
  },
  {
    q: {
      sv: 'Behöver jag boka bastu i förväg eller finns drop-in?',
      en: 'Do I need to book the sauna in advance, or is drop-in available?'
    },
    a: {
      sv: 'Vi erbjuder både drop-in i vår gemensamma vedeldade bastu (150 kr/person, max 8 personer per pass) och privat bastubokning där ni har hela bastun och kallbadet för er själva (1 200 kr/pass). Vi rekommenderar att boka plats online i förväg för att vara säker på att få plats.',
      en: 'We offer both shared drop-in spots in our wood-fired sauna (150 SEK/person, max 8 guests per session) and private bookings where you get the entire sauna and cold plunge to yourselves (1,200 SEK/session). Booking online in advance is recommended.'
    }
  },
  {
    q: {
      sv: 'Vilka olika bastuupplevelser finns på gården?',
      en: 'What types of sauna experiences do you offer?'
    },
    a: {
      sv: 'Kring vår omslutande innergård förenas tre olika bastuupplevelser: klassisk vedeldad bastu, genuin rökbastu och rofylld mörkerbastu – alla med direkt tillgång till kallbad i havet och vila framför brasan.',
      en: 'Surrounding our sheltered courtyard are three distinct sauna experiences: a classic wood-fired sauna, an authentic smoke sauna, and a tranquil dark sauna – all with direct access to cold sea plunges and fireside relaxation.'
    }
  },
  {
    q: {
      sv: 'Hur fungerar betalning och avbokning?',
      en: 'How do payment and cancellation work?'
    },
    a: {
      sv: 'Ingen betalning dras online vid bokningstillfället. Du betalar smidigt med Swish eller kort vid ankomst till Loimos, eller mot faktura för företag och större grupper. Fri avbokning gäller fram till 48 timmar före ankomst (14 dagar före vid bokning av hela Loimos).',
      en: 'No payment is charged online when booking. You pay conveniently via Swish or card upon arrival at Loimos, or by invoice for companies and larger groups. Free cancellation applies up to 48 hours before arrival (14 days for whole-venue bookings).'
    }
  },
  {
    q: {
      sv: 'Kan vi övernatta på eller i närheten av Loimos?',
      en: 'Can we stay overnight at or near Loimos?'
    },
    a: {
      sv: 'Ja! I Gårdshuset finns vår lägenhet (3 rok, 6 bäddar) som kan hyras i sin helhet (2 250 kr/dygn) eller per rum (750 kr/dygn), samt tältplatser nära stranden (150 kr/pers/dygn). Vi samverkar även med Prästgården och Berguddens fyr för fler rum.',
      en: 'Yes! In the Farmhouse we have our 3-room apartment (6 beds) available as a whole (2,250 SEK/night) or by room (750 SEK/night), plus beachside tent pitches (150 SEK/person/night). We also collaborate with Prästgården and Bergudden Lighthouse.'
    }
  },
  {
    q: {
      sv: 'Går det att abonnera hela anläggningen för bröllop eller konferens?',
      en: 'Can we book the entire venue for weddings or conferences?'
    },
    a: {
      sv: 'Absolut. Hela Loimos med loge, dansbana, två scener, yogastudio, utekök och bastuträdgård kan abonneras för bröllop, företagskonferenser (t.ex. paketet ”Så Mycket Bättre”) och retreats. Läs mer under ”Boka hela Loimos” i menyn.',
      en: 'Absolutely. All of Loimos – including the barn, dance floor, two stages, yoga studio, outdoor kitchen, and sauna garden – can be booked exclusively for weddings, corporate events, and retreats. See ”Book all of Loimos” in the top menu.'
    }
  }
];

export default function AboutPage() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [openFaqIndex, setOpenFaqIndex] = useState(-1);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <span className="section-eyebrow">{isEn ? 'Business Concept & Vision' : 'Affärsidé & Framtidsvision'}</span>
            <h1 className="section-title">
              {isEn ? 'About Loimos Sauna Garden & Collaboration on Holmön' : 'Om Loimos Bastuträdgård & samverkan på Holmön'}
            </h1>
            <p className="section-lead">
              {isEn
                ? 'Our vision is to create a unique year-round meeting place where nature, food, health, and community unite in an authentic archipelago setting – in close collaboration with local artisans and producers on the island.'
                : 'Vår vision är att skapa en unik mötesplats året runt där natur, mat, hälsa och gemenskap förenas i en genuin skärgårdsmiljö – i nära samarbete med öns lokala aktörer.'}
            </p>
          </div>

          <div className="cards-3" style={{ marginBottom: '3.5rem' }}>
            <article className="card">
              <img src="/images/tre-bastuupplevelser.jpeg" alt="Three saunas" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Three sauna experiences & greenhouse' : 'Tre bastuupplevelser & växthus'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                  {isEn
                    ? 'Around the sheltered courtyard meet a wood-fired sauna, smoke sauna, and dark sauna with cold plunges, outdoor kitchen with grill and wood oven, plus a lush greenhouse for cultivation and rest.'
                    : 'Kring den omslutande innergården möts vedeldad bastu, rökbastu och mörkerbastu med kallbad, utekök med grill och vedugn samt ett grönskande växthus för odling, vila och gemenskap.'}
                </p>
              </div>
            </article>

            <article className="card">
              <img src="/images/samverkan.jpeg" alt="Local ingredients" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Local collaboration & self-sufficiency' : 'Lokal samverkan & självförsörjning'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                  {isEn
                    ? 'We work with local artisans, restaurants, associations, and food producers. Long-term, we will refine our own fish, game, berries, mushrooms, and wild plants from Holmön.'
                    : 'Vi anlitar lokala hantverkare, restauranger, föreningar och matproducenter. På sikt förädlar vi egen fisk, kött, bär, svamp och vilda växter från Holmön.'}
                </p>
              </div>
            </article>

            <article className="card">
              <img src="/images/upplevelser-aret-runt.jpeg" alt="Group experiences" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Group experiences year-round' : 'Upplevelser för grupper året runt'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                  {isEn
                    ? 'Alongside our curated packages, we arrange seal safaris, moonlit ice-ski tours, build-your-own clay oven workshops, plus detox and yoga retreats.'
                    : 'Utöver våra färdiga paket arrangerar vi sälspaning, månskensskidtur på isen, bygg din egen lerugn samt detox- och yogaretreat.'}
                </p>
              </div>
            </article>
          </div>

          {/* VANLIGA FRÅGOR (FAQ) */}
          <section id="faq" style={{ maxWidth: 840, margin: '0 auto', paddingTop: '1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span className="section-eyebrow">FAQ</span>
              <h2 className="section-title">{isEn ? 'Frequently Asked Questions' : 'Vanliga frågor'}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem' }}>
                {isEn
                  ? 'Everything you need to know before your visit to Holmön and Loimos Sauna Garden.'
                  : 'Här har vi samlat svaren på de vanligaste frågorna inför ditt besök på Holmön och Loimos.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q.sv}
                    style={{
                      background: 'var(--bg-card)',
                      border: isOpen ? '1.5px solid var(--forest)' : '1px solid var(--border)',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      boxShadow: isOpen ? '0 10px 26px rgba(29, 59, 47, 0.08)' : '0 2px 8px rgba(29, 59, 47, 0.03)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: '100%',
                        padding: '1.2rem 1.4rem',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'var(--sans)',
                        fontWeight: 700,
                        fontSize: '1.02rem',
                        color: 'var(--forest)'
                      }}
                    >
                      <span>{item.q[lang]}</span>
                      <span
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: isOpen ? 'var(--forest)' : 'var(--bg-sand)',
                          color: isOpen ? '#FFFFFF' : 'var(--forest)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          fontSize: '1.15rem',
                          fontWeight: 700
                        }}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: '0 1.4rem 1.35rem',
                          color: 'var(--text-muted)',
                          fontSize: '0.95rem',
                          lineHeight: 1.65,
                          borderTop: '1px solid var(--border)',
                          paddingTop: '1rem'
                        }}
                      >
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: 'center', marginTop: '2.5rem', display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/boka" className="btn-primary" style={{ textDecoration: 'none' }}>
                {isEn ? 'Book your visit →' : 'Boka ditt besök →'}
              </Link>
              <Link to="/kontakta-oss" className="btn-outline" style={{ textDecoration: 'none' }}>
                {isEn ? 'More questions? Contact us' : 'Fler frågor? Kontakta oss'}
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}