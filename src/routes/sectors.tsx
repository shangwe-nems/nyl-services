import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Icon } from "~/components/ui/Icon";
import { PAGES, pillarBySlug, SECTORS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProjects } from "~/content/repository";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/sectors";

const copy = PAGES.sectors;

export async function loader() {
  const projects = await getProjects();
  return {
    bySector: Object.fromEntries(
      SECTORS.map((sector) => [
        sector.slug,
        projects
          .filter((project) => project.sectors.includes(sector.slug))
          .map((project) => ({ slug: project.slug, title: project.title })),
      ]),
    ),
  };
}

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.sectors,
    breadcrumbs: [{ name: "Secteurs", path: ROUTES.sectors }],
  });

export default function Sectors({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageHero crumbs={[{ name: "Secteurs", path: ROUTES.sectors }]} {...copy.hero} />
      <div className="bg-paper py-16 md:py-24">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <nav aria-label="Secteurs" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 space-y-1 border-l border-stone-300">
              {SECTORS.map((sector) => (
                <li key={sector.slug}>
                  <a
                    href={`#${sector.slug}`}
                    className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-[0.9375rem] text-stone-600 hover:border-brand-600 hover:text-navy-900"
                  >
                    {sector.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-6 lg:col-span-9">
            {SECTORS.map((sector, index) => (
              <section
                key={sector.slug}
                id={sector.slug}
                aria-labelledby={`${sector.slug}-title`}
                className="reveal scroll-mt-28 rounded-lg border border-stone-200 bg-white p-7 md:p-10"
              >
                <div className="flex items-start gap-5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-navy-800 text-white">
                    <Icon name={sector.icon} className="size-6" />
                  </span>
                  <div>
                    <span className="font-display text-xs font-bold text-brand-700 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 id={`${sector.slug}-title`} className="text-h3 text-navy-900">
                      {sector.name}
                    </h2>
                  </div>
                </div>
                <p className="mt-5 text-lead text-stone-600">{sector.summary}</p>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.12em] text-stone-600 uppercase">
                      {copy.needs}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {sector.needs.map((need) => (
                        <li key={need} className="flex gap-3 text-[0.9375rem]">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-amber-500"
                          />
                          {need}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.12em] text-brand-700 uppercase">
                      {copy.answers}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {sector.answers.map((answer) => (
                        <li key={answer} className="flex gap-3 text-[0.9375rem]">
                          <Check
                            aria-hidden="true"
                            className="mt-1 size-4 shrink-0 text-brand-600"
                          />
                          {answer}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 flex flex-col gap-4 border-t border-stone-200 pt-6 md:flex-row md:items-center md:justify-between">
                  <ul aria-label={copy.pillars} className="flex flex-wrap gap-2">
                    {sector.pillars.map((slug) => {
                      const pillar = pillarBySlug(slug)!;
                      return (
                        <li key={slug}>
                          <Link
                            to={ROUTES.pillar(slug)}
                            className="inline-flex items-center gap-1.5 rounded-sm bg-navy-50 px-2.5 py-1 text-sm font-medium text-navy-800 hover:bg-brand-100"
                          >
                            <Icon name={pillar.icon} className="size-3.5" /> {pillar.short}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  {(loaderData.bySector[sector.slug]?.length ?? 0) > 0 && (
                    <ul aria-label={copy.projects} className="flex flex-col gap-1 text-sm">
                      {loaderData.bySector[sector.slug]!.map((project) => (
                        <li key={project.slug}>
                          <Link
                            to={ROUTES.project(project.slug)}
                            className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline"
                          >
                            {project.title} <ArrowRight aria-hidden="true" className="size-3.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <CtaBanner />
    </>
  );
}
