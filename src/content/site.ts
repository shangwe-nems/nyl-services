import type { IconType } from "react-icons";
import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTiktok,
  BsTwitter,
} from "react-icons/bs";

export const SITE_NAME = "NYL SERVICES";

/**
 * Public origin used for canonical URLs. Defaults to the production deployment
 * and can be overridden per environment with VITE_SITE_URL (see .env.example).
 */
export const SITE_URL: string =
  import.meta.env.VITE_SITE_URL ?? "https://nylservices.com";

/**
 * Transactional email API base URL. Defaults to the production deployment and
 * can be overridden per environment with VITE_API_URL (see .env.example).
 */
const DEFAULT_API_BASE_URL = "https://email-api-mjum.onrender.com";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_URL ?? DEFAULT_API_BASE_URL;

export const API_ENDPOINTS = {
  contact: `${API_BASE_URL}/email/contact`,
  quote: `${API_BASE_URL}/email/quote`,
} as const;

export interface PostalAddress {
  street: string;
  city: string;
  /** Landmark used to locate the office, as given by the company. */
  landmark: string;
}

export interface ContactInfo {
  /** Primary address first: the header and footer show only the first entry. */
  emails: string[];
  phones: string[];
  address: PostalAddress;
  openingHours: string;
  closedDay: string;
}

export const CONTACT_INFO: ContactInfo = {
  emails: ["contact@nylservices.com", "nylservice12@gmail.com"],
  phones: ["(+243) 994 340 508", "(+243) 836 533 544"],
  address: {
    street: "728, Avenue Tombalbaye, Quartier Révolution",
    city: "Commune de la Gombe, Kinshasa, RDC",
    landmark: "Référence : Hôpital Lael Vision, en face de la DGM",
  },
  openingHours: "Lun - Sam 9.00 - 17.30",
  closedDay: "Dim Fermé",
};

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

/** Canonical order used by the navigation bar. */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://instagram.com/nylservices?igshid=NGExMmI2YTkyZg==",
    icon: BsInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1GhM8fC4V8/?mibextid=wwXIfr",
    icon: BsFacebook,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@nyl.services.sarl?_r=1&_t=ZS-9AnOQiSRjIT",
    icon: BsTiktok,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/NylSarl?t=igCK6RC8FrN9ofBJ4dBtSQ&s=08",
    icon: BsTwitter,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nylservices/",
    icon: BsLinkedin,
  },
];

/** The footer lists the same five links in reverse order (LinkedIn → Instagram). */
export const FOOTER_SOCIAL_LINKS: SocialLink[] = [...SOCIAL_LINKS].reverse();
