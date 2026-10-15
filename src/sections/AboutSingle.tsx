import { GiBackwardTime, GiReceiveMoney } from "react-icons/gi";
import {
  COMPANY_PROFILE,
  SYNERGY,
  SYNERGY_INTRO,
} from "../content/company";
import { SECTION } from "../content/navigation";
import { useReveal } from "../hooks/useReveal";

/**
 * The company section: who we are, and why one contract is the point.
 *
 * `COMPANY_PROFILE` (the two profile paragraphs) and `SYNERGY` (the three
 * pillars under one interlocutor) were written for the retired `/a-propos` page
 * and had no consumer left once the site became a single page - they are
 * published here rather than dropped.
 *
 * The three photographs and the cut-out resolve from the document root, so they
 * survive any future nested route.
 */
function AboutSingle() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id={SECTION.about}
      className="about reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="about-copy reveal-stagger">
          <div className="section-head">
            <span>Pourquoi travailler avec nous ?</span>
            <h2>La force d’un vaste réseau</h2>
          </div>

          {COMPANY_PROFILE.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <p>{SYNERGY_INTRO}</p>

          <div className="about-synergy">
            {SYNERGY.map((item) => {
              const Icon = item.icon;

              return (
                <div className="icon-row" key={item.title}>
                  <div className="iconish">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                </div>
              );
            })}
          </div>

          <ul className="about-facts">
            <li>
              <GiBackwardTime size={24} />
              Livraison dans les délais
            </li>
            <li>
              <GiReceiveMoney size={24} />
              Dépenses réduites
            </li>
          </ul>
        </div>

        <div className="about-media reveal-stagger reveal-stagger--right">
          <img src="/photo2.jpg" alt="" loading="lazy" decoding="async" />
          <img
            className="about-media-offset"
            src="/bg4.jpg"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutSingle;
