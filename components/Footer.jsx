import Logo from './Logo';

// Path to the official Pro Referral badge once it is in public/badges/.
const PRO_REFERRAL_BADGE = null;

const badges = [
  '2-Year Warranty',
  'On-Time Guarantee',
  'Licensed in Virginia',
  'Insured',
  '20+ 5-Star Reviews'
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-cream py-16 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-60 -right-40 w-[600px] h-[600px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, #567A5C, transparent)' }}
      />
      <div className="container-page relative">
        <div className="grid sm:grid-cols-3 gap-10">
          <div className="sm:col-span-2">
            <Logo tone="dark" />
            {/* Home Depot Pro Referral. Use only the official badge file from the
                Pro Referral account: save it as public/badges/pro-referral.png and
                set PRO_REFERRAL_BADGE below. Until then a text badge shows. */}
            <div className="mt-5">
              {PRO_REFERRAL_BADGE ? (
                <img src={PRO_REFERRAL_BADGE} alt="The Home Depot Pro Referral" className="h-12 w-auto" />
              ) : (
                <span className="inline-block text-[11px] uppercase tracking-wider text-cream/70 border border-cream/25 rounded-md px-3 py-1.5">
                  Home Depot Pro Referral
                </span>
              )}
            </div>
            <p className="text-cream/60 mt-2 text-sm">
              Owner-operated commercial and residential painters serving
              Hampton Roads.
            </p>
            <address className="not-italic mt-6 text-sm text-cream/80 space-y-1">
              <div>Newport News, Virginia</div>
              <div>
                <a
                  href="tel:+17577196269"
                  className="hover:text-brand text-lg font-semibold"
                >
                  (757) 719-6269
                </a>
              </div>
              <div>
                <a
                  href="mailto:jose@alvarezpainters.com"
                  className="hover:text-brand"
                >
                  jose@alvarezpainters.com
                </a>
              </div>
            </address>
            <div className="mt-6 text-xs text-cream/50 leading-relaxed">
              Hours: Mon–Fri 7am–6pm · Sat 8am–2pm · Sun by appointment
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-cream/40 mb-3">
              Jump to
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="/#estimate" className="hover:text-brand">Free estimate</a></li>
              <li><a href="/#offers" className="hover:text-brand">What we do</a></li>
              <li><a href="/process" className="hover:text-brand">How a job runs</a></li>
              <li><a href="/warranty" className="hover:text-brand">Warranty terms</a></li>
              <li><a href="/homeowners" className="hover:text-brand">For homeowners</a></li>
              <li><a href="/pros" className="hover:text-brand">For pros</a></li>
              <li><a href="/#reviews" className="hover:text-brand">Reviews</a></li>
              <li><a href="/#faq" className="hover:text-brand">FAQ</a></li>
              <li><a href="/blog" className="hover:text-brand">Blog</a></li>
              <li><a href="/colors" className="hover:text-brand">Hue Roads color report</a></li>
            </ul>
            <div className="text-xs uppercase tracking-wider text-cream/40 mb-3 mt-8">
              Commercial services
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="/commercial-painting-newport-news" className="hover:text-brand">Commercial painting — Newport News</a></li>
              <li><a href="/office-painting-hampton" className="hover:text-brand">Office painting — Hampton</a></li>
              <li><a href="/medical-office-painting-newport-news" className="hover:text-brand">Medical office painting</a></li>
              <li><a href="/commercial-painting-norfolk" className="hover:text-brand">Commercial painting — Norfolk</a></li>
              <li><a href="/restaurant-painting-hampton-roads" className="hover:text-brand">Restaurant painting — Hampton Roads</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-wrap gap-x-4 gap-y-2 items-center">
          {badges.map((b) => (
            <span
              key={b}
              className="text-[11px] uppercase tracking-wider text-cream/60 border border-cream/20 rounded-full px-3 py-1"
            >
              {b}
            </span>
          ))}
        </div>

        <div className="mt-8 text-xs text-cream/40">
          © {new Date().getFullYear()} Alvy Color Changes LLC · All rights reserved ·{' '}
          <a href="/privacy" className="hover:text-brand underline-offset-2 hover:underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
