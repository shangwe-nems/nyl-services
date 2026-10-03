import type { RefObject } from "react";
import { BsEnvelopeAt, BsTelephone } from "react-icons/bs";
import { CONTACT_INFO, FOOTER_SOCIAL_LINKS, NAV_ITEMS } from "../data/site";
import type { NavHandlers } from "../types";

interface FooterProps {
  domRef: RefObject<HTMLDivElement>;
  handlers: NavHandlers;
}

function Footer({ domRef, handlers }: FooterProps) {
  return (
    <section className="footer" ref={domRef}>
      <div className="inner-container-title">
        <div className="inner-container-wrapper">
          <div className="title-logo">
            <img src="./logo2.png" alt="" />
          </div>
          <div className="title-pages">
            <h6>Menu</h6>
          </div>
          <div className="title-subs">
            <h6>Médias sociaux</h6>
          </div>
        </div>
      </div>
      <div className="inner-container">
        <div className="inner-container-wrapper">
          <div className="footer-section1">
            <p>
              Nous mettons à la disposition de nos clients notre expertise et
              offrons une gamme complète de services d'expédition et de
              livraison des materiels et marchandises.
            </p>
            <div className="footer-items">
              <div className="footer-item-wrapper">
                <div className="footer-item-icon">
                  <BsEnvelopeAt size={24} />
                </div>
                <div className="footer-item-content">
                  <h6>Email</h6>
                  <p>{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="footer-item-wrapper">
                <div className="footer-item-icon">
                  <BsTelephone size={24} />
                </div>
                <div className="footer-item-content">
                  <h6>Appelez-nous</h6>
                  <p>{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-section2">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.target}>
                  <a onClick={() => handlers[item.target]()}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section3">
            <div className="actions-media">
              <ul>
                {FOOTER_SOCIAL_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon size={24} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <p>
          Copyright &#169; {new Date().getFullYear()} Tout droits reservés |
          Designed by D-CCB
        </p>
      </div>
    </section>
  );
}

export default Footer;
