import { ChevronDown, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "~/i18n";
import { Link, NavLink, useLocation } from "react-router";
import { useIsNotFound } from "~/lib/not-found";
import logo from "~/assets/brand/logo-light.svg";
import { CONTACT, PILLARS, SECTORS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { BrandIcon } from "../ui/BrandIcon";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";

type MenuId = "services" | "sectors" | null;

/**
 * Sticky header: a utility bar (phone, e-mail, hours) that scrolls away, then
 * the main bar, which tightens once the page is scrolled. Services and
 * Secteurs open mega menus; the label itself stays a plain link so the
 * navigation works before hydration and without JavaScript.
 */
export function SiteHeader() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Any navigation closes every menu (state adjusted during render, no effect).
  const [lastKey, setLastKey] = useState(location.key);
  if (lastKey !== location.key) {
    setLastKey(location.key);
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (menu === null) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenu(null);
    const onClick = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);

  const hover = (id: MenuId) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      window.clearTimeout(closeTimer.current);
      setMenu(id);
    },
    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      closeTimer.current = window.setTimeout(() => setMenu(null), 180);
    },
  });

  return (
    <>
      <div className="hidden bg-navy-950 text-[0.8125rem] text-navy-200 lg:block">
        <div className="container-page flex h-10 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
              <Phone aria-hidden="true" className="size-3.5" /> {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Mail aria-hidden="true" className="size-3.5" /> {CONTACT.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Clock aria-hidden="true" className="size-3.5" />
              {CONTACT.hours[0]?.days} · {CONTACT.hours[0]?.time}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link to={ROUTES.careers} className="hover:text-white">
              {t("nav.careers")}
            </Link>
            <Link to={ROUTES.news} className="hover:text-white">
              {t("nav.news")}
            </Link>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-40 border-b bg-paper/95 backdrop-blur-sm transition-[box-shadow,border-color] duration-200 ${
          scrolled
            ? "border-stone-200 shadow-[0_6px_24px_-16px_rgb(14_26_51/0.35)]"
            : "border-transparent"
        }`}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          {t("nav.skip")}
        </a>
        <div
          className={`container-page flex items-center justify-between gap-6 transition-[height] duration-200 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <Link to="/" className="shrink-0" aria-label="NYL SERVICES, accueil">
            <img
              src={logo}
              alt="NYL SERVICES"
              width={170}
              height={77}
              className={`w-auto transition-[height] duration-200 ${scrolled ? "h-10" : "h-12"}`}
            />
          </Link>

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              <MegaItem
                id="services"
                label={t("nav.services")}
                to={ROUTES.services}
                open={menu === "services"}
                onToggle={() => setMenu(menu === "services" ? null : "services")}
                hover={hover("services")}
              >
                <ServicesPanel />
              </MegaItem>
              <MegaItem
                id="sectors"
                label={t("nav.sectors")}
                to={ROUTES.sectors}
                open={menu === "sectors"}
                onToggle={() => setMenu(menu === "sectors" ? null : "sectors")}
                hover={hover("sectors")}
              >
                <SectorsPanel />
              </MegaItem>
              <TopLink to={ROUTES.projects}>{t("nav.projects")}</TopLink>
              <TopLink to={ROUTES.catalogue}>{t("nav.catalogue")}</TopLink>
              <TopLink to={ROUTES.method}>{t("nav.method")}</TopLink>
              <TopLink to={ROUTES.about}>{t("nav.about")}</TopLink>
              <TopLink to={ROUTES.contact}>{t("nav.contact")}</TopLink>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink to={ROUTES.quote} className="!px-4 !py-2.5 max-sm:!px-3 max-sm:text-sm">
              {t("cta.quote")}
            </ButtonLink>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-md text-navy-900 hover:bg-navy-50 xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" className="size-6" />
              <span className="sr-only">{t("nav.openMenu")}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function TopLink({ to, children }: { to: string; children: ReactNode }) {
  const notFound = useIsNotFound();
  return (
    <li>
      <NavLink
        to={to}
        prefetch="intent"
        aria-current={notFound ? "false" : "page"}
        className={({ isActive }) =>
          `relative block rounded-md px-3 py-2 font-display text-[0.9375rem] font-medium transition-colors duration-150 hover:text-brand-700 ${
            isActive && !notFound ? "text-brand-700" : "text-navy-900"
          }`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}

interface MegaItemProps {
  id: string;
  label: string;
  to: string;
  open: boolean;
  onToggle: () => void;
  hover: {
    onPointerEnter: (e: React.PointerEvent) => void;
    onPointerLeave: (e: React.PointerEvent) => void;
  };
  children: ReactNode;
}

function MegaItem({ id, label, to, open, onToggle, hover, children }: MegaItemProps) {
  const notFound = useIsNotFound();
  const { t } = useTranslation();
  const panelId = `mega-${id}`;
  return (
    <li {...hover} className="static">
      <div className="flex items-center">
        <NavLink
          to={to}
          prefetch="intent"
          aria-current={notFound ? "false" : "page"}
          className={({ isActive }) =>
            `rounded-l-md py-2 pr-1 pl-3 font-display text-[0.9375rem] font-medium transition-colors duration-150 hover:text-brand-700 ${
              isActive && !notFound ? "text-brand-700" : "text-navy-900"
            }`
          }
        >
          {label}
        </NavLink>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="rounded-r-md py-2 pr-2 text-navy-900 hover:text-brand-700"
        >
          <ChevronDown
            aria-hidden="true"
            className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
          <span className="sr-only">{t("menu.openSubmenu", { label })}</span>
        </button>
      </div>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-stone-200 bg-white shadow-[0_24px_48px_-24px_rgb(14_26_51/0.35)]"
      >
        <div className="container-page py-8">{children}</div>
      </div>
    </li>
  );
}

function ServicesPanel() {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-12 gap-8">
      {PILLARS.map((pillar) => (
        <div key={pillar.slug} className="col-span-3">
          <Link to={ROUTES.pillar(pillar.slug)} className="group block">
            <span className="font-display text-xs font-semibold tracking-[0.14em] text-brand-700">
              {pillar.number}
            </span>
            <span className="mt-1 flex items-center gap-2 font-display text-lg font-bold text-navy-900 group-hover:text-brand-700">
              <Icon name={pillar.icon} className="size-5" /> {pillar.name}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-stone-600">
              {pillar.summary}
            </span>
          </Link>
          <ul className="mt-4 space-y-1.5 border-t border-stone-200 pt-4 text-sm">
            {pillar.services.slice(0, 5).map((service) => (
              <li key={service.title}>
                <Link
                  to={ROUTES.pillar(pillar.slug)}
                  className="text-navy-800 hover:text-brand-700"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="col-span-3 flex flex-col justify-between rounded-lg bg-navy-900 p-6 text-white">
        <p className="font-display text-lg leading-snug font-semibold">{t("menu.servicesPitch")}</p>
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink to={ROUTES.services} variant="link-light" arrow>
            {t("nav.allServices")}
          </ButtonLink>
          <ButtonLink to={ROUTES.catalogue} variant="link-light" arrow>
            {t("nav.catalogue")}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

function SectorsPanel() {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-12 gap-8">
      <ul className="col-span-9 grid grid-cols-4 gap-x-6 gap-y-6">
        {SECTORS.map((sector) => (
          <li key={sector.slug}>
            <Link to={ROUTES.sector(sector.slug)} className="group flex gap-3">
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-navy-50 text-navy-700 group-hover:bg-brand-100 group-hover:text-brand-700">
                <Icon name={sector.icon} className="size-5" />
              </span>
              <span>
                <span className="block font-display font-semibold text-navy-900 group-hover:text-brand-700">
                  {sector.name}
                </span>
                <span className="mt-1 line-clamp-2 block text-[0.8125rem] leading-snug text-stone-600">
                  {sector.summary}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="col-span-3 border-l border-stone-200 pl-8">
        <p className="text-sm text-stone-600">{t("menu.sectorsPitch")}</p>
        <ButtonLink to={ROUTES.sectors} variant="link" arrow className="mt-4">
          {t("nav.allSectors")}
        </ButtonLink>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const links = [
    { to: ROUTES.home, label: t("nav.home") },
    { to: ROUTES.projects, label: t("nav.projects") },
    { to: ROUTES.catalogue, label: t("nav.catalogue") },
    { to: ROUTES.method, label: t("nav.method") },
    { to: ROUTES.about, label: t("nav.about") },
    { to: ROUTES.qhse, label: t("nav.qhse") },
    { to: ROUTES.team, label: t("nav.team") },
    { to: ROUTES.careers, label: t("nav.careers") },
    { to: ROUTES.news, label: t("nav.news") },
    { to: ROUTES.contact, label: t("nav.contact") },
  ];

  return (
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label={t("nav.menu")}
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy-950 text-white xl:hidden"
    >
      <div className="container-page flex h-20 shrink-0 items-center justify-between">
        <span className="font-display text-sm font-semibold tracking-[0.14em] text-navy-200 uppercase">
          {t("nav.menu")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex size-11 items-center justify-center rounded-md hover:bg-white/10"
        >
          <X aria-hidden="true" className="size-6" />
          <span className="sr-only">{t("nav.close")}</span>
        </button>
      </div>
      <nav aria-label="Navigation mobile" className="container-page flex-1 pb-10">
        <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase">
          {t("nav.services")}
        </p>
        <ul className="mt-3 space-y-1">
          <li>
            <Link to={ROUTES.services} className="block py-2 font-display text-2xl font-semibold">
              {t("nav.allServices")}
            </Link>
          </li>
          {PILLARS.map((pillar) => (
            <li key={pillar.slug}>
              <Link
                to={ROUTES.pillar(pillar.slug)}
                className="flex items-center gap-3 py-2 text-lg text-navy-100"
              >
                <span className="font-display text-xs text-brand-300">{pillar.number}</span>
                {pillar.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to={ROUTES.sectors} className="block py-2 text-lg text-navy-100">
              {t("nav.sectors")}
            </Link>
          </li>
        </ul>
        <p className="mt-8 text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase">
          {t("nav.company")}
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="block py-2 font-display text-xl font-semibold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <ButtonLink to={ROUTES.quote}>{t("cta.quote")}</ButtonLink>
          <ButtonLink to={CONTACT.phoneHref} variant="outline-light">
            <Phone aria-hidden="true" className="size-4" /> {t("cta.call")}
          </ButtonLink>
          <ButtonLink to={CONTACT.whatsapp} variant="outline-light">
            <BrandIcon network="whatsapp" className="size-4" /> WhatsApp
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
}
