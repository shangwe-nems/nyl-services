import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "~/i18n";
import { Link } from "react-router";
import logoInverse from "~/assets/brand/logo-dark.svg";
import { COMPANY, CONTACT, LEGAL, PILLARS, SOCIALS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { BrandIcon } from "../ui/BrandIcon";

export function SiteFooter() {
  const { t } = useTranslation();
  const company = [
    { to: ROUTES.about, label: t("nav.about") },
    { to: ROUTES.method, label: t("nav.method") },
    { to: ROUTES.qhse, label: t("nav.qhse") },
    { to: ROUTES.team, label: t("nav.team") },
    { to: ROUTES.careers, label: t("nav.careers") },
    { to: ROUTES.news, label: t("nav.news") },
  ];
  const explore = [
    { to: ROUTES.services, label: t("nav.services") },
    ...PILLARS.map((pillar) => ({ to: ROUTES.pillar(pillar.slug), label: pillar.name })),
    { to: ROUTES.sectors, label: t("nav.sectors") },
    { to: ROUTES.projects, label: t("nav.projects") },
    { to: ROUTES.catalogue, label: t("nav.catalogue") },
  ];

  return (
    <footer className="blueprint relative bg-navy-950 text-navy-200">
      <div className="container-page grid grid-cols-1 gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <img
            src={logoInverse}
            alt="NYL SERVICES"
            width={180}
            height={81}
            loading="lazy"
            className="h-14 w-auto"
          />
          <p className="mt-2 font-display text-sm font-semibold tracking-wide text-brand-300">
            {COMPANY.signature}
          </p>
          <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed">{t("footer.tagline")}</p>
          <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-white uppercase">
            {t("footer.follow")}
          </p>
          <ul className="mt-3 flex gap-2">
            {SOCIALS.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors duration-150 hover:border-brand-400 hover:bg-brand-700"
                >
                  <BrandIcon network={social.network} className="size-4" />
                  <span className="sr-only">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t("footer.sitemap")} className="grid grid-cols-2 gap-8 md:col-span-4">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
              {t("footer.services")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {explore.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
              {t("footer.company")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {company.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
            {t("footer.contact")}
          </h2>
          <address className="mt-4 space-y-3 text-[0.9375rem] not-italic">
            <p className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
              <span>
                {CONTACT.address.street}
                <br />
                {CONTACT.address.city}, RDC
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
            <p className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                {CONTACT.email}
              </a>
            </p>
            <div className="flex gap-3">
              <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-400" />
              <dl className="grid grid-cols-[auto_1fr] gap-x-4">
                {CONTACT.hours.map((slot) => (
                  <div key={slot.days} className="contents">
                    <dt>{slot.days}</dt>
                    <dd className="text-white">{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-[0.8125rem] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. {t("footer.rights")} RCCM {LEGAL.rccm}
          </p>
          <ul className="flex gap-5">
            <li>
              <Link to={ROUTES.legal} className="hover:text-white">
                {t("nav.legal")}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.privacy} className="hover:text-white">
                {t("nav.privacy")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
