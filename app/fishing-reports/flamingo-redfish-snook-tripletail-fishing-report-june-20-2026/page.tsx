import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import { faqSchema, blogPostingSchema, breadcrumbSchema } from '@/lib/seo';
import type { FAQItem } from '@/lib/seo';
import { getReportOrThrow } from '@/lib/fishing-reports';

const report = getReportOrThrow('flamingo-redfish-snook-tripletail-fishing-report-june-20-2026');

export const metadata: Metadata = {
  title: report.title,
  description: report.summary,
  alternates: {
    canonical: `${site.url}/fishing-reports/${report.slug}`,
  },
  openGraph: {
    title: report.title,
    description: report.summary,
    url: `${site.url}/fishing-reports/${report.slug}`,
  },
};

const REPORT_FAQS: FAQItem[] = [
  {
    question: 'Why is the first hour of light so important for redfish near Flamingo in summer?',
    answer:
      'In June and July the sun gets brutal fast — once it climbs, the shallow flats heat up and the fish feel it. That first hour after sunrise is when the water is still comfortable, the light angle is low enough that the fish are not spooked by shadows, and the tide is usually moving. All three line up briefly and then the window closes. On this trip the first spot produced most of the day\'s fish in that early stretch.',
  },
  {
    question: 'What does it mean when redfish are tailing?',
    answer:
      'Tailing means the fish have their heads down feeding in shallow water and their tails are breaking the surface. It is one of the most exciting things you can see on a flat because the fish are actively eating, fully committed, and if you put the bait in front of them they will eat it. A low incoming tide on a flat with visible tailing fish is about as good as backcountry fishing gets.',
  },
  {
    question: 'Why does the bite slow down after 9 am in June near Flamingo?',
    answer:
      'The sun angle and heat are the main factors. As the sun climbs higher the light penetrates the water differently and fish on open flats become wary. The air temperature also rises fast in June and the shallows warm quickly. Fish that were actively feeding in the first couple hours of light will sit down and stop committing once conditions get uncomfortable. The early bite is not a suggestion — it is the window.',
  },
  {
    question: 'What is a tripletail and how do you catch one near Flamingo?',
    answer:
      'Tripletail are an odd, prehistoric-looking fish that hang near floating debris, crab trap buoys, and other structure at or near the surface. They are not a target species most people plan for — you find them by scanning the water. Near Flamingo you will occasionally see one floating alongside a channel marker or piece of grass. They eat well and fight hard for their size. This one was small but a fun bonus on an already solid morning.',
  },
];

const REPORT_URL = `${site.url}/fishing-reports/${report.slug}`;

export default function FlamingoRedfishSnookTripletailJune20ReportPage() {
  return (
    <>
      <Header />
      <main id="main">

        {/* Article header */}
        <section
          aria-labelledby="report-title"
          className="bg-ink-900 pb-6 pt-20 text-white md:pb-8 md:pt-24"
        >
          <div className="container-prose">
            <Link
              href="/fishing-reports"
              className="inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-flats-200"
            >
              ← Fishing Reports
            </Link>
            <time
              dateTime={report.datePublished}
              className="mt-3 block text-xs font-semibold uppercase tracking-widest text-flats-300"
            >
              {report.date}
            </time>
            <h1
              id="report-title"
              className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl"
            >
              Flamingo Fishing Report: Tailing Redfish at First Light
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              A low incoming tide and a low sun put redfish on the tail at the first spot —
              6 reds, 2 snook, and a tripletail before the summer heat tightened everything down.
            </p>
          </div>
        </section>

        {/* Article body */}
        <section className="bg-white pt-8 pb-16 md:pt-10 md:pb-20">
          <div className="container-prose">
            <div className="mx-auto max-w-3xl text-[17px] leading-relaxed text-ink-800">

              <Image
                src="/images/JohnBigRed06202026.jpeg"
                alt="Angler holding a redfish caught on the tailing flat at first light near Flamingo"
                width={800}
                height={600}
                className="mb-6 w-full rounded-2xl"
                priority
              />

              <h2 className="mt-0 font-display text-2xl font-semibold text-ink-900">
                The Setup
              </h2>
              <p className="mt-4">
                June 20th out of{' '}
                <Link
                  href="/flamingo-fishing-charter"
                  className="text-flats-600 underline underline-offset-2 transition-colors hover:text-flats-700"
                >
                  Flamingo
                </Link>
                . Hot, sunny day in the forecast with a light 7 to 10 mph south wind. The tide was
                low and incoming early, which is exactly what you want in summer — low water
                concentrates fish and the incoming push gets them moving and feeding. The plan was to
                be on the first flat before the sun got up and make the most of that early window
                before the heat took over.
              </p>

              <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">
                Tailing Reds at First Light
              </h2>
              <p className="mt-4">
                The first spot was the best spot of the day by a wide margin. The sun was low and
                just coming up, the tide was low and starting to push, and redfish were tailing
                everywhere across the flat. When that combination lines up, you fish it hard and
                fast because it does not last.
              </p>
              <p className="mt-4">
                The fish were cooperative — they were feeding with their heads down and their tails
                up, fully committed, and they were not hard to convince. We made casts to tailing
                fish and they ate. That is not always how it goes on a tailing flat, but this
                morning the stars were aligned.
              </p>

              <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">
                The One That Ate Twice
              </h2>
              <p className="mt-4">
                The standout moment of the morning was a fish that ate, came off on the hookset,
                and then — on the very next cast to the same spot — ate again. That almost never
                happens. Usually a redfish that feels the hook and shakes off is done. It knows
                something is wrong and it leaves. This one came back immediately and committed a
                second time. It was one of those things you talk about on the ride home.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Image
                  src="/images/RedfishTyler06202026.jpeg"
                  alt="Captain Tyler holding a redfish caught on the tailing flat at first light near Flamingo"
                  width={600}
                  height={600}
                  className="w-full rounded-2xl"
                />
                <Image
                  src="/images/Redfish106202026.jpeg"
                  alt="Redfish caught on the low incoming tide near Flamingo on June 20, 2026"
                  width={600}
                  height={600}
                  className="w-full rounded-2xl"
                />
              </div>

              <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">
                After 9 AM — Heat Wins
              </h2>
              <p className="mt-4">
                Once the sun got up and the heat settled in, the bite slowed considerably. We
                moved around a lot and were only able to manage 2 snook after 9 o&apos;clock. The
                redfish that had been so willing at first light shut down. That is the pattern in
                June — you get a window and then the summer heat narrows it fast.
              </p>
              <p className="mt-4">
                We also picked up a small tripletail along the way, which is always a fun find.
                They are not something you plan for — you spot them and you make a cast.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Image
                  src="/images/Redfish206202026.jpeg"
                  alt="Redfish held boatside near Flamingo backcountry flats"
                  width={600}
                  height={600}
                  className="w-full rounded-2xl"
                />
                <Image
                  src="/images/BiggerSnook06202026.jpeg"
                  alt="Angler holding a snook caught near Flamingo after the morning redfish bite"
                  width={600}
                  height={600}
                  className="w-full rounded-2xl"
                />
              </div>

              <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">
                How the Day Finished
              </h2>
              <p className="mt-4">
                6 redfish, 2 snook, and a small tripletail. The first two hours produced most of
                the action. That is going to be the story throughout the summer out of{' '}
                <Link
                  href="/backcountry-fishing-everglades"
                  className="text-flats-600 underline underline-offset-2 transition-colors hover:text-flats-700"
                >
                  Flamingo
                </Link>
                {' '}— be on the water early, target the fish that are actively tailing on the low
                incoming, and make the most of that first-light window before the heat takes over.
              </p>

              <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">
                What&apos;s Biting Right Now
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  { label: 'Redfish', body: 'tailing on low incoming flats at first light — very cooperative in that early window, slow down hard once the sun gets up' },
                  { label: 'Snook', body: 'present but harder to find after 9 am; managed 2 after the redfish bite slowed — fish cover and shade as the heat builds' },
                  { label: 'Tripletail', body: 'small one picked up on the move — scan near floating debris and channel markers, they are a fun bonus this time of year' },
                  { label: 'Tides', body: 'low incoming early is the setup — concentrates fish on the flats and gets them tailing and feeding' },
                  { label: 'Conditions', body: 'hot and sunny with a light south wind; the early window is short in June, be on the water at or before first light' },
                ].map((item) => (
                  <li key={item.label} className="flex gap-2">
                    <span className="shrink-0 text-flats-500" aria-hidden="true">—</span>
                    <span>
                      <strong className="font-semibold text-ink-900">{item.label}</strong>
                      {' '}
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>

              <hr className="my-10 border-ink-100" />

              <h2 className="font-display text-2xl font-semibold text-ink-900">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-6">
                {REPORT_FAQS.map((item) => (
                  <div key={item.question}>
                    <p className="font-semibold text-ink-900">{item.question}</p>
                    <p className="mt-2">{item.answer}</p>
                  </div>
                ))}
              </div>

              <hr className="my-10 border-ink-100" />

              <h2 className="font-display text-2xl font-semibold text-ink-900">
                Related Pages
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {report.relatedPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="flex items-center justify-between rounded-xl border border-ink-100 bg-white px-5 py-4 text-sm font-semibold text-ink-800 shadow-card transition-colors hover:border-flats-300 hover:text-flats-700"
                    >
                      {page.label}
                      <span aria-hidden="true" className="ml-3 text-flats-400">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/fishing-reports"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-flats-600 transition-colors hover:text-flats-700"
              >
                ← More fishing reports
              </Link>

              <hr className="my-10 border-ink-100" />

              <p>
                Ready to fish Flamingo?{' '}
                <Link
                  href="/contact"
                  className="text-flats-600 underline underline-offset-2 transition-colors hover:text-flats-700"
                >
                  Book a Flamingo backcountry fishing charter
                </Link>
                {' '}and we&apos;ll put together a plan around the tides and current conditions.
              </p>

            </div>
          </div>
        </section>

      </main>
      <Footer />

      {/* JSON-LD: BlogPosting */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            blogPostingSchema({
              title: report.title,
              description: report.summary,
              url: REPORT_URL,
              datePublished: report.datePublished,
              dateModified: report.dateModified,
              authorName: 'Captain Tyler Marlow',
              image: report.image ? `${site.url}${encodeURI(report.image)}` : undefined,
            })
          ),
        }}
      />

      {/* JSON-LD: BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: site.url },
              { name: 'Fishing Reports', url: `${site.url}/fishing-reports` },
              { name: report.title, url: REPORT_URL },
            ])
          ),
        }}
      />

      {/* JSON-LD: FAQPage — fed from the same array rendered above */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(REPORT_FAQS)) }}
      />
    </>
  );
}
