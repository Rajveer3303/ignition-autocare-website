import type { Metadata } from "next";
import Image from "next/image";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import FeatureCard from "@/components/FeatureCard";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import TrustedGarage from "@/components/TrustedGarage";
import {
  CarIcon,
  GaugeIcon,
  ShieldCheckIcon,
  TagIcon,
  WheelIcon,
  WrenchIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Wheel Alignment & Tracking in Castleford | Ignition Autocare",
  description:
    "Full wheel alignment & tracking in Castleford to improve tyre life, fuel economy and safety. Book your alignment online today.",
};

const BENEFITS = [
  { title: "Prevents Uneven Tyre Wear", text: "Keeps your tyres lasting longer and saves you money on replacements.", icon: <WheelIcon /> },
  { title: "Improves Steering & Handling", text: "Ensures smooth, stable, and precise control of your vehicle.", icon: <CarIcon /> },
  { title: "Increases Fuel Efficiency", text: "Proper alignment reduces rolling resistance, helping your car use less fuel.", icon: <GaugeIcon /> },
  { title: "Enhances Safety on the Road", text: "Maintains optimal traction and control, especially at higher speeds.", icon: <ShieldCheckIcon /> },
];

const SERVICES = [
  { title: "Full Wheel Alignment & Tracking", text: "Wheels set to manufacturer specification to ensure straight, stable steering.", icon: <WheelIcon /> },
  { title: "Suspension Adjustment After Repairs", text: "Ensures correct geometry and alignment after suspension or steering work.", icon: <WrenchIcon /> },
];

const STEPS = [
  { title: "Initial Inspection", text: "We begin by checking your tyres, suspension, and steering components to identify any visible wear or damage that could affect alignment accuracy." },
  { title: "Precision Alignment", text: "Using advanced computerised alignment equipment, our technicians measure and adjust your vehicle's wheel angles to the exact manufacturer specifications." },
  { title: "Final Testing & Road Check", text: "Once adjustments are complete, we test your vehicle to ensure smooth handling, proper steering response, and even tyre wear — guaranteeing your car drives straight and safely." },
];

const WHY = [
  { title: "Experienced Technicians", text: "Our skilled team has years of experience in wheel alignment, ensuring your car handles perfectly and safely.", icon: <WrenchIcon /> },
  { title: "Advanced Alignment Technology", text: "We use the latest 3D and laser alignment equipment to ensure pinpoint accuracy for every vehicle.", icon: <GaugeIcon /> },
  { title: "Honest & Transparent Service", text: "We explain all findings clearly, provide fair pricing, and only recommend what your vehicle truly needs.", icon: <TagIcon /> },
];

const FAQS = [
  { q: "How do I know if my car needs wheel alignment?", a: "Common signs include your car pulling to one side, uneven or rapid tyre wear, a crooked steering wheel when driving straight, or vibration through the steering wheel." },
  { q: "How long does an alignment take?", a: "A typical alignment takes around 30–60 minutes, depending on your vehicle and whether suspension components need attention first." },
  { q: "Should I get an alignment after suspension repairs?", a: "Yes — suspension or steering work can change your vehicle's geometry. An alignment afterwards ensures everything is set back to exact manufacturer specifications." },
];

export default function WheelAlignmentPage() {
  return (
    <>
      <PageHero
        price={{
          label: "Wheel alignment",
          amount: "from £59",
          note: "Full wheel alignment and tracking.",
        }}
        title="Wheel Alignment & Tracking in Castleford"
        intro="At Ignition Autocare in Castleford, we provide precise wheel alignment and tracking to improve handling, safety, and tyre life. Our experts use advanced equipment to align your wheels to exact manufacturer standards."
        formLabel="Book Your Wheel Alignment"
        service="wheel-alignment"
        image="/images/garage/alignment-banner.jpg"
        imageAlt="Car on the alignment ramp with wheel alignment clamps fitted at Ignition Autocare"
        imagePosition="25% center"
      />

      <section className="container-site py-10 sm:py-16">
        <SectionHeader
          eyebrow="Drive Straight"
          title="Why Wheel Alignment Matters"
          intro="We combine precision, experience, and modern equipment to deliver accurate wheel alignment that protects your tyres and improves handling. With 29 years in the trade and a brand-new facility in Castleford, we offer honest assessments, clear pricing, and a service you can trust."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <FeatureCard key={b.title} {...b} delay={i * 0.1} />
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader title="Expert Wheel Tracking & Alignment Services" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <FeatureCard key={s.title} {...s} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Our equipment — photos of the Hunter alignment system in the workshop */}
      <section className="container-site py-10 sm:py-16">
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-ink-900/5 bg-slate-50 p-5 sm:p-8">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Our Equipment</p>
            <h3 className="font-heading text-xl font-extrabold text-ink-900 sm:text-2xl">
              Hunter computerised wheel alignment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              Your car is aligned on our Hunter Engineering alignment system, set up on its own
              dedicated alignment ramp. Cameras read targets clamped to each wheel, so the angles are
              measured precisely and shown live on screen while our technician adjusts them to your
              car&apos;s manufacturer specification.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Image
              src="/images/garage/alignment-hunter-machine.jpg"
              alt="Hunter Engineering wheel alignment system in the Ignition Autocare workshop, Castleford"
              width={900}
              height={1200}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-full max-h-[520px] w-full rounded-2xl object-cover shadow-card"
            />
            <Image
              src="/images/garage/alignment-hunter-ramp.jpg"
              alt="Technician setting up a car on the wheel alignment ramp with the Hunter system at Ignition Autocare"
              width={900}
              height={1200}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-full max-h-[520px] w-full rounded-2xl object-cover shadow-card"
            />
          </div>
        </Reveal>
      </section>

      <TrustedGarage text="Fast service, trusted mechanics, and affordable prices — enter your registration for an instant wheel alignment quote." />

      <section className="container-site py-10 sm:py-16">
        <SectionHeader eyebrow="Our Process" title="Our Wheel Alignment Process" />
        <div className="mt-14">
          <ProcessSteps steps={STEPS} />
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader title="Why Choose Us?" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WHY.map((w, i) => (
              <FeatureCard key={w.title} {...w} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-10 sm:py-16">
        <SectionHeader title="Frequently Asked Questions" />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <FAQAccordion faqs={FAQS} />
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
