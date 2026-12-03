import { verifiedCredentials } from '../lib/trust';

// Row of credentials. Renders only the ones marked verified in lib/trust.js.
export default function Credentials({ tone = 'light' }) {
  if (!verifiedCredentials.length) return null;
  const dark = tone === 'dark';
  return (
    <section className={dark ? 'bg-ink' : 'bg-white border-b border-ink/5'}>
      <div className="container-page py-8">
        <div className={`text-[11px] uppercase tracking-[0.2em] ${dark ? 'text-cream/40' : 'text-ink/40'}`}>
          Licensed, insured and on record
        </div>
        <ul className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {verifiedCredentials.map((c) => (
            <li
              key={c.label}
              className={`rounded-xl px-4 py-3 border ${dark ? 'border-cream/15 text-cream' : 'border-ink/10 bg-cream'}`}
            >
              <div className="text-sm font-semibold">{c.label}</div>
              <div className={`text-xs mt-0.5 ${dark ? 'text-cream/50' : 'text-ink/55'}`}>{c.detail}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
