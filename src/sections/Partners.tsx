import type { RefObject } from "react";
import { PARTNERS } from "../data/site";

interface PartnersProps {
  domRef: RefObject<HTMLDivElement>;
}

function Partners({ domRef }: PartnersProps) {
  return (
    <section className="partners" ref={domRef}>
      <div className="inner-container">
        <span>Nos parténaires</span>
        <h4>Ils nous ont fait confiance</h4>
        <p>
          A cause de nos solutions à la hauteur de leurs attentes, nous avons
          gagné une place de choix dans leur coeurs.
        </p>
        <div className="partner-list">
          {PARTNERS.map((partner) => (
            <img src={partner} alt="" key={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Partners;
