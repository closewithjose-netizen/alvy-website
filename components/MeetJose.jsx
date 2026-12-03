import { owner } from '../lib/trust';

export default function MeetJose() {
  return (
    <section id="jose" className="py-16 sm:py-20 bg-cream">
      <div className={`container-page grid gap-10 items-center ${owner.photo ? 'lg:grid-cols-[360px_1fr]' : ''}`}>
        {owner.photo ? (
          <img
            src={owner.photo}
            alt={`${owner.name}, ${owner.role}`}
            className="w-full max-w-sm aspect-[4/5] object-cover rounded-[2rem] shadow-xl shadow-ink/15"
            loading="lazy"
          />
        ) : null}
        <div className="max-w-2xl">
          <span className="pill">Who answers the phone</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4">{owner.name}</h2>
          <div className="text-sm text-ink/50 mt-1">{owner.role}</div>
          {owner.bio.map((p) => (
            <p key={p} className="mt-4 text-ink/75 leading-relaxed">{p}</p>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/process" className="btn-ghost">How a job runs</a>
            <a href="/warranty" className="btn-ghost">Warranty terms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
