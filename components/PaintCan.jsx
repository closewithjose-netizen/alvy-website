// Original animated paint can (no brand). Pure SVG + CSS, no libraries.
// It floats, tilts and cycles through the Hue Roads colors; a drip falls now and then.
const HUES = ['#64806C', '#CDD2CA', '#CBC6B8', '#434B56', '#E0DDBD', '#54504A', '#EDEAE0', '#4F5152'];

export default function PaintCan({ className = '' }) {
  const steps = HUES.map((h, i) => `${Math.round((i / HUES.length) * 100)}%{fill:${h}}`).join('');
  return (
    <div className={`paintcan ${className}`} aria-hidden>
      <style>{`@keyframes canhue{${steps}100%{fill:${HUES[0]}}}`}</style>
      <svg viewBox="0 0 200 240" className="w-full h-full overflow-visible">
        <ellipse className="pc-shadow" cx="100" cy="228" rx="62" ry="8" fill="rgba(0,0,0,.25)" />
        <g className="pc-body">
          {/* handle */}
          <path d="M42 70 C42 10 158 10 158 70" fill="none" stroke="#C9CFD8" strokeWidth="6" strokeLinecap="round" />
          {/* can */}
          <rect x="38" y="70" width="124" height="140" rx="10" fill="#E9ECF1" />
          <rect x="38" y="70" width="124" height="140" rx="10" fill="url(#pcShine)" />
          {/* color band */}
          <rect className="pc-hue" x="38" y="108" width="124" height="70" fill="#64806C" />
          <text x="100" y="140" textAnchor="middle" fontFamily="Georgia, serif" fontSize="19" fontWeight="700" fill="#fff">HUE</text>
          <text x="100" y="162" textAnchor="middle" fontFamily="Georgia, serif" fontSize="19" fontWeight="700" fill="#fff">ROADS</text>
          {/* rims */}
          <rect x="34" y="64" width="132" height="12" rx="6" fill="#D5DAE2" />
          <rect x="34" y="202" width="132" height="10" rx="5" fill="#D5DAE2" />
          {/* lid with paint lip */}
          <g className="pc-lid">
            <ellipse cx="100" cy="62" rx="66" ry="10" fill="#C9CFD8" />
            <path className="pc-hue" d="M44 66 q8 14 16 0 q10 18 20 0 q12 22 24 0 q10 16 20 0 q8 12 16 0 z" fill="#64806C" />
          </g>
          {/* drip */}
          <circle className="pc-hue pc-drip" cx="132" cy="78" r="5" fill="#64806C" />
        </g>
        <defs>
          <linearGradient id="pcShine" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".0" />
            <stop offset=".18" stopColor="#fff" stopOpacity=".55" />
            <stop offset=".3" stopColor="#fff" stopOpacity="0" />
            <stop offset=".85" stopColor="#000" stopOpacity=".08" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
