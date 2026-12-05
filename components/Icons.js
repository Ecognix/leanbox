export function Arrow({ diagonal = false, className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-arrow ${className}`}>
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

export function CheckIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-svg ${className}`}>
      <path d="M4 10.5l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BoxIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-svg ${className}`}>
      <path d="M3 6l7-3 7 3v8l-7 3-7-3V6z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 6l7 3 7-3M10 9v8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ClockIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-svg ${className}`}>
      <rect x="3" y="3" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function PinIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-svg ${className}`}>
      <path d="M10 17s5-5.2 5-9a5 5 0 1 0-10 0c0 3.8 5 9 5 9z" stroke="currentColor" strokeWidth="1.6" />
      <rect x="8.5" y="6.5" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

export function SparkIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`icon-svg ${className}`}>
      <path d="M10 2v16M2 10h16M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`icon-svg ${className}`}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={`icon-svg ${className}`}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HistoryIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`icon-svg ${className}`}>
      <path d="M3 12a9 9 0 1 0 9-9 9.5 9.5 0 0 0-6.4 2.6L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function TrashIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`icon-svg ${className}`}>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    </svg>
  );
}
