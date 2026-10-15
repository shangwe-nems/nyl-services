import { CONTACT_CTA } from "../content/company";
import { SECTION, sectionHref } from "../content/navigation";
import { useReveal } from "../hooks/useReveal";

/**
 * The closing band between the team and the contact form.
 *
 * It exists because the page is long: after eight sections a visitor who has
 * decided to get in touch should not have to hunt for the form. Both actions
 * are in-page anchors, so the band stays a scroll, never a navigation.
 */
function CtaBand() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="cta reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="cta-inner reveal-stagger">
          <span>Parlons de votre projet</span>
          <h2>{CONTACT_CTA}</h2>
          <div className="cta-actions">
            <a href={sectionHref(SECTION.contacts)}>Démarrer la conversation</a>
            <a className="secondary" href={sectionHref(SECTION.realisations)}>
              Revoir nos réalisations
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
