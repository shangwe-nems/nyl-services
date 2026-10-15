import { PARTNERS } from "../content/partners";
import { useReveal } from "../hooks/useReveal";

/**
 * Partner logos.
 *
 * A marquee rather than a grid, because the ten files have wildly different
 * aspect ratios - a 500x500 square sits next to a 1189x197 wordmark - and a
 * fixed cell would either letterbox or distort most of them. Scrolling them at
 * a constant height keeps each mark legible at its own proportions.
 *
 * The track holds the list twice and the stylesheet translates it by exactly
 * -50%, the same trick the mantra band uses, so the loop is seamless without
 * JavaScript. The band is decorative (`alt=""` on every logo, as before), so it
 * is hidden from assistive technology rather than announced twice.
 */
function Partners() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="partners reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="section-head">
          <span>Nos partenaire</span>
          <h2>Ils nous ont fait confiance</h2>
          <p>
            A cause de nos solutions à la hauteur de leurs attentes, nous avons
            gagné une place de choix dans leur coeurs.
          </p>
        </div>
      </div>

      <div className="partners-track" aria-hidden="true">
        {[0, 1].map((pass) => (
          <div className="partners-group reveal-stagger reveal-stagger--zoom" key={pass}>
            {PARTNERS.map((partner) => (
              <img
                src={partner}
                alt=""
                key={partner}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Partners;
