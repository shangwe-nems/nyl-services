import { Plus, Quote } from "lucide-react";
import { Link } from "react-router";
import { PARTNERS } from "~/content";
import { ROUTES } from "~/content/navigation";
import type { Faq, Media as MediaRef, Spec, Testimonial } from "~/content/types";
import { partnerLogo } from "~/lib/media";
import { Media } from "../ui/Media";
import { Tx } from "../ui/Tx";

/** Technical specifications as a real table (screen readers announce headers). */
export function SpecTable({ specs, caption }: { specs: Spec[]; caption: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-4 text-left font-display text-lg font-bold text-navy-900">
        {caption}
      </caption>
      <tbody>
        {specs.map((spec) => (
          <tr key={spec.label} className="border-t border-stone-300 last:border-b">
            <th scope="row" className="w-1/2 py-3.5 pr-6 font-normal text-stone-600">
              {spec.label}
            </th>
            <td className="py-3.5 font-display font-semibold text-navy-900">
              <Tx>{spec.value}</Tx>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Partner and client logos as an endless, pausable strip. */
export function LogoMarquee() {
  const logos = PARTNERS.map((partner) => ({ ...partner, src: partnerLogo(partner.logo) }));
  const strip = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6">
      {logos.map((partner) => (
        <li
          key={partner.logo}
          className="flex h-24 w-44 shrink-0 items-center justify-center rounded-md border border-stone-200 bg-white px-5"
        >
          <img
            src={partner.src}
            alt={hidden ? "" : partner.name}
            loading="lazy"
            decoding="async"
            className="max-h-14 w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex w-max">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="reveal flex">
          <figure className="flex flex-1 flex-col rounded-lg border border-stone-200 bg-white p-7">
            <Quote aria-hidden="true" className="size-7 text-brand-600" />
            <blockquote className="mt-4 flex-1 text-[1.0625rem] leading-relaxed text-ink">
              <p>« {item.quote} »</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 border-t border-stone-200 pt-5">
              <div className="size-12 shrink-0 overflow-hidden rounded-full bg-sand">
                <Media media={item.portrait} sizes="48px" className="size-full" />
              </div>
              <div>
                <p className="font-display font-semibold text-navy-900">{item.name}</p>
                <p className="text-sm text-stone-600">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** FAQ with native <details>: works without JavaScript, keyboard-accessible. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-stone-300 border-y border-stone-300">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-navy-900 hover:text-brand-700 [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-stone-600">
            <Tx>{item.answer}</Tx>
          </p>
        </details>
      ))}
    </div>
  );
}

export function Gallery({ items, label }: { items: MediaRef[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((media, index) => (
        <li key={index} className="aspect-[4/3] overflow-hidden rounded-lg">
          <Media
            media={media}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
            className="size-full"
          />
        </li>
      ))}
    </ul>
  );
}

export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  media?: MediaRef;
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-colors duration-200 hover:border-brand-600">
      {item.media && (
        <div className="aspect-[16/9] overflow-hidden">
          <Media
            media={item.media}
            sizes="(min-width: 1024px) 400px, 92vw"
            className="size-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-3 text-[0.8125rem] text-stone-600">
          <span className="rounded-sm bg-navy-50 px-2 py-0.5 font-semibold text-navy-800">
            {item.category}
          </span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </p>
        <h3 className="mt-4 text-[1.1875rem] leading-snug text-navy-900">
          <Link
            to={ROUTES.article(item.slug)}
            prefetch="intent"
            className="after:absolute after:inset-0"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-stone-600">{item.summary}</p>
      </div>
    </article>
  );
}
