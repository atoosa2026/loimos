import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from './LanguageContext';

export const DETAIL_ITEMS = {
  'bastu-gemensam': {
    location: { sv: 'Bastuträdgården • Holmön', en: 'Sauna Garden • Holmön' },
    title: { sv: 'Gemensam bastu & kallbad (Drop-in)', en: 'Shared Sauna & Cold Plunge (Drop-in)' },
    meta: { sv: '2–2,5 tim • Delat, max 8 personer • 150 kr/pers', en: '2–2.5 hrs • Shared, max 8 guests • 150 SEK/pp' },
    images: ['/images/gemensam-bastu-info-01.jpeg', '/images/gemensam-bastu-info-02.jpeg', '/images/gemensam-bastu-info-03.jpeg', '/images/gemensam-bastu-info-04.jpeg'],
    intro: {
      sv: 'Boka en egen plats i vår vedeldade bastu och dela värmen med både öbor och besökare. Bastun värms upp inför passet och kring innergården finns eldplats, vila i lä och direkt tillgång till kallbad i Kvarkens hav.',
      en: 'Reserve your spot in our wood-fired sauna and share the warmth with islanders and visitors alike. Heated ahead of your session with direct access to cold sea plunges in Kvarken.'
    },
    aboutTitle: { sv: 'Om Bastuträdgården', en: 'About the Sauna Garden' },
    aboutSub: { sv: 'Vedeldad bastu, rökbastu & havsdopp', en: 'Wood-fired sauna, smoke sauna & sea plunge' },
    facts: [
      { icon: '🔥', text: { sv: 'Uppvärmd till ca 80–85°C inför ditt pass', en: 'Heated to approx. 80–85°C before your session' } },
      { icon: '🧖', text: { sv: 'Ta med två handdukar och badkläder', en: 'Bring two towels and swimwear' } },
      { icon: '❄️', text: { sv: 'Kallbad i havet & isvak vintertid', en: 'Cold sea plunge & ice hole in winter' } },
      { icon: '🚿', text: { sv: 'Omklädningsrum, toalett & dusch i servicehus', en: 'Changing room, WC & shower in service house' } }
    ],
    bookLink: '/boka?cat=bastu&item=bastu-gemensam',
    bookLabel: { sv: 'Boka gemensam bastu →', en: 'Book shared sauna →' },
    bringText: {
      sv: 'Ta med två handdukar (en att sitta på i bastun och en att torka dig med), badkläder samt badskor eller varma tofflor för promenaden mellan bastun och kallbadet. Vi rekommenderar även en vattenflaska och en varm tröja eller morgonrock för vila vid eldstaden.',
      en: 'Bring two towels (one to sit on in the sauna and one to dry off with), swimwear, and slippers or water shoes for walking between the sauna and the cold plunge. We also recommend a water bottle and a warm sweater or bathrobe for relaxing by the fire pit.'}  
    },
  'bastu-privat': {
    location: { sv: 'Bastuträdgården • Holmön', en: 'Sauna Garden • Holmön' },
    title: { sv: 'Privat bastu (Hela bastun)', en: 'Private Sauna (Entire Sauna)' },
    meta: { sv: '2,5 tim • Privat sällskap, max 8 pers • 1 200 kr', en: '2.5 hrs • Private group, max 8 guests • 1,200 SEK' },
    images: ['/images/privat-bastu-info-01.jpeg', '/images/privat-bastu-info-02.jpeg', '/images/privat-bastu-info-03.jpeg', '/images/privat-bastu-info-04.jpeg'],
    intro: {
      sv: 'Abonnera hela den vedeldade bastun och kallbadet helt för ert eget sällskap. Perfekt för kompisgänget, familjen eller en romantisk kväll vid havet med egen eldstad i innergården.',
      en: 'Book the entire wood-fired sauna and cold plunge exclusively for your group. Ideal for friends, family, or a romantic evening by the sea.'
    },
    aboutTitle: { sv: 'Om Privat bastubokning', en: 'About Private Sauna' },
    aboutSub: { sv: 'Exklusiv tillgång till bastu & kallbad', en: 'Exclusive access to sauna & cold plunge' },
    facts: [
      { icon: '🔑', text: { sv: 'Hela bastun privat för upp till 8 personer', en: 'Entire sauna privately for up to 8 guests' } },
      { icon: '🪵', text: { sv: 'Ved och upptändning ingår vid ankomst', en: 'Firewood and pre-heating included upon arrival' } },
      { icon: '🌊', text: { sv: 'Egen tillgång till brygga, kallbad & innergård', en: 'Direct access to jetty, cold plunge & courtyard' } },
      { icon: '🧺', text: { sv: 'Möjlighet att beställa till dryck & snacks', en: 'Option to pre-order drinks & local snacks' } }
    ],
    bookLink: '/boka?cat=bastu&item=bastu-privat',
    bookLabel: { sv: 'Boka privat bastu →', en: 'Book private sauna →' },
    bringText: {
      sv: 'Ta med två handdukar per person (en att sitta på i bastun och en att torka er med), badkläder samt badskor eller tofflor för promenaden ner till bryggan och kallbadet. Eftersom ni har bastun och innergården helt för er själva får ni även gärna ta med egen kall dryck, vattenflaska och en varm tröja eller morgonrock till kvällen vid eldstaden.',
      en: 'Bring two towels per person (one to sit on in the sauna and one to dry off with), swimwear, and slippers or water shoes for walking down to the jetty and cold plunge. Since you have the sauna and courtyard exclusively to yourselves, feel free to bring your own cold drinks, a water bottle, and a warm sweater or bathrobe for the evening by the fire pit.'}  
    },
  'paket-reset': {
    location: { sv: 'Loimos & Prästgården • Holmön', en: 'Loimos & Prästgården • Holmön' },
    title: { sv: 'Reset – 24 timmars återhämtning', en: 'Reset – 24-Hour Recovery' },
    meta: { sv: '24 timmar • Helhetsupplevelse • 2 400 kr/pers', en: '24 hours • All-inclusive • 2,400 SEK/pp' },
    images: ['/images/reset-info-01.jpeg', '/images/reset-info-02.jpeg', '/images/reset-info-03.jpeg'],
    intro: {
      sv: 'Ett dygn för total nedvarvning på Holmön. Vi kombinerar boende på historiska Prästgården med somatics i studion, vedeldad bastu, kallbad, skärgårdspicknick, middag och cykel.',
      en: '24 hours of complete unwinding on Holmön. Combining a stay at historic Prästgården with somatics, wood-fired sauna, cold plunge, picnic, dinner, and bike.'
    },
    aboutTitle: { sv: 'Detta ingår i Reset', en: 'Included in Reset' },
    aboutSub: { sv: 'Allt ordnat för 24 timmars vila', en: 'Everything arranged for 24h rest' },
    facts: [
      { icon: '🛏️', text: { sv: 'Övernattning på Prästgården inkl. frukost', en: 'Overnight stay at Prästgården incl. breakfast' } },
      { icon: '🧘', text: { sv: 'Somatics & rörelse i yogastudion med havsutsikt', en: 'Somatics & movement in the sea-view studio' } },
      { icon: '🔥', text: { sv: 'Bastuträdgård, kallbad & middag på gården', en: 'Sauna garden, cold plunge & farm dinner' } },
      { icon: '🚲', text: { sv: 'Lånecykel & picknickkorg för att utforska ön', en: 'Loaner bike & picnic basket to explore the island' } }
    ],
    bookLink: '/boka?cat=paket&item=paket-reset',
    bookLabel: { sv: 'Boka Reset-paketet →', en: 'Book Reset package →' },
    bringText: {
      sv: 'Eftersom boende med bäddade sängar på Prästgården ingår behöver du inga egna sängkläder. Ta med bekväma mjuka kläder för somatics, badkläder och badskor/tofflor för bastu och havsbad samt oömma ytterkläder för cykeltur och skärgårdspicknick.',
      en: 'Since accommodation with made beds at Prästgården is included, you do not need your own bedding. Bring comfortable soft clothes for somatics, swimwear and slippers for the sauna and sea plunge, plus weather-appropriate outerwear for cycling and the island picnic.'
    }
  },
  'paket-sot-tand': {
    location: { sv: 'Holmön runt • Loimos', en: 'Around Holmön • Loimos' },
    title: { sv: 'Söt Tand – smakvandring & cykeltur', en: 'Sweet Tooth – Tasting Walk & Bike Tour' },
    meta: { sv: 'Heldag • Mat & natur • 580 kr/pers', en: 'Full day • Food & nature • 580 SEK/pp' },
    images: ['/images/reset-sot-tand-01.jpeg', '/images/reset-sot-tand-02.jpeg', '/images/reset-sot-tand-03.jpeg'],
    intro: {
      sv: 'Upptäck Holmöns smaker på cykel! Ni besöker öns mathantverkare för tre utvalda smakstopp med hemrökt sik och lokala delikatesser och avslutar med middag över öppen eld.',
      en: 'Discover the flavors of Holmön by bike! Visit local artisans for three tasting stops with home-smoked whitefish and finish with an open-fire dinner.'
    },
    aboutTitle: { sv: 'Om smakvandringen', en: 'About the Tasting Tour' },
    aboutSub: { sv: 'Lokalt mathantverk från hav och skog', en: 'Local culinary craft from sea and forest' },
    facts: [
      { icon: '🐟', text: { sv: 'Hemrökt sik & tre lokala smakstopp på ön', en: 'Smoked whitefish & three tasting stops' } },
      { icon: '🚲', text: { sv: 'Cykel och karta över smultronställen ingår', en: 'Bike and curated island map included' } },
      { icon: '🔥', text: { sv: 'Middag tillagad över öppen eld på Loimos', en: 'Dinner cooked over an open fire at Loimos' } },
      { icon: '🌿', text: { sv: 'Råvaror från Holmöns fiskare, bär & örter', en: 'Ingredients from Holmön’s fishers, berries & herbs' } }
    ],
     bookLink: '/boka?cat=paket&item=paket-sot-tand',
     bookLabel: { sv: 'Boka Söt Tand →', en: 'Book Sweet Tooth →' },
     bringText: {
      sv: 'Eftersom dagen bjuder på cykeltur, smakstopp runt ön och middag över öppen eld rekommenderar vi bekväma skor, vindtäta och oömma ytterkläder efter väder, en liten ryggsäck för vattenflaska samt en extra varm tröja till kvällen vid elden.',
      en: 'Since the day includes cycling, tasting stops around the island, and dinner over an open fire, we recommend comfortable shoes, windproof outerwear suited to the weather, a small backpack for a water bottle, and an extra warm sweater for the evening by the fire.'
    }
  },
  'paket-romantisk': {
    location: { sv: 'Loimos Bastuträdgård • Holmön', en: 'Loimos Sauna Garden • Holmön' },
    title: { sv: 'Romantisk getaway (för två)', en: 'Romantic Getaway (for two)' },
    meta: { sv: 'Övernattning • För 2 personer • 4 250 kr', en: 'Overnight • For 2 guests • 4,250 SEK' },
    images: ['/images/romantisk-getaway-info-01.jpeg', '/images/romantisk-getaway-info-02.jpeg', '/images/romantisk-getaway-info-03.jpeg'],
    intro: {
      sv: 'Lämna vardagen på fastlandet och njut av egen tid tillsammans. Ni får enskild bastu och kallbad, mysig övernattning, cyklar, bubbel med chark och trerätters middag.',
      en: 'Leave everyday life behind on the mainland and enjoy private time together with exclusive sauna, cozy overnight stay, bikes, bubbly, and a 3-course dinner.'
    },
    aboutTitle: { sv: 'Ingår för er två', en: 'Included for two' },
    aboutSub: { sv: 'En komplett weekend i skärgården', en: 'A complete archipelago weekend' },
    facts: [
      { icon: '🥂', text: { sv: 'Bubbel och charkbricka med lokala delikatesser', en: 'Bubbly and charcuterie with local delicacies' } },
      { icon: '🔥', text: { sv: 'Enskild bastu och kallbad i kvällssolen', en: 'Private sauna and cold sea plunge' } },
      { icon: '🍽️', text: { sv: 'Middag på gården & frukost morgonen därpå', en: 'Farm dinner & breakfast the next morning' } },
      { icon: '🚲', text: { sv: 'Två cyklar för utflykt till Berguddens fyr', en: 'Two bikes for a ride to Bergudden Lighthouse' } }
    ],
    bookLink: '/boka?cat=paket&item=paket-romantisk',
    bookLabel: { sv: 'Boka Romantisk getaway →', en: 'Book Romantic Getaway →' },
    bringText: {
      sv: 'Eftersom bekväm övernattning och bäddade sängar ingår behöver ni inga egna sängkläder. Ta med badkläder och mjuka tofflor för er privata bastu och kvällsdopp i havet, ombyte till middagen samt sköna skor och vindtäta ytterkläder inför cykelturen till Berguddens fyr.',
      en: 'Since cozy overnight accommodation with made beds is included, you do not need your own bedding. Bring swimwear and soft slippers for your private sauna and evening sea dip, a change of clothes for dinner, plus comfortable shoes and windproof outerwear for the bike ride to Bergudden Lighthouse.'
    }
  },
  'paket-kalaset': {
    location: { sv: 'Logen & Bastuträdgården • Holmön', en: 'The Barn & Sauna Garden • Holmön' },
    title: { sv: 'Kalaset mitt på dan', en: 'Midday Celebration' },
    meta: { sv: 'Heldag • Födelsedag & kompisgäng • 420 kr/pers', en: 'Full day • Birthdays & groups • 420 SEK/pp' },
    images: ['/images/kalas-info-01.jpeg', '/images/kalas-info-02.jpeg', '/images/kalas-info-03.jpeg'],
    intro: {
      sv: 'Det perfekta dagsupplägget för födelsedagar, möhippor, svensexor eller kompisgänget som vill hinna med allt och ändå ta kvällsfärjan hem (eller stanna kvar!).',
      en: 'The ideal daytime celebration for birthdays or friends wanting to experience everything and still catch the evening ferry back (or stay overnight!).'
    },
    aboutTitle: { sv: 'Program under dagen', en: 'Daytime Program' },
    aboutSub: { sv: 'Fika, bastu, pizza & lunchbeat', en: 'Fika, sauna, pizza & lunch-beat' },
    facts: [
      { icon: '☕', text: { sv: 'Välkomstfika & guidad tur runt gården och ön', en: 'Welcome fika & guided tour of the farm and island' } },
      { icon: '🍕', text: { sv: 'Vedugnsbakad pizza i uteköket', en: 'Wood-fired pizza in the outdoor kitchen' } },
      { icon: '🔥', text: { sv: 'Varm bastu och uppfriskande havsdopp', en: 'Hot sauna and refreshing sea dips' } },
      { icon: '🎶', text: { sv: 'Lunchbeat-disco i logen med ljud & ljus', en: 'Lunch-beat disco in the barn with sound & lights' } }
    ],
    bookLink: '/boka?cat=paket&item=paket-kalaset',
    bookLabel: { sv: 'Boka Kalaset mitt på dan →', en: 'Book Midday Celebration →' },
    bringText: {
      sv: 'Eftersom dagen bjuder på både bastu, vedugnsbakad pizza och lunchbeat-disco rekommenderar vi badkläder, två handdukar och badskor/tofflor, sköna skor att dansa i samt en extra varm tröja eller jacka till hemfärden med kvällsfärjan.',
      en: 'Since the day includes sauna, wood-fired pizza, and a lunch-beat disco, we recommend swimwear, two towels and slippers, comfortable shoes for dancing, plus a warm sweater or jacket for the evening ferry ride home.'
    }

  },
    'gard-camping': {
    location: { sv: 'Skogsgläntan & Stranden • Loimos', en: 'Forest Glade & Beach • Loimos' },
    title: { sv: 'Camping & Tältplats i skogsgläntan eller på sanden', en: 'Camping & Tent Pitch in Forest Glade or Beach' },
    meta: { sv: 'Dygn • Gott om plats • 150 kr/pers/dygn', en: '24h • Spacious area • 150 SEK/pp/night' },
    images: ['/images/camping-talt-info-01.jpeg', '/images/camping-talt-info-02.jpeg', '/images/camping-talt-info-03.jpeg'],
    intro: {
      sv: 'Slå upp tältet lugnt och vindskyddat i skogsgläntan bland granar och blåbärsris, eller direkt på den mjuka sandstranden ett stenkast från Kvarkens hav.',
      en: 'Pitch your tent peacefully in the sheltered forest glade among spruces, or right on the soft sandy beach a stone’s throw from the sea.'
    },
    aboutTitle: { sv: 'Om campingen', en: 'About Camping' },
    aboutSub: { sv: 'Nära naturen med full service', en: 'Close to nature with full facilities' },
    facts: [
      { icon: '⛺', text: { sv: 'Välj mellan lummig skogsglänta eller sandstrand', en: 'Choose between forest glade or sandy beach' } },
      { icon: '🚿', text: { sv: 'Tillgång till servicehus med dusch & toalett', en: 'Access to service building with shower & WC' } },
      { icon: '🔥', text: { sv: 'Eldstäder och grillplatser nära tältområdet', en: 'Fire pits and BBQ spots near the camping area' } },
      { icon: '🧖', text: { sv: 'Nära till bastuträdgårdens öppna kvällar', en: 'Close to the sauna garden’s open evenings' } }
    ],
    bookLink: '/boka?cat=stranden&item=camping-strand',
    bookLabel: { sv: 'Boka tältplats →', en: 'Book tent pitch →' },
    bringText: {
      sv: 'Ta med eget tält, liggunderlag och sovsäck. Vi rekommenderar även ficklampa eller pannlampa, myggmedel sommartid, badkläder och handduk för havsdopp eller bastukvällar samt oömma skor och varma kläder efter väder.',
      en: 'Bring your own tent, sleeping pad, and sleeping bag. We also recommend a flashlight or headlamp, mosquito repellent in summer, swimwear and a towel for sea dips or sauna evenings, plus sturdy shoes and warm clothes for the weather.'
    }
  },
  'gard-studio': {
    location: { sv: 'Huvudbyggnaden • Loimos', en: 'Main Building • Loimos' },
    title: { sv: 'Yoga- och dansstudio', en: 'Yoga & Dance Studio' },
    meta: { sv: 'Upp till 25 pers • 350 kr/tim eller 1 200 kr/heldag', en: 'Up to 25 guests • 350 SEK/hr or 1,200 SEK/day' },
    images: ['/images/yoga-dans-info-01.jpeg', '/images/yoga-dans-info-02.jpeg', '/images/yoga-dans-info-03.jpeg', '/images/yoga-dans-info-04.jpeg', '/images/yoga-dans-info-05.jpeg'],
    intro: {
      sv: 'En ljus, luftig och rofylld studio med generöst ljusinsläpp, sprakande braskamin och utsikt mot Kvarkens hav. Perfekt för yoga, dans, meditation, workshops och mindre möten.',
      en: 'A bright, airy, and tranquil studio with generous natural light, a crackling wood stove, and views over the Kvarken sea.'
    },
    aboutTitle: { sv: 'Om studion', en: 'About the Studio' },
    aboutSub: { sv: 'Havsutsikt & sprakande braskamin', en: 'Sea view & crackling wood stove' },
    facts: [
      { icon: '👥', text: { sv: 'Plats för upp till 25 deltagare på matta/golv', en: 'Space for up to 25 participants' } },
      { icon: '🔥', text: { sv: 'Braskamin för extra värme och stämning (ved tillkommer)', en: 'Wood stove for warmth & ambiance (firewood extra)' } },
      { icon: '🌊', text: { sv: 'Direkt närhet till klipporna och havsdopp', en: 'Immediate proximity to coastal rocks and sea dips' } },
      { icon: '🧘', text: { sv: 'Flexibel hyra per timme eller hel dag', en: 'Flexible hourly or full-day rental' } }
    ],
    bookLink: '/boka?cat=lokaler&item=lokal-studio',
    bookLabel: { sv: 'Boka yogastudion →', en: 'Book yoga studio →' },
    bringText: {
      sv: 'Ta med mjuka, bekväma tränings- eller danskläder, vattenflaska, egen yogamatta eller filt om du föredrar det samt varma sockor till avslappningen. Vill du kombinera passet med ett uppfriskande dopp vid klipporna, packa även badkläder och handduk.',
      en: 'Bring soft, comfortable workout or dance clothes, a water bottle, your own yoga mat or blanket if preferred, and warm socks for relaxation. If you want to combine your session with a refreshing dip by the coastal rocks, pack swimwear and a towel too.'
    }
  },
  'gard-loge': {
    location: { sv: 'Gården • Loimos', en: 'The Farm • Loimos' },
    title: { sv: 'Loge & Dansbana', en: 'The Barn & Dance Floor' },
    meta: { sv: 'Ca 40 pers • 450 kr/tim • 1 500 kr/dag • 2 500 kr/dygn', en: 'Approx. 40 guests • 450 SEK/hr • 1,500/day • 2,500/24h' },
    images: ['/images/logen-dans-info-01.jpeg', '/images/logen-dans-info-02.jpeg', '/images/logen-dans-info-03.jpeg'],
    intro: {
      sv: 'Hjärtat för fest, konferens och kultur på Loimos. Logen rymmer ca 40 sittande gäster och har bar, scen, projektor samt en övervåning med enkla sovplatser och utomhusdansbana.',
      en: 'The heart of celebrations, conferences, and culture at Loimos. Seats approx. 40 guests with bar, stage, projector, sleeping loft, and outdoor dance floor.'
    },
    aboutTitle: { sv: 'Om Logen & Dansbanan', en: 'About the Barn' },
    aboutSub: { sv: 'Scen, bar, projektor & övervåning', en: 'Stage, bar, projector & sleeping loft' },
    facts: [
      { icon: '🎤', text: { sv: 'Inbyggd scen, bar och ljud/projektor för event', en: 'Built-in stage, bar, and audio/projector' } },
      { icon: '💃', text: { sv: 'Utomhusdansbana under ljusslingor', en: 'Outdoor dance floor under string lights' } },
      { icon: '🛏️', text: { sv: 'Övervåning med enkla sovplatser (ta med sängkläder)', en: 'Upstairs sleeping loft (bring own bedding)' } },
      { icon: '🍽️', text: { sv: 'Bord och stolar för ca 40 personer', en: 'Tables and chairs for approx. 40 guests' } }
    ],
    bookLink: '/boka?cat=lokaler&item=lokal-loge',
    bookLabel: { sv: 'Boka logen →', en: 'Book the barn →' },
    bringText: {
      sv: 'Ta med sköna skor att dansa i och en varm tröja eller jacka för sena kvällar på utomhusdansbanan. Ska ni använda projektor eller ljudanläggning, ta med egen dator och eventuella adaptrar. Vid övernattning på logens övervåning tar ni med egna sängkläder eller sovsäck.',
      en: 'Bring comfortable dancing shoes and a warm sweater or jacket for late evenings on the outdoor dance floor. If using the projector or sound system, bring your laptop and adapters. For overnight stays in the upstairs loft, please bring your own bedding or sleeping bag.'
    }  },
  'gard-kok': {
    location: { sv: 'Gårdshuset • Loimos', en: 'Farmhouse • Loimos' },
    title: { sv: 'Restaurangkök & terrass', en: 'Restaurant Kitchen & Terrace' },
    meta: { sv: 'Terrass 50 pers • 450 kr/tim eller 1 500 kr/dygn', en: 'Terrace 50 guests • 450 SEK/hr or 1,500 SEK/24h' },
    images: ['/images/restaurang-info-01.jpeg', '/images/restaurang-info-02.jpeg', '/images/restaurang-info-03.jpeg'],
    intro: {
      sv: 'Fullt utrustat restaurangkök i anslutning till en solig utomhusterrass med sittplatser för upp till 50 personer. Perfekt för catering, matlagningskurser eller större middagar.',
      en: 'Fully equipped restaurant kitchen connected to a sunny outdoor terrace seating up to 50 guests. Ideal for catering, cooking classes, or large dinners.'
    },
    aboutTitle: { sv: 'Om köket & terrassen', en: 'About Kitchen & Terrace' },
    aboutSub: { sv: 'Professionell köksutrustning inkl. el', en: 'Professional equipment incl. electricity' },
    facts: [
      { icon: '🍳', text: { sv: 'Fullt utrustat restaurangkök – el ingår i priset', en: 'Fully equipped restaurant kitchen – electricity included' } },
      { icon: '☀️', text: { sv: 'Stor terrass med sittplatser för 50 personer', en: 'Large terrace seating up to 50 guests' } },
      { icon: '🔥', text: { sv: 'Nära till uteköket med grill och vedugn', en: 'Close to outdoor kitchen with grill and wood oven' } },
      { icon: '🕒', text: { sv: 'Hyr per timme (450 kr) eller helt dygn (1 500 kr)', en: 'Rent hourly (450 SEK) or full 24h (1,500 SEK)' } }
    ],
    bookLink: '/boka?cat=gardshuset&item=lokal-kok',
    bookLabel: { sv: 'Boka kök & terrass →', en: 'Book kitchen & terrace →' },
    bringText: {
      sv: 'Köket är fullt utrustat med porslin, bestick, glas och professionella köksredskap. Ta med egna råvaror, kryddor, eventuella specialredskap, förkläde samt en varm tröja eller filt för svala skärgårdskvällar ute på terrassen.',
      en: 'The kitchen is fully equipped with tableware, cutlery, glasses, and professional utensils. Bring your own ingredients, spices, any specialty tools, an apron, and a warm sweater or blanket for cool archipelago evenings out on the terrace.'
    }
  },
  'gard-lagenhet': {
    location: { sv: 'Gårdshuset • Loimos', en: 'Farmhouse • Loimos' },
    title: { sv: 'Gårdshuset – Lägenhet (3 rok, 6 bäddar)', en: 'Farmhouse – Apartment (3 rooms, 6 beds)' },
    meta: { sv: '6 bäddar • Hela lägenheten 2 250 kr • Rum 750 kr', en: '6 beds • Entire apt 2,250 SEK • Room 750 SEK' },
    images: ['/images/gardshuset-info-01.jpeg', '/images/gardshuset-info-02.jpeg'],
    intro: {
      sv: 'Bekvämt boende mitt på gården i vår nyrenoverade lägenhet med två sovrum, totalt sex bäddar, eget badrum med dusch och toalett samt välutrustad kokvrå.',
      en: 'Comfortable stay right at the farm in our apartment with two bedrooms, six beds in total, private bathroom with shower and WC, and kitchenette.'
    },
    aboutTitle: { sv: 'Om Gårdshusets lägenhet', en: 'About the Apartment' },
    aboutSub: { sv: 'Hyr hela lägenheten eller enskilt rum', en: 'Rent the whole apartment or a single room' },
    facts: [
      { icon: '🛏️', text: { sv: 'Två sovrum med totalt 6 bäddar', en: 'Two bedrooms with 6 beds in total' } },
      { icon: '🚿', text: { sv: 'Egen dusch, toalett och kokvrå i lägenheten', en: 'Private shower, WC, and kitchenette' } },
      { icon: '🔑', text: { sv: 'Boka hela (2 250 kr/dygn) eller ett rum (750 kr/dygn)', en: 'Book whole (2,250 SEK/night) or 1 room (750 SEK/night)' } },
      { icon: '🌊', text: { sv: 'Bara ett stenkast från bastuträdgården & havet', en: 'Steps away from the sauna garden & sea' } }
    ],
    bookLink: '/boka?cat=gardshuset',
    bookLabel: { sv: 'Boka gårdshuset / boende →', en: 'Book farmhouse / stay →' },
    bringText: {
      sv: 'Täcken och kuddar finns i lägenheten – ta med egna sängkläder (lakan, påslakan och örngott) samt handdukar, eller hyr linneset av oss vid ankomst. Kokvrån är utrustad för självhushåll, så ta med frukost och matvaror (det finns även lanthandel på Holmön), samt badkläder och badskor för bastu och havsdopp.',
      en: 'Duvets and pillows are provided in the apartment – bring your own bed linen (sheets, duvet cover, and pillowcase) and towels, or rent a linen set from us upon arrival. The kitchenette is equipped for self-catering, so bring breakfast and groceries (there is also a local grocery shop on Holmön), plus swimwear and slippers for the sauna and sea dips.'
    }
  },
  'gard-aktiviteter': {
    location: { sv: 'Stranden, Havet & Ön • Loimos', en: 'Beach, Sea & Island • Loimos' },
    title: { sv: 'Aktiviteter på ön & havet', en: 'Activities on the Island & Sea' },
    meta: { sv: 'Från 200 kr • Kajak, SUP, Cykel, Boule & Beachvolley', en: 'From 200 SEK • Kayak, SUP, Bike, Pétanque & Volleyball' },
    images: ['/images/aktiviteter-info-01.jpeg', '/images/aktiviteter-info-02.jpeg', '/images/aktiviteter-info-03.jpeg'],
    intro: {
      sv: 'Upplev Holmöns skärgård aktivt! Paddla kajak eller SUP längs kusten, trampa iväg på cykel med en fylld picknickkorg eller utmana vännerna i strandgolf, boule och beachvolleyboll.',
      en: 'Experience Holmön’s archipelago actively! Paddle kayak or SUP along the coast, bike with a packed picnic basket, or challenge friends in beach golf, pétanque, and volleyball.'
    },
    aboutTitle: { sv: 'Aktiviteter att boka', en: 'Activities to book' },
    aboutSub: { sv: 'På land och till havs', en: 'On land and at sea' },
    facts: [
      { icon: '🛶', text: { sv: 'Kajak & SUP inklusive flytväst och paddel (250 kr)', en: 'Kayak & SUP incl. life vest and paddle (250 SEK)' } },
      { icon: '🚲', text: { sv: 'Cykel med lokal picknickkorg (200 kr)', en: 'Bike with local picnic basket (200 SEK)' } },
      { icon: '🏐', text: { sv: 'Beachvolleyboll, boule & strandgolf (200 kr/pass)', en: 'Beach volleyball, pétanque & beach golf (200 SEK)' } },
      { icon: '🧭', text: { sv: 'Tips på leder till Berguddens fyr & Båtmuseet', en: 'Trail tips to Bergudden Lighthouse & Boat Museum' } }
    ],
    bookLink: '/boka?cat=stranden',
    bookLabel: { sv: 'Boka aktivitet →', en: 'Book activity →' },
    bringText: {
      sv: 'Flytväst, paddel, cykel och spelutrustning ingår vid bokning. Ta med oömma kläder efter väder, badkläder och handduk för SUP och kajak, sköna skor för cykeltur och boule, samt vattenflaska, solskydd och en liten ryggsäck för utflykten.',
      en: 'Life vest, paddle, bike, and game equipment are included with your booking. Bring weather-appropriate outdoor clothes, swimwear and a towel for SUP and kayaking, comfortable shoes for biking and pétanque, plus a water bottle, sunscreen, and a small backpack.'
    }
  }
};
const BEFORE_YOU_ARRIVE = [
  {
    q: { sv: 'Så kommer du hit & incheckning', en: 'Getting here & check-in' },
    a: {
      sv: 'Ta den avgiftsfria vägfärjan från Norrfjärden till Holmön (ca 45 min). Från hamnen är det ca 500 meter längs Strandvägen till Loimos på Byvägen. Vid bokning får du tydlig kod och välkomstinfo via e-post.',
      en: 'Take the free ferry from Norrfjärden to Holmön (approx. 45 min). From the harbour it is about 500 m along Strandvägen to Loimos on Byvägen. Access details are sent by email upon booking.'
    }
  },
  {
    q: { sv: 'Ta med', en: 'What to bring' },
    a: {
      sv: 'För bastu och havsbad rekommenderar vi två handdukar, badkläder och gärna badskor eller varma tofflor för promenaden mellan bastun och havet. Vid övernattning i tält eller på logens övervåning tar du med egen sovsäck/sängkläder.',
      en: 'For sauna and sea dips we recommend two towels, swimwear, and slippers for walking between the sauna and sea. For camping or barn loft stays, bring your own sleeping bag or bedding.'
    }
  },
  {
    q: { sv: 'Betalning & avbokningsvillkor', en: 'Payment & cancellation policy' },
    a: {
      sv: 'Ingen betalning dras online idag – du betalar smidigt med Swish eller kort vid ankomst till Loimos (eller mot faktura för företag). Fri avbokning gäller fram till 48 timmar före ankomst.',
      en: 'No payment is charged online today – pay easily via Swish or card upon arrival (or invoice for companies). Free cancellation applies up to 48 hours before arrival.'
    }
  }
];

export default function DetailModal({ itemKey, onClose }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const item = itemKey ? DETAIL_ITEMS[itemKey] : null;

  const [imgIdx, setImgIdx] = useState(0);
  const [openAcc, setOpenAcc] = useState(-1);

  useEffect(() => {
    setImgIdx(0);
    setOpenAcc(-1);
  }, [itemKey]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const prevImg = () => setImgIdx((prev) => (prev === 0 ? item.images.length - 1 : prev - 1));
  const nextImg = () => setImgIdx((prev) => (prev + 1) % item.images.length);

  return (
    <div
      className="detail-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title[lang]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="detail-modal-card">
        <button type="button" className="detail-modal-close" onClick={onClose} aria-label={isEn ? 'Close' : 'Stäng'}>
          &times;
        </button>

        {/* VÄNSTER KOLUMN: BILDSPEL */}
        <div className="detail-modal-gallery">
          {item.images.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={item.title[lang]}
              className={`detail-modal-main-img ${idx === imgIdx ? 'active' : ''}`}
            />
          ))}

          <div className="detail-modal-thumbs">
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {item.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  aria-label={`Bild ${idx + 1}`}
                  style={{
                    width: 48,
                    height: 36,
                    padding: 0,
                    borderRadius: 7,
                    overflow: 'hidden',
                    border: idx === imgIdx ? '2px solid #34D399' : '1.5px solid rgba(255,255,255,0.45)',
                    cursor: 'pointer',
                    opacity: idx === imgIdx ? 1 : 0.72
                  }}
                >
                  <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </button>
              ))}
            </div>

            {item.images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <button type="button" className="slideshow-arrow" style={{ width: 32, height: 32, fontSize: '0.95rem' }} onClick={prevImg} aria-label="Föregående bild">
                  &larr;
                </button>
                <button type="button" className="slideshow-arrow" style={{ width: 32, height: 32, fontSize: '0.95rem' }} onClick={nextImg} aria-label="Nästa bild">
                  &rarr;
                </button>
              </div>
            )}
          </div>
        </div>

        {/* HÖGER KOLUMN: ALL INFORMATION, IKONLISTA, DRAGSPEL & BOKA-KNAPP */}
        <div className="detail-modal-content">
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
            📍 {item.location[lang]}
          </div>

          <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.85rem', lineHeight: 1.2, marginBottom: '0.5rem' }}>
            {item.title[lang]}
          </h2>

          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--copper)', marginBottom: '0.9rem' }}>
            🕒 {item.meta[lang]}
          </div>

          <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {item.intro[lang]}
          </p>

          <div className="detail-facts-grid">
            <div style={{ gridColumn: '1 / -1', marginBottom: '0.2rem' }}>
              <strong style={{ display: 'block', color: 'var(--forest)', fontSize: '1rem' }}>{item.aboutTitle[lang]}</strong>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{item.aboutSub[lang]}</span>
            </div>
            {item.facts.map((f) => (
              <div key={f.text.sv} className="detail-fact-item">
                <span style={{ fontSize: '1.05rem', lineHeight: 1.2 }}>{f.icon}</span>
                <span>{f.text[lang]}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '1.35rem' }}>
            <strong style={{ display: 'block', color: 'var(--forest)', fontSize: '1rem', marginBottom: '0.35rem' }}>
              {isEn ? 'Before you arrive' : 'Innan du kommer'}
            </strong>
            {BEFORE_YOU_ARRIVE.map((acc, idx) => {
              const isOpen = openAcc === idx;
              return (
                <div key={acc.q.sv} className="detail-accordion-item">
                  <button
                    type="button"
                    className="detail-accordion-btn"
                    onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{acc.q[lang]}</span>
                    <span style={{ fontSize: '1.1rem' }}>{isOpen ? '▴' : '▾'}</span>
                  </button>
                  {isOpen && (
                    <p style={{ paddingBottom: '0.85rem', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                      {idx === 1 && item.bringText ? item.bringText[lang] : acc.a[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link
              to={item.bookLink}
              className="btn-primary"
              style={{ flex: 2, textDecoration: 'none', textAlign: 'center', padding: '0.85rem 1.25rem' }}
              onClick={onClose}
            >
              {item.bookLabel[lang]}
            </Link>
            <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={onClose}>
              {isEn ? 'Close' : 'Stäng'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
