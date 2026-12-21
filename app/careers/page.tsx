import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, whatsappHref } from "@/lib/site";
import { serif } from "@/lib/serif";

export const metadata: Metadata = {
  title: "Jobs at Ignition Autocare | Garage Careers in Castleford",
  description:
    "We're hiring. Ignition Autocare is opening a new 11-ramp workshop in Castleford. Send us your CV or give us a call.",
};

const WA_MESSAGE = "Hi Ignition Autocare! I'm interested in working with you.";

export default function CareersPage() {
  return (
    <section className="bg-[#f8f2ea] pt-20">
      <div className="mx-auto max-w-5xl px-5 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-16">
        <div className={`${serif.className} flex items-center justify-between text-lg font-semibold text-brand-800 sm:text-xl`}>
          <span>Ignition Autocare</span>
          <span>Castleford</span>
        </div>

        <h1 className={`${serif.className} mt-6 text-[2.75rem] font-medium leading-[1.02] tracking-tight text-ink-900 sm:text-7xl`}>
          We&apos;re hiring
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-700 sm:text-xl">
          We&apos;re opening a new workshop next door with 11 new ramps, and we need more people to run it.
          If you want to work at a busy RAC Approved and Bosch Approved garage in Castleford, we&apos;d like to hear from you.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(15,23,42,0.45)] ring-1 ring-ink-900/10">
          <Image
            src="/images/new-workshop/workshop-night-v2.jpg"
            alt="The new Ignition Autocare workshop at night"
            width={1183}
            height={1540}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full sm:aspect-[16/10] sm:object-cover sm:object-[center_55%]"
          />
        </div>

        <hr className="mt-12 border-brand-800/40" />

        <h2 className={`${serif.className} mt-8 text-3xl font-medium text-ink-900 sm:text-4xl`}>How to apply</h2>
        <p className="mt-3 text-lg text-ink-700">
          Email your CV to{" "}
          <a href={`mailto:${SITE.email}?subject=Job%20application`} className="font-semibold text-brand-700 underline underline-offset-4">
            {SITE.email}
          </a>
          , or call or WhatsApp us for a chat.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${SITE.email}?subject=Job%20application`}
            className="flex items-center justify-center rounded-full bg-ink-900 px-8 py-4 text-lg font-bold text-white transition hover:bg-ink-700"
          >
            Email your CV
          </a>
          <a
            href={SITE.phoneHref}
            className="flex items-center justify-center rounded-full bg-brand-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-brand-500"
          >
            Call {SITE.phone}
          </a>
          <a
            href={whatsappHref(WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full bg-[#25D366] px-8 py-4 text-lg font-bold text-white transition hover:brightness-95"
          >
            WhatsApp
          </a>
        </div>

        <p className="mt-10 text-ink-600">
          <Link href="/new-workshop" className="font-semibold text-brand-700 underline underline-offset-4">
            See our new workshop →
          </Link>
        </p>
      </div>
    </section>
  );
}
