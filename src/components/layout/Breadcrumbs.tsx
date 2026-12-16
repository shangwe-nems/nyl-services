import { ChevronRight } from "lucide-react";
import { useTranslation } from "~/i18n";
import { Link } from "react-router";

export interface Crumb {
  name: string;
  path: string;
}

/** Visible trail on every inner page; the JSON-LD twin comes from `seo()`. */
export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const { t } = useTranslation();
  const all = [{ name: t("nav.home"), path: "/" }, ...items];
  const muted =
    tone === "dark" ? "text-navy-200 hover:text-white" : "text-stone-600 hover:text-brand-700";
  const current = tone === "dark" ? "text-white" : "text-navy-900";
  return (
    <nav aria-label={t("nav.breadcrumb")}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem]">
        {all.map((crumb, index) => {
          const last = index === all.length - 1;
          return (
            <li key={crumb.path} className="inline-flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`font-medium ${current}`}>
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link to={crumb.path} className={muted}>
                    {crumb.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
