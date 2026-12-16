import { useTranslation } from "~/i18n";
import { CONTACT } from "~/content";
import { BrandIcon } from "../ui/BrandIcon";

/** Floating WhatsApp shortcut, bottom right, on every page. */
export function WhatsAppButton() {
  const { t } = useTranslation();
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-brand-700 text-white shadow-[0_10px_30px_-8px_rgb(14_26_51/0.55)] transition-transform duration-200 hover:scale-105 hover:bg-brand-800 focus-visible:outline-offset-4 sm:right-6 sm:bottom-6"
    >
      <BrandIcon network="whatsapp" className="size-7" />
      <span className="sr-only">{t("cta.whatsappLabel")}</span>
    </a>
  );
}
