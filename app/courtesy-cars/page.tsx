import type { Metadata } from "next";
import Image from "next/image";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import FeatureCard from "@/components/FeatureCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import TapToPlayVideo from "@/components/TapToPlayVideo";
import TrustedGarage from "@/components/TrustedGarage";
import { CarIcon, ShieldCheckIcon, GaugeIcon, WrenchIcon } from "@/components/Icons";
import Link from "next/link";
import { bookingUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Courtesy Cars in Castleford | Ignition Autocare",
  description:
    "Courtesy cars at our Castleford garage, subject to availability. Ask when you book your service or repair and we'll confirm if one is free for your date.",
};

const BENEFITS = [
  {
    title: "Stay on the Road",
    text: "A courtesy car means you don't have to take a day off work or arrange lifts because your car is in for a service or repair. We want your life to carry on as normally as possible.",
    icon: <CarIcon />,
  },
  {
    title: "Subject to Availability",
    text: "Courtesy cars are offered on a first-come, first-served basis. Mention it at the time of booking — online or by phone — and we'll let you know straight away whether one is available for your booking.",
    icon: <GaugeIcon />,
  },
  {
    title: "No Awkward Upsell",
    text: "A courtesy car is offered as a practical convenience, not a premium extra bolted on to inflate your bill. We'll always mention it and let you decide.",
    icon: <ShieldCheckIcon />,
  },
  {
    title: "Works Alongside Collection & Delivery",
    text: "If you'd prefer us to collect and return your car instead, that's also available — and free. Check out our collection and delivery service.",
    icon: <WrenchIcon />,
  },
];

const FAQS = [
  {
    q: "How do I book a courtesy car?",
    a: "Mention it when you book your service or repair — online or by phone. We'll check availability and confirm before your booking. Courtesy cars are subject to availability, so booking in advance is always better.",
  },
  {
    q: "Is there a charge for the courtesy car?",
    a: "No — our courtesy cars are free of charge while your vehicle is with us. They're subject to availability, so let us know when you book and we'll confirm whether one is free for your booking.",
  },
  {
    q: "What if a courtesy car isn't available?",
    a: "If we can't offer a courtesy car for your booking, we also offer a free collection and delivery service — we come to you, service your car, and bring it back.",
  },
];

export default function CourtesyCarsPage() {
  return (
    <>
      <PageHero
        title="Courtesy Cars — Subject to Availability"
        intro="We offer courtesy cars for customers while their vehicle is with us — subject to availability. Mention it when you book and we'll confirm whether one is free for your booking. First come, first served, so booking ahead always helps."
        formLabel="Book a Service & Request a Courtesy Car"
        image="/images/garage/courtesy-cars-1.jpg"
        imageAlt="Ignition Autocare courtesy car"
        imagePosition="center 45%"
      />

      <section className="container-site py-10 sm:py-16">
        <SectionHeader
          eyebrow="What We Offer"
          title="Keep Moving While We Work"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <FeatureCard key={b.title} {...b} delay={i * 0.1} href={bookingUrl("full-service")} linkLabel="Book online" />
          ))}
        </div>
      </section>

      {/* Video */}
      <section className="bg-ink-900">
        <div className="container-site grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-[300px]">
            <TapToPlayVideo
              src="/videos/courtesy-cars.mp4"
              poster="/images/garage/courtesy-cars-poster.jpg"
              label="Play our courtesy cars video"
              aspect="576 / 1024"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <span className="text-sm font-bold uppercase tracking-widest text-brand-400">Watch</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Our Courtesy Cars
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Take a look around our Castleford garage and the courtesy cars we keep for customers while their own car is with us.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Courtesy cars are free and subject to availability. Just mention it when you book and we&apos;ll confirm whether one is free for your booking.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Courtesy car photos */}
      <section className="container-site pb-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Reveal className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src="/images/garage/courtesy-cars-1.jpg"
              alt="Ignition Autocare courtesy cars ready outside the Castleford garage"
              width={900}
              height={700}
              className="w-full object-cover h-72"
            />
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src="/images/garage/courtesy-cars-2-v2.jpg"
              alt="Ignition Autocare branded fleet vehicles outside Castleford garage"
              width={900}
              height={700}
              className="w-full object-cover h-72"
            />
          </Reveal>
        </div>
      </section>

      <TrustedGarage text="Courtesy cars available at Ignition Autocare — subject to availability. Ask when booking and we'll confirm. Can't offer a car? We'll collect yours and return it instead." />

      {/* Alternative option */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <div className="mx-auto max-w-3xl rounded-2xl border border-ink-900/5 bg-white p-8 shadow-card sm:p-10">
            <h2 className="font-heading text-xl font-extrabold text-ink-900 sm:text-2xl">
              Prefer us to come to you?
            </h2>
            <p className="mt-3 text-ink-600">
              Our free collection and delivery service means you don&apos;t have to come to us at all. We collect your car from your home or workplace, carry out the work at the garage, and return it to you when it&apos;s done. No courtesy car needed.
            </p>
            <Link
              href="/collection-delivery-service"
              className="mt-6 inline-flex items-center gap-2 text-brand-600 font-semibold hover:underline"
            >
              Find out about free collection & delivery →
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site py-10 sm:py-16">
        <SectionHeader eyebrow="FAQ" title="Courtesy Car Questions" />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <FAQAccordion faqs={FAQS} />
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
