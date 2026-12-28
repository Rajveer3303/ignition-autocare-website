import Reveal from "@/components/Reveal";
import ServiceLink from "@/components/ServiceLink";

export default function ProcessSteps({
  steps,
  href,
}: {
  steps: { title: string; text: string }[];
  href: string;
}) {
  return (
    <ol className={`grid gap-6 sm:grid-cols-2 ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {steps.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.1} className="h-full">
          <li className="h-full">
            <ServiceLink
              href={href}
              name={step.title}
              location="process_step"
              className="relative block h-full rounded-3xl border border-ink-900/5 bg-white p-7 pt-9 shadow-card transition hover:border-brand-300 hover:shadow-card-hover active:bg-brand-50"
            >
            <span className="absolute -top-4 left-7 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-extrabold text-white shadow-md">
              {i + 1}
            </span>
            <h3 className="text-lg font-bold text-ink-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.text}</p>
            </ServiceLink>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
