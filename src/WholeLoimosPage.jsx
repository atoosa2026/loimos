import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

const PAGE_DATA = {
  brollop: {
    eyebrow: { sv: 'Boka hela Loimos • Bröllop & Högtider', en: 'Book all of Loimos • Weddings & Celebrations' },
    title: { sv: 'Bröllop & Högtider vid havet på Holmön', en: 'Weddings & Celebrations by the Sea on Holmön' },
    lead: {
      sv: 'Fira kärleken eller livets stora stunder på en egen skärgårdsgård. Ni disponerar hela Loimos med loge, dansbana, två scener, utekök, bastuträdgård och strandnära miljö.',
      en: 'Celebrate love or life’s milestones at your own archipelago farm. You get exclusive access to Loimos with barn, dance floor, two stages, outdoor kitchen, sauna garden, and beachside setting.'
    },
    slides: [
      { img: '/images/wedding-01.jpeg', caption: { sv: 'Danslogen & utomhusdansbanan – plats för middag, tal och dans hela natten', en: 'The barn & outdoor dance floor – space for dinner, speeches, and dancing all night' } },
      { img: '/images/wedding-02.jpeg', caption: { sv: 'Paviljongen & den omslutande innergården för mingel och brudskål', en: 'The pavilion & sheltered courtyard for mingling and wedding toasts' } },
      { img: '/images/wedding-03.jpeg', caption: { sv: 'Vigsel eller fotografering ett stenkast från stranden och Kvarkens hav', en: 'Ceremony or photography just a stone’s throw from the beach and Kvarken sea' } },
      { img: '/images/wedding-04.jpeg', caption: { sv: 'Vedeldad bastu och kallbad dagen efter bröllopet', en: 'Wood-fired sauna and cold sea plunge the day after the wedding' } }
    ],
    highlights: [
      { title: { sv: 'Dansloge, dansbana & två scener', en: 'Barn, dance floor & two stages' }, text: { sv: 'Plats för ca 40 sittande gäster i logen, bar, scen, projektor och möjlighet till livemusik både inne och ute.', en: 'Space for approx. 40 seated guests in the barn, bar, stage, projector, and live music indoors or outdoors.' } },
      { title: { sv: 'Mat över öppen eld & lokal dryck', en: 'Open-fire dining & local drinks' }, text: { sv: 'Samarbete med öns restauranger och lokala producenter – välj trerätters middag, grillbuffé eller vedugnsbakad pizza.', en: 'Collaboration with local restaurants and producers – choose a 3-course dinner, BBQ buffet, or wood-fired pizza.' } },
      { title: { sv: 'Boende på gården & runt ön', en: 'Accommodation at the farm & island' }, text: { sv: 'Övernatta i gårdshusets lägenhet, på logens övervåning, i tält vid stranden samt på Prästgården och Berguddens fyr.', en: 'Stay in the farmhouse apartment, upstairs in the barn, beachside tents, or at Prästgården and Bergudden Lighthouse.' } }
    ]
  },
  foretag: {
    eyebrow: { sv: 'Boka hela Loimos • Företag & Konferens', en: 'Book all of Loimos • Corporate & Conferences' },
    title: { sv: 'Företag, Konferens & ”Så Mycket Bättre”', en: 'Corporate, Conferences & ”Så Mycket Bättre”' },
    lead: {
      sv: 'Ta med teamet på en 45 minuters avgiftsfri färjetur till en miljö där nya idéer föds naturligt. Kombinera fokuserade möten med god mat, bastubad och skärgårdsupplevelser.',
      en: 'Bring your team on a 45-minute free ferry ride to an environment where fresh ideas flow naturally. Combine focused meetings with great food, sauna, and archipelago experiences.'
    },
    slides: [
      { img: '/images/foretag-01.jpeg', caption: { sv: 'Matlagning över öppen eld och vedugnsbakad pizza tillsammans med Zanichellis', en: 'Open-fire cooking and wood-fired pizza together with Zanichellis' } },
      { img: '/images/foretag-02.jpeg', caption: { sv: 'Konferens i logen med projektor, whiteboard, högtalare och mikrofon', en: 'Conference in the barn with projector, whiteboard, speakers, and microphone' } },
      { img: '/images/foretag-03.jpeg', caption: { sv: 'Avsluta konferensdagen med vedeldad bastu, rökbastu och kallbad', en: 'End the conference day with wood-fired sauna, smoke sauna, and cold plunge' } },
      { img: '/images/foretag-04.jpeg', caption: { sv: 'Teambuilding med strandgolf, dramapedagog, kajak eller naturvandring', en: 'Team building with beach golf, drama facilitator, kayaking, or nature hikes' } }
    ],
    highlights: [
      { title: { sv: 'Konferens i logen eller studion', en: 'Conference in the barn or studio' }, text: { sv: 'Utrustat med projektor, whiteboard, ljud och flexibel möblering – varvat med pauser i växthuset eller på stranden.', en: 'Equipped with projector, whiteboard, audio, and flexible seating – paired with breaks in the greenhouse or beach.' } },
      { title: { sv: 'Lyxpaketet ”Så Mycket Bättre”', en: 'Luxury package ”Så Mycket Bättre”' }, text: { sv: 'Helhetsupplevelse med skräddarsydd mat över öppen eld, lokal öl/ginprovning, egen scen för musik och kvällsbastu.', en: 'All-inclusive experience with open-fire dining, local beer/gin tasting, private music stage, and evening sauna.' } },
      { title: { sv: 'Aktiviteter som stärker gruppen', en: 'Activities that unite the team' }, text: { sv: 'Boka strandgolf med proffs, dramapedagog, natur- och svampvandring eller båttur till Stora Fjäderägg.', en: 'Book beach golf with a pro, drama facilitator, nature & mushroom foraging walks, or a boat trip to Stora Fjäderägg.' } }
    ]
  },
  retreats: {
    eyebrow: { sv: 'Boka hela Loimos • Retreats & Träningsläger', en: 'Book all of Loimos • Retreats & Training Camps' },
    title: { sv: 'Retreats, Yoga & Träningsläger på Holmön', en: 'Retreats, Yoga & Training Camps on Holmön' },
    lead: {
      sv: 'En rofylld plats året runt för yogalärare, träningsgrupper, körer och föreningar. Här möts stillheten vid Kvarkens hav med värmen från våra tre bastuupplevelser.',
      en: 'A tranquil year-round haven for yoga teachers, training groups, choirs, and associations. Here the stillness of the Kvarken sea meets the warmth of our three sauna experiences.'
    },
    slides: [
      { img: '/images/retreat-yoga-traningslager-01.jpeg', caption: { sv: 'Ljus yoga- och dansstudio för upp till 25 personer med braskamin och havsutsikt', en: 'Bright yoga & dance studio for up to 25 people with wood stove and sea view' } },
      { img: '/images/retreat-yoga-traningslager-02.jpeg', caption: { sv: 'Yoga och meditation på klipporna intill Kvarkens hav', en: 'Yoga and meditation on the coastal rocks by the Kvarken sea' } },
      { img: '/images/retreat-yoga-traningslager-03.jpeg', caption: { sv: 'Återhämtning i vedeldad bastu, mörkerbastu och uppfriskande kallbad', en: 'Recovery in wood-fired sauna, dark sauna, and refreshing cold sea plunges' } },
      { img: '/images/retreat-yoga-traningslager-04.jpeg', caption: { sv: 'Guidad naturvandring och skogsbad i Holmöns naturreservat', en: 'Guided nature walks and forest bathing in Holmön’s nature reserve' } }
    ],
    highlights: [
      { title: { sv: 'Yoga- och dansstudio med havsutsikt', en: 'Sea-view yoga & dance studio' }, text: { sv: 'Ljus och luftig studio för upp till 25 deltagare med sprakande braskamin och direkt närhet till havet och klipporna.', en: 'Bright and airy studio for up to 25 participants with a crackling wood stove and immediate proximity to the sea.' } },
      { title: { sv: 'Tre bastuupplevelser & kallbad', en: 'Three sauna experiences & cold plunge' }, text: { sv: 'Kombinera träning och meditation med vedeldad bastu, rökbastu, mörkerbastu och uppfriskande dopp i havet.', en: 'Combine training and meditation with wood-fired sauna, smoke sauna, dark sauna, and refreshing sea plunges.' } },
      { title: { sv: 'Näringsrik lokal mat & stillhet', en: 'Nourishing local food & stillness' }, text: { sv: 'Vegetariska menyer, picknickkorgar för vandring längs öns leder och boende på gården eller i skogsgläntan.', en: 'Vegetarian menus, picnic baskets for island trail hikes, and accommodation at the farm or forest glade.' } }
    ]
  }
};
export default function WholeLoimosPage({ type }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const data = PAGE_DATA[type] || PAGE_DATA.brollop;

  useEffect(() => {
    setSlideIndex(0);
  }, [type]);

    const [slideIndex, setSlideIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(-1);

    const goToSlide = (nextIdx) => {
      setPrevIndex(slideIndex);
      setSlideIndex(nextIdx);
    };

    useEffect(() => {
      setPrevIndex(-1);
      setSlideIndex(0);
    }, [type]);

    useEffect(() => {
      const timer = setInterval(() => {
        goToSlide((slideIndex + 1) % data.slides.length);
      }, 5500);
      return () => clearInterval(timer);
    }, [slideIndex, data.slides.length]);

    const prevSlide = () => goToSlide(slideIndex === 0 ? data.slides.length - 1 : slideIndex - 1);
    const nextSlide = () => goToSlide((slideIndex + 1) % data.slides.length);

  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div style={{ marginBottom: '1.75rem' }}>
            <span className="section-eyebrow">{data.eyebrow[lang]}</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.55rem)' }}>
              {data.title[lang]}
            </h1>
            <p className="section-lead" style={{ maxWidth: 820, marginBottom: 0 }}>
              {data.lead[lang]}
            </p>
          </div>


          {/* RULLANDE BILDSPEL */}
          <div className="slideshow-wrap" role="region" aria-label="Bildspel">
            {data.slides.map((slide, idx) => (
              <img
                key={slide.img}
                src={slide.img}
                alt={slide.caption[lang]}
                className={`slideshow-img ${idx === slideIndex ? 'active' : idx === prevIndex ? 'leaving' : ''}`}
              />
            ))}

            <div className="slideshow-overlay">
              <p className="slideshow-caption">{data.slides[slideIndex].caption[lang]}</p>
              <div className="slideshow-controls">
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  {data.slides.map((s, idx) => (
                    <button
                      key={s.img}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Bild ${idx + 1}`}
                      style={{
                        width: idx === slideIndex ? 24 : 9,
                        height: 9,
                        borderRadius: 99,
                        border: 'none',
                        background: idx === slideIndex ? '#34D399' : 'rgba(255, 255, 255, 0.5)',
                        cursor: 'pointer',
                        transition: 'all 0.25s'
                      }}
                    />
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="button" className="slideshow-arrow" onClick={prevSlide} aria-label={isEn ? 'Previous image' : 'Föregående bild'}>
                    &larr;
                  </button>
                  <button type="button" className="slideshow-arrow" onClick={nextSlide} aria-label={isEn ? 'Next image' : 'Nästa bild'}>
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="cards-3" style={{ marginBottom: '2.5rem' }}>
            {data.highlights.map((h) => (
              <article key={h.title.sv} className="card">
                <div className="card-body">
                  <h3>{h.title[lang]}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginTop: '0.45rem' }}>
                    {h.text[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/intresseanmalan" className="btn-primary" style={{ textDecoration: 'none' }}>
              {isEn ? 'Send inquiry →' : 'Skicka intresseanmälan →'}
            </Link>
            <Link to="/boka-hela-loimos" className="btn-outline" style={{ textDecoration: 'none' }}>
              {isEn ? '← Back to Book all of Loimos' : '← Tillbaka till Boka hela Loimos'}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}