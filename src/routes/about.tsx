import { CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import { CtaBanner } from "~/components/sections/CtaBanner";
import { KeyFigures } from "~/components/sections/KeyFigures";
import { PageHero } from "~/components/sections/PageHero";
import { Section, SectionHeading } from "~/components/sections/Section";
import { ButtonLink } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import { Tx } from "~/components/ui/Tx";
import {
  COMPANY,
  CONTACT,
  COUNTRIES_NOTE,
  GOVERNANCE,
  KEY_FIGURES,
  MISSION,
  OFFICES,
  PAGES,
  TIMELINE,
  VALUES,
  VISION,
} from "~/content";
import { ROUTES } from "~/content/navigation";
import { photo } from "~/content/types";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/about";

const copy = PAGES.about;

export const meta: Route.MetaFunction = () =>
  seo({ ...copy.seo, path: ROUTES.about, breadcrumbs: [{ name: "À propos", path: ROUTES.about }] });

const OSM = `https://www.openstreetmap.org/?mlat=${CONTACT.geo.lat}&mlon=${CONTACT.geo.lng}#map=16/${CONTACT.geo.lat}/${CONTACT.geo.lng}`;

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "À propos", path: ROUTES.about }]}
        {...copy.hero}
        media={photo(
          "atelier-soudure-assemblage",
          "Soudeur de l’atelier NYL SERVICES assemblant un profilé métallique",
        )}
      >
        <ButtonLink to={COMPANY.brochureUrl} variant="outline-light">
          Télécharger la plaquette <ExternalLink aria-hidden="true" className="size-4" />
        </ButtonLink>
      </PageHero>

      <Section labelledBy="mission-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-700">{copy.mission.eyebrow}</p>
            <div className="mt-6 space-y-5 text-lead text-ink">
              {COMPANY.profile.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:col-span-6 lg:col-start-7">
            <div className="reveal rounded-lg bg-navy-900 p-8 text-white">
              <h2
                id="mission-title"
                className="font-display text-sm font-semibold tracking-[0.14em] text-brand-300 uppercase"
              >
                {copy.mission.missionTitle}
              </h2>
              <p className="mt-4 font-display text-xl leading-snug font-semibold">{MISSION}</p>
            </div>
            {VISION && (
              <div className="reveal rounded-lg border border-stone-200 bg-white p-8">
                <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-brand-700 uppercase">
                  {copy.mission.visionTitle}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink">{VISION}</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* A history needs at least two dates: hidden until they are supplied. */}
      {TIMELINE.length > 1 && (
        <Section tone="white" labelledBy="histoire-title">
          <SectionHeading id="histoire-title" {...copy.story} />
          <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-3 right-0 left-0 hidden h-px bg-navy-200 md:block"
            />
            {TIMELINE.map((item) => (
              <li key={item.title} className="reveal relative">
                <span
                  aria-hidden="true"
                  className="relative z-10 block size-6 rounded-full border-2 border-brand-600 bg-white"
                />
                <p className="mt-5 font-display text-lg font-bold text-navy-900">
                  <Tx>{item.year}</Tx>
                </p>
                <h3 className="mt-1 text-base text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  <Tx>{item.text}</Tx>
                </p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section labelledBy="valeurs-title">
        <SectionHeading id="valeurs-title" {...copy.values} />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {VALUES.map((value) => (
            <article
              key={value.title}
              className="reveal rounded-lg border border-stone-200 bg-white p-8"
            >
              <Icon name={value.icon} className="size-8 text-brand-700" />
              <h3 className="mt-5 text-h3 text-navy-900">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{value.text}</p>
              <ul className="mt-6 space-y-2 border-t border-stone-200 pt-5 text-[0.9375rem]">
                {value.practice.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-brand-600"
                    />
                    <span>
                      <Tx>{item}</Tx>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="implantation-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="implantation-title" {...copy.presence} tone="dark" />
            {COUNTRIES_NOTE && <p className="mt-6 text-navy-200">{COUNTRIES_NOTE}</p>}
            <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {OFFICES.map((office, index) => (
                <li key={index} className="flex items-start gap-4 py-4">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
                  <div>
                    <p className="font-display font-semibold text-white">
                      <Tx>{office.city}</Tx>{" "}
                      <span className="font-sans text-sm font-normal text-navy-200">
                        · {office.role}
                      </span>
                    </p>
                    <p className="text-sm text-navy-200">
                      <Tx>{office.address}</Tx>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <figure className="overflow-hidden rounded-lg border border-white/15 bg-navy-950">
              <svg
                viewBox="0 0 400 300"
                role="img"
                aria-labelledby="carte-rdc"
                className="h-auto w-full"
              >
                <title id="carte-rdc">
                  Schéma des villes où NYL SERVICES est intervenue en République démocratique du
                  Congo
                </title>
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M20 0H0V20" fill="none" stroke="rgb(255 255 255 / 0.06)" />
                  </pattern>
                </defs>
                <rect width="400" height="300" fill="url(#grid)" />
                {[
                  { name: "Kinshasa (siège)", x: 92, y: 150, hq: true },
                  { name: "Matadi", x: 52, y: 172 },
                  { name: "Kikwit", x: 160, y: 162 },
                  { name: "Lubumbashi", x: 318, y: 262 },
                  { name: "Kasumbalesa", x: 332, y: 276 },
                ].map((city) => (
                  <g key={city.name}>
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={city.hq ? 7 : 4}
                      fill={city.hq ? "var(--color-brand-400)" : "var(--color-navy-300)"}
                    />
                    {city.hq && (
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r="14"
                        fill="none"
                        stroke="var(--color-brand-400)"
                        strokeOpacity="0.5"
                      />
                    )}
                    <text
                      x={city.x + 12}
                      y={city.y + (city.name === "Kasumbalesa" ? 10 : -6)}
                      fill="var(--color-navy-100)"
                      fontSize="11"
                      fontFamily="Inter Variable, sans-serif"
                    >
                      {city.name}
                    </text>
                  </g>
                ))}
              </svg>
              <figcaption className="flex flex-col gap-2 border-t border-white/15 p-4 text-sm text-navy-200 sm:flex-row sm:items-center sm:justify-between">
                <span>Siège et villes de nos réalisations (schéma, non à l’échelle).</span>
                <a
                  href={OSM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-300 hover:text-white"
                >
                  Voir le siège sur la carte{" "}
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="mt-16">
          <KeyFigures figures={KEY_FIGURES} />
        </div>
      </Section>

      <Section labelledBy="gouvernance-title">
        <SectionHeading
          id="gouvernance-title"
          {...copy.governance}
          action={
            <ButtonLink to={ROUTES.team} variant="secondary" arrow>
              Rencontrer l’équipe
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GOVERNANCE.map((item) => (
            <li key={item.title} className="reveal rounded-lg border border-stone-200 bg-white p-7">
              <h3 className="text-h3 text-navy-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                <Tx>{item.text}</Tx>
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner />
    </>
  );
}
