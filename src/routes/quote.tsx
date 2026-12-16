import { Phone } from "lucide-react";
import { QuoteWizard } from "~/components/forms/QuoteWizard";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { BrandIcon } from "~/components/ui/BrandIcon";
import { CONTACT, PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProducts } from "~/content/repository";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/quote";

const copy = PAGES.quote;

export async function loader() {
  const products = await getProducts();
  return { products: products.map(({ slug, name, pillar }) => ({ slug, name, pillar })) };
}

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.quote,
    breadcrumbs: [{ name: "Demande de devis", path: ROUTES.quote }],
  });

export default function Quote({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageHero crumbs={[{ name: "Demande de devis", path: ROUTES.quote }]} {...copy.hero}>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy-200">
          <span>Vous préférez en parler ?</span>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-300"
          >
            <Phone aria-hidden="true" className="size-4" /> {CONTACT.phone}
          </a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-300"
          >
            <BrandIcon network="whatsapp" className="size-4" /> WhatsApp
          </a>
        </p>
      </PageHero>
      <Section className="!pt-14">
        <QuoteWizard products={loaderData.products} />
      </Section>
    </>
  );
}
