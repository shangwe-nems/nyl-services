import { MapPin } from "lucide-react";
import { useTranslation } from "~/i18n";
import { Link } from "react-router";
import { NEWS } from "~/lib/news";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { LogoMarquee, NewsCard, Testimonials } from "~/components/sections/Blocks";
import { PillarCard, ProductCard, ProjectCard } from "~/components/sections/Cards";
import { KeyFigures } from "~/components/sections/KeyFigures";
import { ProcessTimeline } from "~/components/sections/ProcessTimeline";
import { Section, SectionHeading } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import { Media } from "~/components/ui/Media";
import { COMPANY, KEY_FIGURES, METHOD, PAGES, PILLARS, SECTORS, TESTIMONIALS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { getProducts, getProjects } from "~/content/repository";
import { photo } from "~/content/types";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/home";

export async function loader() {
  const [projects, products] = await Promise.all([getProjects(), getProducts()]);
  // Projects with a real photograph lead; featured ones first among equals.
  const rank = (p: (typeof projects)[number]) =>
    (p.media.kind === "placeholder" ? 2 : 0) + (p.featured ? 0 : 1);
  const featured = [...projects].sort((a, b) => rank(a) - rank(b));
  return { projects: featured.slice(0, 4), products: products.slice(0, 3) };
}

export const meta: Route.MetaFunction = () => seo({ ...PAGES.home.seo, path: "/" });

const HERO = photo(
  "atelier-percage-soudure",
  "Technicien de l’atelier NYL SERVICES perçant une pièce d’acier, gerbe d’étincelles",
  "70% 35%",
);

export default function Home({ loaderData }: Route.ComponentProps) {
  const { t } = useTranslation();
  const { projects, products } = loaderData;
  const copy = PAGES.home;
  const [first, second, ...others] = projects;

  return (
    <>
      {/* Hero: text on solid navy, photograph beside it, never under it. */}
      <section className="blueprint relative overflow-hidden bg-navy-950 text-white">
        <div className="container-page grid grid-cols-1 lg:min-h-[min(84vh,760px)] lg:grid-cols-12">
          <div className="flex flex-col justify-center py-14 lg:col-span-6 lg:py-20 lg:pr-10">
            <p className="eyebrow text-brand-300">{COMPANY.signature}</p>
            <h1 className="mt-6 text-display text-white">{copy.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lead text-navy-100">{copy.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to={ROUTES.quote} arrow>
                {t("cta.quote")}
              </ButtonLink>
              <ButtonLink to={ROUTES.services} variant="outline-light">
                {t("cta.discover")}
              </ButtonLink>
            </div>
          </div>
          <div className="relative -mx-5 sm:-mx-8 lg:col-span-6 lg:mx-0 lg:-mr-10 xl:mr-[calc((1280px-100vw)/2-2.5rem)]">
            <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:h-auto">
              <Media
                media={HERO}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="size-full"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/10"
              />
              <p className="absolute right-5 bottom-4 flex items-center gap-2 font-mono text-[0.75rem] text-white/90">
                <MapPin aria-hidden="true" className="size-3.5" /> {copy.hero.caption}
              </p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-navy-950">
          <ul className="container-page grid grid-cols-1 md:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <li
                key={pillar.slug}
                className={index > 0 ? "border-t border-white/10 md:border-t-0 md:border-l" : ""}
              >
                <Link
                  to={ROUTES.pillar(pillar.slug)}
                  className={`group flex items-center gap-4 py-5 transition-colors duration-150 hover:text-brand-300 ${index > 0 ? "md:pl-8" : ""}`}
                >
                  <span className="font-display text-sm font-bold text-brand-300 tabular-nums">
                    {pillar.number}
                  </span>
                  <span className="font-display font-semibold">{pillar.name}</span>
                  <Icon
                    name={pillar.icon}
                    className="ml-auto size-5 text-navy-300 group-hover:text-brand-300 md:mr-8"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section labelledBy="poles-title">
        <SectionHeading
          id="poles-title"
          {...copy.pillars}
          intro={COMPANY.oneStop}
          action={
            <ButtonLink to={ROUTES.services} variant="secondary" arrow>
              {t("nav.allServices")}
            </ButtonLink>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <PillarCard key={pillar.slug} pillar={pillar} />
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="chiffres-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="chiffres-title" {...copy.figures} tone="dark" />
          </div>
          <p className="reveal text-lead text-navy-200 lg:col-span-6 lg:col-start-7 lg:self-end">
            {COMPANY.profile[1]}
          </p>
        </div>
        <div className="mt-14">
          <KeyFigures figures={KEY_FIGURES} />
        </div>
      </Section>

      <Section labelledBy="projets-title">
        <SectionHeading
          id="projets-title"
          {...copy.projects}
          action={
            <ButtonLink to={ROUTES.projects} variant="secondary" arrow>
              {t("cta.seeAllProjects")}
            </ButtonLink>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {first && <ProjectCard project={first} size="wide" />}
          {second && <ProjectCard project={second} size="wide" />}
        </div>
        {others.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </Section>

      <Section tone="sand" labelledBy="catalogue-title">
        <SectionHeading
          id="catalogue-title"
          {...copy.catalogue}
          action={
            <ButtonLink to={ROUTES.catalogue} variant="secondary" arrow>
              {t("cta.seeCatalogue")}
            </ButtonLink>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      <Section labelledBy="methode-title">
        <SectionHeading
          id="methode-title"
          {...copy.method}
          action={
            <ButtonLink to={ROUTES.method} variant="secondary" arrow>
              {t("cta.seeMethod")}
            </ButtonLink>
          }
        />
        <div className="mt-16">
          <ProcessTimeline steps={METHOD} />
        </div>
      </Section>

      <Section tone="navy" labelledBy="secteurs-title">
        <SectionHeading
          id="secteurs-title"
          {...copy.sectors}
          tone="dark"
          action={
            <ButtonLink to={ROUTES.sectors} variant="outline-light" arrow>
              {t("nav.allSectors")}
            </ButtonLink>
          }
        />
        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((sector) => (
            <li key={sector.slug} className="bg-navy-900">
              <Link
                to={ROUTES.sector(sector.slug)}
                className="group flex h-full flex-col gap-4 p-6 transition-colors duration-200 hover:bg-navy-800"
              >
                <Icon name={sector.icon} className="size-7 text-brand-400" />
                <span className="font-display text-lg font-semibold text-white">{sector.name}</span>
                <span className="text-sm leading-relaxed text-navy-200">{sector.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="partenaires-title">
        <SectionHeading id="partenaires-title" {...copy.partners} align="center" />
        <div className="mt-12">
          <LogoMarquee />
        </div>
      </Section>

      <Section labelledBy="temoignages-title">
        <SectionHeading id="temoignages-title" {...copy.testimonials} />
        <div className="mt-12">
          <Testimonials items={TESTIMONIALS} />
        </div>
      </Section>

      {NEWS.length > 0 && (
        <Section tone="white" labelledBy="actualites-title">
          <SectionHeading
            id="actualites-title"
            {...copy.news}
            action={
              <ButtonLink to={ROUTES.news} variant="secondary" arrow>
                {t("cta.seeNews")}
              </ButtonLink>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS.slice(0, 3).map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
        </Section>
      )}

      <CtaBanner />
    </>
  );
}
