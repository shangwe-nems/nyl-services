import type { ReactNode } from "react";
import type { Media as MediaRef } from "~/content/types";
import { Breadcrumbs, type Crumb } from "../layout/Breadcrumbs";
import { Media } from "../ui/Media";
import { Tx } from "../ui/Tx";

/**
 * Header of every inner page: breadcrumbs, eyebrow, title, lead and an
 * optional photograph. The text sits on solid navy, never on the photo, so
 * contrast does not depend on the picture.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  media,
  meta,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  media?: MediaRef;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="blueprint relative overflow-hidden bg-navy-900 text-white">
      <div className="container-page grid grid-cols-1 gap-10 pt-10 pb-14 md:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20">
        <div className={media ? "lg:col-span-7" : "lg:col-span-10"}>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="eyebrow mt-10 text-brand-300">{eyebrow}</p>}
          <h1 className="mt-4 text-h1 text-white">{title}</h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-lead text-navy-100">
              <Tx>{lead}</Tx>
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
          {meta && <div className="mt-10">{meta}</div>}
        </div>
        {media && (
          <div className="relative lg:col-span-5 lg:self-end">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10">
              <Media
                media={media}
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="size-full"
                priority
                tone="dark"
              />
            </div>
            <div aria-hidden="true" className="dimension mt-3 text-navy-300" />
          </div>
        )}
      </div>
    </header>
  );
}
