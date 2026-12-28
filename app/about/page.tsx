import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";
import CTASection from "@/components/CTASection";
import FeatureCard from "@/components/FeatureCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import {
  HeartIcon,
  PinIcon,
  ShieldCheckIcon,
  TagIcon,
  TruckIcon,
} from "@/components/Icons";
import ServiceLink from "@/components/ServiceLink";

export const metadata: Metadata = {
  title: "About Us | Ignition Autocare, Castleford Garage",
  description:
    "About us: Ignition Autocare is Castleford's trusted local garage, with over 29 years of experience in MOTs, servicing and car repairs.",
};

const MISSION = [
  { title: "Customer-Centric Care", text: "Deliver honest, reliable, and quality automotive care.", icon: <HeartIcon /> },
  { title: "Safety First", text: "Keep every driver road-ready with expert servicing, honest pricing, and clear communication.", icon: <ShieldCheckIcon /> },
  { title: "Local Commitment", text: "Build lasting relationships through integrity and value.", icon: <PinIcon /> },
];

const WHY_CHOOSE = [
  { title: "Experience", text: "Over 29 years' experience in Castleford car repairs & servicing", icon: <ShieldCheckIcon /> },
  { title: "Transparent Pricing", text: "No hidden extras, only honest MOT & repairs Castleford", icon: <TagIcon /> },
  { title: "Door to Door Service", text: "Pick-up & drop-off service Castleford (home, office, or near Junction 32)", icon: <TruckIcon /> },
  { title: "Proudly Supporting Castleford Heroes", text: "Free Costa vouchers for NHS, Army, and local residents in Castleford", icon: <HeartIcon /> },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        intro="Ignition Autocare has proudly served Castleford and surrounding areas for over 29 years. We believe in honest pricing, professional service, and putting customers first."
        formLabel="Book Online for an Instant Price"
        image="/images/garage/team-photo-v2.jpg"
        imageAlt="The Ignition Autocare team outside the Castleford garage"
        imagePosition="center 40%"
      />

      <section className="container-site grid items-center gap-12 py-10 sm:py-16 lg:grid-cols-2">
        <Reveal className="relative">
          <Image
            src="/images/garage/interior-1-v2.jpg"
            alt="Ignition Autocare workshop interior in Castleford"
            width={800}
            height={1000}
            className="w-full rounded-3xl object-cover shadow-card"
          />
          <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-card-hover">
            <span className="text-4xl font-extrabold text-brand-600">
              <AnimatedCounter to={29} suffix="+" />
            </span>
            <span className="text-sm font-bold leading-tight text-ink-900">
              Years of
              <br />
              Experience
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <span className="section-eyebrow">About Us</span>
          <h2 className="section-title">Your Local Castleford Garage</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            For over 29 years, Ignition Autocare has looked after drivers in Castleford and the
            surrounding areas. We&apos;re a friendly, independent garage built on honest pricing,
            clear communication, and professional workmanship. From Interim, Full and Major
            Services to MOTs, repairs, tyres, brakes and diagnostics, our trained technicians use
            modern equipment and follow manufacturer-approved procedures.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Every visit includes straightforward quotes (your approval first) and a free technician
            video health report for transparency. Need convenience? We also offer a collection
            &amp; delivery service within 20 miles. With thousands of happy local customers,
            we&apos;re here to keep you safe, road-ready, and confident in your car.
          </p>
        </Reveal>
      </section>

      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader title="About Our Facilities" intro="A modern, purpose-built garage designed for your comfort and your car's care." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Reveal className="overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/garage/exterior-front.jpg" alt="Ignition Autocare garage exterior with Service Bay and MOT Lane" width={600} height={400} className="h-64 w-full object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/garage/interior-2-v2.jpg" alt="Ignition Autocare workshop with vehicles on lifts" width={600} height={400} className="h-64 w-full object-cover" />
            </Reveal>
            <Reveal delay={0.2} className="overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/garage/exterior-5.jpg" alt="Ignition Autocare garage exterior in Castleford" width={600} height={400} className="h-64 w-full object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="container-site py-10 sm:py-16">
          <SectionHeader title="About Our Mission" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {MISSION.map((m, i) => (
              <FeatureCard key={m.title} {...m} delay={i * 0.1} href="/why-choose-us" linkLabel="Why choose us" />
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-10 sm:py-16">
        <SectionHeader title="Why Choose Ignition Autocare" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((c, i) => (
            <FeatureCard key={c.title} {...c} delay={i * 0.1} href="/why-choose-us" linkLabel="Why choose us" />
          ))}
        </div>
      </section>

      {/* Meet the Team */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader eyebrow="The People Behind the Work" title="Meet the Team" />
          <Reveal className="mt-10 overflow-hidden rounded-3xl shadow-card">
            <Image
              src="/images/garage/team-2026-v3.jpg"
              alt="The Ignition Autocare team outside the Castleford garage with our courtesy cars"
              width={1308}
              height={896}
              className="w-full object-cover max-h-[420px]"
              style={{ objectPosition: "center 85%" }}
            />
          </Reveal>
          <div className="mt-12 flex justify-center">
            <Reveal delay={0.1}>
              <ServiceLink href="/meet-the-team" name="Casey" location="team_card" className="flex flex-col items-center rounded-2xl border border-ink-900/5 bg-white p-8 shadow-card text-center w-64 transition hover:border-brand-300 hover:shadow-card-hover active:bg-brand-50">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-4xl">
                  👋
                </span>
                <h3 className="mt-5 font-heading text-xl font-extrabold text-ink-900">Casey</h3>
                <p className="mt-1 text-sm font-semibold text-brand-600">Manager</p>
                <p className="mt-3 text-sm text-ink-500 leading-relaxed">
                  Keeping the workshop running smoothly and making sure every customer leaves satisfied. Casey&apos;s the first point of contact and the person who ties everything together.
                </p>
              </ServiceLink>
            </Reveal>
          </div>
          <div className="mt-10 text-center">
            <Link href="/meet-the-team" className="btn-primary px-8">
              Meet the full team →
            </Link>
          </div>
        </div>
      </section>

      <CTASection heading="Contact Us" subheading="Talk with An Expert" />
    </>
  );
}
