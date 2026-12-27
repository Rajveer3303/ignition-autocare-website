import { SITE, whatsappHref } from "@/lib/site";

export type HeroPrice = {
  /** What the price is for, e.g. "MOT" or "Full Service". */
  label: string;
  /** e.g. "£40", "from £136.37", "FREE". Must match the booking app's price. */
  amount: string;
  /** Small print under the price, e.g. other service levels. */
  note?: string;
};

const TRUST_POINTS = [
  "Bosch Car Service",
  "Free video health check",
  "Free collection & delivery",
  "Courtesy cars available",
];

function Tick() {
  return (
    <svg viewBox="0 0 20 20" width={14} height={14} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function TrustPoints({ className }: { className: string }) {
  return (
    <ul className={`grid-cols-2 gap-x-3 gap-y-1.5 text-sm font-medium text-ink-700 ${className}`}>
      {TRUST_POINTS.map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <span className="text-brand-600">
            <Tick />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function HeroMobileContact() {
  const button = "flex items-center justify-center gap-2 rounded-full border-2 px-3 py-2.5 font-bold transition";
  return (
    <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
      <a href={SITE.phoneHref} className={`${button} border-brand-600 text-brand-700`}>
        <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
        </svg>
        Call us
      </a>
      <a
        href={whatsappHref("Hi Ignition Autocare! I'd like to enquire about your services. Can you help?")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} border-[#25D366] text-ink-900`}
      >
        <svg viewBox="0 0 32 32" width={20} height={20} fill="#25D366" aria-hidden="true">
          <path d="M16.003 3C9.376 3 4 8.373 4 14.997c0 2.17.584 4.21 1.6 5.97L4 29l8.242-1.573A12.94 12.94 0 0 0 16.003 28C22.63 28 28 22.627 28 16.003 28 9.376 22.63 3 16.003 3zm0 23.636a10.6 10.6 0 0 1-5.41-1.48l-.387-.23-4.894.934.976-4.77-.253-.4A10.582 10.582 0 0 1 4.364 16c0-6.415 5.223-11.636 11.639-11.636S27.636 9.585 27.636 16c0 6.414-5.222 11.636-11.633 11.636zm6.382-8.713c-.35-.175-2.07-1.02-2.39-1.136-.32-.116-.553-.175-.786.175-.233.35-.9 1.136-1.103 1.37-.203.233-.406.262-.756.087-.35-.175-1.477-.544-2.814-1.736-1.04-.927-1.742-2.072-1.946-2.422-.203-.35-.022-.54.153-.714.157-.157.35-.408.524-.612.175-.203.233-.35.35-.583.116-.233.058-.437-.029-.612-.087-.175-.786-1.894-1.078-2.594-.284-.68-.573-.587-.786-.598l-.67-.012c-.233 0-.612.087-.932.437-.32.35-1.223 1.194-1.223 2.913s1.252 3.38 1.427 3.613c.175.233 2.464 3.764 5.972 5.277.835.36 1.487.576 1.994.737.838.267 1.601.23 2.204.14.672-.1 2.07-.845 2.363-1.663.291-.816.291-1.516.203-1.663-.087-.146-.32-.233-.67-.408z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}

/**
 * Price + trust points at the top of the hero booking card, so an ad visitor
 * sees the same price the ad quoted, and our strengths, without scrolling.
 */
export function HeroPriceBlock({ price }: { price: HeroPrice }) {
  return (
    <div className="mb-4 border-b border-ink-900/5 pb-4 sm:mb-5 sm:pb-5">
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-sm font-semibold uppercase tracking-wide text-ink-500">{price.label}</span>
        <span className="text-3xl font-extrabold text-brand-600">{price.amount}</span>
      </p>
      {price.note && <p className="mt-1 text-sm text-ink-500">{price.note}</p>}
      <TrustPoints className="mt-3 hidden sm:grid" />
    </div>
  );
}

/** Secondary tap-to-call under the reg form (97% of ad clicks are on mobile). */
export function HeroCallLink() {
  return (
    <a
      href={SITE.phoneHref}
      className="mt-3 hidden items-center justify-center gap-2 rounded-full border-2 border-brand-600 px-6 py-3 font-bold text-brand-700 transition hover:bg-brand-50 sm:flex"
    >
      <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
      </svg>
      Or call {SITE.phone}
    </a>
  );
}
