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
    "4 wheel alignment on our Hunter computerised machine in Castleford. Alignment check £40, most cars need 4 adjustments (£115 in total). Clear prices, book online today.",
};

const ALIGNMENT_PRICES: [string, string][] = [
  ["Alignment check only", "£40"],
  ["2 adjustments", "£59"],
  ["3 adjustments", "£75"],
  ["4 adjustments (most common)", "£115"],
  ["5 adjustments", "£135"],
  ["6 adjustments", "£155"],
  ["7 adjustments", "£170"],
  ["8 adjustments", "£185"],
  ["9 adjustments", "£200"],
  ["10 adjustments", "£215"],
];

const BENEFITS = [
  { title: "Prevents Uneven Tyre Wear", text: "Keeps your tyres lasting longer and saves you money on replacements.", icon: <WheelIcon /> },
  { title: "Improves Steering & Handling", text: "Ensures smooth, stable, and precise control of your vehicle.", icon: <CarIcon /> },
  { title: "Increases Fuel Efficiency", text: "Proper alignment reduces rolling resistance, helping your car use less fuel.", icon: <GaugeIcon /> },
  { title: "Enhances Safety on the Road", text: "Maintains optimal traction and control, especially at higher speeds.", icon: <ShieldCheckIcon /> },
];

const SERVICES = [
  { title: "4 Wheel Alignment (Hunter)", text: "All four wheels measured and adjusted on our Hunter computerised machine to your car's manufacturer specification. From £40 — most cars £115.", icon: <WheelIcon /> },
  { title: "After New Tyres", text: "New tyres wear out fast if the alignment is out. A check after fitting protects your investment.", icon: <GaugeIcon /> },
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
  { q: "How much does wheel alignment cost?", a: "The initial alignment check on our Hunter machine costs £40. If your car needs adjustments, the price depends on how many are needed, and the check is already included. Most cars need four adjustments, which is £115 in total. You'll see exactly what was out and what we corrected on the before-and-after printout." },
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
          amount: "from £40",
          note: "4 wheel alignment on our Hunter machine. Check £40 · most cars need 4 adjustments (£115).",
        }}
        title="Wheel Alignment & Tracking in Castleford"
        intro="At Ignition Autocare in Castleford, we provide precise wheel alignment and tracking to improve handling, safety, and tyre life. Our experts use advanced equipment to align your wheels to exact manufacturer standards."
        formLabel="Book Your Wheel Alignment"
        service="full-wheel-alignment"
        image="/images/garage/alignment-banner.jpg"
        imageAlt="Car on the alignment ramp with wheel alignment clamps fitted at Ignition Autocare"
        imagePosition="25% center"
      />

      {/* Our equipment — photos of the Hunter alignment system in the workshop */}
      <section className="container-site pt-10 sm:pt-16">
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-ink-900/5 bg-slate-50 p-5 sm:p-8">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Our Equipment</p>
            <h2 className="font-heading text-xl font-extrabold text-ink-900 sm:text-2xl">
              Hunter computerised 4 wheel alignment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              We&apos;ve invested in a Hunter Engineering alignment system — made in the USA by one of
              the best-known names in wheel alignment, and the kind of equipment you&apos;ll find in
              main dealer workshops. It sits on its own dedicated alignment ramp in our Castleford
              workshop.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              High-resolution cameras on the Hunter tower read targets clamped to all four wheels. In
              a few minutes it measures every angle that matters — toe, camber and caster, front and
              rear — and compares them with your car&apos;s exact manufacturer specification. The
              readings are shown live on screen while our technician makes each adjustment, so nothing
              is guesswork.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              You get a before-and-after printout showing what was out and what we corrected. The
              initial check is <span className="font-semibold text-ink-900">£40</span>; if your car needs
              adjustments, the price depends on how many — most cars need four,{" "}
              <span className="font-semibold text-ink-900">£115 in total</span>.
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

          {/* Price list */}
          <div className="mt-8">
            <h3 className="font-heading text-lg font-extrabold text-ink-900">Hunter wheel alignment prices</h3>
            <p className="mt-1 text-sm text-ink-600">
              The initial alignment check costs £40. If your car needs adjustments, the prices below include the
              check. Most cars need just four adjustments, which costs £115 in total.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-ink-900/10 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-ink-900 text-white">
                  <tr><th className="px-4 py-2.5 text-left font-semibold">Service</th><th className="px-4 py-2.5 text-right font-semibold">Total price</th></tr>
                </thead>
                <tbody>
                  {ALIGNMENT_PRICES.map(([label, price]) => (
                    <tr key={label} className={label.includes("most common") ? "bg-brand-50 font-semibold text-ink-900" : "odd:bg-white even:bg-slate-50 text-ink-700"}>
                      <td className="px-4 py-2.5">{label}</td>
                      <td className="px-4 py-2.5 text-right">{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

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
