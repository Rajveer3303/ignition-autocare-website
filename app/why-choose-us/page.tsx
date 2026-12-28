import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CustomerVideo from "@/components/CustomerVideo";
import Link from "next/link";
import { ShieldCheckIcon, GaugeIcon, WrenchIcon, CarIcon, TagIcon, WheelIcon, DiscIcon } from "@/components/Icons";
import { REVIEW_STATS } from "@/lib/site";
import ServiceLink from "@/components/ServiceLink";
import { bookingUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Why Choose Our Garage in Castleford? | Ignition Autocare",
  description:
    "Why choose our garage in Castleford? Bosch Approved, a free video health check with every service, courtesy cars and 300+ tyres in stock.",
};

const REASONS = [
  {
    icon: <ShieldCheckIcon />,
    title: "Bosch Approved Garage",
    text: "We've been independently assessed and approved by Bosch against their standard for equipment, training and workshop processes. Not self-certified — externally evaluated.",
    link: "/bosch-approved",
    linkLabel: "What Bosch Approved means →",
    highlight: true,
  },
  {
    icon: <CarIcon />,
    title: "Free Video Health Check",
    text: "Every service customer receives a video walkaround inspection sent directly to their phone — showing exactly what we found before you agree to any additional work.",
    link: "/video-health-check",
    linkLabel: "How it works →",
    highlight: true,
  },
  {
    icon: <WrenchIcon />,
    title: "Free Collection & Delivery",
    text: "We pick up your car from home or work, service it at our garage in Castleford, and return it to you. No need to take time off or arrange transport.",
    link: "/collection-delivery-service",
    linkLabel: "Find out more →",
    highlight: false,
  },
  {
    icon: <GaugeIcon />,
    title: "Courtesy Cars Available",
    text: "Need to stay on the road while your car is with us? We offer courtesy vehicles so your day isn't disrupted. Subject to availability — ask when booking.",
    link: "/courtesy-cars",
    linkLabel: "Courtesy car details →",
    highlight: false,
  },
  {
    icon: <WheelIcon />,
    title: "300+ Tyres in Stock",
    text: "Budget to premium — Michelin, Continental and more — with same-day fitting. We carry enough stock to sort most fittings the day you call.",
    link: "/tyres",
    linkLabel: "See tyre options →",
    highlight: false,
  },
  {
    icon: <DiscIcon />,
    title: "Modern Diagnostic Equipment",
    text: "We use the same Bosch diagnostic tools found in main dealer workshops. When your warning light comes on, we find the actual cause — not our best guess.",
    link: "/diagnostics",
    linkLabel: "About our diagnostics →",
    highlight: false,
  },
  {
    icon: <ShieldCheckIcon />,
    title: "Genuine & Quality-Matched Parts",
    text: "We use OEM-equivalent or genuine manufacturer parts. No cheap alternatives that fail early and end up costing you more in the long run.",
    link: null,
    linkLabel: null,
    highlight: false,
  },
  {
    icon: <TagIcon />,
    title: "Transparent, Upfront Pricing",
    text: "The price you're quoted is the price you pay. We explain everything before we start and don't add work without asking. No invoice surprises.",
    link: "/book",
    linkLabel: "Get an instant price →",
    highlight: false,
  },
  {
    icon: <CarIcon />,
    title: "Your Local Garage in Castleford",
    text: "Colorado Way, Glasshoughton, Castleford, WF10 4FA — easy to reach, with free on-site parking. Mon–Fri 8am–6pm, Saturday 8am–4pm.",
    link: "/contact-us",
    linkLabel: "Get directions →",
    highlight: false,
  },
  {
    icon: <ShieldCheckIcon />,
    title: `${REVIEW_STATS.rating} Stars on Google`,
    text: `${REVIEW_STATS.rating} from ${REVIEW_STATS.count} reviews. Not a number we manufactured — it's the average of what customers say after they've used us.`,
    link: "/reviews",
    linkLabel: "Read the reviews →",
    highlight: false,
  },
  {
    icon: <GaugeIcon />,
    title: "29+ Years Experience",
    text: "Over 29 years of motor trade expertise, now at our garage in Castleford, across all makes and models, from everyday hatchbacks to prestige vehicles.",
    link: "/about",
    linkLabel: "Our story →",
    highlight: false,
  },
  {
    icon: <ShieldCheckIcon />,
    title: "DVSA Approved MOT Station",
    text: "MOTs at our garage in Castleford are carried out by DVSA-certified testers on authorised testing equipment. Official testing and honest results.",
    link: "/mot",
    linkLabel: "Book an MOT →",
    highlight: false,
  },
];

export default function WhyChooseUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 pb-12 pt-10 text-center text-white sm:pt-14">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-200">
            Why Ignition Autocare?
          </p>
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Why Choose Our Garage in Castleford?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
            We could say &ldquo;we&apos;re the best&rdquo;. Instead, this page shows you what that looks like at our garage in Castleford.
          </p>
        </Reveal>
      </section>

      <CustomerVideo />

      {/* Reasons grid */}
      <section className="container-site py-10 sm:py-16">
        <SectionHeader
          eyebrow="The Reasons"
          title="What Makes Us Different"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08}>
              <ServiceLink
                href={r.link ?? bookingUrl()}
                name={r.title}
                location="why_card"
                className={`flex h-full flex-col rounded-2xl border p-6 transition hover:border-brand-300 hover:shadow-card-hover active:bg-brand-50 ${
                  r.highlight
                    ? "border-brand-200 bg-brand-50"
                    : "border-ink-900/5 bg-white shadow-card"
                }`}
              >
                <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${r.highlight ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-600"}`}>
                  {r.icon}
                </span>
                <h3 className="font-heading text-lg font-bold text-ink-900">{r.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{r.text}</p>
                <span className="mt-4 text-sm font-semibold text-brand-600">{r.linkLabel ?? "Book online →"}</span>
              </ServiceLink>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Strong CTA */}
      <section className="bg-brand-600">
        <div className="container-site py-16 text-center sm:py-20">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Book?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
            Enter your reg for an instant price from our garage in Castleford. No payment upfront. No card required. Same-day and next-day bookings often available.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/book" className="rounded-2xl bg-white px-10 py-4 text-lg font-extrabold text-brand-700 shadow-lg transition hover:bg-brand-50">
              Book Online — Get an Instant Price
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
