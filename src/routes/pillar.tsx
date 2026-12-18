import { CheckCircle2 } from "lucide-react";
import { data } from "react-router";
import { FaqList } from "~/components/sections/Blocks";
import { ProductCard, ProjectCard } from "~/components/sections/Cards";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { PageHero } from "~/components/sections/PageHero";
import { Section, SectionHeading } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import { Tx } from "~/components/ui/Tx";
import { METHOD, PAGES, pillarBySlug, SECTORS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProducts, getProjects } from "~/content/repository";
import { NotFoundContent } from "~/components/sections/NotFoundContent";
import { NEEDS_DATA, serverDataOr404 } from "~/lib/not-found";
import { notFoundMeta, seo } from "~/lib/seo";
import { absolute } from "~/lib/site-url";
import type { Route } from "./+types/pillar";

const copy = PAGES.pillar;

export async function loader({ params }: Route.LoaderArgs) {
  const pillar = pillarBySlug(params.pillar);
  if (pillar === undefined) throw data(null, { status: 404 });
  const [projects, products] = await Promise.all([getProjects(), getProducts()]);
  return {
    slug: pillar.slug,
    projects: projects.filter((project) => project.pillar === pillar.slug).slice(0, 3),
    products: products.filter((product) => product.pillar === pillar.slug).slice(0, 3),
  };
}

export const clientLoader = ({ serverLoader }: Route.ClientLoaderArgs) =>
  serverDataOr404(serverLoader);

/** Unknown slug: the host served 404.html, so hydrate onto the same markup. */
export const HydrateFallback = NotFoundContent;

export const handle = NEEDS_DATA;

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const pillar = loaderData && pillarBySlug(loaderData.slug);
  if (!pillar) return notFoundMeta();
  const path = ROUTES.pillar(pillar.slug);
  return seo({
    ...pillar.seo,
    path,
    breadcrumbs: [
      { name: "Services", path: ROUTES.services },
      { name: pillar.name, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: pillar.name,
        serviceType: pillar.name,
        description: pillar.intro[0],
        url: absolute(path),
        provider: { "@id": `${absolute("/")}#organisation` },
        areaServed: "République démocratique du Congo",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: pillar.name,
          itemListElement: pillar.services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title, description: service.text },
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: pillar.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  });
};

export default function PillarPage({ loaderData }: Route.ComponentProps) {
  const pillar = pillarBySlug(loaderData.slug)!;
  const sectors = SECTORS.filter((sector) => sector.pillars.includes(pillar.slug));

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Services", path: ROUTES.services },
          { name: pillar.name, path: ROUTES.pillar(pillar.slug) },
        ]}
        eyebrow={`${pillar.number} · ${pillar.tagline}`}
        title={pillar.name}
        lead={pillar.intro[0]}
        media={pillar.media}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={ROUTES.quote} arrow>
            Demander un devis
          </ButtonLink>
          <ButtonLink to="#prestations" variant="outline-light" external>
            Nos prestations
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="enjeux-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="enjeux-title" {...copy.challenges} />
            <p className="mt-6 leading-relaxed text-stone-600">{pillar.intro[1]}</p>
          </div>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:col-span-8">
            {pillar.challenges.map((challenge, index) => (
              <li key={challenge.title} className="reveal bg-white p-7">
                <span className="font-display text-xs font-bold text-navy-700 tabular-nums">
                  E{index + 1}
                </span>
                <h3 className="mt-3 text-lg leading-snug text-navy-900">{challenge.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-stone-600">
                  {challenge.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" id="prestations" labelledBy="prestations-title">
        <SectionHeading id="prestations-title" {...copy.services} />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillar.services.map((service, index) => (
            <article
              key={service.title}
              className="reveal flex flex-col rounded-lg border border-stone-200 bg-paper p-7"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-navy-800 text-white">
                  <Icon name={service.icon} className="size-5" />
                </span>
                <span className="font-display text-xs font-bold text-stone-600 tabular-nums">
                  {pillar.number}.{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-h3 text-navy-900">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{service.text}</p>
              <ul className="mt-5 space-y-2 border-t border-stone-200 pt-5 text-[0.9375rem]">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-brand-600"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="moyens-title">
        <SectionHeading id="moyens-title" {...copy.means} tone="dark" />
        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillar.means.map((mean) => (
            <li key={mean.title} className="reveal rounded-lg border border-white/15 p-7">
              <Icon name={mean.icon} className="size-7 text-brand-400" />
              <h3 className="mt-5 text-h3 text-white">{mean.title}</h3>
              <p className="mt-3 leading-relaxed text-navy-200">
                <Tx>{mean.text}</Tx>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="methode-title">
        <SectionHeading
          id="methode-title"
          {...copy.method}
          action={
            <ButtonLink to={ROUTES.method} variant="secondary" arrow>
              Notre méthode en détail
            </ButtonLink>
          }
        />
        <ol className="mt-12 divide-y divide-stone-300 border-y border-stone-300">
          {METHOD.map((step, index) => (
            <li
              key={step.number}
              className="reveal grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8"
            >
              <span className="font-display text-sm font-bold text-brand-700 tabular-nums md:col-span-1">
                {step.number}
              </span>
              <h3 className="text-lg text-navy-900 md:col-span-4">{step.title}</h3>
              <p className="leading-relaxed text-stone-600 md:col-span-7">
                {pillar.methodNotes[index]}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {loaderData.projects.length > 0 && (
        <Section tone="white" labelledBy="projets-title">
          <SectionHeading
            id="projets-title"
            {...copy.projects}
            action={
              <ButtonLink to={`${ROUTES.projects}?pole=${pillar.slug}`} variant="secondary" arrow>
                Toutes les réalisations du pôle
              </ButtonLink>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {loaderData.projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      {loaderData.products.length > 0 && (
        <Section tone="sand" labelledBy="produits-title">
          <SectionHeading id="produits-title" {...copy.products} />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {loaderData.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Section>
      )}

      <Section labelledBy="faq-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" {...copy.faq} />
            <p className="mt-6 text-sm font-semibold text-navy-900">Secteurs servis</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <li key={sector.slug}>
                  <ButtonLink
                    to={ROUTES.sector(sector.slug)}
                    variant="secondary"
                    className="!px-3 !py-1.5 !text-[0.8125rem] !font-medium"
                  >
                    {sector.name}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={pillar.faq} />
          </div>
        </div>
      </Section>

      <CtaBanner title={copy.ctaTitle} quoteTo={`${ROUTES.quote}?pole=${pillar.slug}`} />
    </>
  );
}
