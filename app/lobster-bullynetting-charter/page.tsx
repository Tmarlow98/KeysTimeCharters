import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingCTA from '@/components/BookingCTA';
import SectionHeading from '@/components/SectionHeading';
import TripCard from '@/components/TripCard';
import CallToBook from '@/components/CallToBook';
import FAQ from '@/components/FAQ';
import { TRIPS } from '@/lib/trips';
import { site } from '@/lib/site';
import { faqSchema, serviceSchema } from '@/lib/seo';
import type { FAQItem } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Lobster Bullynetting Charter | Keys Time Charters',
  description:
    'Private nighttime lobster bullynetting charters out of Key Biscayne — spot spiny lobster with lights and net them from the boat, no swimming required. $600 for a 4-hour trip.',
  alternates: { canonical: `${site.url}/lobster-bullynetting-charter` },
  openGraph: {
    title: 'Lobster Bullynetting Charter | Keys Time Charters',
    description:
      'A nighttime bullynetting hunt for spiny lobster in Biscayne Bay — netted right from the boat, no swimming required.',
    url: `${site.url}/lobster-bullynetting-charter`,
    images: [{ url: '/images/lobsterCover.jpeg', width: 1600, alt: 'A haul of spiny lobster caught bullynetting out of Key Biscayne' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/lobsterCover.jpeg'],
  },
  keywords: ['lobster bullynetting miami', 'key biscayne lobster charter', 'biscayne bay lobster charter', 'crandon park lobster charter', 'miami lobster mini season'],
};

const RELATED = TRIPS.filter((t) => t.href !== '/lobster-bullynetting-charter');

const LOBSTER_FAQS: FAQItem[] = [
  {
    question: 'Do I need my own fishing license for a lobster trip?',
    answer:
      'No. Guests fishing with us are covered under the charter vessel license, including our Charter Lobster Permit — the same way rod-and-reel fishing is covered on our other trips. Nobody in your group needs to buy an individual saltwater fishing license or lobster permit to fish with us.',
  },
  {
    question: "What's the difference between mini-season and the regular season?",
    answer:
      "Florida's two-day sport season falls on the last consecutive Wednesday and Thursday of July — July 29–30 in 2026 — followed by the regular season from August 6 through March 31. Mini-season is the busiest, most crowded window on the water; the regular season gives you more room and calmer conditions. We run trips for both — tell us which window you're looking at when you book.",
  },
  {
    question: 'Do I need to get in the water or know how to dive?',
    answer:
      "No. Our bullynetting trips are done entirely from the boat — we idle quietly over the grass flats at night, sweep the bottom with bright lights, and net lobster right from the gunwale as we spot them. Nobody swims or dives, so there's no certification or water-comfort requirement at all. It's one of the more accessible trips we run.",
  },
  {
    question: 'What do I get to keep, and are there size or bag limits?',
    answer:
      "Everything you legally harvest within FWC limits is yours to keep. Carapace must measure over 3 inches, checked in the water with a gauge before it comes aboard. Fishing out of Key Biscayne, the daily bag limit is 12 per person during mini-season and 6 per person during the regular season (Monroe County and Biscayne National Park run a flat 6-per-day limit instead), and limits can shift season to season — we stay current on the rules and keep your catch legal on the water. We'll help clean and bag everything back at the dock.",
  },
];

export default function LobsterBullynettingPage() {
  return (
    <>
      <Header />
      <main id="main">

        {/* Hero */}
        <section
          aria-labelledby="lobster-hero-title"
          className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-ink-900"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover"
            style={{ backgroundImage: 'url("/images/lobsterCover.jpeg"), linear-gradient(135deg,#0b2238,#1f4361)', backgroundPosition: 'center 55%' }}
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-transparent" />
          <div className="container-prose pb-14 pt-32 text-white">
            <span className="eyebrow !text-flats-200">Mini-Season &amp; Regular Season</span>
            <h1 id="lobster-hero-title" className="mt-4 font-display text-4xl font-semibold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
              Lobster Bullynetting Charter
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              A nighttime hunt for Florida spiny lobster in Biscayne Bay — spotted with lights, netted right from the boat, no swimming required.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallToBook className="btn-primary bg-flats-500 hover:bg-flats-600" />
              <a href={site.emailHref} className="btn-secondary">Email Us</a>
            </div>
            <p className="mt-3 text-sm text-white/60">
              $600 for a 4-hour private trip, 8 PM–12 AM —{' '}
              <a href="/pricing" className="underline underline-offset-2 transition-colors hover:text-white/80">
                see all pricing
              </a>
            </p>
          </div>
        </section>

        {/* Photo gallery */}
        <section aria-labelledby="lobster-gallery" className="bg-white py-20 md:py-28">
          <div className="container-prose">
            <SectionHeading eyebrow="Recent Trips" title="A night on the flats." align="center" />
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                { src: '/images/lobsterCover.jpeg', alt: 'A haul of spiny lobster caught bullynetting out of Key Biscayne' },
                { src: '/images/CaptainWithLobster.jpeg', alt: 'Captain Tyler Marlow with a bully net and spiny lobster on a night charter' },
                { src: '/images/LobsterInTheWater.jpeg', alt: 'A spiny lobster spotted in the shallows during a Biscayne Bay bullynetting trip' },
              ].map((photo) => (
                <figure key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-100">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Overview */}
        <section aria-labelledby="lobster-overview" className="bg-sand-50 py-20 md:py-28">
          <div className="container-prose">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="About This Trip"
                  title="A nighttime hunt for spiny lobster, done right."
                />
                <div className="mt-6 space-y-4 text-ink-700 leading-relaxed">
                  <p>
                    Bullynetting is a boat-based hunt for spiny lobster — no swimming required. We idle quietly over the shallow grass flats of Biscayne Bay after dark, sweep the bottom with bright lights, and when a lobster shows itself, you scoop it up with a long-handled bully net right from the boat. Everyone stays dry the whole trip.
                  </p>
                  <p>
                    Trips run at night, when lobster leave their daytime holes and spread out across the open flats to feed — that's when they're easiest to spot and net. We run both the two-day sport season at the end of July and the regular season that follows, timed around the tides and moon.
                  </p>
                  <p>
                    This trip suits beginners who've never bullynetted before and experienced hunters who want a guide who knows where the lobster move at night. Since nobody gets in the water, it's an easy, low-effort trip for kids, older guests, or anyone who'd rather not dive.
                  </p>
                  <p className="text-sm">
                    <a href="/meet-your-captain" className="font-medium text-flats-600 transition-colors hover:text-flats-700">
                      Meet Captain Tyler →
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <SectionHeading eyebrow="Know Before You Go" title="Season and regulations." />
                <ul className="mt-6 space-y-4">
                  {[
                    { name: 'Mini-Season', detail: 'The two-day sport season falls on the last consecutive Wednesday and Thursday of July — July 29–30 in 2026. The busiest window on the water.' },
                    { name: 'Regular Season', detail: 'Runs August 6 through March 31, with more room to fish and calmer conditions than mini-season.' },
                    { name: 'License & Permit', detail: 'Covered under our charter vessel license and Charter Lobster Permit — no individual license or permit needed to fish with us.' },
                    { name: 'Size & Method', detail: 'Carapace must measure over 3 inches, checked in the water with a gauge at all times. Legal gear is hand, hoop net, or bully net only — no spears or puncturing devices.' },
                    { name: 'Bag Limit', detail: 'Twelve lobster per person per day during mini-season, six per day during the regular season — the Miami-Dade limit outside Monroe County and Biscayne National Park. We confirm the current limit before every trip.' },
                  ].map((s) => (
                    <li key={s.name} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flats-500" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-ink-900">{s.name}</p>
                        <p className="mt-0.5 text-sm text-ink-600">{s.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What to expect */}
        <section aria-labelledby="lobster-expect" className="bg-white py-20 md:py-28">
          <div className="container-prose">
            <SectionHeading
              eyebrow="What to Expect"
              title="How a bullynetting night runs."
              align="center"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Departure', body: 'Trips run 8 PM to midnight. We meet at Crandon Park Marina in Key Biscayne at 8 PM and fish until 12 AM — confirmed a few days before your trip.' },
                { label: 'The Gear', body: 'Long-handled bully nets, bright spotting lights, a catch bag, and a measuring gauge are all provided. No mask, fins, or snorkel needed.' },
                { label: 'The Boat', body: 'A shallow-draft flats skiff gets us onto the grass flats and channels where lobster feed at night, rigged with lights for spotting.' },
                { label: 'Skill Level', body: 'No swimming or diving required — you stay in the boat the whole trip. Beginners welcome; we\'ll teach the netting technique as we go.' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-ink-100 bg-sand-50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-flats-600">{item.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related trips */}
        <section aria-labelledby="lobster-related" className="bg-sand-50 py-20 md:py-28">
          <div className="container-prose">
            <SectionHeading eyebrow="Other Trips" title="More water to fish." />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {RELATED.map((trip) => <TripCard key={trip.href} trip={trip} />)}
            </div>
          </div>
        </section>

        <FAQ faqs={LOBSTER_FAQS} />
        <BookingCTA />
      </main>
      <Footer />

      {/* JSON-LD: FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(LOBSTER_FAQS)) }}
      />
      {/* JSON-LD: Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Lobster Bullynetting Charter',
              description:
                'Private nighttime lobster bullynetting charters out of Key Biscayne — spot spiny lobster with lights and net them from the boat during mini-season and the regular season.',
              url: `${site.url}/lobster-bullynetting-charter`,
              image: `${site.url}/images/lobsterCover.jpeg`,
              areaServed: ['Key Biscayne', 'Biscayne Bay', 'Miami-Dade County'],
              offers: [
                { name: '4-Hour Charter', price: 600, duration: '4-hour private trip, 8 PM–12 AM, up to 2 guests' },
              ],
            })
          ),
        }}
      />
    </>
  );
}
