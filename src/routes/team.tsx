import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Media } from "~/components/ui/Media";
import { Tx } from "~/components/ui/Tx";
import { PAGES, TEAM } from "~/content";
import { ROUTES } from "~/content/navigation";
import type { TeamMember } from "~/content/types";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/team";

const copy = PAGES.team;

export const meta: Route.MetaFunction = () =>
  seo({ ...copy.seo, path: ROUTES.team, breadcrumbs: [{ name: "Équipe", path: ROUTES.team }] });

const GROUPS: TeamMember["group"][] = ["direction", "poles", "support"];

export default function Team() {
  return (
    <>
      <PageHero crumbs={[{ name: "Équipe", path: ROUTES.team }]} {...copy.hero} />
      {GROUPS.filter((group) => TEAM.some((member) => member.group === group)).map(
        (group, index) => (
          <Section
            key={group}
            tone={index % 2 === 0 ? "paper" : "white"}
            labelledBy={`groupe-${group}`}
          >
            <h2 id={`groupe-${group}`} className="text-h2 text-navy-900">
              {copy.groups[group]}
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.filter((member) => member.group === group).map((member) => (
                <li key={member.role} className="reveal">
                  <figure className="overflow-hidden rounded-lg border border-stone-200 bg-white">
                    <div className="aspect-[4/5] overflow-hidden bg-sand">
                      <Media
                        media={member.portrait}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                        className="size-full"
                      />
                    </div>
                    <figcaption className="p-5">
                      <p className="font-display text-lg font-bold text-navy-900">
                        <Tx>{member.name}</Tx>
                      </p>
                      <p className="mt-1 text-[0.9375rem] text-stone-600">{member.role}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Section>
        ),
      )}
      <Section tone="navy">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h2 text-white">{copy.join.title}</h2>
            <p className="mt-3 text-lead text-navy-200">{copy.join.text}</p>
          </div>
          <ButtonLink to={ROUTES.careers} arrow>
            Voir nos carrières
          </ButtonLink>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
