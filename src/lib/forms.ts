/**
 * Form submission to the existing transactional e-mail API (Render).
 *
 * That API is outside this repository: it receives JSON and answers 201 on
 * success. What it does not offer cannot be added from here - server-side
 * validation, rate limiting and attachments are listed as open points in
 * CONTENU-A-COMPLETER.md. On this side: Zod validation, a honeypot, a
 * per-browser cooldown, a timeout, and an explicit error message so a request
 * is never silently lost.
 */
import { z } from "zod";

const API_URL = (import.meta.env.VITE_API_URL || "https://email-api-mjum.onrender.com").replace(
  /\/$/,
  "",
);

export const ENDPOINTS = {
  contact: `${API_URL}/email/contact`,
  quote: `${API_URL}/email/quote`,
} as const;

/* ------------------------------------------------------------- validation */

const phone = z
  .string()
  .trim()
  .min(8, "Indiquez un numéro de téléphone valide.")
  .regex(/^[+\d][\d\s().-]{6,}$/, "Indiquez un numéro de téléphone valide.");

export const contactSchema = z.object({
  full_name: z.string().trim().min(2, "Indiquez votre nom."),
  company: z.string().trim().optional(),
  email: z.email("Indiquez une adresse e-mail valide."),
  phone,
  city: z.string().trim().optional(),
  subject: z.string().min(1, "Choisissez un objet."),
  message: z
    .string()
    .trim()
    .min(20, "Décrivez votre demande en quelques phrases (20 caractères minimum)."),
  consent: z.literal(true, {
    error: "Votre accord est nécessaire pour que nous puissions vous répondre.",
  }),
  /** Honeypot: hidden from people, filled by bots. */
  website: z.string().max(0).optional(),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const SERVICE_TYPES = [
  { key: "evaluation", label: "Étude et évaluation" },
  { key: "installation", label: "Fabrication et installation" },
  { key: "maintenance", label: "Maintenance" },
  { key: "livraison", label: "Transport et livraison" },
  { key: "autre", label: "Autre" },
] as const;

export const DELAYS = [
  { value: "Urgent (moins d’un mois)", label: "Urgent : moins d’un mois" },
  { value: "1 à 3 mois", label: "Dans 1 à 3 mois" },
  { value: "Plus de 3 mois", label: "Dans plus de 3 mois" },
  { value: "Pas de date arrêtée", label: "Pas encore de date arrêtée" },
] as const;

export const quoteSchema = z.object({
  pillar: z.string().min(1, "Choisissez un pôle."),
  product: z.string().optional(),
  services: z.array(z.string()).min(1, "Cochez au moins un type de prestation."),
  need: z
    .string()
    .trim()
    .min(30, "Décrivez votre besoin en quelques phrases (30 caractères minimum)."),
  quantity: z.string().trim().optional(),
  delay: z.string().min(1, "Indiquez votre délai."),
  city: z.string().trim().min(2, "Indiquez la ville ou le site d’intervention."),
  province: z.string().trim().optional(),
  full_name: z.string().trim().min(2, "Indiquez votre nom."),
  company: z.string().trim().optional(),
  role: z.string().trim().optional(),
  email: z.email("Indiquez une adresse e-mail valide."),
  phone,
  consent: z.literal(true, {
    error: "Votre accord est nécessaire pour que nous puissions vous répondre.",
  }),
  website: z.string().max(0).optional(),
});
export type QuoteValues = z.infer<typeof quoteSchema>;

/** Fields validated at each step of the quote wizard. */
export const QUOTE_STEPS: (keyof QuoteValues)[][] = [
  ["pillar", "product"],
  ["services", "need", "quantity"],
  ["delay", "city", "province"],
  ["full_name", "company", "role", "email", "phone", "consent"],
];

/* ------------------------------------------------------------- submission */

export type SubmitResult =
  { ok: true } | { ok: false; reason: "network" | "server" | "timeout" | "cooldown" };

const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = "nyl:last-submit";

/**
 * POST with a timeout. `onSlow` fires after a few seconds: the API sleeps when
 * idle and its first answer can take up to a minute.
 */
export async function submitForm(
  url: string,
  body: Record<string, unknown>,
  options: { honeypot?: string; onSlow?: () => void } = {},
): Promise<SubmitResult> {
  // A bot filled the hidden field: pretend success, send nothing.
  if (options.honeypot) return { ok: true };

  const last = Number(window.localStorage.getItem(COOLDOWN_KEY) ?? 0);
  if (Date.now() - last < COOLDOWN_MS) return { ok: false, reason: "cooldown" };

  const controller = new AbortController();
  const slow = window.setTimeout(() => options.onSlow?.(), 6_000);
  const timeout = window.setTimeout(() => controller.abort(), 60_000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) return { ok: false, reason: "server" };
    window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: (error as Error).name === "AbortError" ? "timeout" : "network" };
  } finally {
    window.clearTimeout(slow);
    window.clearTimeout(timeout);
  }
}

export const ERROR_MESSAGES: Record<Exclude<SubmitResult, { ok: true }>["reason"], string> = {
  network:
    "Votre message n’a pas pu être envoyé : la connexion semble interrompue. Vérifiez votre connexion et réessayez, ou contactez-nous par téléphone ou WhatsApp.",
  server:
    "Le service d’envoi a rencontré une erreur et votre message n’est pas parti. Réessayez dans quelques instants, ou contactez-nous par téléphone ou WhatsApp.",
  timeout:
    "Le service d’envoi ne répond pas. Votre message n’est pas parti : réessayez dans quelques instants, ou contactez-nous par téléphone ou WhatsApp.",
  cooldown:
    "Un message vient d’être envoyé depuis ce navigateur. Merci de patienter une minute avant un nouvel envoi.",
};

/** Focus the first invalid control in document order (react-hook-form follows registration order). */
export function focusFirstInvalid(form: HTMLFormElement | null | undefined) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

/** `onInvalid` callback for react-hook-form's handleSubmit. */
export const onInvalidFocus = (_errors: unknown, event?: { target: EventTarget | null }) =>
  focusFirstInvalid(event?.target as HTMLFormElement | null);
