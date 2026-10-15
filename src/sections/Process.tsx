import { PROCESS_STEPS } from "../content/process";
import { useReveal } from "../hooks/useReveal";

/**
 * The delivery path, drawn as a route.
 *
 * The five step titles are not written here: they are read from the flagship
 * pillar's `approach` list through `content/process.ts`, which pairs each one
 * with an icon and a line of detail. The section therefore renders whatever
 * that source says, including a shorter or longer path.
 *
 * Nothing in the markup draws the route: the spine, its graduation marks and
 * the arrival past the last node are all built in the PROCESS block of
 * `global.scss`, out of the list position. Each item contributes the segment
 * of line that passes under it and the square node its ordinal sits in - which
 * is why a step's copy can be rewritten without the drawing losing its shape,
 * and why the list carries no wrapper elements it does not use.
 */
function Process() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="process reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="section-head">
          <span>Notre méthode</span>
          <h2>De l’idée à l’exploitation</h2>
        </div>

        <ol className="process-track reveal-stagger">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <li className="process-step" key={step.title}>
                {/* Decorative: the `<ol>` already carries the order, and this is
                    the same numeral set inside the node. */}
                <span className="process-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="icon-cont">
                  <Icon />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Process;
