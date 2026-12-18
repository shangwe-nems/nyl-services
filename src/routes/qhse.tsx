import { CheckCircle2 } from "lucide-react";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section, SectionHeading } from "~/components/sections/Section";
import { Icon } from "~/components/ui/Icon";
import { Tx } from "~/components/ui/Tx";
import { PAGES, QHSE } from "~/content";
import { ROUTES } from "~/content/navigation";
import { photo } from "~/content/types";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/qhse";

const copy = PAGES.qhse;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.qhse,
    breadcrumbs: [{ name: "QHSE & engagements", path: ROUTES.qhse }],
  });

const List = ({ items, dark = false }: { items: string[]; dark?: boolean }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <CheckCircle2
          aria-hidden="true"
          className={`mt-1 size-4 shrink-0 ${dark ? "text-brand-400" : "text-brand-600"}`}
        />
        <span>
          <Tx>{item}</Tx>
        </span>
      </li>
    ))}
  </ul>
);

export default function Qhse() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "QHSE & engagements", path: ROUTES.qhse }]}
        {...copy.hero}
        lead={QHSE.intro}
        media={photo(
          "atelier-soudure-assemblage",
          "Soudeur équipé de son masque de protection dans l’atelier NYL SERVICES",
        )}
      />
      <Section labelledBy="qhse-title">
        <h2 id="qhse-title" className="sr-only">
          Qualité, hygiène, sécurité, environnement
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {QHSE.pillars.map((item, index) => (
            <article
              key={item.title}
              className="reveal rounded-lg border border-stone-200 bg-white p-8"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-md bg-navy-800 text-white">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <span className="font-display text-4xl font-extrabold text-navy-100">
                  {"QHSE"[index]}
                </span>
              </div>
              <h3 className="mt-6 text-h3 text-navy-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{item.text}</p>
              {item.points.length > 0 && (
                <div className="mt-6 border-t border-stone-200 pt-5 text-[0.9375rem]">
                  <List items={item.points} />
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>
      {QHSE.standards && (
        <Section tone="white" labelledBy="normes-title">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading id="normes-title" {...copy.standards} />
            </div>
            <p className="text-lead lg:col-span-7">{QHSE.standards}</p>
          </div>
        </Section>
      )}
      <Section tone="navy" labelledBy="formation-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="formation-title" {...copy.training} tone="dark" />
            <div className="mt-8 text-navy-100">
              <List items={QHSE.training} dark />
            </div>
          </div>
          <div>
            <SectionHeading {...copy.local} tone="dark" />
            <div className="mt-8 text-navy-100">
              <List items={QHSE.localImpact} dark />
            </div>
          </div>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
