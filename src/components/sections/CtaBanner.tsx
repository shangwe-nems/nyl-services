import { Phone } from "lucide-react";
import { useTranslation } from "~/i18n";
import { CONTACT } from "~/content";
import { ROUTES } from "~/content/navigation";
import { BrandIcon } from "../ui/BrandIcon";
import { ButtonLink } from "../ui/Button";

/** Closing call to action, at the bottom of every page. */
export function CtaBanner({
  title,
  text,
  quoteTo = ROUTES.quote,
}: {
  title?: string;
  text?: string;
  quoteTo?: string;
}) {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="cta-title" className="bg-paper py-16 md:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-lg bg-brand-700 px-6 py-12 text-white md:px-14 md:py-16">
          <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-100">{t("ctaBanner.eyebrow")}</p>
              <h2 id="cta-title" className="mt-4 text-h2 text-white">
                {title ?? t("ctaBanner.title")}
              </h2>
              <p className="mt-4 max-w-xl text-lead text-white/90">{text ?? t("ctaBanner.text")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink to={quoteTo} variant="light" arrow>
                {t("cta.quote")}
              </ButtonLink>
              <ButtonLink to={CONTACT.phoneHref} variant="outline-light">
                <Phone aria-hidden="true" className="size-4" /> {CONTACT.phone}
              </ButtonLink>
              <ButtonLink to={CONTACT.whatsapp} variant="outline-light" className="sm:hidden">
                <BrandIcon network="whatsapp" className="size-4" /> WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
