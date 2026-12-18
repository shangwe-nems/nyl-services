import { useTranslation } from "~/i18n";
import { ProductCard } from "~/components/sections/Cards";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { FilterBar, useUrlFilters } from "~/components/sections/Filters";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProducts } from "~/content/repository";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/catalogue";

const copy = PAGES.catalogue;

export async function loader() {
  return { products: await getProducts() };
}

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.catalogue,
    breadcrumbs: [{ name: "Catalogue", path: ROUTES.catalogue }],
  });

export default function Catalogue({ loaderData }: Route.ComponentProps) {
  const { t } = useTranslation();
  const { products } = loaderData;
  const { values, set, reset, active } = useUrlFilters(["famille"]);
  const families = [...new Set(products.map((product) => product.family))];
  const visible = products.filter(
    (product) => values.famille === "" || product.family === values.famille,
  );

  return (
    <>
      <PageHero crumbs={[{ name: "Catalogue", path: ROUTES.catalogue }]} {...copy.hero} />
      <Section labelledBy="produits-title" className="!pt-12">
        <h2 id="produits-title" className="sr-only">
          Liste des équipements
        </h2>
        <FilterBar
          filters={[
            {
              key: "famille",
              label: t("filters.family"),
              options: families.map((f) => ({ value: f, label: f })),
            },
          ]}
          values={values}
          onChange={set}
          onReset={reset}
          active={active}
          count={t("filters.products", { count: visible.length })}
        />
        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg border border-dashed border-navy-300 p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-h3 text-navy-900">{copy.custom.title}</h2>
            <p className="mt-2 text-stone-600">{copy.custom.text}</p>
          </div>
          <ButtonLink to={`${ROUTES.quote}?pole=genie-industriel`} arrow>
            {t("cta.quote")}
          </ButtonLink>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
