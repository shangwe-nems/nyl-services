import { NotFoundContent } from "~/components/sections/NotFoundContent";
import { notFoundMeta } from "~/lib/seo";
import type { Route } from "./+types/not-found";

export const meta: Route.MetaFunction = () => notFoundMeta();

export default function NotFound() {
  return <NotFoundContent />;
}
