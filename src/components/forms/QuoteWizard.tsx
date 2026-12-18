import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Paperclip, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useSearchParams } from "react-router";
import { CONTACT, PILLARS } from "~/content";
import { ROUTES } from "~/content/navigation";
import type { Product } from "~/content/types";
import {
  DELAYS,
  ENDPOINTS,
  ERROR_MESSAGES,
  focusFirstInvalid,
  onInvalidFocus,
  QUOTE_STEPS,
  quoteSchema,
  SERVICE_TYPES,
  submitForm,
  type QuoteValues,
} from "~/lib/forms";
import { Icon } from "../ui/Icon";
import { Field, FormAlert, Honeypot, Input, Select, Textarea } from "./Fields";

const STEP_TITLES = ["Votre pôle", "Votre besoin", "Délais et lieu", "Vos coordonnées"];

/**
 * Four-step quote request. `?produit=<slug>` and `?pole=<slug>` prefill the
 * first step (read after hydration, so the prerendered markup stays stable).
 * The whole request is sent as one message to the existing e-mail API, with
 * the field names that API expects.
 */
export function QuoteWizard({
  products,
}: {
  products: Pick<Product, "slug" | "name" | "pillar">[];
}) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "slow" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [params] = useSearchParams();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { pillar: "", product: "", services: [], delay: "" },
    shouldFocusError: false,
  });
  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    getValues,
    formState: { errors },
  } = form;
  const pillar = useWatch({ control, name: "pillar" });
  const product = useWatch({ control, name: "product" });

  useEffect(() => {
    const slug = params.get("produit");
    const fromProduct = products.find((item) => item.slug === slug);
    if (fromProduct) {
      setValue("product", fromProduct.slug);
      setValue("pillar", fromProduct.pillar);
    } else if (PILLARS.some((item) => item.slug === params.get("pole"))) {
      setValue("pillar", params.get("pole")!);
    }
  }, [params, products, setValue]);

  // Move focus to the step heading when the step changes (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, status]);

  const next = async () => {
    if (await trigger(QUOTE_STEPS[step])) setStep((current) => current + 1);
    else focusFirstInvalid(formRef.current);
  };

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    setStatus("sending");
    const pillarName =
      PILLARS.find((item) => item.slug === values.pillar)?.name ?? "Je ne sais pas encore";
    const productName = products.find((item) => item.slug === values.product)?.name;
    const serviceLabels = SERVICE_TYPES.filter((type) => values.services.includes(type.key)).map(
      (type) => type.label,
    );
    const message = [
      "Demande de devis envoyée depuis le site",
      "",
      `Pôle : ${pillarName}`,
      productName ? `Produit du catalogue : ${productName}` : null,
      `Prestations : ${serviceLabels.join(", ")}`,
      values.quantity ? `Quantités / dimensions : ${values.quantity}` : null,
      `Délai : ${values.delay}`,
      `Lieu : ${values.city}${values.province ? `, ${values.province}` : ""}`,
      values.company ? `Société : ${values.company}` : null,
      values.role ? `Fonction : ${values.role}` : null,
      "",
      "Besoin :",
      values.need,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const result = await submitForm(
      ENDPOINTS.quote,
      {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        city: values.city,
        message,
        urgency: values.delay,
        ...Object.fromEntries(
          SERVICE_TYPES.map((type) => [type.key, values.services.includes(type.key)]),
        ),
      },
      { honeypot: values.website, onSlow: () => setStatus("slow") },
    );
    if (result.ok) setStatus("sent");
    else {
      setStatus("idle");
      setError(ERROR_MESSAGES[result.reason]);
    }
  }, onInvalidFocus);

  if (status === "sent") {
    const values = getValues();
    return (
      <div role="status" className="rounded-lg border border-brand-600/40 bg-white p-8 md:p-12">
        <CheckCircle2 aria-hidden="true" className="size-12 text-brand-700" />
        <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-h2 text-navy-900 outline-none">
          Demande envoyée, merci {values.full_name.split(" ")[0]}.
        </h2>
        <p className="mt-4 max-w-2xl text-lead text-ink">
          Votre demande de devis est bien partie. Notre équipe l’étudie et revient vers vous à
          l’adresse <strong>{values.email}</strong> ou au <strong>{values.phone}</strong>.
        </p>
        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            "Nous étudions votre besoin et, si nécessaire, vous appelons pour le préciser.",
            "Nous organisons une visite de votre site lorsque le projet le demande.",
            "Vous recevez une proposition technique et financière détaillée.",
          ].map((text, index) => (
            <li
              key={text}
              className="rounded-md border border-stone-200 bg-paper p-5 text-[0.9375rem]"
            >
              <span className="font-display text-sm font-bold text-brand-700">0{index + 1}</span>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[0.9375rem] text-stone-600">
          Un cahier des charges, des plans ou des photos ? Envoyez-les à{" "}
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Devis : pièces jointes de ${values.full_name}`)}`}
            className="font-semibold text-brand-700 underline"
          >
            {CONTACT.email}
          </a>{" "}
          en rappelant votre nom.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-brand-700 hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> Retour à l’accueil
        </Link>
      </div>
    );
  }

  const busy = status === "sending" || status === "slow";
  const filteredProducts = products.filter(
    (item) => pillar === "" || pillar === "autre" || item.pillar === pillar,
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <ol className="hidden lg:col-span-3 lg:block" aria-label="Étapes de la demande">
        {STEP_TITLES.map((title, index) => {
          const state = index < step ? "done" : index === step ? "current" : "todo";
          return (
            <li
              key={title}
              aria-current={state === "current" ? "step" : undefined}
              className="flex items-center gap-3 border-l-2 py-3 pl-4 data-[state=current]:border-brand-600 data-[state=done]:border-brand-600/40 data-[state=todo]:border-stone-300 lg:py-4"
              data-state={state}
            >
              <span
                className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                  state === "todo"
                    ? "border border-stone-300 text-stone-600"
                    : "bg-brand-700 text-white"
                }`}
              >
                {state === "done" ? <Check aria-hidden="true" className="size-4" /> : index + 1}
              </span>
              <span
                className={`font-display font-semibold ${state === "todo" ? "text-stone-600" : "text-navy-900"}`}
              >
                {title}
                {state === "done" && <span className="sr-only"> (terminée)</span>}
              </span>
            </li>
          );
        })}
      </ol>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className="relative rounded-lg border border-stone-200 bg-white p-6 md:p-10 lg:col-span-9"
      >
        <p className="font-display text-sm font-semibold text-brand-700">
          Étape {step + 1} sur {STEP_TITLES.length}
        </p>
        <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5 lg:hidden">
          {STEP_TITLES.map((title, index) => (
            <span
              key={title}
              className={`h-1 rounded-full ${index <= step ? "bg-brand-600" : "bg-stone-200"}`}
            />
          ))}
        </div>
        <h2 ref={headingRef} tabIndex={-1} className="mt-2 text-h3 text-navy-900 outline-none">
          {STEP_TITLES[step]}
        </h2>

        <div className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="text-[0.9375rem] font-semibold text-navy-900">
                Quel pôle est concerné ?
                <span aria-hidden="true" className="text-brand-700">
                  *
                </span>
              </legend>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {[
                  ...PILLARS.map((p) => ({
                    value: p.slug,
                    label: p.name,
                    text: p.summary,
                    icon: p.icon,
                  })),
                  {
                    value: "autre",
                    label: "Je ne sais pas encore",
                    text: "Décrivez votre besoin, nous vous orientons.",
                    icon: "bulb" as const,
                  },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer gap-4 rounded-md border border-stone-300 p-4 transition-colors duration-150 hover:border-navy-300 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-100/40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-600"
                  >
                    <input
                      type="radio"
                      value={option.value}
                      className="sr-only"
                      aria-invalid={!!errors.pillar}
                      {...register("pillar")}
                    />
                    <Icon name={option.icon} className="mt-0.5 size-6 shrink-0 text-navy-700" />
                    <span>
                      <span className="block font-display font-semibold text-navy-900">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-[0.875rem] leading-snug text-stone-600">
                        {option.text}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.pillar && (
                <p className="mt-2 text-[0.875rem] font-medium text-danger-700">
                  {errors.pillar.message}
                </p>
              )}
              <Field
                label="Produit du catalogue (facultatif)"
                className="mt-8"
                hint="Si votre demande porte sur un équipement de notre catalogue."
              >
                {({ id, describedBy }) => (
                  <Select id={id} aria-describedby={describedBy} {...register("product")}>
                    <option value="">Aucun produit en particulier</option>
                    {filteredProducts.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                    {product && !filteredProducts.some((item) => item.slug === product) && (
                      <option value={product}>
                        {products.find((item) => item.slug === product)?.name}
                      </option>
                    )}
                  </Select>
                )}
              </Field>
            </fieldset>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 gap-6">
              <fieldset>
                <legend className="text-[0.9375rem] font-semibold text-navy-900">
                  Type de prestation
                  <span aria-hidden="true" className="text-brand-700">
                    *
                  </span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICE_TYPES.map((type) => (
                    <label
                      key={type.key}
                      className="cursor-pointer rounded-md border border-stone-300 px-4 py-2.5 text-[0.9375rem] transition-colors duration-150 hover:border-navy-300 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-100/50 has-[:checked]:font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-600"
                    >
                      <input
                        type="checkbox"
                        value={type.key}
                        className="sr-only"
                        aria-invalid={!!errors.services}
                        {...register("services")}
                      />
                      {type.label}
                    </label>
                  ))}
                </div>
                {errors.services && (
                  <p className="mt-2 text-[0.875rem] font-medium text-danger-700">
                    {errors.services.message}
                  </p>
                )}
              </fieldset>
              <Field
                label="Décrivez votre besoin"
                required
                hint="Contexte, objectif, contraintes du site, normes à respecter…"
                error={errors.need?.message}
              >
                {({ id, describedBy }) => (
                  <Textarea
                    id={id}
                    rows={7}
                    aria-describedby={describedBy}
                    aria-invalid={!!errors.need}
                    {...register("need")}
                  />
                )}
              </Field>
              <Field
                label="Quantités, dimensions ou volumes (facultatif)"
                error={errors.quantity?.message}
              >
                {({ id }) => (
                  <Input
                    id={id}
                    placeholder="Ex. 40 alvéoles, 2 containers, 3 km de voirie…"
                    {...register("quantity")}
                  />
                )}
              </Field>
              <div className="flex gap-3 rounded-md border border-dashed border-navy-300 bg-navy-50 p-4 text-[0.9375rem] text-navy-900">
                <Paperclip aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-navy-700" />
                <p>
                  <strong>Pièces jointes :</strong> le formulaire ne permet pas encore d’envoyer des
                  fichiers. Après l’envoi, nous vous indiquerons comment nous transmettre votre
                  cahier des charges, vos plans ou vos photos par e-mail à {CONTACT.email}.
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Délai souhaité"
                required
                error={errors.delay?.message}
                className="sm:col-span-2"
              >
                {({ id, describedBy }) => (
                  <Select
                    id={id}
                    aria-describedby={describedBy}
                    aria-invalid={!!errors.delay}
                    {...register("delay")}
                  >
                    <option value="">Choisissez un délai</option>
                    {DELAYS.map((delay) => (
                      <option key={delay.value} value={delay.value}>
                        {delay.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Ville ou site d’intervention" required error={errors.city?.message}>
                {({ id, describedBy }) => (
                  <Input
                    id={id}
                    autoComplete="address-level2"
                    aria-describedby={describedBy}
                    aria-invalid={!!errors.city}
                    {...register("city")}
                  />
                )}
              </Field>
              <Field label="Province ou pays (facultatif)">
                {({ id }) => <Input id={id} {...register("province")} />}
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
              <Field label="Société ou organisation">
                {({ id }) => <Input id={id} autoComplete="organization" {...register("company")} />}
              </Field>
              <Field label="Fonction">
                {({ id }) => (
                  <Input id={id} autoComplete="organization-title" {...register("role")} />
                )}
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
              <Field
                label="Téléphone"
                required
                error={errors.phone?.message}
                className="sm:col-span-2"
              >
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
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-[0.9375rem]">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-brand-700"
                    aria-invalid={!!errors.consent}
                    {...register("consent")}
                  />
                  <span>
                    J’accepte que NYL SERVICES utilise ces informations pour établir mon devis (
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
            </div>
          )}
        </div>

        {error && (
          <div className="mt-6">
            <FormAlert tone="error">{error}</FormAlert>
          </div>
        )}
        {status === "slow" && (
          <div className="mt-6">
            <FormAlert tone="info">
              Le service d’envoi démarre, cela peut prendre jusqu’à une minute. Merci de patienter…
            </FormAlert>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-stone-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 font-display font-semibold text-navy-800 hover:bg-navy-50"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Étape précédente
            </button>
          ) : (
            <span className="text-[0.8125rem] text-stone-600">* Champs obligatoires</span>
          )}
          {step < STEP_TITLES.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-700 px-6 py-3 font-display font-semibold text-white transition-colors duration-200 hover:bg-brand-800"
            >
              Continuer <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          ) : (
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
              {busy ? "Envoi en cours…" : "Envoyer ma demande"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
