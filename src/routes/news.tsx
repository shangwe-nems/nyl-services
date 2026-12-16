import { NewsCard } from "~/components/sections/Blocks";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { NEWS } from "~/lib/news";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/news";

const copy = PAGES.news;

export const meta: Route.MetaFunction = () =>
  seo({ ...copy.seo, path: ROUTES.news, breadcrumbs: [{ name: "Actualités", path: ROUTES.news }] });

export default function News() {
  return (
    <>
      <PageHero crumbs={[{ name: "Actualités", path: ROUTES.news }]} {...copy.hero} />
      <Section>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((item) => (
            <li key={item.slug}>
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner />
    </>
  );
}
