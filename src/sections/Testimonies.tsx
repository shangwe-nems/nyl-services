import { Rating } from "@mantine/core";
import AliceCarousel from "react-alice-carousel";
import { BsArrowLeft, BsArrowRight, BsQuote } from "react-icons/bs";
import { TESTIMONIALS } from "../content/testimonials";
import { useReveal } from "../hooks/useReveal";

/**
 * One quote. `figure` + `blockquote` + `figcaption` is the correct pattern for
 * a testimonial: the name and the company are the caption of the quotation,
 * which is why they are not marked up as a heading.
 */
const items = TESTIMONIALS.map((testimonial) => (
  <div className="testimony" key={testimonial.name}>
    <figure className="testimony-figure">
      <span className="testimony-quote" aria-hidden="true">
        <BsQuote size={32} />
      </span>

      <blockquote className="testimony-text">
        <p>{testimonial.quote}</p>
      </blockquote>

      <figcaption className="testimony-author">
        <img src={testimonial.image} alt="" loading="lazy" decoding="async" />
        <div className="testimony-title">
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </figcaption>

      <div className="stars">
        <Rating value={5} size="lg" readOnly />
      </div>
    </figure>
  </div>
));

/**
 * Client quotes in a carousel: one card per screen up to the desktop
 * breakpoint, three across above it.
 *
 * It does not auto-play on purpose - the only auto-advancing band on the page
 * is the hero, so a reader who stops on a quote is not moved off it.
 */
function Testimonies() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="testimonies reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="section-head">
          <span>Témoignages</span>
          <h2>Ce que disent nos clients</h2>
        </div>

        <div className="testi-monies reveal-stagger">
          <AliceCarousel
            items={items}
            infinite
            mouseTracking
            responsive={{
              0: { items: 1 },
              1140: {
                items: 3,
                itemsFit: "contain",
              },
            }}
            disableDotsControls
            renderPrevButton={() => (
              <button
                type="button"
                className="carousel-btn"
                aria-label="Témoignage précédent"
              >
                <BsArrowLeft size={22} />
              </button>
            )}
            renderNextButton={() => (
              <button
                type="button"
                className="carousel-btn"
                aria-label="Témoignage suivant"
              >
                <BsArrowRight size={22} />
              </button>
            )}
          />
        </div>
      </div>
    </section>
  );
}

export default Testimonies;
