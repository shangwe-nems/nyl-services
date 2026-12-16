import { CtaBanner } from "~/components/sections/CtaBanner";
import { PillarCard, ProductCard } from "~/components/sections/Cards";
import { PageHero } from "~/components/sections/PageHero";
import { Section, SectionHeading } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import { PAGES, PILLARS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProducts } from "~/content/repository";
import { seo } from "~/lib/seo";
import { absolute } from "~/lib/site-url";
import type { Route } from "./+types/services";

const copy = PAGES.services;

export async function loader() {
  return { products: (await getProducts()).slice(0, 3) };
}

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.services,
    breadcrumbs: [{ name: "Services", path: ROUTES.services }],
    jsonLd: PILLARS.map((pillar) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: pillar.name,
      description: pillar.summary,
      url: absolute(ROUTES.pillar(pillar.slug)),
      provider: { "@id": `${absolute("/")}#organisation` },
      areaServed: "République démocratique du Congo",
    })),
  });

export default function Services({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageHero crumbs={[{ name: "Services", path: ROUTES.services }]} {...copy.hero} />

      {PILLARS.map((pillar, index) => (
        <Section
          key={pillar.slug}
          tone={index % 2 === 0 ? "paper" : "white"}
          labelledBy={`pole-${pillar.slug}`}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PillarCard pillar={pillar} />
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-700">
                <span className="tabular-nums">{pillar.number}</span> · {pillar.tagline}
              </p>
              <h2 id={`pole-${pillar.slug}`} className="mt-4 text-h2 text-navy-900">
                {pillar.name}
              </h2>
              <p className="mt-5 text-lead text-stone-600">{pillar.intro[0]}</p>
              <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {pillar.services.map((service) => (
                  <li key={service.title} className="flex gap-3">
                    <Icon name={service.icon} className="mt-0.5 size-5 shrink-0 text-brand-700" />
                    <span>
                      <span className="block font-display font-semibold text-navy-900">
                        {service.title}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-relaxed text-stone-600">
                        {service.bullets.join(" · ")}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <ButtonLink to={ROUTES.pillar(pillar.slug)} arrow className="mt-10">
                {`Tout sur le pôle ${pillar.short}`}
              </ButtonLink>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="navy" labelledBy="synergie-title">
        <SectionHeading
          id="synergie-title"
          eyebrow={copy.synergy.eyebrow}
          title={copy.synergy.title}
          tone="dark"
        />
        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 md:grid-cols-3">
          {copy.synergy.items.map((item, index) => (
            <li key={item.title} className="bg-navy-900 p-8">
              <span className="font-display text-sm font-bold text-brand-300 tabular-nums">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-h3 text-white">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-navy-200">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="sand" labelledBy="catalogue-title">
        <SectionHeading
          id="catalogue-title"
          {...copy.catalogue}
          action={
            <ButtonLink to={ROUTES.catalogue} variant="secondary" arrow>
              Voir tout le catalogue
            </ButtonLink>
          }
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {loaderData.products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
