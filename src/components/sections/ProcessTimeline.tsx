import type { MethodStep } from "~/content/types";

/** The five steps as a horizontal blueprint timeline (vertical on mobile). */
export function ProcessTimeline({
  steps,
  tone = "light",
}: {
  steps: MethodStep[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid grid-cols-1 gap-0 md:grid-cols-5 md:gap-6">
      <span
        aria-hidden="true"
        className={`absolute top-0 bottom-0 left-[1.4375rem] w-px md:top-[1.4375rem] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto ${
          dark ? "bg-white/20" : "bg-navy-200"
        }`}
      />
      {steps.map((step) => (
        <li key={step.number} className="reveal relative flex gap-5 pb-10 md:block md:pb-0">
          <span
            className={`relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border font-display text-sm font-bold tabular-nums ${
              dark
                ? "border-brand-400 bg-navy-900 text-brand-300"
                : "border-brand-600 bg-paper text-brand-700"
            }`}
          >
            {step.number}
          </span>
          <div className="md:mt-6">
            <h3 className={`text-lg leading-snug ${dark ? "text-white" : "text-navy-900"}`}>
              {step.title}
            </h3>
            <p
              className={`mt-2 text-[0.9375rem] leading-relaxed ${dark ? "text-navy-200" : "text-stone-600"}`}
            >
              {step.summary}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
