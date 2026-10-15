import AliceCarousel from "react-alice-carousel";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { BROCHURE_URL, OFFER_SUMMARY } from "../content/company";
import { EXPERTISES } from "../content/expertises";
import { SECTION, sectionHref } from "../content/navigation";
import { prefersReducedMotion, useReveal } from "../hooks/useReveal";

/**
 * How long a pillar stays on screen, in ms. Named rather than inlined: it is
 * the one timing in the hero the stylesheet cannot own, because the carousel
 * drives it from JavaScript.
 */
const SLIDE_INTERVAL = 7000;

/**
 * One slide per pillar. The photograph is the slide's background so the image
 * can be `cover`-fitted without a wrapper element, and the copy sits on a
 * gradient scrim rather than a solid panel - the rules for both live in
 * `.hero-slide` in global.scss.
 */
const slides = EXPERTISES.map((expertise) => {
  const Icon = expertise.icon;

  return (
    // <article
    //   className="hero-slide"
    //   key={expertise.slug}
    //   style={{ backgroundImage: `url(${expertise.image})` }}
    // >
    //   <div className="hero-slide-content">
    //     <div className="icon-cont">
    //       <Icon />
    //     </div>
    //     <span>{expertise.eyebrow}</span>
    //     <h2>{expertise.title}</h2>
    //     <p>{expertise.description}</p>
    //     <a href={sectionHref(SECTION.services)}>Ce que nous prenons en charge</a>
    //   </div>
    // </article>
    <article className="hero-intro" key={expertise.slug} style={{ backgroundImage: `url(${expertise.image})` }}>
      <div className="inner-container">
        <div className="hero-content reveal-stagger">
          <span>{expertise.title}</span>
          <h1>{expertise.eyebrow}</h1>
          <p>{expertise.description}</p>
          <div className="hero-actions">
            <a href={sectionHref(SECTION.realisations)}>
              Voir nos réalisations
            </a>
            <a
              className="secondary"
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explorer la brochure
            </a>
          </div>
        </div>
      </div>
    </article>
  );
});

/**
 * The opening band: the promise, then the three pillars as a photographic
 * carousel.
 *
 * This is the only `h1` on the site, so it carries the positioning statement.
 * The carousel is one slide wide at every breakpoint - the stage items are
 * `width: 100%` - which keeps a full-bleed photograph legible on a phone
 * instead of squeezing three panels into it.
 *
 * Auto-play is switched off for a visitor who asked for reduced motion, the
 * same way the stylesheet switches off the decorative drifts.
 */
function HeroServices() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const autoPlay = !prefersReducedMotion();

  return (
    <section
      id={SECTION.accueil}
      className="hero reveal"
      ref={ref}
      data-revealed={revealed}
    >
      {/* <div className="hero-intro">
        <div className="inner-container">
          <div className="hero-content reveal-stagger">
            <span>Solution logistique et chaîne d’approvisionnement</span>
            <h1>Un acteur majeur du supply chain en R.D. Congo</h1>
            <p>{OFFER_SUMMARY}</p>
            <div className="hero-actions">
              <a href={sectionHref(SECTION.realisations)}>
                Voir nos réalisations
              </a>
              <a
                className="secondary"
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explorer la brochure
              </a>
            </div>
          </div>
        </div>
      </div> */}

      <div className="hero-carousel">
        <AliceCarousel
          items={slides}
          infinite
          mouseTracking
          keyboardNavigation
          autoPlay={autoPlay}
          autoPlayInterval={SLIDE_INTERVAL}
          renderPrevButton={() => (
            <button
              type="button"
              className="carousel-btn"
              aria-label="Expertise précédente"
            >
              <BsArrowLeft size={22} />
            </button>
          )}
          renderNextButton={() => (
            <button
              type="button"
              className="carousel-btn"
              aria-label="Expertise suivante"
            >
              <BsArrowRight size={22} />
            </button>
          )}
        />
      </div>
    </section>
  );
}

export default HeroServices;
