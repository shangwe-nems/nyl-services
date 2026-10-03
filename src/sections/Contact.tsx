import type { RefObject } from "react";
import { BsClock, BsEnvelopeAt, BsTelephone } from "react-icons/bs";
import { CONTACT_INFO } from "../data/site";
import type { FormSubmitHandler } from "../types";

interface ContactProps {
  domRef: RefObject<HTMLDivElement>;
  onSubmit: FormSubmitHandler;
}

function Contact({ domRef, onSubmit }: ContactProps) {
  return (
    <section className="contact" ref={domRef}>
      <div className="inner-container">
        <div className="contact-left">
          <span>Nos contacts</span>
          <h4>Contactez-nous</h4>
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
                <h6>Email</h6>
                <p>{CONTACT_INFO.email}</p>
              </div>
            </div>

            <div className="contact-info-section">
              <div className="icon-container">
                <BsTelephone size={24} />
              </div>
              <div className="contact-info-data">
                <h6>Appelez-nous</h6>
                <p>{CONTACT_INFO.phone}</p>
              </div>
            </div>

            <div className="contact-info-section">
              <div className="icon-container">
                <BsClock size={24} />
              </div>
              <div className="contact-info-data">
                <h6>{CONTACT_INFO.openingHours}</h6>
                <p>{CONTACT_INFO.closedDay}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-right">
          <form onSubmit={onSubmit}>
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
