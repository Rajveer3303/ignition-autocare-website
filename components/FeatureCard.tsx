import { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import ServiceLink from "@/components/ServiceLink";

const CARD = "h-full rounded-3xl border border-ink-900/5 bg-white p-7 shadow-card";
const LINK_CARD =
  "group flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 active:bg-brand-50";

export default function FeatureCard({
  icon,
  title,
  text,
  delay = 0,
  href,
  linkLabel = "Learn more",
}: {
  icon?: ReactNode;
  title: string;
  text: string;
  delay?: number;
  href?: string;
  linkLabel?: string;
}) {
  const content = (
    <>
      {icon && (
        <div
          className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ${
            href ? "transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white" : ""
          }`}
        >
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-ink-900">{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed text-ink-500 ${href ? "flex-1" : ""}`}>{text}</p>
    </>
  );

  return (
    <Reveal delay={delay} className="h-full">
      {href ? (
        <ServiceLink href={href} name={title} location="service_card" className={`${CARD} ${LINK_CARD}`}>
          {content}
          <span className="mt-4 text-sm font-bold text-brand-600">
            {linkLabel} <span aria-hidden="true">→</span>
          </span>
        </ServiceLink>
      ) : (
        <div className={CARD}>{content}</div>
      )}
    </Reveal>
  );
}
