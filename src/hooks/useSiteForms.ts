import { toast } from "react-toastify";
import { API_ENDPOINTS } from "../content/site";
import type { FormSubmitHandler } from "../types";

function postJson(url: string, body: unknown) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/** Reads the fields shared by the contact and quote forms. */
function readSharedFormValues(form: HTMLFormElement) {
  const data = new FormData(form);
  return {
    full_name: data.get("full_name"),
    email: data.get("email"),
    phone: data.get("phone"),
    city: data.get("city"),
    message: data.get("message"),
  };
}

/** Submit handler for the contact form, owned by the section that renders it. */
export function useContactForm(): FormSubmitHandler {
  return async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    postJson(API_ENDPOINTS.contact, readSharedFormValues(form)).then(
      (response) => {
        if (response.status === 201) {
          toast("Votre message a été envoyé avec succés");
        }
      }
    );
    form.reset();
  };
}

/**
 * Submit handler for the quote form. `onSent` closes the modal hosting the form
 * once the API confirms the request.
 */
export function useQuoteForm(onSent: () => void): FormSubmitHandler {
  return async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const values = {
      ...readSharedFormValues(form),
      evaluation: data.has("evaluation"),
      installation: data.has("installation"),
      maintenance: data.has("maintenance"),
      livraison: data.has("livraison"),
      autre: data.has("autre"),
      urgency: data.get("urgency"),
    };

    postJson(API_ENDPOINTS.quote, values).then((response) => {
      if (response.status === 201) {
        toast("Votre requete a été envoyé avec succés");

        onSent();
      }
    });
    form.reset();
  };
}
