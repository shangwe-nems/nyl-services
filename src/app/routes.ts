import type { RouteObject } from "react-router";
import HomePage from "../routes/HomePage";
import type { RouteMeta } from "../types";
import NotFound from "./NotFound";
import RootLayout from "./layouts/RootLayout";
import RouteErrorBoundary from "./RouteErrorBoundary";

/**
 * The route table is exported as plain data - no router instance, no JSX, no
 * DOM access - so the very same definitions can feed `createBrowserRouter` for
 * the SPA today and `createStaticHandler` + `StaticRouterProvider` for a
 * prerender pass later. Anything a prerender needs (paths and metadata) is
 * already here.
 *
 * There are exactly two destinations: the single page and the not-found
 * fallback. Everything a visitor can navigate to is a section of `/`, reached
 * through the anchors declared in `content/navigation.ts` - which is also why
 * the previous per-pillar routes are absent rather than redirected: nothing
 * links to them any more, and `public/sitemap.xml` no longer lists them.
 */
export const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    handle: {
      title: "NYL SERVICES — Génie industriel, supply chain & BTP",
      description:
        "NYL SERVICES accompagne les industriels en R.D. Congo sur trois expertises : génie industriel, supply chain et BTP.",
    } satisfies RouteMeta,
    children: [
      {
        // Pathless layer so a page-level error still renders inside the
        // shared header, navigation and footer.
        ErrorBoundary: RouteErrorBoundary,
        children: [
          {
            index: true,
            Component: HomePage,
            handle: {
              title:
                "NYL SERVICES — Génie industriel, supply chain & BTP en R.D. Congo",
              description:
                "Génie industriel, supply chain et BTP : NYL SERVICES conçoit, fabrique et installe vos équipements en R.D. Congo, de l’étude à la mise en service.",
            } satisfies RouteMeta,
          },
          {
            path: "*",
            Component: NotFound,
            handle: {
              title: "Page introuvable — NYL SERVICES",
              description: "La page demandée n’existe pas ou a été déplacée.",
              noindex: true,
            } satisfies RouteMeta,
          },
        ],
      },
    ],
  },
];
