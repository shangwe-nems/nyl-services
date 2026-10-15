import { SECTION } from "../content/navigation";
import { SERVICES } from "../content/services";
import { useReveal } from "../hooks/useReveal";

/**
 * The six service lines, as one ruled sheet.
 *
 * The grid is not six equal cells: the line flagged `featured` in
 * `content/services.ts` - the same flag the pillar and project lists use - runs
 * as the 2x2 lead plate and the other five fill the cells around it. Every
 * plate still carries the same three slots (index, icon, copy), and the numbers
 * are derived from the array position rather than stored, so reordering
 * `content/services.ts` renumbers the sheet it renders.
 */
function Services() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id={SECTION.services}
      className="services reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="section-head">
          <span>Ce que nous faisons</span>
          <h2>Des solutions créatrices de valeur</h2>
        </div>

        <div className="services-grid reveal-stagger">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const lead = service.featured === true;

            return (
              <article
                className={
                  lead ? "service-card service-card--lead" : "service-card"
                }
                key={service.title}
              >
                {/* Decorative: the ordinal is the sheet's index, not something a
                    reader needs in front of every service name. */}
                <span className="service-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="icon-cont">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
