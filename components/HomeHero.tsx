import HeroMedia from "@/components/HeroMedia";
import RegLookupForm from "@/components/RegLookupForm";
import Reveal from "@/components/Reveal";
import { CarIcon, GoogleIcon, PhoneIcon, PinIcon, StarIcon } from "@/components/Icons";
import { REVIEW_STATS, SITE, whatsappHref } from "@/lib/site";

/*
 * Homepage hero (Dec 2026 redesign, from the owner's mockup).
 * Rollback point: git tag "homepage-before-redesign".
 * Rating/count come from REVIEW_STATS (live review refresh); the reg box uses the
 * same RegLookupForm booking logic as before, just the "hero" look.
 */

const WA_HREF = whatsappHref(
  "Hi Ignition Autocare! I'd like to enquire about your services. Can you help?"
);

function KeyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="22" y="4" width="18" height="24" rx="7" transform="rotate(35 31 16)" />
      <circle cx="33" cy="12" r="2.5" />
      <path d="M22 26 L8 40 M12 36 l4 4 M16 32 l3 3" />
    </svg>
  );
}

function Rating({ center = false }: { center?: boolean }) {
  return (
    <a
      href={REVIEW_STATS.reviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-x-1.5 whitespace-nowrap text-ink-900 sm:gap-x-2 ${center ? "justify-center" : ""}`}
      aria-label={`Rated ${REVIEW_STATS.rating} out of 5 from ${REVIEW_STATS.count} Google reviews`}
    >
      <GoogleIcon className="h-4 w-4 shrink-0 min-[375px]:h-5 min-[375px]:w-5 sm:h-6 sm:w-6" />
      <span className="flex text-amber-400">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} className="h-[15px] w-[15px] min-[375px]:h-[18px] min-[375px]:w-[18px] sm:h-5 sm:w-5" />
        ))}
      </span>
      <span className="text-[13px] font-semibold min-[375px]:text-[15px] sm:text-base">{REVIEW_STATS.rating}</span>
      <span aria-hidden="true" className="text-ink-400">•</span>
      <span className="text-[13px] min-[375px]:text-[15px] sm:text-base">{REVIEW_STATS.count} Google reviews</span>
    </a>
  );
}

function Prices({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex items-center gap-2 whitespace-nowrap text-ink-900 min-[375px]:gap-3 sm:gap-6 ${center ? "justify-center" : ""}`}>
      <p className="text-[0.95rem] min-[375px]:text-[1.1rem] sm:text-2xl">
        MOT <span className="ml-1 text-[1.35rem] font-extrabold min-[375px]:text-[1.65rem] sm:text-4xl">£40</span>
      </p>
      <span aria-hidden="true" className="h-8 w-px bg-ink-200" />
      <p className="text-[0.95rem] min-[375px]:text-[1.1rem] sm:text-2xl">
        Servicing from <span className="ml-1 text-[1.35rem] font-extrabold min-[375px]:text-[1.65rem] sm:text-4xl">£129</span>
      </p>
    </div>
  );
}

function Perks() {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center text-ink-900">
      <div className="flex flex-col items-center">
        <span className="text-ink-900 [&>svg]:h-10 [&>svg]:w-10"><CarIcon /></span>
        <p className="mt-1.5 text-sm font-medium leading-tight sm:text-base">
          Free local
          <br />
          collection &amp; delivery
        </p>
      </div>
      <span aria-hidden="true" className="h-16 w-px bg-ink-200" />
      <div className="flex flex-col items-center">
        <KeyIcon className="h-10 w-10 text-ink-900" />
        <p className="mt-1.5 text-sm font-medium leading-tight sm:text-base">
          Free
          <br />
          courtesy cars
        </p>
      </div>
    </div>
  );
}

function ContactBar() {
  return (
    <div className="bg-ink-900">
      <div className="container-site grid grid-cols-[1fr_auto_1fr] items-center py-3.5 text-white">
        <a href={SITE.phoneHref} className="flex items-center justify-center gap-3 text-lg font-semibold hover:text-brand-200">
          <span className="[&>svg]:h-6 [&>svg]:w-6"><PhoneIcon /></span>
          Call us
        </a>
        <span aria-hidden="true" className="h-7 w-px bg-white/30" />
        <a
          href={WA_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 text-lg font-semibold hover:text-brand-200"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: "#25D366" }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-5 w-5" fill="white" aria-hidden="true">
              <path d="M16.003 3C9.376 3 4 8.373 4 14.997c0 2.17.584 4.21 1.6 5.97L4 29l8.242-1.573A12.94 12.94 0 0 0 16.003 28C22.63 28 28 22.627 28 16.003 28 9.376 22.63 3 16.003 3zm0 23.636a10.6 10.6 0 0 1-5.41-1.48l-.387-.23-4.894.934.976-4.77-.253-.4A10.582 10.582 0 0 1 4.364 16c0-6.415 5.223-11.636 11.639-11.636S27.636 9.585 27.636 16c0 6.414-5.222 11.636-11.633 11.636zm6.382-8.713c-.35-.175-2.07-1.02-2.39-1.136-.32-.116-.553-.175-.786.175-.233.35-.9 1.136-1.103 1.37-.203.233-.406.262-.756.087-.35-.175-1.477-.544-2.814-1.736-1.04-.927-1.742-2.072-1.946-2.422-.203-.35-.022-.54.153-.714.157-.157.35-.408.524-.612.175-.203.233-.35.35-.583.116-.233.058-.437-.029-.612-.087-.175-.786-1.894-1.078-2.594-.284-.68-.573-.587-.786-.598l-.67-.012c-.233 0-.612.087-.932.437-.32.35-1.223 1.194-1.223 2.913s1.252 3.38 1.427 3.613c.175.233 2.464 3.764 5.972 5.277.835.36 1.487.576 1.994.737.838.267 1.601.23 2.204.14.672-.1 2.07-.845 2.363-1.663.291-.816.291-1.516.203-1.663-.087-.146-.32-.233-.67-.408z" />
            </svg>
          </span>
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function HomeHero() {
  return (
    <>
      {/* Phone / tablet */}
      {/* Fills exactly one screen under the fixed 80px header, down to the Call / WhatsApp bar.
          The photo takes whatever height is left. data-hide-floating: the corner
          WhatsApp/Call buttons stay hidden while this is on screen. */}
      <section data-hide-floating className="flex h-[calc(100svh-5rem)] min-h-[540px] flex-col bg-white lg:hidden">
        <div className="relative min-h-[150px] w-full flex-1 overflow-hidden">
          <HeroMedia />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-8">
            <Reveal immediate>
              <h1 className="whitespace-nowrap text-[1.3rem] font-extrabold leading-tight text-white min-[375px]:text-[1.5rem] sm:text-3xl">
                MOT, Servicing &amp; Tyres
                <span className="sr-only"> in </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[0.95rem] font-medium min-[375px]:text-base sm:text-lg">
                  <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4"><PinIcon /></span>
                  Castleford, West Yorkshire
                </span>
              </h1>
            </Reveal>
          </div>
        </div>

        <div className="container-site shrink-0 space-y-3 py-3">
          <Reveal immediate delay={0.05}>
            <Rating center />
          </Reveal>
          <Reveal immediate delay={0.1}>
            <Prices center />
          </Reveal>
          <Reveal immediate delay={0.15}>
            <RegLookupForm variant="hero" />
            <p className="mt-1.5 text-center text-sm font-medium text-ink-900">No upfront payment</p>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <Perks />
          </Reveal>
        </div>
        <div className="shrink-0">
          <ContactBar />
        </div>
      </section>

      {/* Desktop */}
      <section data-hide-floating className="hidden bg-white lg:block">
        <div className="container-site grid grid-cols-2 items-center gap-12 py-10">
          <div className="space-y-6">
            <Reveal immediate>
              {/* The phone hero holds the page's one <h1>; this keeps heading semantics on desktop. */}
              <p role="heading" aria-level={1} className="text-5xl font-extrabold leading-tight text-ink-900">
                MOT, Servicing &amp; Tyres
                <span className="sr-only"> in </span>
                <span className="mt-3 flex items-center gap-2 text-2xl font-medium text-ink-700">
                  <span className="shrink-0 text-brand-600 [&>svg]:h-6 [&>svg]:w-6"><PinIcon /></span>
                  Castleford, West Yorkshire
                </span>
              </p>
            </Reveal>
            <Reveal immediate delay={0.05}>
              <Rating />
            </Reveal>
            <Reveal immediate delay={0.1}>
              <Prices />
            </Reveal>
            <Reveal immediate delay={0.15} className="max-w-lg">
              <RegLookupForm variant="hero" />
              <p className="mt-2 text-center text-sm font-medium text-ink-900">No upfront payment</p>
            </Reveal>
            <Reveal immediate delay={0.2} className="max-w-lg">
              <Perks />
            </Reveal>
          </div>
          <Reveal immediate delay={0.1}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-card-hover">
              <HeroMedia />
            </div>
          </Reveal>
        </div>
        <ContactBar />
      </section>
    </>
  );
}
