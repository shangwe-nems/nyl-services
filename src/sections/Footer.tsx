import { BsEnvelopeAt, BsTelephone } from "react-icons/bs";
import { LEGAL_IDENTITY, LEGAL_NAME, OFFER_SUMMARY } from "../content/company";
import { NAV_ITEMS, sectionHref } from "../content/navigation";
import { CONTACT_INFO, FOOTER_SOCIAL_LINKS, SITE_NAME } from "../content/site";
import { useReveal } from "../hooks/useReveal";

/**
 * Site footer: brand, contact shortcuts, menu, social links and the legal line.
 *
 * The menu is the same `NAV_ITEMS` list the navigation bar renders - built as
 * in-page anchors, like the bar - and the contact block shows the first email
 * and phone, the full list and the office address being published in the
 * contact section.
 *
 * `LEGAL_IDENTITY` (RCCM, Id. Nat., Impôt, direction) was published on the
 * retired `/contact` page; it lives here now that the site is one page. It is
 * front-facing registration data, so it stays plain text rather than being
 * dropped with the route.
 */
function Footer() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <footer className="footer reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="footer-grid reveal-stagger">
          <div className="footer-brand">
            <img src="/logo2.png" alt={SITE_NAME} loading="lazy" decoding="async" />
            <p>{OFFER_SUMMARY}</p>
          </div>

          <div className="footer-contact">
            <h3>Nous joindre</h3>
            <div className="footer-item-wrapper">
              <div className="footer-item-icon">
                <BsEnvelopeAt size={24} />
              </div>
              <div className="footer-item-content">
                <span>Email</span>
                <p>{CONTACT_INFO.emails[0]}</p>
              </div>
            </div>

            <div className="footer-item-wrapper">
              <div className="footer-item-icon">
                <BsTelephone size={24} />
              </div>
              <div className="footer-item-content">
                <span>Appelez-nous</span>
                <p>{CONTACT_INFO.phones[0]}</p>
              </div>
            </div>
          </div>

          <div className="footer-menu">
            <h3>Menu</h3>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={sectionHref(item.id)}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-social">
            <h3>Médias sociaux</h3>
            <ul>
              {FOOTER_SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                    >
                      <Icon size={24} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <dl className="footer-legal reveal-stagger">
          <div>
            <dt>RCCM</dt>
            <dd>{LEGAL_IDENTITY.rccm}</dd>
          </div>
          <div>
            <dt>Id. Nat.</dt>
            <dd>{LEGAL_IDENTITY.idNat}</dd>
          </div>
          <div>
            <dt>Impôt</dt>
            <dd>{LEGAL_IDENTITY.impot}</dd>
          </div>
          <div>
            <dt>Direction</dt>
            <dd>
              {LEGAL_IDENTITY.manager.name} — {LEGAL_IDENTITY.manager.role}
            </dd>
          </div>
        </dl>
      </div>

      <div className="copyright">
        <p>
          Copyright &#169; {new Date().getFullYear()} {LEGAL_NAME} | Tous droits
          réservés | Designed by D-CCB
        </p>
      </div>
    </footer>
  );
}

export default Footer;
