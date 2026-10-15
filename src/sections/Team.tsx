import { CONTACT_CTA } from "../content/company";
import { SECTION, sectionHref } from "../content/navigation";
import { TEAM } from "../content/team";
import { useReveal } from "../hooks/useReveal";

/**
 * The team.
 *
 * Two portraits is the whole roster the company publishes, so the section does
 * not invent colleagues to fill a wider grid: it gives the two directors the
 * room they deserve, then closes on the CTA the contact section already uses.
 *
 * The per-portrait Twitter/Facebook links the previous build rendered are gone:
 * they pointed at a literal `http://` placeholder and went nowhere. The real
 * company accounts stay in the navigation bar and the footer, where they are
 * published for the whole site rather than per person.
 */
function Team() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id={SECTION.equipe}
      className="team reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="section-head">
          <span>L’équipe des experts</span>
          <h2>Rencontrer notre équipe</h2>
        </div>

        <div className="team-grid reveal-stagger reveal-stagger--zoom">
          {TEAM.map((member) => (
            <article className="team-item" key={member.name}>
              <img
                src={member.image}
                alt={`Portrait de ${member.name}`}
                loading="lazy"
                decoding="async"
              />
              <div className="team-body">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="team-cta reveal-stagger">
          <p>{CONTACT_CTA}</p>
          <a href={sectionHref(SECTION.contacts)}>Nous écrire</a>
        </div>
      </div>
    </section>
  );
}

export default Team;
