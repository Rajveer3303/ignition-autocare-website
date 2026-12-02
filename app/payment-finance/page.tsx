import type { Metadata } from "next";
import Image from "next/image";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

/*
 * Payment Assist is a regulated credit product (FCA "Deferred Payment Credit").
 * Under Payment Assist's Merchant Website Wording Guide (July 2026) ONLY their
 * approved wording may be used to promote it, copied exactly, with each headline
 * kept together with its disclosure at equal prominence (same font size).
 * Do NOT add our own claims (e.g. "no fees", "soft check", "same-day approval",
 * term lengths). Any new wording needs Payment Assist's approval first:
 * compliance@payment-assist.co.uk
 */

// Approved Pay Later headline + disclosure (Option 1). Must stay together, unedited.
const HEADLINE = "Spread the cost at 0% interest with Payment Assist.";
const DISCLOSURE =
  "Subject to status, credit and affordability checks. Terms and conditions apply. Late fees may apply.";

export const metadata: Metadata = {
  title: "Payment Options – Payment Assist | Ignition Autocare Castleford",
  description: `${HEADLINE} ${DISCLOSURE}`,
};

// Approved FAQs, copied verbatim from the Payment Assist guide.
const FAQS = [
  {
    q: "Who is Payment Assist?",
    a: "Payment assist is a payment plan provider, who help spread the cost of your purchase over monthly instalments. They work exclusively with garages to help keep payments for vehicle repairs and upgrades manageable. For more info on Payment Assist, visit payment-assist.co.uk. Payment Assist Ltd is authorised and regulated by the Financial Conduct Authority and entered on the Financial Services Register under firm registration number 622544.",
  },
  {
    q: "How are my payments taken?",
    a: "Your payments are automatically taken from the same debit card used to set up the plan. No action needed, just make sure there are sufficient funds on your payment dates.",
  },
  {
    q: "Is a credit check required?",
    a: "Yes. We’ll carry out a credit check as part of your application to help us assess whether we can offer you a loan and to make sure it’s affordable for you.",
  },
  {
    q: "Will you report my loan to a credit reference agency?",
    a: "Yes. We’ll share information about your account with one or more UK credit reference agencies.",
  },
  {
    q: "Can I pay in full earlier?",
    a: "Yes, simply call Payment Assist direct on 01664 503151 and they can arrange early settlement.",
  },
];

export default function PaymentFinancePage() {
  return (
    <>
      <PageHero
        title="Payment Options"
        intro={`${HEADLINE} ${DISCLOSURE}`}
        formLabel="Book Online"
        image="/images/garage/reception-desk.jpg"
        imageAlt="Reception at Ignition Autocare, Castleford"
        imagePosition="center 55%"
      />

      {/* Approved Payment Assist banner */}
      <section className="container-site pt-12">
        <Reveal className="mx-auto max-w-4xl">
          <Image
            src="/images/payment-assist-banner.png"
            alt="Ask to pay with Payment Assist. Buy now pay later with 0% interest. Spread the cost. Credit subject to status. 18+. Terms and conditions apply. Missed payments may affect your credit file and your ability to obtain credit in the future."
            width={1800}
            height={587}
            className="h-auto w-full rounded-2xl"
          />
        </Reveal>
      </section>

      {/* Approved headline + disclosure, and permitted additional information */}
      <section className="container-site py-12 sm:py-16">
        <Reveal className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-ink-700">
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8">
            <p>{HEADLINE}</p>
            <p>{DISCLOSURE}</p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink-900">About Payment Assist</h2>
            <p className="mt-2">
              Payment Assist provides flexible payment options to help customers spread or defer the
              cost of goods and services, while allowing merchants to receive payment upfront.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink-900">Pay Later</h2>
            <p className="mt-2">
              Pay Later gives customers the option to spread the cost of their purchase at 0% interest.
            </p>
            <p className="mt-2">
              Customers complete an application through Payment Assist. If approved, they can choose
              the available repayment period and then make the required monthly payments to Payment
              Assist.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink-900">Important information</h2>
            <p className="mt-2">
              Credit is subject to status, credit and affordability checks. The applicable terms and
              conditions, including information about payments and the consequences of missed
              payments, will be provided as part of the Payment Assist customer journey.
            </p>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50">
        <div className="container-site py-10 sm:py-16">
          <SectionHeader eyebrow="FAQ" title="Frequently asked questions" />
          <Reveal className="mx-auto mt-12 max-w-3xl">
            <FAQAccordion faqs={FAQS} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
