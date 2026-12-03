// Alvarez Painters logo (house + paintbrush mark), from the
// "Alvarez Painters Logo" design canvas, horizontal lockup.
// tone="dark" is the reversed version for navy backgrounds.
export default function Logo({ tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  const navy = dark ? '#FFFFFF' : '#17457F';
  const accent = dark ? '#A8C3A4' : '#5E7D63';
  const bg = dark ? '#172A45' : '#FFFFFF';
  return (
    <div className={`flex items-center gap-3 ${className}`} role="img" aria-label="Alvarez Painters">
      <svg viewBox="268 322 557 224" className="h-10 w-auto shrink-0" aria-hidden>
        <polygon points="273,543 395,380 418,380 545,543 510,543 407,405 305,543" fill={accent} />
        <rect x="381" y="470" width="22" height="21" fill={accent} />
        <rect x="410" y="470" width="22" height="21" fill={accent} />
        <rect x="381" y="498" width="22" height="21" fill={accent} />
        <rect x="410" y="498" width="22" height="21" fill={accent} />
        <polygon points="437,377 478,377 612,542 567,542" fill={navy} />
        <polygon points="568,374 616,374 745,542 697,542" fill={navy} />
        <polygon points="643,374 690,374 820,542 772,542" fill={accent} />
        <line x1="562" y1="440" x2="645" y2="542" stroke={accent} strokeWidth="7" />
        <line x1="573" y1="431" x2="664" y2="542" stroke={accent} strokeWidth="7" />
        <line x1="584" y1="422" x2="683" y2="542" stroke={accent} strokeWidth="7" />
        <g transform="translate(500 335) rotate(-40)" stroke={bg} strokeWidth="4" paintOrder="stroke">
          <path d="M -6 0 C -12 20 -10 48 -8 70 L 8 70 C 10 48 12 20 6 0 Z" fill={navy} />
          <rect x="-17" y="68" width="34" height="22" rx="3" fill={navy} />
          <path d="M -17 90 L 17 90 L 17 112 L 11 120 L 6 112 L 0 120 L -6 112 L -11 120 L -17 112 Z" fill={accent} />
        </g>
      </svg>
      <div className="leading-none" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>
        <div className="font-black text-2xl tracking-wide" style={{ color: navy }}>ALVAREZ</div>
        <div className="font-bold text-[11px] mt-1.5 pl-0.5" style={{ color: accent, letterSpacing: '0.47em' }}>
          PAINTERS
        </div>
      </div>
    </div>
  );
}
