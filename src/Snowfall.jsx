const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  variant: i % 5,
  left: `${(i * 4.6 + (i % 4) * 1.5) % 96}%`,
  size: 13 + (i % 4) * 2.5,
  duration: `${15 + (i % 5) * 2.8}s`,
  delay: `-${(i * 2.1) % 15}s`
}));

function CrystalSvg({ variant, size }) {
  // 1. Klassisk förgrenad snöstjärna med V-spetsar
  if (variant === 0) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
        <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
      </svg>
    );
  }
  // 2. Sexkantig iskristall med inre hexagon
  if (variant === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" />
        <polygon points="12,7 16.3,9.5 16.3,14.5 12,17 7.7,14.5 7.7,9.5" />
      </svg>
    );
  }
  // 3. Fjäderkristall med dubbla sidogrenar
  if (variant === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" />
        <path d="M9 5l3 2.5L15 5M9 19l3-2.5 15 19M4.5 10.5l3 1.5-2 2.5M19.5 10.5l-3 1.5 2 2.5" />
      </svg>
    );
  }
  // 4. Rimfrostblomma med mittcirkel & diamantspetsar
  if (variant === 3) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M5.5 5.5l13 13M18.5 5.5l-13 13" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  // 5. Liten gnistrande korsstjärna
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100vh',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 5
      }}
    >
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            color: '#E0F2FE',
            opacity: 0.72,
            filter: 'none',
            animationDuration: f.duration,
            animationDelay: f.delay
          }}
        >
          <CrystalSvg variant={f.variant} size={f.size} />
        </span>
      ))}
    </div>
  );
}
