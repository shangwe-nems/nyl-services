import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { CONTACT } from "~/content";
import { ROUTES } from "~/content/navigation";
import {
  contactSchema,
  ENDPOINTS,
  ERROR_MESSAGES,
  onInvalidFocus,
  submitForm,
  type ContactValues,
} from "~/lib/forms";
import { Field, FormAlert, Honeypot, Input, Select, Textarea } from "./Fields";

const SUBJECTS = [
  "Demande d’information",
  "Demande de devis",
  "Partenariat",
  "Candidature spontanée",
  "Autre",
];

/**
 * Contact form, also used for spontaneous applications (`defaultSubject`).
 * Sends through the existing e-mail API with the field names it expects.
 */
export function ContactForm({
  defaultSubject = SUBJECTS[0],
  messageLabel = "Votre message",
}: {
  defaultSubject?: string;
  messageLabel?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "slow" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: defaultSubject },
    shouldFocusError: false,
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    setStatus("sending");
    const header = [
      `Objet : ${values.subject}`,
      values.company ? `Société : ${values.company}` : null,
    ].filter(Boolean);
    const result = await submitForm(
      ENDPOINTS.contact,
      {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        city: values.city ?? "",
        message: `${header.join("\n")}\n\n${values.message}`,
      },
      { honeypot: values.website, onSlow: () => setStatus("slow") },
    );
    if (result.ok) {
      setStatus("sent");
      reset({ subject: defaultSubject });
    } else {
      setStatus("idle");
      setError(ERROR_MESSAGES[result.reason]);
    }
  }, onInvalidFocus);

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border border-brand-600/40 bg-brand-100/50 p-8">
        <CheckCircle2 aria-hidden="true" className="size-10 text-brand-700" />
        <h3 className="mt-4 text-h3 text-navy-900">Message envoyé, merci.</h3>
        <p className="mt-3 leading-relaxed text-ink">
          Votre message est bien parti. Notre équipe vous répond par e-mail ou par téléphone, du
          lundi au samedi. Pour une urgence, appelez-nous au{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-brand-700 underline">
            {CONTACT.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-display font-semibold text-brand-700 hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const busy = status === "sending" || status === "slow";
  return (
    <form onSubmit={onSubmit} noValidate className="relative grid grid-cols-1 gap-5 sm:grid-cols-2">
      <Field label="Nom et prénom" required error={errors.full_name?.message}>
        {({ id, describedBy }) => (
          <Input
            id={id}
            autoComplete="name"
            aria-describedby={describedBy}
            aria-invalid={!!errors.full_name}
            {...register("full_name")}
          />
        )}
      </Field>
      <Field label="Société ou organisation" error={errors.company?.message}>
        {({ id }) => <Input id={id} autoComplete="organization" {...register("company")} />}
      </Field>
      <Field label="E-mail" required error={errors.email?.message}>
        {({ id, describedBy }) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            aria-describedby={describedBy}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        )}
      </Field>
      <Field label="Téléphone" required error={errors.phone?.message}>
        {({ id, describedBy }) => (
          <Input
            id={id}
            type="tel"
            autoComplete="tel"
            placeholder="+243 …"
            aria-describedby={describedBy}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        )}
      </Field>
      <Field label="Ville" error={errors.city?.message}>
        {({ id }) => <Input id={id} autoComplete="address-level2" {...register("city")} />}
      </Field>
      <Field label="Objet" required error={errors.subject?.message}>
        {({ id, describedBy }) => (
          <Select id={id} aria-describedby={describedBy} {...register("subject")}>
            {SUBJECTS.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field
        label={messageLabel}
        required
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        {({ id, describedBy }) => (
          <Textarea
            id={id}
            aria-describedby={describedBy}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
        )}
      </Field>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[0.9375rem]">
          <input
            type="checkbox"
            className="mt-1 size-4 accent-brand-700"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <span>
            J’accepte que NYL SERVICES utilise ces informations pour répondre à ma demande (
            <Link to={ROUTES.privacy} className="font-semibold text-brand-700 underline">
              politique de confidentialité
            </Link>
            ).
            <span aria-hidden="true" className="text-brand-700">
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-[0.875rem] font-medium text-danger-700">
            {errors.consent.message}
          </p>
        )}
      </div>
      <Honeypot {...register("website")} />
      {error && (
        <div className="sm:col-span-2">
          <FormAlert tone="error">{error}</FormAlert>
        </div>
      )}
      {status === "slow" && (
        <div className="sm:col-span-2">
          <FormAlert tone="info">
            Le service d’envoi démarre, cela peut prendre jusqu’à une minute. Merci de patienter…
          </FormAlert>
        </div>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] text-stone-600">* Champs obligatoires</p>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-700 px-6 py-3 font-display font-semibold text-white transition-colors duration-200 hover:bg-brand-800 disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {busy ? "Envoi en cours…" : "Envoyer le message"}
        </button>
      </div>
    </form>
  );
}
