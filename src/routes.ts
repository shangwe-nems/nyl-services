import { index, route, type RouteConfig } from "@react-router/dev/routes";

/**
 * One URL per page. Each route module is code-split and prerendered; the
 * detail routes are expanded from the content (see react-router.config.ts).
 * The shared chrome (header, footer, WhatsApp) is the root layout.
 */
export default [
  index("routes/home.tsx"),
  route("a-propos", "routes/about.tsx"),
  route("services", "routes/services.tsx"),
  route("services/:pillar", "routes/pillar.tsx"),
  route("secteurs", "routes/sectors.tsx"),
  route("realisations", "routes/projects.tsx"),
  route("realisations/:slug", "routes/project.tsx"),
  route("catalogue", "routes/catalogue.tsx"),
  route("catalogue/:slug", "routes/product.tsx"),
  route("methode", "routes/method.tsx"),
  route("qhse", "routes/qhse.tsx"),
  route("equipe", "routes/team.tsx"),
  route("carrieres", "routes/careers.tsx"),
  route("actualites", "routes/news.tsx"),
  route("actualites/:slug", "routes/article.tsx"),
  route("contact", "routes/contact.tsx"),
  route("devis", "routes/quote.tsx"),
  route("mentions-legales", "routes/legal.tsx"),
  route("confidentialite", "routes/privacy.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
