import { BsClock, BsEnvelopeAt, BsGeoAlt, BsTelephone } from "react-icons/bs";
import { SECTION } from "../content/navigation";
import { CONTACT_INFO } from "../content/site";
import { useReveal } from "../hooks/useReveal";
import { useContactForm } from "../hooks/useSiteForms";
import type { FormSubmitHandler } from "../types";

interface ContactProps {
  /**
   * Optional override for the submit handler. Without it the section posts
   * through `useContactForm`, which is what the routed tree relies on; the seam
   * is kept for callers that need a different transport.
   */
  onSubmit?: FormSubmitHandler;
}

/**
 * Contact details and the message form.
 *
 * This is the only place that publishes the *complete* list of emails and phone
 * numbers together with the office address; the header and the footer show the
 * first entry of each list.
 *
 * The field names are the contract with `useContactForm` and the mail API:
 * renaming one silently drops the value from the payload.
 */
function Contact({ onSubmit }: ContactProps) {
  const fallbackSubmit = useContactForm();
  const handleSubmit = onSubmit ?? fallbackSubmit;
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id={SECTION.contacts}
      className="contact reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="contact-left reveal-stagger">
          <div className="section-head">
            <span>Nos contacts</span>
            <h2>Contactez-nous</h2>
          </div>

          <p>
            Nous sommes disposé à vous écouter, il vous suffit de nous
            contacter par les moyens ci-dessous ou passer dans nos locaux.
          </p>

          <div className="contact-info">
            <div className="contact-info-section">
              <div className="icon-container">
                <BsEnvelopeAt size={24} />
              </div>
              <div className="contact-info-data">
                <h3>Email</h3>
                {CONTACT_INFO.emails.map((email) => (
                  <span className="contact-info-value" key={email}>
                    {email}
                  </span>
                ))}
              </div>
            </div>

            <div className="contact-info-section">
              <div className="icon-container">
                <BsTelephone size={24} />
              </div>
              <div className="contact-info-data">
                <h3>Appelez-nous</h3>
                {CONTACT_INFO.phones.map((phone) => (
                  <span className="contact-info-value" key={phone}>
                    {phone}
                  </span>
                ))}
              </div>
            </div>

            <div className="contact-info-section">
              <div className="icon-container">
                <BsGeoAlt size={24} />
              </div>
              <div className="contact-info-data">
                <h3>Adresse</h3>
                <span className="contact-info-value">
                  {CONTACT_INFO.address.street}
                </span>
                <span className="contact-info-value">
                  {CONTACT_INFO.address.city}
                </span>
                <span className="contact-info-value">
                  {CONTACT_INFO.address.landmark}
                </span>
              </div>
            </div>

            {/* <div className="contact-info-section">
              <div className="icon-container">
                <BsClock size={24} />
              </div>
              <div className="contact-info-data">
                <h3>{CONTACT_INFO.openingHours}</h3>
                <span className="contact-info-value">
                  {CONTACT_INFO.closedDay}
                </span>
              </div>
            </div> */}
          </div>
        </div>

        <div className="contact-right reveal-stagger">
          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <input
                type="text"
                placeholder="Votre nom*"
                name="full_name"
                required
              />
              <input type="text" placeholder="Email*" name="email" required />
            </div>
            <div className="input-row">
              <input
                type="text"
                placeholder="Numéro de téléphone*"
                name="phone"
                required
              />
              <input type="text" placeholder="Ville*" name="city" />
            </div>

            <div className="input-area">
              <textarea placeholder="Votre message*" name="message" required />
            </div>

            <button type="submit">Envoyer message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
