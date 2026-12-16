import { ArrowUpRight, MapPin } from "lucide-react";
import { useTranslation } from "~/i18n";
import { Link } from "react-router";
import { pillarBySlug } from "~/content";
import { ROUTES } from "~/content/navigation";
import type { Media as MediaRef, Pillar, Product, Project } from "~/content/types";
import { Icon } from "../ui/Icon";
import { Media } from "../ui/Media";
import { Tx } from "../ui/Tx";

const GRID_SIZES = "(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw";

/** One business unit: number, name, summary, link to its page. */
export function PillarCard({
  pillar,
  tone = "light",
}: {
  pillar: Pillar;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Link
      to={ROUTES.pillar(pillar.slug)}
      prefetch="intent"
      className={`reveal group relative flex h-full flex-col overflow-hidden rounded-lg border transition-colors duration-200 ${
        dark
          ? "border-white/15 bg-navy-950/40 hover:border-brand-400"
          : "border-stone-200 bg-white hover:border-brand-600"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Media
          media={pillar.media}
          sizes={GRID_SIZES}
          className="size-full transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center justify-between">
          <span
            className={`font-display text-sm font-bold tabular-nums ${dark ? "text-brand-300" : "text-brand-700"}`}
          >
            {pillar.number}
          </span>
          <Icon
            name={pillar.icon}
            className={`size-6 ${dark ? "text-navy-200" : "text-navy-700"}`}
          />
        </div>
        <h3 className={`mt-4 text-h3 ${dark ? "text-white" : "text-navy-900"}`}>{pillar.name}</h3>
        <p className={`mt-3 flex-1 leading-relaxed ${dark ? "text-navy-200" : "text-stone-600"}`}>
          {pillar.summary}
        </p>
        <span
          className={`mt-6 inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold ${
            dark ? "text-brand-300" : "text-brand-700"
          }`}
        >
          Découvrir le pôle
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

export function PillarBadge({ slug, tone = "light" }: { slug: string; tone?: "light" | "dark" }) {
  const pillar = pillarBySlug(slug);
  if (pillar === undefined) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-semibold ${
        tone === "dark" ? "bg-white/10 text-white" : "bg-navy-50 text-navy-800"
      }`}
    >
      <Icon name={pillar.icon} className="size-3.5" />
      {pillar.short}
    </span>
  );
}

/** Case-study card: photo, pillar, year, place, title, summary. */
export function ProjectCard({
  project,
  size = "default",
}: {
  project: Project;
  size?: "default" | "wide";
}) {
  const { t } = useTranslation();
  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-colors duration-200 hover:border-brand-600">
      <div
        className={`relative overflow-hidden ${size === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"}`}
      >
        <Media
          media={project.media}
          sizes={size === "wide" ? "(min-width: 1024px) 600px, 92vw" : GRID_SIZES}
          className="size-full transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-amber-500 px-2 py-1 font-display text-xs font-bold text-ink tabular-nums">
          {project.year}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3">
          <PillarBadge slug={project.pillar} />
          <span className="inline-flex items-center gap-1 text-[0.8125rem] text-stone-600">
            <MapPin aria-hidden="true" className="size-3.5" /> {project.location}
          </span>
        </div>
        <h3 className="mt-4 text-[1.1875rem] leading-snug text-navy-900">
          <Link
            to={ROUTES.project(project.slug)}
            prefetch="intent"
            className="after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-stone-600">
          {project.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand-700">
          {t("cta.seeProject")}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </article>
  );
}

/** Catalogue card: first photo, family, name, three key specs. */
export function ProductCard({ product }: { product: Product }) {
  const { t } = useTranslation();
  const cover = product.media[0] as MediaRef;
  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-colors duration-200 hover:border-brand-600">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Media
          media={cover}
          sizes={GRID_SIZES}
          className="size-full transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-[0.12em] text-brand-700 uppercase">
          {product.family}
        </p>
        <h3 className="mt-2 text-[1.1875rem] leading-snug text-navy-900">
          <Link
            to={ROUTES.product(product.slug)}
            prefetch="intent"
            className="after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        <dl className="mt-4 flex-1 divide-y divide-stone-200 border-y border-stone-200 text-sm">
          {product.specs.slice(0, 3).map((spec) => (
            <div key={spec.label} className="flex justify-between gap-4 py-2">
              <dt className="text-stone-600">{spec.label}</dt>
              <dd className="text-right font-semibold text-navy-900">
                <Tx>{spec.value}</Tx>
              </dd>
            </div>
          ))}
        </dl>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand-700">
          {t("cta.seeProduct")}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </article>
  );
}
