import { useState, useEffect, useRef } from 'react';
import { useLang } from './LanguageContext';
import { Link } from 'react-router-dom';

const INITIAL_MESSAGE = {
  from: 'bot',
  text: {
    sv: 'Hej! Jag heter Lumi och är Loimos virtuella assistent. Fråga mig om bastu, priser, färjan till Holmön eller paket!',
    en: 'Hi! I’m Lumi, Loimos’s virtual assistant. Ask me about the sauna, prices, the ferry to Holmön, or packages!'
  }
};

function getBotReply(input, isEn) {
  const q = input.toLowerCase();

  if (
    q.includes('kollega') || q.includes('människa') || q.includes('personal') ||
    q.includes('prata med') || q.includes('riktig') || q.includes('agent') ||
    q.includes('human') || q.includes('person') || q.includes('staff') || q.includes('colleague')
  ) {
    return isEn
      ? 'Our live chat with human staff is currently closed. Live support is open Monday–Friday 09:00–16:00 (or email hej@loimosholmon.se). However, I’m happy to help you right now if you still have questions!'
      : 'Vår bemannade chatt med mänskliga kollegor är tyvärr stängd just nu. Vi har bemannat måndag–fredag kl. 09.00–16.00 (du kan även mejla hej@loimosholmon.se). Jag hjälper dig dock gärna här och nu om du fortfarande undrar över något!';
  }
  if (q.includes('färj') || q.includes('resa') || q.includes('hitta') || q.includes('ferry') || q.includes('travel') || q.includes('norrfjärden')) {
    return isEn
      ? 'Drive north from Umeå to Norrfjärden and take the free car ferry across Kvarken to Holmön (approx. 45 min). Loimos is just a stone’s throw from the harbour!'
      : 'Åk norrut från Umeå till färjeläget i Norrfjärden och ta den avgiftsfria vägfärjan över Kvarken till Holmön (ca 45 min). Loimos ligger ett stenkast från hamnen!';
  }
  if (q.includes('bastu') || q.includes('sauna') || q.includes('kallbad')) {
    return isEn
      ? 'We offer a wood-fired sauna, smoke sauna, and dark sauna with cold plunges! Shared drop-in is 150 SEK/person, or book the entire sauna privately for 1,200 SEK. Click "Book sauna" to pick your time.'
      : 'Vi har vedeldad bastu, rökbastu och mörkerbastu med kallbad! Gemensam drop-in kostar 150 kr/pers, och privat bastu kostar 1 200 kr/pass. Klicka på "Boka bastu" för att välja datum och tid.';
  }
  if (q.includes('pris') || q.includes('kostar') || q.includes('price') || q.includes('cost') || q.includes('hyra')) {
    return isEn
      ? 'Sauna: 150 SEK/pp (1,200 SEK private) • Camping: 150 SEK/night • Studio: 350 SEK/hr • Barn: 450 SEK/hr or 2,500 SEK/24h • Apartment: 2,250 SEK (750 SEK/room). See full details under "Prices"!'
      : 'Bastu: 150 kr/pers (1 200 kr privat) • Tältplats: 150 kr/dygn • Studio: 350 kr/tim • Loge: 450 kr/tim eller 2 500 kr/dygn • Lägenhet: 2 250 kr (750 kr/rum). Se hela tabellen under "Prislista"!';
  }
  if (q.includes('bröllop') || q.includes('företag') || q.includes('retreat') || q.includes('hela') || q.includes('wedding') || q.includes('corporate')) {
    return isEn
      ? 'You can book all of Loimos for weddings, corporate events ("Så Mycket Bättre"), or retreats! Check "Book all of Loimos" in the top menu to send an inquiry.'
      : 'Ni kan abonnera hela Loimos för bröllop, företagskonferens ("Så Mycket Bättre") eller retreats! Välj "Boka hela Loimos" i toppmenyn för att läsa mer och skicka intresseanmälan.';
  }
  if (q.includes('paket') || q.includes('package') || q.includes('reset') || q.includes('söt tand')) {
    return isEn
      ? 'Our curated packages include Reset (2,400 SEK/pp), Sweet Tooth (580 SEK/pp), Romantic Getaway (4,250 SEK for two), and Midday Celebration (420 SEK/pp).'
      : 'Våra färdiga paket är Reset – 24h återhämtning (2 400 kr/pers), Söt Tand (580 kr/pers), Romantisk getaway (4 250 kr för två) och Kalaset mitt på dan (420 kr/pers).';
  }
  if (q.includes('tält') || q.includes('camp') || q.includes('boende') || q.includes('lägenhet') || q.includes('sova') || q.includes('stay') || q.includes('apartment')) {
    return isEn
      ? 'You can stay in our 3-room apartment (6 beds, 2,250 SEK or 750 SEK/room) or pitch a tent by the beach with service facilities for 150 SEK/person/night.'
      : 'Ni kan bo i vår lägenhet med 6 bäddar (2 250 kr hela lägenheten eller 750 kr/rum) eller tälta nära stranden med servicehus för 150 kr per person och dygn.';
  }
  if (q.includes('event') || q.includes('pizza') || q.includes('kalender') || q.includes('musik') || q.includes('skoter')) {
    return isEn
      ? 'Check our Event Calendar on the home page for open nights like Pizza & Beer, Snowmobile Waffle Café, and Music on the Sand!'
      : 'Kika i Eventkalendern på startsidan för öppna kvällar som Pizza & bärs i uteköket, Skotervåffelcafé och Musik på sanden!';
  }
  if (q.includes('kontakt') || q.includes('jennie') || q.includes('telefon') || q.includes('mejl') || q.includes('contact')) {
    return isEn
      ? 'You can reach Jennie at hej@loimosholmon.se or +46 90-12 34 56, or use the form on our "Contact us" page.'
      : 'Du når Jennie på hej@loimosholmon.se eller 090-12 34 56, eller via formuläret på sidan "Kontakta oss".';
  }

  return isEn
    ? 'I can help you with ferry times from Norrfjärden, sauna prices, packages, venue rentals, or booking all of Loimos. What would you like to know?'
    : 'Jag kan hjälpa dig med färjetider från Norrfjärden, bastupriser, upplevelsepaket, lokalhyra eller att boka hela Loimos. Vad undrar du över?';
}
export default function ChatWidget({ onOpenBooking }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [open, setOpen] = useState(false);
  const [isGreetingTyping, setIsGreetingTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);

  useEffect(() => {
    if (open) {
      setHasGreeted(false);
      setIsGreetingTyping(true);
      const timer = setTimeout(() => {
        setIsGreetingTyping(false);
        setHasGreeted(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const [chatView, setChatView] = useState('chat'); // 'chat' | 'confirmEnd' | 'rating' | 'thanks'
  const [rating, setRating] = useState(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, open, chatView]);

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    setMessages((prev) => [...prev, { from: 'user', text: { sv: text, en: text } }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replySv = getBotReply(text, false);
      const replyEn = getBotReply(text, true);
      setMessages((prev) => [...prev, { from: 'bot', text: { sv: replySv, en: replyEn } }]);
      setIsTyping(false);
    }, 1100);
  };

  const resetAndClose = () => {
    setOpen(false);
    setChatView('chat');
    setRating(null);
    setMessages([INITIAL_MESSAGE]);
  };

  const handleSelectRating = (emoji) => {
    setRating(emoji);
    setChatView('thanks');
    setTimeout(() => {
      resetAndClose();
    }, 1600);
  };

  const quickQuestions = isEn
    ? ['Sauna prices?', 'Ferry to Holmön?', 'Talk to a colleague?', 'Book all of Loimos?']
    : ['Pris för bastu?', 'Färja till Holmön?', 'Prata med en kollega?', 'Boka hela Loimos?'];

  const smileys = [
    { emoji: '😞', label: isEn ? 'Poor' : 'Dåligt' },
    { emoji: '😐', label: isEn ? 'Okay' : 'Okej' },
    { emoji: '🙂', label: isEn ? 'Good' : 'Bra' },
    { emoji: '😊', label: isEn ? 'Very good' : 'Mycket bra' },
    { emoji: '😍', label: isEn ? 'Amazing' : 'Fantastiskt' }
  ];

  return (
    <div className="chat-widget-wrap">
      {open && (
        <div className="chat-window" role="dialog" aria-label="Lumi chatt">
          <div className="chat-head">
            <div>
              <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                {isEn ? 'Lumi • Virtual Assistant' : 'Lumi • Virtuell assistent'}
              </strong>
              <span style={{ fontSize: '0.76rem', opacity: 0.85 }}>
                {isTyping
                  ? (isEn ? 'Typing...' : 'Skriver...')
                  : (isEn ? 'Online • Instant answers' : 'Online • Svarar på dina frågor')}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginLeft: 'auto' }}>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{ background: 'rgba(255,255,255,0.16)', border: 'none', color: '#fff', width: 28, height: 28, borderRadius: '50%', fontSize: '1.1rem', cursor: 'pointer', lineHeight: 1 }}
                title={isEn ? 'Minimize chat' : 'Minimera chatt'}
                aria-label={isEn ? 'Minimize chat' : 'Minimera chatt'}
              >
                &minus;
              </button>
              <button
                type="button"
                onClick={() => setChatView(chatView === 'confirmEnd' ? 'chat' : 'confirmEnd')}
                style={{ background: 'rgba(255,255,255,0.16)', border: 'none', color: '#fff', width: 28, height: 28, borderRadius: '50%', fontSize: '1.1rem', cursor: 'pointer', lineHeight: 1 }}
                title={isEn ? 'End chat' : 'Avsluta chatt'}
                aria-label={isEn ? 'End chat' : 'Avsluta chatt'}
              >
                &times;
              </button>
            </div>
          </div>

          {chatView === 'confirmEnd' ? (
            <div style={{ padding: '1.75rem 1.35rem', textAlign: 'center', background: 'var(--bg-sand)' }}>
              <h4 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.2rem', marginBottom: '0.45rem' }}>
                {isEn ? 'End this chat?' : 'Vill du avsluta chatten?'}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                {isEn
                  ? 'Your conversation with Lumi will be cleared when you end the chat.'
                  : 'Din konversation med Lumi rensas när du avslutar chatten.'}
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center' }}>
                <button type="button" className="btn-outline" style={{ padding: '0.55rem 1rem', fontSize: '0.88rem' }} onClick={() => setChatView('chat')}>
                  {isEn ? 'Keep chatting' : 'Fortsätt chatta'}
                </button>
                <button type="button" className="btn-primary" style={{ padding: '0.55rem 1rem', fontSize: '0.88rem' }} onClick={() => setChatView('rating')}>
                  {isEn ? 'End chat' : 'Avsluta chatten'}
                </button>
              </div>
            </div>
          ) : chatView === 'rating' ? (
            <div style={{ padding: '1.75rem 1.25rem', textAlign: 'center', background: 'var(--bg-sand)' }}>
              <h4 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.18rem', marginBottom: '0.4rem' }}>
                {isEn ? 'How helpful was Lumi?' : 'Hur nöjd är du med hjälpen från Lumi?'}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.1rem' }}>
                {isEn ? 'Tap a smiley to rate your experience:' : 'Klicka på en smiley för att lämna ditt omdöme:'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.1rem' }}>
                {smileys.map((s) => (
                  <button
                    key={s.emoji}
                    type="button"
                    title={s.label}
                    onClick={() => handleSelectRating(s.emoji)}
                    style={{
                      fontSize: '1.7rem',
                      background: '#FFFFFF',
                      border: '1.5px solid var(--border)',
                      borderRadius: '12px',
                      width: 46,
                      height: 46,
                      cursor: 'pointer'
                    }}
                  >
                    {s.emoji}
                  </button>
                ))}
              </div>
              <button type="button" onClick={resetAndClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.84rem', textDecoration: 'underline', cursor: 'pointer' }}>
                {isEn ? 'Skip & close' : 'Hoppa över och stäng'}
              </button>
            </div>
          ) : chatView === 'thanks' ? (
            <div style={{ padding: '2rem 1.25rem', textAlign: 'center', background: 'var(--bg-sand)' }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{rating}</div>
              <h4 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.18rem', marginBottom: '0.35rem' }}>
                {isEn ? 'Thank you for your feedback!' : 'Tack för ditt omdöme!'}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                {isEn ? 'Welcome to Holmön & Loimos!' : 'Välkommen till Holmön & Loimos!'}
              </p>
            </div>
          ) : (
            <>
              <div className="chat-messages">
                {(hasGreeted ? messages : messages.slice(1)).map((m, idx) => (
                  <div key={idx} className={`chat-bubble ${m.from}`}>
                    {m.text[lang]}
                  </div>
                ))}
                {isGreetingTyping && (
                  <div className="lumi-typing-bubble" aria-label="Lumi skriver...">
                    <span className="lumi-typing-dot" />
                    <span className="lumi-typing-dot" />
                    <span className="lumi-typing-dot" />
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <div className="chat-quick-row">
                {quickQuestions.map((q) => (
                  <button key={q} type="button" className="chat-quick-btn" onClick={() => sendMessage(q)}>
                    {q}
                  </button>
                ))}
                <Link to="/boka" className="chat-quick-btn" style={{ background: '#FFF5F0', color: 'var(--copper)', borderColor: 'var(--copper)', textDecoration: 'none' }} onClick={() => setOpen(false)}>
                   {isEn ? 'Open booking →' : 'Öppna bokning →'}
                </Link>

              </div>

              <form
                className="chat-input-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
              >
                <input
                  type="text"
                  placeholder={isEn ? 'Ask Lumi a question...' : 'Skriv en fråga till Lumi...'}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.55rem 0.95rem' }} disabled={isTyping}>
                  &rarr;
                </button>
              </form>
            </>
          )}
        </div>
      )}

      <button type="button" className="chat-fab" onClick={() => setOpen(!open)}>
        <span>💬</span>
        <span>{isEn ? 'Ask Lumi' : 'Fråga Lumi'}</span>
      </button>
    </div>
  );
}