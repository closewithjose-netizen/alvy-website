import Link from 'next/link';
import Footer from '../../components/Footer';

const SITE_URL = 'https://www.alvarezpainters.com';
const UPDATED = 'November 30, 2026';

export const metadata = {
  title: 'Privacy Policy | Alvarez Painters',
  description:
    'How Alvarez Painters (Alvy Color Changes LLC) collects, uses, and protects the information you share when you request an estimate or contact us.',
  alternates: { canonical: `${SITE_URL}/privacy` },
  robots: { index: true, follow: true }
};

const sections = [
  {
    h: 'Who we are',
    p: [
      'Alvarez Painters is the trade name of Alvy Color Changes LLC, a painting contractor based in Newport News, Virginia. This policy explains what information we collect through alvarezpainters.com, our ads, and our lead forms, and how we use it.'
    ]
  },
  {
    h: 'Information we collect',
    p: [
      'When you request an estimate or contact us, we collect what you give us: your name, phone number, email address, property or business address, project details, and any photos or messages you send.',
      'Like most websites, our hosting provider automatically records basic technical data such as IP address, browser type, and pages visited. We use it only to keep the site working and secure.',
      'If you submit a lead form on Facebook, Instagram, or Google, that platform shares the information you entered with us.'
    ]
  },
  {
    h: 'How we use it',
    p: [
      'We use your information to respond to your request, schedule walkthroughs, prepare estimates and contracts, perform and invoice the work, and follow up about your project.',
      'We may send you occasional updates about our services. You can ask us to stop at any time.'
    ]
  },
  {
    h: 'How we share it',
    p: [
      'We do not sell or rent your personal information.',
      'We share it only with service providers that help us run the business, such as our CRM, email, text messaging, scheduling, and payment tools, and with crew members who need it to complete your job. We may also disclose information when required by law.'
    ]
  },
  {
    h: 'Text messages',
    p: [
      'If you give us your phone number, we may text you about your estimate or project. Message and data rates may apply. Reply STOP to opt out at any time. Mobile numbers and text opt-in consent are never shared with third parties for their marketing.'
    ]
  },
  {
    h: 'Cookies and advertising',
    p: [
      'Our site and ads may use cookies or similar tools from Google and Meta to measure ad performance and show relevant ads. You can control these through your browser settings and the ad settings in your Google and Meta accounts.'
    ]
  },
  {
    h: 'How long we keep it',
    p: [
      'We keep project and customer records as long as needed for warranty, tax, and legal purposes, then delete or anonymize them.'
    ]
  },
  {
    h: 'Your choices',
    p: [
      'You can ask us to see, correct, or delete the information we hold about you, or to stop contacting you. Email jose@alvarezpainters.com or call (757) 719-6269 and we will respond within a reasonable time.'
    ]
  },
  {
    h: 'Children',
    p: [
      'Our services are for adults. We do not knowingly collect information from children under 13.'
    ]
  },
  {
    h: 'Changes',
    p: [
      'We may update this policy. The date at the top shows the latest version.'
    ]
  }
];

export default function PrivacyPage() {
  return (
    <main className="bg-cream min-h-screen">
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold">
          Alvarez <span className="text-brand">Painters</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">Home</Link>
          <Link href="/#estimate" className="hover:text-ink">Free estimate</Link>
        </nav>
      </header>

      <section className="container-page pt-10 pb-20 max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          Privacy Policy
        </h1>
        <p className="text-ink/50 mt-3 text-sm">Last updated {UPDATED}</p>

        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
              {s.p.map((t, i) => (
                <p key={i} className="text-ink/70 mt-3 leading-relaxed">
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>

        <p className="text-ink/70 mt-10">
          Alvy Color Changes LLC · Newport News, Virginia ·{' '}
          <a href="mailto:jose@alvarezpainters.com" className="text-brand">
            jose@alvarezpainters.com
          </a>{' '}
          ·{' '}
          <a href="tel:+17577196269" className="text-brand">
            (757) 719-6269
          </a>
        </p>
      </section>
      <Footer />
    </main>
  );
}
