import type { FormEvent } from "react";

/**
 * Document metadata a route declares on its `handle`, or that a loader returns.
 * Read by `useSeo` and applied to the document by `src/app/Seo.tsx`.
 */
export interface RouteMeta {
  title: string;
  description: string;
  /** Set on the not-found route so the page is kept out of the index. */
  noindex?: boolean;
}

/** Submit handler shared by the contact and quote forms. */
export type FormSubmitHandler = (
  event: FormEvent<HTMLFormElement>
) => Promise<void>;
