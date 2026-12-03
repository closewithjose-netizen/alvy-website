// Faint architectural line drawing (a facade elevation on a drafting grid)
// used behind headers so pages never read as empty. Pure SVG, no images.
export default function ArchBackdrop({ className = '', tone = 'light' }) {
  const stroke = tone === 'dark' ? 'rgba(250,247,240,0.16)' : 'rgba(30,43,69,0.10)';
  const grid = tone === 'dark' ? 'rgba(250,247,240,0.06)' : 'rgba(30,43,69,0.045)';
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <pattern id={`g-${tone}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke={grid} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1200" height="520" fill={`url(#g-${tone})`} />
      <g stroke={stroke} strokeWidth="1.4">
        {/* facade, right side */}
        <path d="M640 470V250L860 130L1080 250V470Z" />
        <path d="M620 260L860 120L1100 260" />
        <path d="M600 470H1120" />
        {/* arched windows */}
        {[690, 810, 930].map((x) => (
          <g key={x}>
            <path d={`M${x} 450V350a40 40 0 0 1 80 0V450Z`} />
            <path d={`M${x + 40} 310V450M${x} 390H${x + 80}`} />
          </g>
        ))}
        {/* round window in gable */}
        <circle cx="860" cy="215" r="30" />
        <path d="M830 215H890M860 185V245" />
        {/* columns, left */}
        {[120, 220, 320, 420].map((x) => (
          <g key={x}>
            <path d={`M${x} 460V230M${x + 34} 460V230`} />
            <path d={`M${x - 8} 230H${x + 42}M${x - 8} 222H${x + 42}M${x - 8} 460H${x + 42}`} />
          </g>
        ))}
        <path d="M90 222H490M90 200H490L470 180H110Z" />
        {/* dimension lines */}
        <path d="M640 495H1080M640 488V502M1080 488V502" strokeDasharray="4 4" />
        <path d="M1130 130V470M1123 130H1137M1123 470H1137" strokeDasharray="4 4" />
        <path d="M90 495H490M90 488V502M490 488V502" strokeDasharray="4 4" />
      </g>
    </svg>
  );
}
