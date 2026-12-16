import { CalendarDays, Clock, MapPin, Building2, Layers3, Compass } from "lucide-react";
import { data } from "react-router";
import { Gallery } from "~/components/sections/Blocks";
import { PillarBadge, ProjectCard } from "~/components/sections/Cards";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { Tx } from "~/components/ui/Tx";
import { PAGES, pillarBySlug, sectorBySlug } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProject, getProjects } from "~/content/repository";
import { NotFoundContent } from "~/components/sections/NotFoundContent";
import { NEEDS_DATA, serverDataOr404 } from "~/lib/not-found";
import { notFoundMeta, seo } from "~/lib/seo";
import { absolute } from "~/lib/site-url";
import type { Route } from "./+types/project";

const copy = PAGES.project;

export async function loader({ params }: Route.LoaderArgs) {
  const project = await getProject(params.slug);
  if (project === undefined) throw data(null, { status: 404 });
  const others = (await getProjects()).filter((p) => p.slug !== project.slug);
  const similar = [
    ...others.filter((p) => p.pillar === project.pillar),
    ...others.filter((p) => p.pillar !== project.pillar),
  ].slice(0, 3);
  return { project, similar };
}

export const clientLoader = ({ serverLoader }: Route.ClientLoaderArgs) =>
  serverDataOr404(serverLoader);

/** Unknown slug: the host served 404.html, so hydrate onto the same markup. */
export const HydrateFallback = NotFoundContent;

export const handle = NEEDS_DATA;

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return notFoundMeta();
  const { project } = loaderData;
  const path = ROUTES.project(project.slug);
  return seo({
    title: project.title,
    description: project.summary,
    path,
    type: "article",
    breadcrumbs: [
      { name: "Réalisations", path: ROUTES.projects },
      { name: project.title, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: project.title,
        description: project.summary,
        url: absolute(path),
        author: { "@id": `${absolute("/")}#organisation` },
        publisher: { "@id": `${absolute("/")}#organisation` },
        about: pillarBySlug(project.pillar)?.name,
        contentLocation: { "@type": "Place", name: `${project.location}, RDC` },
      },
    ],
  });
};

export default function ProjectPage({ loaderData }: Route.ComponentProps) {
  const { project, similar } = loaderData;
  const pillar = pillarBySlug(project.pillar);
  const facts = [
    { icon: Building2, label: copy.facts.client, value: project.client },
    { icon: MapPin, label: copy.facts.location, value: project.location },
    { icon: CalendarDays, label: copy.facts.year, value: project.year },
    { icon: Clock, label: copy.facts.duration, value: project.duration },
    { icon: Layers3, label: copy.facts.pillar, value: pillar?.name ?? "" },
    ...(project.sectors.length > 0
      ? [
          {
            icon: Compass,
            label: copy.facts.sector,
            value: project.sectors.map((s) => sectorBySlug(s)?.name).join(", "),
          },
        ]
      : []),
  ].filter((fact) => fact.value !== "");

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Réalisations", path: ROUTES.projects },
          { name: project.title, path: ROUTES.project(project.slug) },
        ]}
        title={project.title}
        lead={project.summary}
        media={project.media}
        meta={
          <div className="flex flex-wrap items-center gap-4">
            <PillarBadge slug={project.pillar} tone="dark" />
            {project.coordinates && (
              <span className="font-mono text-[0.8125rem] text-navy-200">
                {project.location} · {project.coordinates}
              </span>
            )}
          </div>
        }
      />

      <Section labelledBy="contexte-title">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <aside className="lg:order-2 lg:col-span-4">
            <dl className="sticky top-28 divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white px-6">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3 py-4">
                  <fact.icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-700" />
                  <dt className="w-24 shrink-0 text-[0.8125rem] text-stone-600">{fact.label}</dt>
                  <dd className="text-[0.9375rem] font-semibold text-navy-900">
                    <Tx>{fact.value}</Tx>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="space-y-14 lg:order-1 lg:col-span-8">
            <section aria-labelledby="contexte-title" className="reveal">
              <h2 id="contexte-title" className="eyebrow text-brand-700">
                <span className="tabular-nums">01</span> · {copy.context}
              </h2>
              <p className="mt-5 text-lead text-ink">
                <Tx>{project.context}</Tx>
              </p>
            </section>

            <section
              aria-labelledby="defi-title"
              className="reveal border-l-2 border-amber-500 pl-6"
            >
              <h2 id="defi-title" className="eyebrow text-brand-700">
                <span className="tabular-nums">02</span> · {copy.challenge}
              </h2>
              <p className="mt-5 text-lead text-ink">
                <Tx>{project.challenge}</Tx>
              </p>
            </section>

            <section aria-labelledby="solution-title" className="reveal">
              <h2 id="solution-title" className="eyebrow text-brand-700">
                <span className="tabular-nums">03</span> · {copy.solution}
              </h2>
              <div className="mt-5 space-y-5 leading-relaxed">
                {project.solution.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>
                    <Tx>{paragraph}</Tx>
                  </p>
                ))}
              </div>
            </section>

            {project.steps.length > 0 && (
              <section aria-labelledby="deroule-title" className="reveal">
                <h2 id="deroule-title" className="eyebrow text-brand-700">
                  <span className="tabular-nums">04</span> · {copy.steps}
                </h2>
                <ol className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-2">
                  {project.steps.map((step, index) => (
                    <li key={step.title} className="bg-white p-6">
                      <span className="font-display text-xs font-bold text-brand-700 tabular-nums">
                        Étape {index + 1}
                      </span>
                      <h3 className="mt-2 text-lg text-navy-900">{step.title}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-stone-600">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>
      </Section>

      {project.results.length > 0 && (
        <Section tone="navy" labelledBy="resultats-title">
          <h2 id="resultats-title" className="eyebrow text-brand-300">
            <span className="tabular-nums">05</span> · {copy.results}
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2">
            {project.results.map((result) => (
              <div key={result.label} className="flex flex-col-reverse gap-3 bg-navy-900 p-8">
                <dt className="text-navy-200">
                  <Tx>{result.label}</Tx>
                </dt>
                <dd className="font-display text-[clamp(2rem,1.5rem+2vw,3.5rem)] leading-none font-bold text-white">
                  <Tx>{result.value}</Tx>
                </dd>
              </div>
            ))}
          </dl>
          {project.resultsNote && (
            <p className="mt-8 max-w-3xl text-lead text-navy-100">{project.resultsNote}</p>
          )}
        </Section>
      )}

      {project.gallery.length > 0 && (
        <Section tone="white" labelledBy="galerie-title">
          <h2 id="galerie-title" className="text-h2 text-navy-900">
            {copy.gallery}
          </h2>
          <div className="mt-10">
            <Gallery items={project.gallery} label={`${copy.gallery} : ${project.title}`} />
          </div>
        </Section>
      )}

      <Section labelledBy="similaires-title">
        <h2 id="similaires-title" className="text-h2 text-navy-900">
          {copy.similar}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {similar.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
      </Section>

      <CtaBanner title="Un projet comparable ?" />
    </>
  );
}
