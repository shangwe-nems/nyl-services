import { VALUES, VALUES_HEADING } from "../content/values";
import { useReveal } from "../hooks/useReveal";

/**
 * The four principles, two to a line: the figure in the entry's margin, the
 * icon set beside it, the title on their shared baseline, and the definition
 * hanging in the title's own column.
 *
 * A specimen sheet rather than a run of chapters - the entries pair up so the
 * section costs two rows of type instead of four, and the ordinals are what
 * keeps the reading order unambiguous once the entries are no longer stacked:
 * 01 and 02 on the first row, 03 and 04 on the second.
 *
 * Icon-led rather than eyebrow-led, because the three *offers* already have
 * their own section: what used to be three offer cards here is now the value
 * list from `content/values.ts`. The ordinals are derived from the array
 * position rather than stored, so reordering that list renumbers this page -
 * the same contract the services sheet uses.
 */
function Values() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="values reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="section-head">
          <span>Nos valeurs</span>
          <h2>{VALUES_HEADING}</h2>
        </div>
        <div className="value-section reveal-stagger">
          {VALUES.map((value, index) => {
            const Icon = value.icon;

            return (
              <div className="value-container" key={value.title}>
                {/* Decorative: the figure is the entry's place in the sheet,
                    and the DOM order already carries the reading order, so
                    nothing is lost by keeping it out of the accessibility
                    tree. */}
                <span className="value-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="icon-cont">
                  <Icon />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Values;
