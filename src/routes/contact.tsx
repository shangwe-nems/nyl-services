import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "~/components/forms/ContactForm";
import { MapEmbed } from "~/components/sections/MapEmbed";
import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { BrandIcon } from "~/components/ui/BrandIcon";
import { ButtonLink } from "~/components/ui/Button";
import { CONTACT, PAGES, SOCIALS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/contact";

const copy = PAGES.contact;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.contact,
    breadcrumbs: [{ name: "Contact", path: ROUTES.contact }],
    jsonLd: [{ "@context": "https://schema.org", "@type": "ContactPage", name: copy.seo.title }],
  });

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: ROUTES.contact }]} {...copy.hero}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={CONTACT.phoneHref}>
            <Phone aria-hidden="true" className="size-4" /> {CONTACT.phone}
          </ButtonLink>
          <ButtonLink to={CONTACT.whatsapp} variant="outline-light">
            <BrandIcon network="whatsapp" className="size-4" /> WhatsApp
          </ButtonLink>
          <ButtonLink to={`mailto:${CONTACT.email}`} variant="outline-light">
            <Mail aria-hidden="true" className="size-4" /> {CONTACT.email}
          </ButtonLink>
        </div>
      </PageHero>
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2 text-navy-900">{copy.form.title}</h2>
            <p className="mt-3 text-stone-600">{copy.form.intro}</p>
            <div className="mt-8 rounded-lg border border-stone-200 bg-white p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-lg bg-navy-900 p-7 text-navy-100">
              <h2 className="font-display text-lg font-bold text-white">Siège social</h2>
              <address className="mt-5 space-y-4 not-italic">
                <p className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
                  <span>
                    {CONTACT.address.street}
                    <br />
                    {CONTACT.address.city}
                    <br />
                    {CONTACT.address.country}
                  </span>
                </p>
                {CONTACT.phones.map((phone) => (
                  <p key={phone.href} className="flex gap-3">
                    <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
                    <a href={phone.href} className="hover:text-white">
                      {phone.label}
                    </a>
                  </p>
                ))}
                {CONTACT.emails.map((email) => (
                  <p key={email} className="flex gap-3">
                    <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
                    <a href={`mailto:${email}`} className="hover:text-white">
                      {email}
                    </a>
                  </p>
                ))}
              </address>
              <h2 className="mt-8 flex items-center gap-2 font-display text-lg font-bold text-white">
                <Clock aria-hidden="true" className="size-4 text-brand-400" /> Horaires
              </h2>
              <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {CONTACT.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between py-2.5">
                    <dt>{slot.days}</dt>
                    <dd className="font-semibold text-white">{slot.time}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex gap-2">
                {SOCIALS.map((social) => (
                  <li key={social.network}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white hover:border-brand-400 hover:bg-brand-700"
                    >
                      <BrandIcon network={social.network} className="size-4" />
                      <span className="sr-only">{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 font-display text-lg font-bold text-navy-900">
                {copy.map.title}
              </h2>
              <MapEmbed />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
