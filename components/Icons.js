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
