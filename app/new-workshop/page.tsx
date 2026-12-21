import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactButtons from "@/components/ContactButtons";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { serif } from "@/lib/serif";

export const metadata: Metadata = {
  title: "Our New Workshop Next Door | Ignition Autocare Castleford",
  description:
    "Ignition Autocare's new Castleford workshop: 11 new ramps, 2 Class 7 MOT bays, Hunter wheel alignment for vans and 5 courtesy vans. RAC Approved.",
};

const STATS = [
  { n: "11", label: "new ramps" },
  { n: "2", label: "Class 7 MOT bays" },
  { n: "5", label: "courtesy vans" },
];

const POINTS = [
  {
    title: "Class 7 MOTs",
    text: "Two dedicated Class 7 MOT bays for larger vans (3,000–3,500kg).",
  },
  {
    title: "Hunter wheel alignment for vans",
    text: "Hunter alignment equipment set up for vans as well as cars, to stop uneven tyre wear and keep vans driving straight.",
  },
  {
    title: "5 courtesy vans",
    text: "If your van is with us, you can keep working in one of ours.",
  },
  {
    title: "RAC Approved",
    text: "We're an RAC Approved garage, as well as a Bosch Approved Garage.",
  },
];

export default function NewWorkshopPage() {
  return (
    <>
      <section className="bg-[#f8f2ea] pt-20">
        <div className="mx-auto max-w-5xl px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-16">
          <div className={`${serif.className} flex items-center justify-between text-lg font-semibold text-brand-800 sm:text-xl`}>
            <span>Ignition Autocare</span>
            <span>Castleford</span>
          </div>

          <h1 className={`${serif.className} mt-6 text-[2.75rem] font-medium leading-[1.02] tracking-tight text-ink-900 sm:text-7xl`}>
            Our new workshop next door
          </h1>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-800/20 bg-white px-4 py-1.5 text-sm font-semibold text-brand-800">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path fillRule="evenodd" d="M10 1.5l2.4 1.7 2.9.1.9 2.8 2.3 1.8-.9 2.8.9 2.8-2.3 1.8-.9 2.8-2.9.1L10 18.5l-2.4-1.7-2.9-.1-.9-2.8-2.3-1.8.9-2.8-.9-2.8 2.3-1.8.9-2.8 2.9-.1L10 1.5zm3.7 6.2a.75.75 0 00-1.1-1l-3.6 4-1.6-1.6a.75.75 0 10-1.1 1.1l2.2 2.2a.75.75 0 001.1 0l4.1-4.7z" clipRule="evenodd" />
            </svg>
            RAC Approved · Bosch Approved Garage
          </span>

          <Reveal>
            <div className="mt-8 overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(15,23,42,0.45)] ring-1 ring-ink-900/10">
              <Image
                src="/images/new-workshop/workshop-night-v2.jpg"
                alt="The new Ignition Autocare workshop lit up at night, with an Ignition courtesy van parked outside"
                width={1183}
                height={1540}
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="h-auto w-full sm:aspect-[16/10] sm:object-cover sm:object-[center_55%]"
              />
            </div>
          </Reveal>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-brand-800/20 text-center">
            {STATS.map((s) => (
              <div key={s.label} className="px-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className={`${serif.className} text-5xl font-medium text-brand-800 sm:text-6xl`}>{s.n}</dd>
                <dd className="mt-1 text-sm text-ink-700 sm:text-lg">{s.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-center text-lg text-ink-700 sm:text-2xl">
            Hunter wheel alignment for vans
          </p>

          <hr className="mx-auto mt-10 border-brand-800/40" />

          <p className={`${serif.className} mt-8 text-2xl font-medium leading-snug text-ink-900 sm:text-4xl`}>
            5 courtesy vans ready to keep you working.
          </p>

          <ContactButtons
            className="mt-8"
            size="lg"
            message="Hi Ignition Autocare! I'd like to book my van in at your new workshop."
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className={`${serif.className} text-3xl font-medium text-ink-900 sm:text-5xl`}>What&apos;s new</h2>
          <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {POINTS.map((p) => (
              <Reveal key={p.title}>
                <div className="border-t-2 border-brand-800 pt-4">
                  <h3 className="text-xl font-bold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-ink-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#f8f2ea] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className={`${serif.className} text-2xl font-medium text-ink-900 sm:text-3xl`}>We&apos;re hiring</p>
              <p className="mt-1 text-ink-600">More ramps means we need more people. Come and work with us.</p>
            </div>
            <Link
              href="/careers"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-ink-900 px-6 py-3 font-bold text-white transition hover:bg-ink-700 sm:mt-0"
            >
              See jobs →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
