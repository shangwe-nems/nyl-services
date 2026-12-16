import archivoLatin from "@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { WhatsAppButton } from "./components/layout/WhatsAppButton";
import { NotFoundContent } from "./components/sections/NotFoundContent";
import { COMPANY, CONTACT, SOCIALS } from "./content";
import { absolute, SITE_URL } from "./lib/site-url";
import appCss from "./styles/app.css?url";

// `precedence` makes React treat the sheet as a resource and emit it ahead of
// the module preloads, so the first paint does not wait behind the JavaScript.
// Only the heading font is preloaded: it sets the LCP element (the hero title);
// the body text paints straight away in its metric-matched fallback.
export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: appCss, precedence: "high" },
  { rel: "preload", href: archivoLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
  { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
  { rel: "preconnect", href: "https://cdn.sanity.io", crossOrigin: "anonymous" },
];

/** The company itself, on every page. */
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organisation`,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  slogan: COMPANY.signature,
  description: COMPANY.description,
  url: absolute("/"),
  logo: absolute("/favicon-512.png"),
  image: absolute("/favicon-512.png"),
  email: CONTACT.email,
  telephone: CONTACT.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "728, avenue Tombalbaye, quartier Révolution, Gombe",
    addressLocality: "Kinshasa",
    addressCountry: "CD",
  },
  geo: { "@type": "GeoCoordinates", latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng },
  openingHours: CONTACT.openingHoursSpec,
  areaServed: { "@type": "Country", name: "République démocratique du Congo" },
  sameAs: SOCIALS.map((social) => social.href),
};

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#13223f" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }}
        />
      </head>
      <body>
        <SiteHeader />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundContent />;
  return (
    <NotFoundContent
      code="Erreur"
      title="Une erreur est survenue"
      text="Impossible d’afficher cette page pour le moment. Merci de réessayer dans quelques instants ou de revenir à l’accueil."
    />
  );
}
