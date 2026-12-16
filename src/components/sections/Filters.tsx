import { RotateCcw } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useTranslation } from "~/i18n";
import { useSearchParams } from "react-router";

export interface FilterDef {
  /** Query-string key, e.g. `pole`. */
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

/**
 * Filter state lives in the URL (?pole=…&annee=…), so a filtered list can be
 * shared and survives a reload. The prerendered HTML shows the full list; the
 * URL is only read after hydration, so server and client markup match.
 */
export function useUrlFilters(keys: string[]) {
  const [params, setParams] = useSearchParams();
  // false during the prerender and hydration, true afterwards.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const values = Object.fromEntries(
    keys.map((key) => [key, hydrated ? (params.get(key) ?? "") : ""]),
  );
  const set = (key: string, value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value === "") next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  const reset = () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
  const active = Object.values(values).some((value) => value !== "");
  return { values, set, reset, active };
}

export function FilterBar({
  filters,
  values,
  onChange,
  onReset,
  active,
  count,
}: {
  filters: FilterDef[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onReset: () => void;
  active: boolean;
  count: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-5 rounded-lg border border-stone-200 bg-white p-5 lg:flex-row lg:items-end">
      <div
        className={`grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 ${filters.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-2"}`}
      >
        {filters.map((filter) => (
          <label key={filter.key} className="flex flex-col gap-1.5">
            <span className="text-[0.8125rem] font-semibold text-navy-900">{filter.label}</span>
            <select
              value={values[filter.key] ?? ""}
              onChange={(event) => onChange(filter.key, event.target.value)}
              className="h-11 rounded-md border border-stone-300 bg-paper px-3 text-[0.9375rem] text-ink transition-colors duration-150 hover:border-navy-300 focus:border-brand-600"
            >
              <option value="">{t("filters.all")}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="flex items-center justify-between gap-6 lg:justify-end">
        <p
          aria-live="polite"
          className="text-[0.9375rem] font-semibold whitespace-nowrap text-navy-900"
        >
          {count}
        </p>
        {active && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold whitespace-nowrap text-brand-700 hover:text-brand-800"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("filters.reset")}
          </button>
        )}
      </div>
    </div>
  );
}
