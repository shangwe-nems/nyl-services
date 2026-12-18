import { ArrowLeft } from "lucide-react";
import { data, Link } from "react-router";
import { formatDate, NewsCard } from "~/components/sections/Blocks";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { Tx } from "~/components/ui/Tx";
import { PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { articleBodies, NEWS } from "~/lib/news";
import { NotFoundContent } from "~/components/sections/NotFoundContent";
import { NEEDS_DATA, serverDataOr404 } from "~/lib/not-found";
import { notFoundMeta, seo } from "~/lib/seo";
import { absolute } from "~/lib/site-url";
import type { Route } from "./+types/article";

const copy = PAGES.news;
const BODIES = articleBodies();

export function loader({ params }: Route.LoaderArgs) {
  if (!NEWS.some((item) => item.slug === params.slug)) throw data(null, { status: 404 });
  return { slug: params.slug };
}

export const clientLoader = ({ serverLoader }: Route.ClientLoaderArgs) =>
  serverDataOr404(serverLoader);

/** Unknown slug: the host served 404.html, so hydrate onto the same markup. */
export const HydrateFallback = NotFoundContent;

export const handle = NEEDS_DATA;

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const item = loaderData && NEWS.find((news) => news.slug === loaderData.slug);
  if (!item) return notFoundMeta();
  const path = ROUTES.article(item.slug);
  return seo({
    title: item.title,
    description: item.summary,
    path,
    type: "article",
    breadcrumbs: [
      { name: "Actualités", path: ROUTES.news },
      { name: item.title, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: item.title,
        description: item.summary,
        datePublished: item.date,
        url: absolute(path),
        author: { "@id": `${absolute("/")}#organisation` },
        publisher: { "@id": `${absolute("/")}#organisation` },
      },
    ],
  });
};

/** MDX elements rendered with the site's own components. */
const MDX_COMPONENTS = {
  p: ({ children }: { children?: React.ReactNode }) => (
    <p>{typeof children === "string" ? <Tx>{children}</Tx> : children}</p>
  ),
};

export default function Article({ loaderData }: Route.ComponentProps) {
  const item = NEWS.find((news) => news.slug === loaderData.slug)!;
  const Body = BODIES[item.slug] as React.ComponentType<{ components?: typeof MDX_COMPONENTS }>;
  const more = NEWS.filter((news) => news.slug !== item.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Actualités", path: ROUTES.news },
          { name: item.title, path: ROUTES.article(item.slug) },
        ]}
        eyebrow={item.category}
        title={item.title}
        lead={item.summary}
        media={item.media}
        meta={
          <p className="text-sm text-navy-200">
            Publié le <time dateTime={item.date}>{formatDate(item.date)}</time>
          </p>
        }
      />
      <Section tone="white">
        <article className="prose-nyl mx-auto">
          <Body components={MDX_COMPONENTS} />
        </article>
        <div className="mx-auto mt-12 max-w-[68ch]">
          <Link
            to={ROUTES.news}
            className="inline-flex items-center gap-2 font-display font-semibold text-brand-700 hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> {copy.back}
          </Link>
        </div>
      </Section>
      {more.length > 0 && (
        <Section>
          <h2 className="text-h2 text-navy-900">{copy.more}</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {more.map((news) => (
              <NewsCard key={news.slug} item={news} />
            ))}
          </div>
        </Section>
      )}
      <CtaBanner />
    </>
  );
}
