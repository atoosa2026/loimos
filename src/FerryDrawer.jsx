import { useState } from 'react';
import { useLang } from './LanguageContext';

const FERRY_SCHEDULE = [
  {
    id: 'morning',
    fromNorrfjarden: '08:00',
    fromHolmon: '09:00',
    label: { sv: 'Morgonavgång', en: 'Morning departure' },
    matches: ['09:', '10:']
  },
  {
    id: 'midday',
    fromNorrfjarden: '12:00',
    fromHolmon: '13:00',
    label: { sv: 'Lunchavgång', en: 'Midday departure' },
    matches: ['12:', '13:', '14:', '15:']
  },
  {
    id: 'afternoon',
    fromNorrfjarden: '16:15',
    fromHolmon: '17:15',
    label: { sv: 'Eftermiddagsavgång', en: 'Afternoon departure' },
    matches: ['16:', '17:', '18:', '19:', '20:']
  }
];

export default function FerryDrawer({ selectedTime = '' }) {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [open, setOpen] = useState(false);

  const recommended = FERRY_SCHEDULE.find((slot) =>
    slot.matches.some((prefix) => selectedTime.includes(prefix))
  );

  return (
    <>
      {/* Rund färjeknapp nere på vänsterkanten */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={isEn ? 'Open ferry timetable' : 'Öppna färjetidtabell'}
        title={isEn ? 'Ferry Norrfjärden – Holmön' : 'Färja Norrfjärden – Holmön'}
        style={{
          position: 'fixed',
          left: '1.25rem',
          bottom: '1.35rem',
          width: 54,
          height: 54,
          borderRadius: '50%',
          background: '#0F291E',
          color: '#FFFFFF',
          border: '1.5px solid rgba(110, 231, 183, 0.45)',
          boxShadow: '0 8px 24px rgba(15, 41, 30, 0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 115,
          transition: 'transform 0.2s ease'
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6EE7B7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 20c2 1 4 1 6 0s4-1 6 0 4 1 6 0" />
          <path d="M4 17l-1.5-5h19L20 17" />
          <path d="M6 12V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v5" />
          <path d="M12 6V3" />
          <path d="M9 9h2M13 9h2" />
        </svg>
        {recommended && !open && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 2,
              right: 2,
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: '#6EE7B7',
              border: '2px solid #0F291E'
            }}
          />
        )}
      </button>

      {/* Utrullad färjetidtabell från vänsterkanten */}
      <div
        role="dialog"
        aria-label={isEn ? 'Ferry timetable' : 'Färjetidtabell'}
        style={{
          position: 'fixed',
          left: '1.25rem',
          bottom: '5.35rem',
          width: 'min(340px, calc(100vw - 2.5rem))',
          background: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid rgba(15, 41, 30, 0.14)',
          boxShadow: '0 16px 40px rgba(15, 41, 30, 0.18)',
          padding: '1.15rem 1.2rem',
          zIndex: 116,
          transform: open ? 'translateX(0)' : 'translateX(-120%)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#2D6A4F' }}>
              {isEn ? 'Free ferry • 45 min' : 'Avgiftsfri färja • 45 min'}
            </div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', color: 'var(--forest)', margin: '0.1rem 0 0' }}>
              {isEn ? 'Norrfjärden – Holmön' : 'Norrfjärden – Holmön'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={isEn ? 'Close' : 'Stäng'}
            style={{ background: 'none', border: 'none', fontSize: '1.25rem', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem 0.4rem' }}
          >
            &times;
          </button>
        </div>

        {selectedTime ? (
          <div style={{ background: '#F3F7F4', borderRadius: '10px', padding: '0.6rem 0.75rem', fontSize: '0.82rem', color: 'var(--forest)', marginBottom: '0.85rem' }}>
            {isEn
              ? `Highlighted departure matches your selected time (${selectedTime}).`
              : `Markerad avgång passar din valda tid (${selectedTime}).`}
          </div>
        ) : (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.85rem' }}>
            {isEn
              ? 'Select a booking time to see the recommended ferry departure.'
              : 'Välj en tid i bokningen för att se vilken färjeavgång som passar bäst.'}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {FERRY_SCHEDULE.map((row) => {
            const isMatch = recommended && recommended.id === row.id;
            return (
              <div
                key={row.id}
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: '10px',
                  border: isMatch ? '1.5px solid var(--forest)' : '1px solid var(--border)',
                  background: isMatch ? '#F3F7F4' : '#FAF8F5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.83rem'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--forest)' }}>
                    {row.label[lang]} {isMatch ? (isEn ? '• Recommended' : '• Rekommenderad') : ''}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '0.15rem' }}>
                    {isEn
                      ? `From Norrfjärden ${row.fromNorrfjarden} • Return ${row.fromHolmon}`
                      : `Från Norrfjärden ${row.fromNorrfjarden} • Retur ${row.fromHolmon}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '0.85rem', paddingTop: '0.65rem', borderTop: '1px solid var(--border)', fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span>{isEn ? 'Verify seasonal times:' : 'Exakta säsongstider:'}</span>
          <a
            href="https://trafikverket.se"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--forest)', fontWeight: 700, textDecoration: 'underline' }}
          >
            Trafikverket.se
          </a>
        </div>
      </div>
    </>
  );
}