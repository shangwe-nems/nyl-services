import { Mail } from "lucide-react";
import { ContactForm } from "~/components/forms/ContactForm";
import { PageHero } from "~/components/sections/PageHero";
import { Section, SectionHeading } from "~/components/sections/Section";
import { CAREERS, PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { photo } from "~/content/types";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/careers";

const copy = PAGES.careers;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.careers,
    breadcrumbs: [{ name: "Carrières", path: ROUTES.careers }],
  });

export default function Careers() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Carrières", path: ROUTES.careers }]}
        {...copy.hero}
        lead={CAREERS.intro}
        media={photo("atelier-percage-soudure", "Technicien de l’atelier NYL SERVICES au travail")}
      />
      <Section labelledBy="pourquoi-title">
        <SectionHeading id="pourquoi-title" {...copy.why} />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAREERS.reasons.map((reason, index) => (
            <li
              key={reason.title}
              className="reveal rounded-lg border border-stone-200 bg-white p-7"
            >
              <span className="font-display text-sm font-bold text-brand-700">0{index + 1}</span>
              <h3 className="mt-3 text-h3 text-navy-900">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{reason.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="white" labelledBy="offres-title">
        <SectionHeading
          id="offres-title"
          eyebrow={copy.openings.eyebrow}
          title={copy.openings.title}
        />
        {CAREERS.openings.length === 0 ? (
          <p className="mt-8 rounded-lg border border-dashed border-stone-300 p-8 text-lead text-stone-600">
            {copy.openings.empty}
          </p>
        ) : (
          <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
            {CAREERS.openings.map((job) => (
              <li key={job.title} className="py-6">
                <h3 className="text-h3 text-navy-900">{job.title}</h3>
                <p className="mt-1 text-sm text-stone-600">
                  {job.pillar} · {job.location} · {job.type}
                </p>
                <p className="mt-3">{job.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <Section labelledBy="candidature-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="candidature-title"
              eyebrow={copy.spontaneous.eyebrow}
              title={copy.spontaneous.title}
              intro={copy.spontaneous.intro}
            />
            <a
              href={`mailto:${CAREERS.applicationEmail}?subject=${encodeURIComponent("Candidature spontanée")}`}
              className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-brand-700 hover:underline"
            >
              <Mail aria-hidden="true" className="size-4" /> {CAREERS.applicationEmail}
            </a>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-6 md:p-8 lg:col-span-8">
            <ContactForm
              defaultSubject="Candidature spontanée"
              messageLabel="Présentez-vous : métier, expérience, disponibilité"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
