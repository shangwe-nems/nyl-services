import { CheckCircle2, FileCheck2 } from "lucide-react";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { ProcessTimeline } from "~/components/sections/ProcessTimeline";
import { Section } from "~/components/sections/Section";
import { METHOD, PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/method";

const copy = PAGES.method;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.method,
    breadcrumbs: [{ name: "Notre méthode", path: ROUTES.method }],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "La méthode NYL SERVICES",
        step: METHOD.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.detail,
        })),
      },
    ],
  });

export default function Method() {
  return (
    <>
      <PageHero crumbs={[{ name: "Notre méthode", path: ROUTES.method }]} {...copy.hero} />
      <Section tone="white">
        <ProcessTimeline steps={METHOD} />
      </Section>
      {METHOD.map((step, index) => (
        <Section
          key={step.number}
          tone={index % 2 === 0 ? "paper" : "white"}
          labelledBy={`etape-${step.number}`}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span
                aria-hidden="true"
                className="block font-display text-[clamp(4rem,3rem+4vw,7rem)] leading-none font-extrabold text-navy-100"
              >
                {step.number}
              </span>
              <h2 id={`etape-${step.number}`} className="mt-2 text-h2 text-navy-900">
                <span className="sr-only">Étape {step.number} : </span>
                {step.title}
              </h2>
              <div aria-hidden="true" className="dimension mt-6 max-w-xs text-navy-300" />
            </div>
            <div className="lg:col-span-7">
              <p className="text-lead text-ink">{step.detail}</p>
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="rounded-lg border border-stone-200 bg-white p-6">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-900">
                    <FileCheck2 aria-hidden="true" className="size-5 text-navy-700" />{" "}
                    {copy.deliverables}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                    {step.deliverables.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-navy-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-brand-600/30 bg-brand-100/40 p-6">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-900">
                    <CheckCircle2 aria-hidden="true" className="size-5 text-brand-700" />{" "}
                    {copy.commitments}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                    {step.commitments.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-3 shrink-0 bg-brand-600"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Section>
      ))}
      <CtaBanner />
    </>
  );
}
