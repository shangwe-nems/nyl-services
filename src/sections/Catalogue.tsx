import AliceCarousel from "react-alice-carousel";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { SECTION, sectionHref } from "../content/navigation";
import { useContent } from "../hooks/useContent";
import { useReveal } from "../hooks/useReveal";
import type { ContentProduct } from "../lib/content";
import { PLATE_SIZES } from "../lib/images";

interface CatalogueGalleryProps {
  product: ContentProduct;
}

/**
 * The photographs of one product.
 *
 * A single photograph renders as a plain frame, with no controls at all: there
 * is nothing to page through, and an empty control strip would read as a broken
 * gallery. From two photographs up, the card owns its carousel - two plates are
 * on screen at once, so a shared carousel would advance the wrong product.
 *
 * No auto-play, for the same reason as the testimonial band: the hero is the
 * only band on the page allowed to move on its own.
 */
function CatalogueGallery({ product }: CatalogueGalleryProps) {
  if (product.images.length === 1) {
    return (
      <div className="catalogue-media">
        <img
          src={product.images[0].src}
          srcSet={product.images[0].srcSet}
          sizes={PLATE_SIZES}
          alt={product.images[0].alt}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  const items = product.images.map((image) => (
    <div className="catalogue-frame" key={image.src}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={PLATE_SIZES}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
    </div>
  ));

  return (
    <div className="catalogue-media">
      <AliceCarousel
        items={items}
        infinite
        mouseTracking
        keyboardNavigation
        renderPrevButton={() => (
          <button
            type="button"
            className="carousel-btn"
            aria-label={`Photo précédente — ${product.name}`}
          >
            <BsArrowLeft size={22} />
          </button>
        )}
        renderNextButton={() => (
          <button
            type="button"
            className="carousel-btn"
            aria-label={`Photo suivante — ${product.name}`}
          >
            <BsArrowRight size={22} />
          </button>
        )}
      />
    </div>
  );
}

interface CatalogueCardProps {
  product: ContentProduct;
  /** Zero-based position; printed one-based as the plate number (01, 02, …). */
  index: number;
}

/**
 * One plate: the photograph, then its museum label, name, copy, specification
 * sheet and the request link.
 */
function CatalogueCard({ product, index }: CatalogueCardProps) {
  return (
    <article className="catalogue-card">
      <CatalogueGallery product={product} />

      <div className="catalogue-body">
        <div className="catalogue-label">
          <span className="catalogue-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="catalogue-family">{product.family}</span>
        </div>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <dl className="catalogue-specs">
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>

        <a className="catalogue-link" href={sectionHref(SECTION.contacts)}>
          Demander la fiche technique
          <BsArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

/**
 * The catalogue as an editorial plate grid: three columns above the tablet
 * breakpoint, two down to the phone, one below, with the middle plate of each
 * line dropped a step so the spread reads as a composition rather than a table.
 *
 * The count beside the heading is derived from the data, so it can never
 * contradict the number of plates actually rendered.
 */
function Catalogue() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const { catalogue } = useContent();
  const count = String(catalogue.length).padStart(2, "0");

  return (
    <section
      id={SECTION.catalogue}
      className="catalogue reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="catalogue-head">
          <div className="section-head">
            <span>Catalogue</span>
            <h2>Le matériel qui sort de nos ateliers</h2>
            <p>
              Des équipements conçus sur plan, fabriqués en atelier et livrés
              prêts à monter. Les fiches techniques complètes sont disponibles
              sur demande.
            </p>
          </div>

          <p className="catalogue-count">
            <strong>{count}</strong> produits référencés
          </p>
        </div>

        <div className="catalogue-grid reveal-stagger">
          {catalogue.map((product, index) => (
            <CatalogueCard key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Catalogue;
