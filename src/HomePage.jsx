import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FerryDrawer from './FerryDrawer';
import DetailModal from './DetailModal';
import { useLang } from './LanguageContext';
import {
  PineBranchSketch,
  CloudberrySketch,
  SnowflakeWavesSketch,
  ReindeerAntlerSketch,
  LingonberrySketch,
  ArchipelagoCliffSketch,
  AuroraMountainSketch
} from './NordicDecor';

const FARM_SPOTS = [
  {
    id: 'bastun', x: 745, y: 125, isHouse: true, img: '/images/bastutradgard-kallbad.jpeg', bookLink: '/boka?cat=bastu',
    label: { sv: 'Bastun', en: 'Sauna' },
    title: { sv: 'Bastuträdgården & Kallbad', en: 'Sauna Garden & Cold Plunge' },
    desc: { sv: 'Vedeldad bastu, rökbastu och mörkerbastu kring en omslutande innergård med direkt tillgång till kallbad. Boka gemensam drop-in-plats eller privat.', en: 'Wood-fired sauna, smoke sauna, and dark sauna surrounding a sheltered courtyard with direct access to cold sea plunges. Book shared drop-in or private.' },
    meta: { sv: 'Gemensam 150 kr/pers • Privat 1 200 kr/pass', en: 'Shared 150 SEK/pp • Private 1,200 SEK/session' }
  },
  {
    id: 'utekok', x: 575, y: 100, isHouse: true, img: '/images/utekok.jpeg', bookLink: '/boka?cat=lokaler&item=lokal-utekok',
    label: { sv: 'Utekök', en: 'Outdoor Kitchen' },
    title: { sv: 'Utekök med grill & vedugn', en: 'Outdoor Kitchen with Grill & Wood Oven' },
    desc: { sv: 'Matlagning över öppen eld och vedugnsbakad pizza med lokala råvaror från Holmön – fisk, vilt, bär och örter.', en: 'Open-fire cooking and wood-fired pizza using local ingredients from Holmön – fish, game, berries, and wild herbs.' },
    meta: { sv: 'Ingår i matpaket & företagsevent', en: 'Included in food packages & corporate events' }
  },
  {
    id: 'paviljongen', x: 580, y: 225, isHouse: true, img: '/images/paviljong.jpeg', bookLink: '/boka?cat=lokaler&item=lokal-paviljong',
    label: { sv: 'Paviljongen', en: 'Pavilion' },
    title: { sv: 'Paviljongen & Växthuset', en: 'Pavilion & Greenhouse' },
    desc: { sv: 'En grönskande oas i innergården för odling, stilla vila i hängmattan, kaffe och sociala samtal i lä.', en: 'A lush courtyard oasis for gardening, quiet rest in a hammock, coffee, and sheltered conversations.' },
    meta: { sv: 'Öppet för gäster & retreater', en: 'Open for guests & retreats' }
  },
  {
    id: 'logen', x: 410, y: 115, isHouse: true, img: '/images/logen-dansbana.jpeg', bookLink: '/boka?cat=lokaler&item=lokal-loge',
    label: { sv: 'Logen', en: 'The Barn' },
    title: { sv: 'Logen & Dansbanan', en: 'The Barn & Dance Floor' },
    desc: { sv: 'Bar, scen, projektor och öppen golvyta för ca 40 personer till måltid, konferens, dans eller fest. Övervåning med sovplatser.', en: 'Bar, stage, projector, and open floor space for approx. 40 guests for dining, conferences, dancing, or parties. Upstairs sleeping loft.' },
    meta: { sv: '450 kr/tim • 1 500 kr/heldag • 2 500 kr/dygn', en: '450 SEK/hr • 1,500 SEK/day • 2,500 SEK/24h' }
  },
  {
    id: 'yogastudio', x: 410, y: 255, isHouse: true, img: '/images/yoga-dans.jpeg', bookLink: '/boka?cat=lokaler&item=lokal-studio',
    label: { sv: 'Yogastudio', en: 'Yoga Studio' },
    title: { sv: 'Yoga- och dansstudio', en: 'Yoga & Dance Studio' },
    desc: { sv: 'Ljus studio för upp till 25 personer med sprakande braskamin och utsikt mot Kvarkens hav.', en: 'Bright studio for up to 25 people with a crackling wood stove and views overlooking the Kvarken sea.' },
    meta: { sv: '350 kr/tim • 1 200 kr/heldag (ved tillkommer)', en: '350 SEK/hr • 1,200 SEK/day (firewood extra)' }
  },
  {
    id: 'gardshuset', x: 735, y: 295, isHouse: true, img: '/images/gardshuset.jpeg', bookLink: '/boka?cat=gardshuset',
    label: { sv: 'Gårdshuset', en: 'Farmhouse' },
    title: { sv: 'Gårdshuset, Lägenhet & Restaurangkök', en: 'Farmhouse, Apartment & Restaurant Kitchen' },
    desc: { sv: 'Lägenhet med två sovrum (6 bäddar), dusch, toalett och kokvrå samt restaurangkök med terrass för 50 personer.', en: 'Two-bedroom apartment (6 beds), shower, WC, and kitchenette plus a full restaurant kitchen with a terrace for 50 guests.' },
    meta: { sv: 'Lägenhet 2 250 kr (rum 750 kr) • Kök 450 kr/tim', en: 'Apartment 2,250 SEK (room 750 SEK) • Kitchen 450 SEK/hr' }
  },
  {
    id: 'stranden', x: 47, y: 265, isHouse: false, spotIcon: 'beach', img: '/images/beach-01.jpeg', bookLink: '/boka?cat=stranden',
    label: { sv: 'Stranden & Havet', en: 'Beach & Sea' },
    title: { sv: 'Stranden, Havet & Vattensport', en: 'Beach, Sea & Water Sports' },
    desc: { sv: 'Bara ett stenkast från havet. Paddla SUP eller kajak, spela strandgolf och beachvolleyboll eller njut vid eldstaden på sanden.', en: 'Just a stone’s throw from the sea. Paddle SUP or kayak, play beach golf and beach volleyball, or relax by the fire pit on the sand.' },
    meta: { sv: 'Aktiviteter från 200 kr / pass', en: 'Activities from 200 SEK / session' }
  },
  {
    id: 'talt-sanden', x: 255, y: 82, isHouse: false, spotIcon: 'tent', img: '/images/strand-hav-natur.jpeg', bookLink: '/boka?cat=stranden&item=camping-strand',
    label: { sv: 'Tältplats på sanden', en: 'Beach tent pitch' },
    title: { sv: 'Tältplats på sanden vid havet', en: 'Beachside Tent Pitch on the Sand' },
    desc: { sv: 'Slå upp tältet direkt på den mjuka sandstranden intill havet, eldstaden och SUP-stället – med tillgång till servicehus och dusch.', en: 'Pitch your tent directly on the soft sandy beach next to the sea, fire pit, and SUP spot – with access to service facilities and showers.' },
    meta: { sv: '150 kr per person och dygn', en: '150 SEK per person and night' }
  },
  {
    id: 'camping', x: 185, y: 465, isHouse: false, spotIcon: 'tent', img: '/images/camp-talt-skogsglanta.jpeg', bookLink: '/boka?cat=stranden&item=camping-glantan',
    label: { sv: 'Camping', en: 'Camping' },
    title: { sv: 'Camping i skogsgläntan', en: 'Camping in the Forest Glade' },
    desc: {
      sv: 'Tälta lugnt och vindskyddat i skogsgläntan bland granar och blåbärsris, med gångavstånd till servicehus, dusch, eldstad och bastuträdgårdens öppna kvällar.',
      en: 'Pitch your tent in a peaceful, sheltered forest glade among spruces and bilberry bushes, within walking distance of service facilities, showers, fire pit, and open sauna evenings.'
    },
    meta: { sv: '150 kr per person och dygn', en: '150 SEK per person and night' }
  },
];

const PACKAGES = [
  {
    img: '/images/reset.jpeg',
    title: { sv: 'Reset – 24h återhämtning', en: 'Reset – 24h Recovery' },
    price: { sv: '2 400 kr / pers', en: '2,400 SEK / person' },
    desc: { sv: 'Övernattning på Prästgården, focusing somatics-klass, bastu, välkomstbubbel, picknickväska för vandring, vegetarisk middag, karta och cykel.', en: 'Overnight stay at Prästgården, focusing somatics class, sauna, welcome sparkling drink, hiking picnic bag, vegetarian dinner, map, and bike.' }
  },
  {
    img: '/images/sot-tand.jpeg',
    title: { sv: 'Söt Tand', en: 'Sweet Tooth' },
    price: { sv: '580 kr / pers (tillval bastu & boende)', en: '580 SEK / pp (optional sauna & stay)' },
    desc: { sv: 'Börja på Båtmuseet med hemrökt sik, följt av tre smakstopp runt ön, picknickkorg, cykel och middag över öppen eld före färjan 18.45.', en: 'Start at the Boat Museum with home-smoked whitefish, followed by three tasting stops around the island, picnic basket, bike, and open-fire dinner before the 18:45 ferry.' }
  },
  {
    img: '/images/romantisk-getaway.jpeg',
    title: { sv: 'Romantisk getaway', en: 'Romantic Getaway' },
    price: { sv: '4 250 kr för två', en: '4,250 SEK for two' },
    desc: { sv: 'Lämna mobilerna i Norrfjärden och få analog kamera, sällskapsspel och minnesbok. Enskild bastu, kallbad, övernattning, cyklar, bubbel & middag.', en: 'Leave your phones in Norrfjärden and receive an analog camera, board games, and a memory book. Private sauna, cold plunge, overnight stay, bikes, bubbly & dinner.' }
  },
  {
    img: '/images/kalas.jpeg',
    title: { sv: 'Kalaset mitt på dan', en: 'Midday Celebration' },
    price: { sv: '420 kr/pers (820 kr med öl/ginprovning)', en: '420 SEK/pp (820 SEK with beer/gin tasting)' },
    desc: { sv: 'Ankomst med morgonfärjan, fika med avec, guidad tur på ön, varm bastu, vedugnspizza, lokal öl/ginprovning, lunchbeat-disco & karaoke.', en: 'Arrival with the morning ferry, fika with liqueur, guided island tour, hot sauna, wood-fired pizza, local beer/gin tasting, lunch-beat disco & karaoke.' }
  }
];

const EXTRA_EVENTS = [
  { id: 91, title: { sv: 'Bouleturnering & Grillkväll', en: 'Pétanque Tournament & BBQ Night' }, date: '2027-07-10', time: '15.00–21.00', info: { sv: 'Öppen turnering på gården följt av grillbuffé från uteköket.', en: 'Open tournament in the courtyard followed by a BBQ buffet from the outdoor kitchen.' } },
  { id: 92, title: { sv: 'Dans i logen – Sensommarfest', en: 'Barn Dance – Late Summer Party' }, date: '2027-08-14', time: '19.00–00.00', info: { sv: 'Levande musik, bar i logen och nattbad i bastuträdgården.', en: 'Live music, barn bar, and late-night swims in the sauna garden.' } }
];

const CORP_CHIPS = [
  { sv: 'Projektor & mikrofon', en: 'Projector & microphone' },
  { sv: 'Middag 2–3 rätter', en: '2–3 course dinner' },
  { sv: 'Mat över öppen eld', en: 'Open-fire cooking' },
  { sv: 'Vedugnsbakad pizza (Zanichellis)', en: 'Wood-fired pizza (Zanichellis)' },
  { sv: 'Strandgolf med proffs', en: 'Beach golf with a pro' },
  { sv: 'Dramapedagog & grupplek', en: 'Drama facilitator & group games' },
  { sv: 'Yoga på klipporna', en: 'Yoga on the coastal rocks' },
  { sv: 'Natur- & svampvandring', en: 'Nature & mushroom foraging walk' },
  { sv: 'Tur till Fjäderägg / Bergudden', en: 'Trip to Fjäderägg / Bergudden' },
  { sv: 'Bastubad & Havsdopp', en: 'Sauna & Sea Plunge' },
  { sv: 'Femkamp, Quiz & Disco', en: 'Pentathlon, Quiz & Disco' }
];

const REVIEWS = [
  {
    name: 'Maja & Johan Lindgren',
    tag: { sv: 'Privat bastu • Umeå', en: 'Private sauna • Umeå' },
    stars: 5,
    quote: {
      sv: '”Magisk kväll i bastuträdgården! Att springa ner till det isande havet och sedan värma sig framför brasan var oslagbart.”',
      en: '“Magical evening in the sauna garden! Running down to the icy sea and warming up by the fire was unbeatable.”'
    }
  },
  {
    name: 'Sara Holm, Umeå Tech',
    tag: { sv: 'Företagspaket • Umeå', en: 'Corporate event • Umeå' },
    stars: 5,
    quote: {
      sv: '”Hela teamet pratar fortfarande om vedugnspizzan, naturvandringen och kvällen i logen. Som en helt annan värld.”',
      en: '“The whole team is still talking about the wood-fired pizza, nature walk, and evening in the barn. Like another world.”'
    }
  },
  {
    name: 'Henrik & Elin Bergström',
    tag: { sv: 'Romantisk getaway • Stockholm', en: 'Romantic Getaway • Stockholm' },
    stars: 5,
    quote: {
      sv: '”Att lämna mobilerna i Norrfjärden, cykla runt Holmön och äta middag över öppen eld var årets bästa helg.”',
      en: '“Leaving our phones in Norrfjärden, biking around Holmön, and dining over an open fire was our best weekend of the year.”'
    }
  },
  {
    name: 'Astrid Nyström',
    tag: { sv: 'Reset 24h • Skellefteå', en: 'Reset 24h • Skellefteå' },
    stars: 5,
    quote: {
      sv: '”En varm, personlig och genomtänkt plats där man verkligen känner samverkan med hela ön. Kommer garanterat tillbaka!”',
      en: '“A warm, personal, and thoughtful place where you truly feel the connection with the entire island. Will definitely return!”'
    }
  },
  {
    name: 'Familjen Wikström',
    tag: { sv: 'Pizza & bärs • Holmön', en: 'Pizza & Beer • Holmön' },
    stars: 5,
    quote: {
      sv: '”Så roligt att Loimos samlar både öbor och besökare! Fantastisk stämning, god lokal mat och världens bästa läge.”',
      en: '“So wonderful that Loimos brings both islanders and visitors together! Amazing atmosphere, great local food, and best location.”'
    }
  },
  {
    name: 'Lukas & Frida Sjöberg',
    tag: { sv: 'Tältplats & bastu • Sundsvall', en: 'Camping & sauna • Sundsvall' },
    stars: 5,
    quote: {
      sv: '”Att vakna ett stenkast från stranden och avsluta dagen med rökbastu och kallbad var ren skärgårdslyx.”',
      en: '“Waking up a stone’s throw from the beach and ending the day with smoke sauna and cold plunge was pure luxury.”'
    }
  },
  {
    name: 'Karin Lindqvist',
    tag: { sv: 'Yogaretreat • Luleå', en: 'Yoga retreat • Luleå' },
    stars: 5,
    quote: {
      sv: '”Yogastudion med sprakande braskamin och havsutsikt gav ett lugn jag sällan upplevt. Högsta betyg till Jennie!”',
      en: '“The yoga studio with a crackling wood stove and sea view gave a calm I rarely experience. Top marks to Jennie!”'
    }
  },
  {
    name: 'Oskar & vännerna',
    tag: { sv: 'Kalaset mitt på dan • Umeå', en: 'Midday Celebration • Umeå' },
    stars: 5,
    quote: {
      sv: '”Guidad tur på ön, varm bastu, lokal ölprovning och lunchbeat i logen – den roligaste födelsedagen vi haft!”',
      en: '“Guided island tour, hot sauna, local beer tasting, and lunch-beat in the barn – the best birthday party we’ve had!”'
    }
  }
];

function StarRating({ count }) {
  return (
    <div className="star-row" aria-label={`${count} av 5 stjärnor`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="18" height="18" viewBox="0 0 24 24" fill={n <= count ? '#D97706' : 'none'} stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function HomePage({ onOpenBooking, events }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [activeSpotId, setActiveSpotId] = useState(FARM_SPOTS[0].id);
  const [detailModalKey, setDetailModalKey] = useState(null);
  const [mapMode, setMapMode] = useState('interaktiv');
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [corpPrefs, setCorpPrefs] = useState([]);
  const [reviewPage, setReviewPage] = useState(0);
  const perPage = 4;
  const totalReviewPages = Math.ceil(REVIEWS.length / perPage);
  const visibleReviews = REVIEWS.slice(reviewPage * perPage, reviewPage * perPage + perPage);

  const activeSpot = FARM_SPOTS.find((s) => s.id === activeSpotId) || FARM_SPOTS[0];
  const toggleCorpPref = (item) => setCorpPrefs((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  const visibleEvents = showAllEvents ? [...events, ...EXTRA_EVENTS] : events;
  const [reviewIdx, setReviewIdx] = useState(0);

    const [reviewsList, setReviewsList] = useState([
    {
      name: 'Anna & Johan Bergström',
      city: 'Umeå',
      activity: 'Privat bastu & kallbad',
      stars: 5,
      text: {
        sv: '”En helt magisk kväll vid Kvarkens strand. Bastun var glödhet när vi kom fram, elden sprakade på innergården och doppet i det kalla havet gjorde att vi sov som stockar efteråt.”',
        en: '“A truly magical evening by the Kvarken shore. The sauna was piping hot when we arrived, the fire crackled in the courtyard, and the cold sea plunge gave us the best sleep afterwards.”'
      }
    },
    {
      name: 'Karin Lindholm',
      city: 'Stockholm',
      activity: 'Reset – 24 timmars återhämtning',
      stars: 5,
      text: {
        sv: '”Färjan över till Holmön kändes som att kliva in i en annan värld. Somatics i studion med utsikt över havet, bastu och middag över öppen eld – jag kom hem som en ny människa.”',
        en: '“The ferry ride to Holmön felt like stepping into another world. Somatics in the sea-view studio, sauna, and open-fire dinner – I came home feeling completely renewed.”'
      }
    },
    {
      name: 'Marcus Sjöberg',
      city: 'Skellefteå',
      activity: 'Söt Tand – smakvandring & cykeltur',
      stars: 5,
      text: {
        sv: '”Så genuint och personligt! Vi cyklade runt ön, smakade på lokalrökt sik och avslutade dagen med vedugnsbakad pizza och bastu. Vi kommer garanterat tillbaka i sommar.”',
        en: '“So genuine and personal! We biked around the island, tasted locally smoked whitefish, and ended the day with wood-fired pizza and sauna. We will definitely return this summer.”'
      }
    },
    {
      name: 'Elin & Fredrik Holm',
      city: 'Luleå',
      activity: 'Romantisk getaway (för två)',
      stars: 5,
      text: {
        sv: '”Precis den paus vi behövde. Enskild bastu i solnedgången, bubbel och lokal chark på bryggan följt av en otrolig middag. Vi cyklade ut till Berguddens fyr morgonen därpå.”',
        en: '“Exactly the break we needed. Private sauna at sunset, bubbly and local charcuterie on the jetty followed by an incredible dinner. We biked out to Bergudden Lighthouse the next morning.”'
      }
    },
    {
      name: 'Sofia Nyström',
      city: 'Örnsköldsvik',
      activity: 'Yoga- och dansstudio',
      stars: 5,
      text: {
        sv: '”Att rulla ut yogamattan med sprakande braskamin bakom ryggen och Kvarkens horisont utanför fönstret var svårslaget. Varmt bemötande från första stund!”',
        en: '“Rolling out the yoga mat with a crackling wood stove behind us and the Kvarken horizon outside the window was unbeatable. Warm hospitality from the very first moment!”'
      }
    },
    {
      name: 'Henrik & Gänget',
      city: 'Umeå',
      activity: 'Kalaset mitt på dan',
      stars: 5,
      text: {
        sv: '”Vi firade en 40-årsdag med vedugnsbakad pizza, bastu, havsdopp och lunchbeat i logen. Allt var så välordnat att vi bara kunde njuta och ändå hinna med kvällsfärjan hem.”',
        en: '“We celebrated a 40th birthday with wood-fired pizza, sauna, sea dips, and lunch-beat in the barn. Everything was so well organized that we could just enjoy and still catch the evening ferry.”'
      }
    }
  ]);

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revActivity, setRevActivity] = useState('');
  const [revStars, setRevStars] = useState(0);
  const [revText, setRevText] = useState('');
  const [revConsent, setRevConsent] = useState(false);

  const closeReviewModal = () => {
    setShowReviewModal(false);
    setRevName('');
    setRevCity('');
    setRevActivity('');
    setRevStars(0);
    setRevText('');
    setRevConsent(false);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!revName.trim() || !revCity.trim() || !revActivity || revStars < 1 || !revText.trim() || !revConsent) return;
    const newEntry = {
      name: revName.trim(),
      city: revCity.trim(),
      activity: revActivity,
      stars: revStars,
      text: {
        sv: `”${revText.trim()}”`,
        en: `“${revText.trim()}”`
      }
    };
    setReviewsList((prev) => [newEntry, ...prev]);
    setReviewIdx(0);
    setShowReviewModal(false);
    setRevName('');
    setRevCity('');
    setRevActivity('');
    setRevStars(0);
    setRevText('');
    setRevConsent(false);
  };

  return (
    <>
      <Navbar onOpenBooking={onOpenBooking} />

      <main id="top">
        <section className="hero">
          <img src="/images/hero-bild.jpeg" alt="Loimos Sauna Garden" className="hero-img" />
          <div className="hero-overlay"></div>
          <div className="aurora-curtain" aria-hidden="true">
            <div className="aurora-wave-1"></div>
            <div className="aurora-wave-2"></div>
            <div className="aurora-wave-3"></div>
          </div>

          <div className="container hero-content">
            <span className="hero-badge">
              {isEn ? 'Open year-round • 45 min free ferry from Norrfjärden' : 'Öppet året runt • 45 min avgiftsfri färja från Norrfjärden'}
            </span>
            <h1>{isEn ? 'Sauna by the sea on Holmön' : 'Bastu vid havet på Holmön'}</h1>
            <p>
              {isEn
                ? 'Welcome to Loimos Sauna Garden – a vibrant year-round meeting place where nature, wood-fired saunas, cold plunges, and local food bring people together.'
                : 'Välkommen till Loimos Bastuträdgård – en levande mötesplats året runt där natur, vedeldad bastu, kallbad och lokal mat samlar människor.'}
            </p>
            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
            <Link to="/boka" className="btn-primary" style={{ textDecoration: 'none' }}>
              {isEn ? 'Book →' : 'Boka →'}
            </Link>


              <a href="#karta" className="btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
                {isEn ? 'Explore the farm' : 'Utforska gården'}
              </a>
            </div>
          </div>
        </section>

        <section className="section section-with-decor" id="bastu">
            <SnowflakeWavesSketch style={{ top: '24px', right: '-8px' }} />
            <ArchipelagoCliffSketch style={{ bottom: '18px', left: '-20px' }} />
          <div className="container">
            <span className="section-eyebrow">{isEn ? 'Wood-fired sauna & cold plunge' : 'Vedeldad bastu & kallbad'}</span>
            <h2 className="section-title">{isEn ? 'Warmth and sea plunges in the sauna garden' : 'Värme och havsdopp i bastuträdgården'}</h2>
            <p className="section-lead">
              {isEn ? 'Choose between individual drop-in spots in the shared sauna or book the entire sauna privately for your group.' : 'Välj mellan att boka enstaka drop-in-platser i gemensam bastu eller abonnera hela bastun privat för ert eget sällskap.'}
            </p>
            <div className="cards-2">
              <article className="card">
                <img src="/images/bastu-06.jpeg" alt="Shared sauna" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Shared sauna (Drop-in)' : 'Gemensam bastu (Drop-in)'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {isEn ? 'Book individual spots in the wood-fired sauna with direct access to cold plunges and courtyard relaxation.' : 'Boka enskilda platser i den vedeldade bastun med direkt tillgång till kallbad och vila i innergården.'}
                  </p>
                  <div className="card-price">{isEn ? '150 SEK per person' : '150 kr per person'}</div>
                  <div className="card-footer">
                    <button type="button" className="btn-outline" onClick={() => setDetailModalKey('bastu-gemensam')}>
                      {isEn ? 'Read more' : 'Läs mer'}
                    </button>
                    <Link to="/boka?cat=bastu&item=bastu-gemensam" className="btn-primary" style={{ textDecoration: 'none' }}>
                      {isEn ? 'Choose time → /boka?cat=bastu&item=bastu-gemensam' : 'Välj tid →'} 
                    </Link>
                  </div>

                </div>
              </article>

              <article className="card">
                <img src="/images/bastu-05.jpeg" alt="Private sauna" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Private sauna (Book entire)' : 'Privat bastu (Boka hela)'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {isEn ? 'Exclusive access to the sauna and cold plunge for your group (up to 12 guests). Ideal for friends or family.' : 'Hela bastun och kallbadet exklusivt för ert sällskap (upp till 12 personer). Perfekt för vängänget eller familjen.'}
                  </p>
                  <div className="card-price">{isEn ? '1,200 SEK per session' : '1 200 kr per pass'}</div>
                  <div className="card-footer">
                    <button type="button" className="btn-outline" onClick={() => setDetailModalKey('bastu-privat')}>
                      {isEn ? 'Read more' : 'Läs mer'}
                    </button>
                    <Link to="/boka?cat=bastu&item=bastu-privat" className="btn-primary" style={{ textDecoration: 'none' }}>
                      {isEn ? 'Choose time → /boka?cat=bastu&item=bastu-privat' : 'Välj tid →'}
                    </Link>
                  </div>

                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="karta">
          <ReindeerAntlerSketch style={{ top: '1470px', right: '10px' }} />
          <div className="container">
            <span className="section-eyebrow">{isEn ? 'Explore the farm' : 'Utforska gården'}</span>
            <h2 className="section-title">{isEn ? 'Discover Loimos Sauna Garden' : 'Upptäck Loimos Bastuträdgård'}</h2>
            <p className="section-lead">
              {isEn ? 'Hover or click on the locations on the map (or select below) to view photos, details, and book directly.' : 'Klicka på platserna på kartan (eller välj i listan under) för att se bilder, information och boka direkt.'}
            </p>

            <div className="map-grid">
              <div>
                <div className="illustrated-map-wrap">
                  {mapMode === 'skiss' ? (
                    <img src="/images/karta.jpeg" alt="Farm sketch" style={{ width: '100%', borderRadius: 10 }} />
                  ) : (
                    <svg viewBox="0 0 900 600" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
                      
                      {/* Bakgrund: gräs & skogsglänta */}
                      <rect width="900" height="600" fill="#E3ECDC" />

                      {/* Havet längs HELA vänsterkanten (från toppen till botten) */}
                      <path d="M0,0 L102,0 Q122,150 98,300 T112,600 L0,600 Z" fill="#6BA4B8" />
                      <path d="M0,0 L70,0 Q88,150 66,300 T78,600 L0,600 Z" fill="#4B869C" />

                      {/* Sandstranden uppe till vänster */}
                      <path d="M102,0 L345,0 Q365,145 335,285 L98,295 Z" fill="#F2E4C6" opacity="0.9" />

                      {/* Strandväg från botten ända upp till toppen */}
                      <path d="M108,585 Q100,300 108,15" fill="none" stroke="#C8B99E" strokeWidth="5.5" strokeLinecap="round" />
                      <text x="96" y="425" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5C4D36" transform="rotate(-90 96 425)">
                        Strandväg
                      </text>

                      {/* STIG 1: Mot servicehuset */}
                      <path d="M128,112 L128,26" fill="none" stroke="#8C5A3C" strokeWidth="3" strokeDasharray="3 5" strokeLinecap="round" />
                      <polygon points="128,16 122,28 134,28" fill="#8C5A3C" />
                      <rect x="136" y="16" width="110" height="20" rx="6" fill="#FFFFFF" stroke="#C8B99E" strokeWidth="1.2" />
                      <text x="191" y="29" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#5C4D36">
                        Mot servicehuset ↑
                      </text>

                      {/* STIG 2: Badstig mot Bastuträdgården (bredare box så texten får gott om plats) */}
                      <path d="M108,34 L655,34 Q685,34 702,66" fill="none" stroke="#134E4B" strokeWidth="2.8" strokeDasharray="8 5" strokeLinecap="round" />
                      <polygon points="706,75 696,66 708,62" fill="#134E4B" />
                      <rect x="392" y="22" width="236" height="22" rx="8" fill="#FFFFFF" stroke="#134E4B" strokeWidth="1.2" />
                      <text x="510" y="36" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#134E4B" letterSpacing="0.8">
                        BADSTIG MOT BASTUTRÄDGÅRDEN →
                      </text>

                      {/* Tydligt SUP-ställe */}
                      <g transform="translate(128, 128)">
                        <rect x="-4" y="-6" width="66" height="52" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke="#0F766E" strokeWidth="1.5" />
                        <ellipse cx="14" cy="20" rx="8" ry="20" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.5" />
                        <path d="M14,6 L14,34" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="29" y1="2" x2="29" y2="38" stroke="#8C5A3C" strokeWidth="3" strokeLinecap="round" />
                        <ellipse cx="29" cy="34" rx="3.5" ry="5" fill="#8C5A3C" />
                        <text x="47" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0B2538">SUP</text>
                      </g>

                      {/* Eldstad & Golf på sanden (utan dubblett-tältet!) */}
                      <g transform="translate(134, 212)">
                        <circle cx="12" cy="15" r="10" fill="#D5C7B2" />
                        <path d="M12,2 C16,8 18,12 12,18 C6,12 8,8 12,2 Z" fill="#E05A2B" />
                        <text x="12" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5C4D36">Eldstad</text>
                      </g>
                      <g transform="translate(292, 148)">
                        <line x1="6" y1="2" x2="6" y2="24" stroke="#0B2538" strokeWidth="2" />
                        <polygon points="6,2 20,7 6,12" fill="#C81E1E" />
                        <text x="12" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5C4D36">Golf</text>
                      </g>

                      {/* Båt till Stora Fjäderägg */}
                      <g transform="translate(34, 515)">
                        <path d="M4,14 L38,14 L32,23 L10,23 Z" fill="#FFFFFF" />
                        <polygon points="20,2 20,12 32,12" fill="#E05A2B" />
                        <text x="21" y="36" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">Båt Fjäderägg</text>
                      </g>

                      {/* Bäcken / Ån med bron */}
                      <path d="M900,382 Q690,378 525,368 T335,315 Q225,288 102,325" fill="none" stroke="#6BA4B8" strokeWidth="14" strokeLinecap="round" />
                      <rect x="462" y="346" width="28" height="34" rx="4" fill="#8C5A3C" stroke="#FFF8EE" strokeWidth="2" />

                      {/* Bastuträdgården & Tjärn */}
                      <rect x="705" y="14" width="168" height="24" rx="8" fill="#FFFFFF" stroke="#134E4B" strokeWidth="1.2" />
                      <text x="789" y="30" textAnchor="middle" fontSize="11" fontWeight="800" fill="#134E4B" letterSpacing="1.2">
                        BASTUTRÄDGÅRDEN
                      </text>
                      <ellipse cx="815" cy="202" rx="54" ry="25" fill="#7CB3C4" stroke="#4B869C" strokeWidth="1.8" />
                      <text x="815" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Tjärn</text>

                      {/* Skogsträdgården & skogsgolf */}
                      <g transform="translate(320, 355)">
                        <circle cx="10" cy="12" r="7" fill="#2D7A5E" />
                        <circle cx="22" cy="10" r="8" fill="#1F564B" />
                        <circle cx="16" cy="18" r="6" fill="#38A169" />
                        <text x="16" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#134E4B">Skogsträdgård</text>
                      </g>
                      <g transform="translate(250, 365)">
                        <line x1="6" y1="2" x2="6" y2="22" stroke="#0B2538" strokeWidth="2" />
                        <polygon points="6,2 18,6 6,10" fill="#C81E1E" />
                        <text x="10" y="33" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#134E4B">Golf</text>
                      </g>

                      {/* Eldstad bredvid Camping */}
                      <g transform="translate(258, 455)">
                        <path d="M10,2 C14,8 16,12 10,17 C4,12 6,8 10,2 Z" fill="#E05A2B" />
                        <text x="10" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#134E4B">Eldstad</text>
                      </g>

                      {/* Parkering */}
                      <g transform="translate(455, 455)">
                        <rect x="0" y="0" width="28" height="28" rx="6" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
                        <text x="14" y="19" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">P</text>
                        <text x="14" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B2538">Parkering</text>
                      </g>

                      {/* Väg nere i botten & fyr */}
                      <path d="M135,555 L825,555" stroke="#C8B99E" strokeWidth="10" strokeLinecap="round" />
                      <text x="315" y="542" textAnchor="middle" fontSize="11" fontWeight="800" fill="#3E5866">
                        &larr; HAMNEN + FÄRJA 500 M
                      </text>
                      <text x="665" y="542" textAnchor="middle" fontSize="11" fontWeight="800" fill="#3E5866">
                        MOT BERGUDDENS FYR &rarr;
                      </text>
                      <g transform="translate(808, 514)">
                        <polygon points="8,0 14,0 17,36 5,36" fill="#FFFFFF" stroke="#0B2538" strokeWidth="1.5" />
                        <rect x="7" y="10" width="8" height="6" fill="#C81E1E" />
                        <circle cx="11" cy="3" r="3" fill="#F59E0B" />
                      </g>

                      {/* Granar */}
                      <g fill="#1F564B">
                        <polygon points="155,412 167,375 179,412" />
                        <polygon points="295,445 308,405 321,445" />
                        <polygon points="365,485 378,445 391,485" />
                        <polygon points="295,505 307,470 319,505" />
                        <polygon points="335,78 347,42 359,78" />
                        <polygon points="655,75 667,38 679,75" />
                        <polygon points="850,95 863,58 876,95" />
                      </g>

                                           {/* Klickbara & hovringsbara platser (större hus & tydlig mobiltext!) */}
                      {FARM_SPOTS.map((spot) => {
                        const isActive = activeSpot.id === spot.id;
                        return (
                          <g
                            key={spot.id}
                            className={`map-hotspot ${isActive ? 'active' : ''}`}
                            onMouseEnter={() => setActiveSpotId(spot.id)}
                            onClick={() => setActiveSpotId(spot.id)}
                          >
                            {spot.isHouse ? (
                              <>
                                {/* Större husstomme */}
                                <rect
                                  x={spot.x - 54}
                                  y={spot.y - 34}
                                  width="108"
                                  height="52"
                                  rx="11"
                                  fill={isActive ? '#0F766E' : '#8C3B2B'}
                                  stroke="#FFF8EE"
                                  strokeWidth="3.2"
                                />
                                {/* Större tak */}
                                <polygon
                                  points={`${spot.x - 60},${spot.y - 31} ${spot.x},${spot.y - 60} ${spot.x + 60},${spot.y - 31}`}
                                  fill="#0B2538"
                                />
                              </>
                            ) : spot.spotIcon === 'beach' ? (
                              <>
                                <circle cx={spot.x} cy={spot.y - 10} r="31" fill={isActive ? '#0F766E' : '#38BDF8'} stroke="#FFF8EE" strokeWidth="3.2" />
                                <path d={`M${spot.x - 16},${spot.y - 13} Q${spot.x - 8},${spot.y - 21} ${spot.x},${spot.y - 13} T${spot.x + 16},${spot.y - 13}`} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                                <path d={`M${spot.x - 16},${spot.y - 3} Q${spot.x - 8},${spot.y - 11} ${spot.x},${spot.y - 3} T${spot.x + 16},${spot.y - 3}`} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                              </>
                            ) : (
                              <>
                                <circle cx={spot.x} cy={spot.y - 10} r="31" fill={isActive ? '#0F766E' : '#C85A28'} stroke="#FFF8EE" strokeWidth="3.2" />
                                <polygon points={`${spot.x},${spot.y - 28} ${spot.x - 18},${spot.y + 3} ${spot.x + 18},${spot.y + 3}`} fill="#FFFFFF" />
                                <polygon points={`${spot.x},${spot.y - 16} ${spot.x - 7},${spot.y + 3} ${spot.x + 7},${spot.y + 3}`} fill="#0B2538" />
                              </>
                            )}

                            {spot.id === 'stranden' ? (
                              <>
                                <rect x={spot.x - 58} y={spot.y + 24} width="116" height="40" rx="14" fill={isActive ? '#0B2538' : '#FFFFFF'} stroke="#0B2538" strokeWidth="1.5" />
                                <text x={spot.x} y={spot.y + 41} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={isActive ? '#FFFFFF' : '#0B2538'}>
                                  <tspan x={spot.x} dy="0">{isEn ? 'Beach' : 'Stranden'}</tspan>
                                  <tspan x={spot.x} dy="15">{isEn ? '& Sea' : '& Havet'}</tspan>
                                </text>
                              </>
                            ) : (
                              <>
                                <rect
                                  x={spot.x - (spot.id === 'talt-sanden' ? 78 : 66)}
                                  y={spot.y + 24}
                                  width={spot.id === 'talt-sanden' ? 156 : 132}
                                  height="28"
                                  rx="14"
                                  fill={isActive ? '#0B2538' : '#FFFFFF'}
                                  stroke="#0B2538"
                                  strokeWidth="1.5"
                                />
                                <text x={spot.x} y={spot.y + 42} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={isActive ? '#FFFFFF' : '#0B2538'}>
                                  {spot.label[lang]}
                                </text>
                              </>
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  )}
                </div>

                <div className="map-spot-pills">
                  {FARM_SPOTS.map((spot) => (
                    <button key={spot.id} type="button" className={`spot-pill ${activeSpot.id === spot.id ? 'active' : ''}`} onMouseEnter={() => setActiveSpotId(spot.id)} onClick={() => setActiveSpotId(spot.id)}>
                      {spot.label[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <article className="spot-detail-card">
                <img src={activeSpot.img} alt={activeSpot.title[lang]} />
                <div className="spot-detail-body">
                  <span className="section-eyebrow">{isEn ? 'Selected spot' : 'Vald plats på gården'}</span>
                  <h3>{activeSpot.title[lang]}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>{activeSpot.desc[lang]}</p>
                  <div className="spot-meta-tag">{activeSpot.meta[lang]}</div>
                 <Link to={activeSpot.bookLink || '/boka'} className="btn-primary" style={{ width: '100%', textDecoration: 'none' }}>
                  {isEn ? `Book ${activeSpot.label.en.toLowerCase()} →` : `Boka ${activeSpot.label.sv.toLowerCase()} →`}
                 </Link>

                </div>
              </article>
            </div>
          </div>
        </section>

       {/* OMDÖMEN FRÅN GÄSTER */}
        <section className="section section-alt">
          <div className="container">
            {(() => {
              const totalPages = Math.max(1, Math.ceil(reviewsList.length / 3));
              const currentPage = reviewIdx % totalPages;
              const visibleReviews = reviewsList.slice(currentPage * 3, currentPage * 3 + 3);

              return (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
                    <div>
                      <span className="section-eyebrow">{isEn ? 'Guest reviews' : 'Omdömen från gäster'}</span>
                      <h2 className="section-title" style={{ marginBottom: 0 }}>
                        {isEn ? 'Voices from Holmön' : 'Röster från Holmön'}
                      </h2>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: '0.45rem 0.9rem' }}
                        onClick={() => setReviewIdx((currentPage - 1 + totalPages) % totalPages)}
                        aria-label={isEn ? 'Previous page' : 'Föregående blad'}
                      >
                        &larr;
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        {Array.from({ length: totalPages }).map((_, pageIndex) => (
                          <button
                            key={pageIndex}
                            type="button"
                            onClick={() => setReviewIdx(pageIndex)}
                            aria-label={isEn ? `Page ${pageIndex + 1}` : `Blad ${pageIndex + 1}`}
                            style={{
                              width: pageIndex === currentPage ? 22 : 9,
                              height: 9,
                              borderRadius: 99,
                              border: 'none',
                              padding: 0,
                              background: pageIndex === currentPage ? 'var(--forest)' : '#CBD5E1',
                              cursor: 'pointer',
                              transition: 'all 0.25s ease'
                            }}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: '0.45rem 0.9rem' }}
                        onClick={() => setReviewIdx((currentPage + 1) % totalPages)}
                        aria-label={isEn ? 'Next page' : 'Nästa blad'}
                      >
                        &rarr;
                      </button>
                    </div>
                  </div>

                  <div className="reviews-grid-stage">
                    {visibleReviews.map((rev, idx) => (
                      <article key={`${rev.name}-${idx}`} className="card review-card-box">
                        <div>
                          <div style={{ color: '#D97706', fontSize: '1.1rem', letterSpacing: '0.12em', marginBottom: '0.75rem' }}>
                            {'★'.repeat(rev.stars || 5)}{'☆'.repeat(5 - (rev.stars || 5))}
                          </div>
                          <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: 'var(--text-dark)', marginBottom: '1.25rem' }}>
                            {rev.text[lang]}
                          </p>
                        </div>
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.85rem' }}>
                          <strong style={{ display: 'block', color: 'var(--forest)', fontSize: '0.94rem' }}>
                            {rev.name}, {rev.city}
                          </strong>
                          <span style={{ fontSize: '0.82rem', color: 'var(--copper)', fontWeight: 600 }}>
                            {rev.activity}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              );
            })()}

            <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
              <button type="button" className="btn-outline" onClick={() => setShowReviewModal(true)}>
                {isEn ? 'Share your experience – write a review' : 'Dela din upplevelse – skriv ett omdöme'}
              </button>
            </div>
          </div>
        </section>

       {/* POP-UP MODAL FÖR ATT LÄGGA TILL NYTT OMDÖME */}
        {showReviewModal && (
          <div
            className="event-modal-backdrop"
            style={{ zIndex: 400 }}
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? 'Write a review' : 'Skriv ett omdöme'}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeReviewModal();
            }}
          >
            <div className="event-modal-box" style={{ maxWidth: 520 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem' }}>
                <div>
                  <span className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>
                    Loimos Bastuträdgård &bull; Holmön
                  </span>
                  <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.6rem', margin: 0 }}>
                    {isEn ? 'Share your experience' : 'Dela din upplevelse'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeReviewModal}
                  style={{ background: 'var(--bg-sand)', border: '1px solid var(--border)', width: 34, height: 34, borderRadius: '50%', fontSize: '1.25rem', cursor: 'pointer' }}
                  aria-label={isEn ? 'Close' : 'Stäng'}
                >
                  &times;
                </button>
              </div>

              <div className="form-grid-2">
                <div className="form-row">
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Your name *' : 'Ditt namn *'}</div>
                  <input type="text" placeholder={isEn ? 'First and last name' : 'För- och efternamn'} value={revName} onChange={(e) => setRevName(e.target.value)} />
                </div>
                <div className="form-row">
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'City *' : 'Stad *'}</div>
                  <input type="text" placeholder={isEn ? 'Your city or town' : 'Din hemort eller stad'} value={revCity} onChange={(e) => setRevCity(e.target.value)} />
                </div>
              </div>

              <div className="form-row">
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'What did you experience at Loimos? *' : 'Vad upplevde du på Loimos? *'}</div>
                <select value={revActivity} onChange={(e) => setRevActivity(e.target.value)}>
                  <option value="" disabled>{isEn ? 'Select your experience...' : 'Välj upplevelse...'}</option>
                  <option value="Bastu & kallbad">{isEn ? 'Sauna & cold plunge' : 'Bastu & kallbad'}</option>
                  <option value="Reset – 24 timmars återhämtning">{isEn ? 'Reset – 24h recovery' : 'Reset – 24 timmars återhämtning'}</option>
                  <option value="Söt Tand – smakvandring & cykeltur">{isEn ? 'Sweet Tooth – tasting & bike tour' : 'Söt Tand – smakvandring & cykeltur'}</option>
                  <option value="Romantisk getaway">{isEn ? 'Romantic getaway' : 'Romantisk getaway'}</option>
                  <option value="Kalaset mitt på dan">{isEn ? 'Midday celebration' : 'Kalaset mitt på dan'}</option>
                  <option value="Camping & tältplats">{isEn ? 'Camping & tent pitch' : 'Camping & tent pitch'}</option>
                  <option value="Boende i Gårdshuset">{isEn ? 'Stay at the Farmhouse' : 'Boende i Gårdshuset'}</option>
                  <option value="Event på Loimos">{isEn ? 'Event at Loimos' : 'Event på Loimos'}</option>
                </select>
              </div>

              <div className="form-row">
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Rating *' : 'Betyg (antal stjärnor) *'}</div>
                <div className="star-picker-row">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`star-picker-btn ${num <= revStars ? 'filled' : ''}`}
                      onClick={() => setRevStars(num)}
                      aria-label={`${num} stjärnor`}
                    >
                      ★
                    </button>
                  ))}
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginLeft: '0.35rem', fontWeight: 600 }}>
                    {revStars > 0 ? `${revStars} / 5` : (isEn ? 'Select rating' : 'Välj betyg')}
                  </span>
                </div>
              </div>

              <div className="form-row">
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>{isEn ? 'Your review *' : 'Ditt omdöme *'}</div>
                <textarea rows="3" placeholder={isEn ? 'Tell future guests about your visit...' : 'Berätta gärna om ditt besök på Holmön...'} value={revText} onChange={(e) => setRevText(e.target.value)} />
              </div>

              <div
                onClick={() => setRevConsent(!revConsent)}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', cursor: 'pointer', lineHeight: 1.45 }}
              >
                <input type="checkbox" checked={revConsent} onChange={(e) => setRevConsent(e.target.checked)} style={{ marginTop: '0.2rem', width: 'auto' }} />
                <span>
                  {isEn
                    ? 'I confirm that this review reflects my own visit and approve that my name, city, and review are published on Loimos.se.'
                    : 'Jag intygar att omdömet bygger på mitt eget besök och godkänner att mitt namn, min stad och mitt omdöme publiceras på Loimos.se.'}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ flex: 2, padding: '0.85rem', opacity: revName.trim() && revCity.trim() && revActivity && revStars > 0 && revText.trim() && revConsent ? 1 : 0.55 }}
                  onClick={handleAddReview}
                >
                  {isEn ? 'Add review ✓' : 'Lägg till omdöme ✓'}
                </button>
                <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={closeReviewModal}>
                  {isEn ? 'Cancel' : 'Avbryt'}
                </button>
              </div>
            </div>
          </div>
        )}

         <section className="section section-alt section-with-decor" id="paket">           <div className="container">
            <CloudberrySketch style={{ top: '36px', left: '-138px', transform: 'rotate(12deg)' }} />
            <PineBranchSketch style={{ bottom: '16px', right: '-170px' }} />
            <span className="section-eyebrow">{isEn ? 'Experience packages' : 'Upplevelsepaket'}</span>
            <h2 className="section-title">{isEn ? 'Curated packages on Holmön' : 'Färdiga paket på Holmön'}</h2>
            <p className="section-lead">
              {isEn ? 'Choose between recovery, tasting walks, a romantic getaway, or a full day with friends.' : 'Välj mellan återhämtning, smakvandring, romantisk getaway eller en heldag med vännerna.'}
            </p>
            <div className="cards-2">
              {PACKAGES.map((pkg, idx) => {
                const pkgKeys = ['paket-reset', 'paket-sot-tand', 'paket-romantisk', 'paket-kalaset'];
                const currentKey = pkgKeys[idx] || 'paket-reset';
                return (
                  <article key={pkg.title.sv} className="card">
                    <img src={pkg.img} alt={pkg.title[lang]} className="card-img" />
                    <div className="card-body">
                      <h3>{pkg.title[lang]}</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{pkg.desc[lang]}</p>
                      <div className="card-price">{pkg.price[lang]}</div>
                      <div className="card-footer">
                        <button type="button" className="btn-outline" onClick={() => setDetailModalKey(currentKey)}>
                          {isEn ? 'Read more' : 'Läs mer'}
                        </button>
                        <Link to={`/boka?cat=paket&item=sot-tand${currentKey}`} className="btn-primary" style={{ textDecoration: 'none' }}>
                          {isEn ? 'View & book' : 'Se paketet & boka'}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-with-decor" id="idag">
          <PineBranchSketch style={{ top: '24px', left: '-30px', transform: 'scaleX(-1)' }} />
          <LingonberrySketch style={{ bottom: '20px', right: '1px' }} />
          <div className="container">
            <span className="section-eyebrow">{isEn ? 'Camping, Stay & Venues' : 'Camping, Boende & Lokaler'}</span>
            <h2 className="section-title">{isEn ? 'Available at the farm today' : 'Loimos – en plats med oförglömliga upplevelser'}</h2>
            <p className="section-lead">
              {isEn ? 'Pitch a tent by the beach, rent the yoga & dance studio, the barn, or the apartment.' : 'Tälta nära stranden, hyr yoga- och dansstudion, logen eller lägenheten.'}
            </p>
            <div className="cards-3">
              <article className="card">
                <img src="/images/camping-talt.jpeg" alt="Camping" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Camping & Tent Pitch' : 'Camping & Tältplats'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                   {isEn? 'Pitch your tent in the forest glade or near the beach with access to service facilities, showers, and open sauna evenings.': 'Tälta i skogsgläntan eller nära stranden med tillgång till servicehus, dusch och bastuträdgårdens öppna kvällar.'}

                  </p>
                  <div className="card-price">{isEn ? '150 SEK per person / night' : '150 kr per person och dygn'}</div>
                  <div className="card-footer">
                    <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-camping')}>
                      {isEn ? 'Read more' : 'Läs mer'}
                    </button>
                    <Link to="/boka?cat=stranden&item=camping-strand" className="btn-primary" style={{ textDecoration: 'none' }}>
                      {isEn ? 'Choose dates /boka?cat=stranden&item=talt-sanden' : 'Välj datum'}
                    </Link>
                  </div>
                </div>
              </article>

              <article className="card">
                <img src="/images/yoga-dansstudio.jpeg" alt="Yoga studio" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Yoga & Dance Studio' : 'Yoga- och dansstudio'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {isEn ? 'Up to 25 people, with wood stove and windows facing the sea. Firewood and heating extra.' : 'Upp till 25 personer, med braskamin och fönster mot havet. Ved och uppvärmning tillkommer.'}
                  </p>
                  <div className="card-price">{isEn ? '350 SEK/hr • 1,200 SEK/day' : '350 kr/tim • 1 200 kr/heldag'}</div>
                    <div className="card-footer">
                      <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-studio')}>
                        {isEn ? 'Read more' : 'Läs mer'}
                      </button>
                      <Link to="/boka?cat=lokaler&item=lokal-studio" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Book studio /boka?cat=lokaler&item=yogastudio' : 'Boka studio'}
                       </Link>
                    </div>  
                  </div>
              </article>

              <article className="card">
                <img src="/images/logen-dansbana.jpeg" alt="Barn" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'The Barn & Dance Floor' : 'Loge & Dansbana'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {isEn ? 'Bar, stage, projector, and open floor for approx. 40 guests. Sleeping loft for 24h bookings.' : 'Bar, scen, projektor och öppen golvyta för ca 40 personer. Övervåning med sovplatser vid dygnsbokning.'}
                  </p>
                  <div className="card-price">{isEn ? '450 SEK/hr • 1,500 SEK/day • 2,500 SEK/24h' : '450 kr/tim • 1 500 kr/heldag • 2 500 kr/dygn'}</div>
                    <div className="card-footer">
                      <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-loge')}>
                        {isEn ? 'Read more' : 'Läs mer'}
                      </button>
                      <Link to="/boka?cat=lokaler&item=lokal-loge" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Book the barn /boka?cat=lokaler&item=logen' : 'Boka logen'}
                      </Link>
                    </div>
                  </div>
              </article>

              <article className="card">
                <img src="/images/restaurang-kok.jpeg" alt="Kitchen" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Restaurant Kitchen & Terrace' : 'Restaurangkök & terrass'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {isEn ? 'Fully equipped kitchen including electricity. The terrace holds 50 guests and is included with studio/kitchen rental.' : 'Fullt utrustat kök inklusive el. Terrassen rymmer cirka 50 personer och ingår vid hyra av studio eller kök.'}
                  </p>
                  <div className="card-price">{isEn ? '450 SEK/hr • 1,500 SEK/24h' : '450 kr/tim • 1 500 kr/dygn'}</div>
                    <div className="card-footer">
                      <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-kok')}>
                        {isEn ? 'Read more' : 'Läs mer'}
                      </button>
                      <Link to="/boka?cat=lokaler" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Book kitchen /boka?cat=lokaler&item=utekok' : 'Boka kök'}
                      </Link>
                    </div>
                </div>
              </article>

              <article className="card">
                <img src="/images/boende-lagenhet.jpeg" alt="Apartment" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Accommodation – Apartment' : 'Boende – Lägenhet (3 rok)'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {isEn ? 'Two bedrooms, 6 beds, shower, WC, and kitchenette. More rooms via Bergudden Lighthouse & Prästgården.' : 'Två sovrum, sex bäddar, dusch, toalett och kokvrå. Fler rum finns via Berguddens fyr och Prästgården.'}
                  </p>
                  <div className="card-price">{isEn ? '2,250 SEK entire • 750 SEK/room' : '2 250 kr hela lägenheten • 750 kr rum (2 bäddar)'}</div>
                    <div className="card-footer">
                      <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-lagenhet')}>
                        {isEn ? 'Read more' : 'Läs mer'}
                      </button>
                      <Link to="/boka?cat=gardshuset" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Book farmhouse / stay /boka?cat=lokaler&item=gardshuset' : 'Boka gårdshuset / boende'}
                      </Link>
                    </div>
                </div>
              </article>

              <article className="card">
                <img src="/images/aktiviteter-on-havet.jpeg" alt="Activities" className="card-img" />
                <div className="card-body">
                  <h3>{isEn ? 'Island & Sea Activities' : 'Aktiviteter på ön & havet'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {isEn ? 'Rent bikes with a picnic basket, kayaks, SUP boards, or challenge friends in pétanque and beach volleyball.' : 'Hyr cyklar med picknickkorg, kajak, SUP eller utmana vännerna i boule och beachvolleyboll.'}
                  </p>
                  <div className="card-price">{isEn ? 'From 200 SEK / activity' : 'Från 200 kr / aktivitet'}</div>
                    <div className="card-footer">
                      <button type="button" className="btn-outline" onClick={() => setDetailModalKey('gard-aktiviteter')}>
                        {isEn ? 'Read more' : 'Läs mer'}
                      </button>
                      <Link to="/boka?cat=stranden" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        {isEn ? 'Book activity' : 'Boka aktivitet'}
                      </Link>
                    </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-alt section-with-decor" id="event">          
          <ReindeerAntlerSketch style={{ top: '-42px', left: '-4px' }} />
          <AuroraMountainSketch style={{ bottom: '-22px', right: '-18px' }} />
          <div className="container">
            <div className="cards-2">
              <div>
                <span className="section-eyebrow">{isEn ? 'Open to locals & visitors' : 'Öppet för öbor & besökare'}</span>
                <h2 className="section-title">{isEn ? 'Event Calendar' : 'Eventkalender'}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  {isEn ? 'Upcoming open culture and food evenings at the farm.' : 'De närmaste öppna kultur- och matkvällarna på gården.'}
                </p>
                {visibleEvents.map((ev) => (
                  <div key={ev.id} className="card" style={{ padding: '1.15rem 1.35rem', marginBottom: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <strong style={{ color: 'var(--forest)', fontSize: '1.05rem' }}>{typeof ev.title === 'object' ? ev.title[lang] : ev.title}</strong>
                      <span className="badge-pill">{ev.date} &bull; {ev.time}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.35rem' }}>{typeof ev.info === 'object' ? ev.info[lang] : ev.info}</p>
                  </div>
                ))}
                <Link to="/event" className="btn-outline" style={{ textDecoration: 'none' }}>
                  {isEn ? 'Show all events →' : 'Visa alla event →'}
                </Link>

              </div>

              <div>
                <span className="section-eyebrow">{isEn ? 'Getting to Holmön' : 'Hitta till Holmön'}</span>
                <h2 className="section-title">{isEn ? 'Free ferry from Norrfjärden' : 'Avgiftsfri färja från Norrfjärden'}</h2>
                <div className="card">
                  <img src="/images/karta-02.jpeg" alt="Ferry to Holmön" className="card-img" />
                  <div className="card-body">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '0.85rem' }}>
                      {isEn
                        ? 'Drive north from Umeå to the ferry terminal in Norrfjärden and take the free car ferry across Kvarken (approx. 45 min).'
                        : 'Åk norrut från Umeå till färjeläget i Norrfjärden och ta den avgiftsfria vägfärjan över Kvarken (ca 45 min).'}
                    </p>
                    <a href="https://trafikverket.se" target="_blank" rel="noreferrer" className="btn-outline" style={{ width: '100%' }}>
                      {isEn ? 'View ferry timetable at Trafikverket →' : 'Se färjetider hos Trafikverket →'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
        
      <DetailModal itemKey={detailModalKey} onClose={() => setDetailModalKey(null)} />
      <Footer onOpenBooking={onOpenBooking} />
    
      <FerryDrawer />
    </>
  );
}
