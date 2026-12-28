import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import FeatureCard from "@/components/FeatureCard";
import HomeHero from "@/components/HomeHero";
import ProcessSteps from "@/components/ProcessSteps";
import RegLookupForm from "@/components/RegLookupForm";
import Reveal from "@/components/Reveal";
import ReviewStrip from "@/components/ReviewStrip";
import CustomerVideo from "@/components/CustomerVideo";
import VideoHealthCheck from "@/components/VideoHealthCheck";
import TeamStrip from "@/components/TeamStrip";
import LocalArea from "@/components/LocalArea";
import SectionHeader from "@/components/SectionHeader";
import ServiceLink from "@/components/ServiceLink";
import Testimonials from "@/components/Testimonials";
import {
  CarIcon,
  CheckIcon,
  ClockIcon,
  DiscIcon,
  GaugeIcon,
  HeartIcon,
  ShieldCheckIcon,
  TagIcon,
  TruckIcon,
  WheelIcon,
  WrenchIcon,
} from "@/components/Icons";
import { HOME_FAQS, REVIEW_STATS } from "@/lib/site";
import { BLOG_POSTS } from "@/lib/blog";
import { bookingUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "MOT & Car Garage in Castleford | Ignition Autocare",
  description:
    "Looking for the best car garage in Castleford? Ignition Autocare does MOTs, servicing, brakes, tyres and repairs at honest prices. Book online in minutes.",
};

const FEATURE_CARDS = [
  {
    title: "Free Collection & Delivery",
    text: "From work or home to our garage",
    icon: <TruckIcon />,
  },
  {
    title: "Free Courtesy Cars",
    text: "Stay on the move while your car is at our garage",
    icon: <CarIcon />,
  },
  {
    title: 'No Surprise Bill Promise',
    text: "No work carried out without approval.",
    icon: <ShieldCheckIcon />,
  },
  {
    title: "Video Health Check With Every Service",
    text: "More transparency. Total peace of mind.",
    icon: <GaugeIcon />,
  },
];

const ABOUT_BULLETS = [
  "MOT Castleford bookings with DVSA-approved testers",
  "Car servicing Castleford (interim, full, and major services)",
  "Vehicle diagnostics Castleford for warning lights and fault codes",
  "Brake repairs Castleford including pads, discs, and fluid checks",
  "Wheel alignment Castleford with precision tracking",
  "Tyres Castleford – supply, fitting & balancing",
];

const WHY_CHOOSE = [
  {
    title: "Experience",
    text: "Over 29 years' experience in Castleford car repairs & servicing",
    icon: <ShieldCheckIcon />,
  },
  {
    title: "Transparent Pricing",
    text: "No hidden extras, only honest garage prices for MOT & repairs",
    icon: <TagIcon />,
  },
  {
    title: "Door to Door Service",
    text: "Pick-up & drop-off service Castleford (home, office, or near Junction 32)",
    icon: <TruckIcon />,
  },
  {
    title: "Proudly Supporting Castleford Heroes",
    text: "Free Costa vouchers for NHS, Army, and local residents in Castleford",
    icon: <HeartIcon />,
  },
];

const SOLUTIONS = [
  {
    title: "Car Servicing",
    text: "Interim & full service for all makes/models",
    href: "/car-servicing",
    icon: <WrenchIcon />,
  },
  {
    title: "MOT Testing",
    text: "Fast, affordable, and DVSA-approved",
    href: "/mot",
    icon: <GaugeIcon />,
  },
  {
    title: "Wheel Alignment",
    text: "Accurate Wheel Alignment for Better Handling",
    href: "/wheel-alignment",
    icon: <WheelIcon />,
  },
  {
    title: "Brake Repairs",
    text: "Pads, discs, and hydraulic systems",
    href: "/brake-repairs",
    icon: <DiscIcon />,
  },
];

const PROCESS_STEPS = [
  { title: "Get a quick quote", text: "Enter Car reg & choose your service." },
  { title: "Book your day", text: "Choose a day that suits you, then drop your car off at our Castleford garage." },
  {
    title: "Pick-up or drop off",
    text: "We offer easy vehicle pick-up and delivery across Castleford.",
  },
  {
    title: "Drive away safe",
    text: "Our expert team completes the job — pay after the work is done.",
  },
];

const PRICING_PLANS = [
  {
    name: "MOT Testing",
    href: "/mot",
    features: [
      "Comprehensive inspection of all major vehicle components",
      "Brake, tyre, and suspension safety assessment",
      "Exhaust and emissions compliance check",
      "Lights, mirrors, and visibility system inspection",
      "Official MOT certificate with detailed results",
    ],
  },
  {
    name: "Full Servicing",
    href: "/car-servicing",
    features: [
      "All features from the Basic Maintenance Package",
      "Brake Inspection: Included",
      "Transmission Fluid Service",
      "Air Filter Replacement",
      "Free Costa Voucher",
    ],
  },
];

const HERO_OFFERS = [
  "Free Costa voucher for NHS & Army customers in Castleford – valid ID required",
  "Free Vehicle Health Check Castleford with first booking",
  "Referral Offers – recommend Ignition Autocare Castleford & get a free Costa voucher",
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Tagline */}
      <div className="container-site pt-8">
        <Reveal>
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-ink-200" />
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-ink-400">
              Quality you can <span className="text-brand-600">trust</span>. Service you can <span className="text-brand-600">rely on</span>.
            </p>
            <div className="h-px flex-1 bg-ink-200" />
          </div>
        </Reveal>
      </div>

      <VideoHealthCheck />

      {/* Payment Assist: approved wording only (see app/payment-finance/page.tsx) */}
      <section className="container-site py-10 sm:py-16">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-ink-900/5 bg-slate-50 p-5 sm:p-8 lg:p-10">
            <h2 className="section-title">Facing an unexpected repair?</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-500">
              <Link href="/payment-finance" className="font-semibold text-ink-900 underline underline-offset-2">
                Spread the cost at 0% interest with Payment Assist.
              </Link>{" "}
              Subject to status, credit and affordability checks. Terms and conditions apply. Late fees may apply.
            </p>
            <Image
              src="/images/payment-assist-banner.png"
              alt="Ask to pay with Payment Assist. Buy now pay later with 0% interest. Spread the cost. Credit subject to status. 18+. Terms and conditions apply. Missed payments may affect your credit file and your ability to obtain credit in the future."
              width={1800}
              height={587}
              className="mt-6 h-auto w-full rounded-2xl"
            />
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section className="bg-white">
        <div className="container-site grid items-center gap-12 py-10 sm:py-16 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <Image
              src="/images/garage/exterior-branded.jpg"
              alt="Ignition Autocare garage exterior in Castleford"
              width={1200}
              height={800}
              className="w-full rounded-3xl object-cover shadow-card"
            />
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="section-eyebrow">About Us</span>
              <h2 className="section-title">Your Local Independent Car Garage in Castleford</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-500">
                At Ignition Autocare, we combine{" "}
                <strong className="text-ink-900">29 years of motor trade expertise</strong> with a
                brand-new garage facility in Castleford. Whether you need{" "}
                <strong className="text-ink-900">MOT testing Castleford</strong>,{" "}
                <strong className="text-ink-900">full vehicle servicing</strong>, or quick{" "}
                <strong className="text-ink-900">brake repairs in Castleford</strong>, our team
                delivers dealership-level care at independent garage prices.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-500">
                We understand that Castleford drivers want{" "}
                <strong className="text-ink-900">
                  affordable, transparent, and reliable garage services
                </strong>
                . That&apos;s why we specialise in:
              </p>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {ABOUT_BULLETS.map((b, i) => (
                <Reveal key={b} delay={i * 0.06}>
                  <li className="flex items-start gap-3 text-sm font-medium text-ink-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {b}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TeamStrip />

      {/* Bosch certificate — proof for the "quality you can trust" claim */}
      <section className="container-site py-10 sm:py-16">
        <Reveal>
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-ink-900/5 bg-slate-50 p-5 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-12 lg:p-10">
            <Image
              src="/images/garage/bosch-certificate.jpg"
              alt="Bosch Car Service certificate awarded to Ignition Autocare Ltd for an outstanding result in the Bosch Quality Assessment 2026"
              width={916}
              height={1301}
              className="mx-auto w-full max-w-[260px] rounded-xl shadow-card-hover sm:max-w-[300px]"
            />
            <div>
              <p className="section-eyebrow">Bosch Approved</p>
              <h2 className="section-title">Independently assessed by Bosch</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Ignition Autocare Ltd achieved an outstanding result in the{" "}
                <span className="font-semibold text-ink-900">Bosch Quality Assessment 2026</span>.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                As part of the worldwide Bosch Car Service network, we&apos;re checked through
                regular quality assessments against Bosch&apos;s standards for qualified vehicle
                repairs — not self-certified, externally assessed.
              </p>
              <Link
                href="/bosch-approved"
                className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline"
              >
                What Bosch Approved means for you →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Why Choose */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader title="Why Choose Ignition Autocare" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((c, i) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title} text={c.text} delay={i * 0.1} href="/why-choose-us" linkLabel="Why choose us" />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-site py-10 sm:py-16">
        <SectionHeader
          eyebrow="Our Services"
          title="Our Premiere Automotive Solutions"
          intro="Ignition Autocare Castleford offers everything your car needs under one roof:"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="h-full">
              <ServiceLink
                href={s.href}
                name={s.title}
                location="home_card"
                className="group flex h-full flex-col rounded-3xl border border-ink-900/5 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-card-hover"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-ink-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{s.text}</p>
                <span className="mt-4 text-sm font-bold text-brand-600 transition-transform duration-300 group-hover:translate-x-1">
                  Learn more →
                </span>
              </ServiceLink>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader eyebrow="The Process" title="How It Works" />
          <div className="mt-14">
            <ProcessSteps steps={PROCESS_STEPS} href={bookingUrl()} />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container-site py-10 sm:py-16">
        <SectionHeader
          eyebrow="Pricing Plan"
          title="Choose A Plan That Suits Your Needs And Budgets"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.12} className="h-full">
              <ServiceLink href={plan.href} name={plan.name} location="pricing_plan" className="flex h-full flex-col rounded-3xl border-2 border-ink-900/5 bg-white p-8 shadow-card transition hover:border-brand-300 hover:shadow-card-hover active:bg-brand-50">
                <h3 className="text-xl font-extrabold uppercase tracking-wide text-ink-900">
                  {plan.name}
                </h3>
                <ul className="mt-6 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="btn-primary mt-8 w-full">Learn More</span>
              </ServiceLink>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader eyebrow="Testimonials" title="What Our Customers Say" />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      <CustomerVideo />

      <LocalArea eyebrow="Garage Near Me" title="A Trusted Garage Near You in Castleford">
        <p>
          Looking for a garage near me you can actually trust? Ignition Autocare is an independent, Bosch Approved
          garage on Colorado Way in Glasshoughton, a couple of minutes from junction 32 of the M62. We look after
          cars for drivers all over Castleford, plus Pontefract, Normanton, Featherstone, Knottingley and Wakefield.
        </p>
        <p>
          Under one roof we handle{" "}
          <Link href="/mot" className="font-semibold text-brand-600 hover:underline">MOTs</Link>,{" "}
          <Link href="/car-servicing" className="font-semibold text-brand-600 hover:underline">car servicing</Link>,{" "}
          <Link href="/car-repair" className="font-semibold text-brand-600 hover:underline">repairs</Link>,{" "}
          <Link href="/tyres" className="font-semibold text-brand-600 hover:underline">tyres</Link> and{" "}
          <Link href="/air-conditioning" className="font-semibold text-brand-600 hover:underline">aircon regas</Link>,
          with {REVIEW_STATS.count} Google reviews from local customers. Enter your reg for an instant price, or
          call us and speak to the team directly.
        </p>
      </LocalArea>

      {/* FAQ */}
      <section className="container-site py-10 sm:py-16">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <FAQAccordion faqs={HOME_FAQS} />
        </Reveal>
      </section>

      {/* Latest from the blog */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader eyebrow="Car Care Blog" title="Latest Advice From Our Team" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/5 bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <Image src={p.image} alt={p.imageAlt} width={600} height={340} className="h-44 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                      {p.readMinutes} min read
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold text-ink-900 group-hover:text-brand-600">
                      {p.title}
                    </h3>
                    <span className="mt-auto pt-4 text-sm font-semibold text-brand-600">Read the article →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/blog" className="btn-secondary px-8 py-3 text-base">
              See all articles
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="container-site pb-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-12 sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  Special Offer to Super Heroes
                </h2>
                <ul className="mt-6 space-y-3">
                  {HERO_OFFERS.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-sm font-medium text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contact-us" className="btn-primary px-6 py-3 text-sm sm:px-10 sm:py-4 sm:text-base">
                Claim Your Voucher
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
