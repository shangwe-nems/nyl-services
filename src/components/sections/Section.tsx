import type { ReactNode } from "react";
import { Tx } from "../ui/Tx";

type Tone = "paper" | "white" | "sand" | "navy";

const TONES: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  sand: "bg-sand text-ink",
  navy: "blueprint bg-navy-900 text-white",
};

/** A full-width band of the page. Light and navy bands alternate. */
export function Section({
  children,
  tone = "paper",
  id,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${TONES[tone]} py-20 md:py-28 ${className}`}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

/**
 * Eyebrow + heading + optional intro. `number` adds the drawing-style index
 * (01, 02…) used to sequence a page.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  number,
  tone = "light",
  align = "left",
  as: Heading = "h2",
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  number?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === "center" ? "mx-auto max-w-3xl text-center md:flex-col md:items-center" : ""
      }`}
    >
      <div className={align === "center" ? "" : "max-w-3xl"}>
        {eyebrow && (
          <p className={`eyebrow ${dark ? "text-brand-300" : "text-brand-700"}`}>
            {number && <span className="tabular-nums">{number}</span>}
            {number && <span aria-hidden="true">·</span>}
            {eyebrow}
          </p>
        )}
        <Heading id={id} className={`mt-4 text-h2 ${dark ? "text-white" : "text-navy-900"}`}>
          {title}
        </Heading>
        {intro && (
          <p className={`mt-5 text-lead ${dark ? "text-navy-200" : "text-stone-600"}`}>
            <Tx>{intro}</Tx>
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
