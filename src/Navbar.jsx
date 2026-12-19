import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from './LanguageContext';

export default function Navbar({ onOpenBooking }) {
  const { lang, toggleLang } = useLang();
  const isEn = lang === 'en';
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpen(false);
  };

  const handleHomeClick = () => {
    closeAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="opening-banner" role="region" aria-label={isEn ? 'Opening information' : 'Öppningsinformation'}>
        {isEn
          ? 'Loimos Sauna Garden opens on Holmön in August 2027 • Advance bookings & inquiries are open'
          : 'Loimos Bastuträdgård slår upp portarna på Holmön i augusti 2027 • Förhandsbokning & förfrågningar är öppna'}
      </div>
    
    <header className="site-header" ref={navRef}>
      <div className="header-inner">
        <Link to="/" className="brand" onClick={handleHomeClick}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13.5" stroke="#E5C89B" strokeOpacity="0.45" strokeWidth="1" />
              <circle cx="22.5" cy="9.5" r="3" fill="#C85A28" />
              <path d="M11.5 8.5C11.5 7 13 6.3 13 4.8" stroke="#F49367" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M15.2 7.8C15.2 6.3 16.7 5.6 16.7 4.1" stroke="#E5C89B" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M6.5 16.5L15 9.8L23.5 16.5" stroke="#FAF7F2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.8 15.2V22H21.2V15.2" stroke="#FAF7F2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="13.4" y="17.2" width="3.2" height="4.8" rx="0.6" fill="#C85A28" />
              <path d="M5.5 24.8C8.8 23.3 12.2 26.3 16 24.8C19.8 23.3 23.2 26.3 26.5 24.8" stroke="#89B4C4" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="brand-title">Loimos</span>
            <span className="brand-sub">{isEn ? 'Sauna Garden • Holmön' : 'Bastuträdgård • Holmön'}</span>
          </span>
        </Link>

        <button
            type="button"
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={isEn ? (menuOpen ? 'Close menu' : 'Open menu') : (menuOpen ? 'Stäng meny' : 'Öppna meny')}
          >

            {menuOpen ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><Link to="/" onClick={handleHomeClick}>{isEn ? 'Home' : 'Hem'}</Link></li>
          <li className="nav-dropdown">
            <button
              type="button"
              className="nav-dropdown-btn"
              onClick={() => setOpenDropdown(openDropdown === 'upptack' ? null : 'upptack')}
            >
              {isEn ? 'Discover Loimos' : 'Upptäck Loimos'} <span>{openDropdown === 'upptack' ? '▴' : '▾'}</span>
            </button>
            {openDropdown === 'upptack' && (
              <div className="nav-dropdown-menu">
                <Link to="/#bastu" onClick={closeAll}>
                  {isEn ? 'Sauna' : 'Bastu'}
                </Link>
                <Link to="/#event" onClick={closeAll}>
                  {isEn ? 'Events' : 'Event'}
                </Link>
                <Link to="/#paket" onClick={closeAll}>
                  {isEn ? 'Experience packages' : 'Upplevelsepaket'}
                </Link>
                <Link to="/#idag" onClick={closeAll}>
                  {isEn ? 'At Loimos' : 'På Loimos'}
                </Link>
              </div>
            )}
          </li>


          <li className="nav-dropdown">
            <button type="button" className="nav-dropdown-btn" onClick={() => setOpenDropdown(openDropdown === 'loimos' ? null : 'loimos')}>
              {isEn ? 'Plan your visit' : 'Planera ditt besök'} <span>{openDropdown === 'loimos' ? '▴' : '▾'}</span>
            </button>
            {openDropdown === 'loimos' && (
              <div className="nav-dropdown-menu">
                <Link to="/boka-hela-loimos" onClick={closeAll}>
                  {isEn ? 'Book all of Loimos' : 'Boka hela Loimos'}
                </Link>
                <Link to="/intresseanmalan" onClick={closeAll}>
                  {isEn ? 'Send inquiry' : 'Skicka intresseanmälan'}
                </Link>
              </div>
            )}
          </li>

          <li>
            <Link to="/prislista" onClick={() => { closeAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              {isEn ? 'Prices' : 'Prislista'}
            </Link>
          </li>

          <li className="nav-dropdown">
            <button type="button" className="nav-dropdown-btn" onClick={() => setOpenDropdown(openDropdown === 'om' ? null : 'om')}>
              {isEn ? 'About' : 'Om oss'} <span>{openDropdown === 'om' ? '▴' : '▾'}</span>
            </button>
            {openDropdown === 'om' && (
           <div className="nav-dropdown-menu">
             <Link to="/om-oss" onClick={closeAll}>
               {isEn ? 'Our vision & FAQ' : 'Vår vision & FAQ'}
             </Link>
             <Link to="/kontakta-oss" onClick={closeAll}>
               {isEn ? 'Contact us' : 'Kontakta oss'}
             </Link>
           </div>
         )}
          </li>

           <li>
            <Link to="/boka" className="btn-primary" style={{ textDecoration: 'none', color: '#FFFFFF' }} onClick={closeAll}>
              {isEn ? 'Book' : 'Boka'}
            </Link>
          </li>

          <li>
            <button type="button" className="spot-pill" onClick={toggleLang} aria-label="Byt språk">
              {isEn ? '🇸🇪 SV' : '🇬🇧 EN'}
            </button>
          </li>
        </ul>
      </div>
    </header>
    </>
  );
}