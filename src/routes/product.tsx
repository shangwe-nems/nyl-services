import { CheckCircle2, Download, FileText } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "~/i18n";
import { data, Link } from "react-router";
import { SpecTable } from "~/components/sections/Blocks";
import { ProductCard } from "~/components/sections/Cards";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { Section } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Media } from "~/components/ui/Media";
import { Tx } from "~/components/ui/Tx";
import { COMPANY, PAGES, pillarBySlug, sectorBySlug } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProduct, getProducts } from "~/content/repository";
import { NotFoundContent } from "~/components/sections/NotFoundContent";
import { NEEDS_DATA, serverDataOr404 } from "~/lib/not-found";
import { notFoundMeta, seo } from "~/lib/seo";
import { absolute } from "~/lib/site-url";
import type { Route } from "./+types/product";

const copy = PAGES.product;

export async function loader({ params }: Route.LoaderArgs) {
  const product = await getProduct(params.slug);
  if (product === undefined) throw data(null, { status: 404 });
  const related = (await getProducts()).filter((p) => p.slug !== product.slug).slice(0, 3);
  return { product, related };
}

export const clientLoader = ({ serverLoader }: Route.ClientLoaderArgs) =>
  serverDataOr404(serverLoader);

/** Unknown slug: the host served 404.html, so hydrate onto the same markup. */
export const HydrateFallback = NotFoundContent;

export const handle = NEEDS_DATA;

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return notFoundMeta();
  const { product } = loaderData;
  const path = ROUTES.product(product.slug);
  return seo({
    title: `${product.name} · ${product.family}`,
    description: product.summary,
    path,
    type: "product",
    breadcrumbs: [
      { name: "Catalogue", path: ROUTES.catalogue },
      { name: product.name, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description.join(" "),
        category: product.family,
        url: absolute(path),
        brand: { "@type": "Brand", name: COMPANY.name },
        manufacturer: { "@id": `${absolute("/")}#organisation` },
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
      },
    ],
  });
};

export default function ProductPage({ loaderData }: Route.ComponentProps) {
  const { t } = useTranslation();
  const { product, related } = loaderData;
  const [active, setActive] = useState(0);
  const current = product.media[active] ?? product.media[0]!;
  const pillar = pillarBySlug(product.pillar);

  return (
    <>
      <section className="bg-white pt-8 pb-16 md:pb-24">
        <div className="container-page">
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Catalogue", path: ROUTES.catalogue },
              { name: product.name, path: ROUTES.product(product.slug) },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-sand">
                <Media
                  media={current}
                  sizes="(min-width: 1024px) 700px, 92vw"
                  className="size-full"
                  priority
                />
              </div>
              {product.media.length > 1 && (
                <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="Autres photos">
                  {product.media.map((media, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-pressed={index === active}
                        aria-label={`Photo ${index + 1} sur ${product.media.length}`}
                        className={`block aspect-[4/3] w-full overflow-hidden rounded-md ring-2 transition-shadow duration-150 ${
                          index === active
                            ? "ring-brand-600"
                            : "ring-transparent hover:ring-stone-300"
                        }`}
                      >
                        <Media media={media} sizes="160px" className="size-full" compact />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-5">
              <p className="eyebrow text-brand-700">{product.family}</p>
              <h1 className="mt-4 text-h1 text-navy-900">{product.name}</h1>
              <p className="mt-5 text-lead text-stone-600">{product.summary}</p>
              <div className="mt-8">
                <SpecTable specs={product.specs} caption={copy.specs} />
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <ButtonLink to={ROUTES.quoteFor(product.slug)} arrow>
                  {t("cta.quoteProduct")}
                </ButtonLink>
                {product.datasheet ? (
                  <ButtonLink to={product.datasheet} variant="secondary">
                    <Download aria-hidden="true" className="size-4" /> {t("cta.datasheet")}
                  </ButtonLink>
                ) : (
                  <p className="flex items-center gap-2 rounded-md border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-600">
                    <FileText aria-hidden="true" className="size-4 shrink-0" />
                    <span>{t("cta.datasheetPending")}</span>
                  </p>
                )}
              </div>
              {pillar && (
                <p className="mt-6 text-sm text-stone-600">
                  Fabriqué par notre pôle{" "}
                  <Link
                    to={ROUTES.pillar(pillar.slug)}
                    className="font-semibold text-brand-700 hover:underline"
                  >
                    {pillar.name}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section labelledBy="description-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="description-title" className="text-h2 text-navy-900">
              Description
            </h2>
            <div className="mt-6 space-y-5 text-lead text-ink">
              {product.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="space-y-10 lg:col-span-4 lg:col-start-9">
            {[
              { title: copy.options, items: product.options },
              { title: copy.uses, items: product.uses },
            ].map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-lg font-bold text-navy-900">{group.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-brand-600"
                      />
                      <span>
                        <Tx>{item}</Tx>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {product.sectors.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">{copy.sectors}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.sectors.map((slug) => (
                    <li key={slug}>
                      <Link
                        to={ROUTES.sector(slug)}
                        className="inline-block rounded-sm bg-navy-50 px-2.5 py-1 text-sm font-medium text-navy-800 hover:bg-brand-100"
                      >
                        {sectorBySlug(slug)?.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="autres-title">
        <h2 id="autres-title" className="text-h2 text-navy-900">
          {copy.related}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </Section>

      <CtaBanner
        quoteTo={ROUTES.quoteFor(product.slug)}
        title="Un équipement adapté à votre besoin."
      />
    </>
  );
}
