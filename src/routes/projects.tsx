import { useTranslation } from "~/i18n";
import { ProjectCard } from "~/components/sections/Cards";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { FilterBar, useUrlFilters, type FilterDef } from "~/components/sections/Filters";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { PAGES, PILLARS, SECTORS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProjects } from "~/content/repository";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/projects";

const copy = PAGES.projects;

export async function loader() {
  return { projects: await getProjects() };
}

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.projects,
    breadcrumbs: [{ name: "Réalisations", path: ROUTES.projects }],
  });

export default function Projects({ loaderData }: Route.ComponentProps) {
  const { t } = useTranslation();
  const { projects } = loaderData;
  const { values, set, reset, active } = useUrlFilters(["pole", "secteur", "annee", "lieu"]);

  const unique = (list: string[]) => [...new Set(list)].sort((a, b) => a.localeCompare(b, "fr"));
  const filters: FilterDef[] = [
    {
      key: "pole",
      label: t("filters.pillar"),
      options: PILLARS.map((pillar) => ({ value: pillar.slug, label: pillar.name })),
    },
    {
      key: "secteur",
      label: t("filters.sector"),
      options: SECTORS.filter((sector) =>
        projects.some((p) => p.sectors.includes(sector.slug)),
      ).map((sector) => ({
        value: sector.slug,
        label: sector.name,
      })),
    },
    {
      key: "annee",
      label: t("filters.year"),
      options: unique(projects.map((p) => p.year))
        .reverse()
        .map((year) => ({ value: year, label: year })),
    },
    {
      key: "lieu",
      label: t("filters.location"),
      options: unique(projects.map((p) => p.location)).map((place) => ({
        value: place,
        label: place,
      })),
    },
  ];

  const visible = projects.filter(
    (project) =>
      (values.pole === "" || project.pillar === values.pole) &&
      (values.secteur === "" || project.sectors.includes(values.secteur as never)) &&
      (values.annee === "" || project.year === values.annee) &&
      (values.lieu === "" || project.location === values.lieu),
  );

  return (
    <>
      <PageHero crumbs={[{ name: "Réalisations", path: ROUTES.projects }]} {...copy.hero} />
      <Section labelledBy="liste-title" className="!pt-12">
        <h2 id="liste-title" className="sr-only">
          Liste des réalisations
        </h2>
        <FilterBar
          filters={filters}
          values={values}
          onChange={set}
          onReset={reset}
          active={active}
          count={t("filters.results", { count: visible.length })}
        />
        {visible.length === 0 ? (
          <p className="mt-12 text-center text-lead text-stone-600">{t("filters.empty")}</p>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBanner />
    </>
  );
}
