import { BRAND_TAGLINE } from "../content/company";
import { EXPERTISES } from "../content/expertises";

/**
 * What the band carries, in order: the mantra first, so it reads as the
 * signature, then the three pillars it announces.
 */
const PHRASES: string[] = [
  BRAND_TAGLINE,
  ...EXPERTISES.map((expertise) => expertise.title),
];

/**
 * The marquee between the hero and the service list.
 *
 * The track holds the same group twice and the stylesheet translates it by
 * exactly -50%, so the second pass lands where the first one started and the
 * loop is seamless without a line of JavaScript.
 *
 * The band is decorative: every phrase it repeats is published as a real
 * heading elsewhere on the page, so it is hidden from assistive technology
 * instead of being announced a second time.
 */
function Mantra() {
  return (
    <div className="mantra" aria-hidden="true">
      <div className="mantra-track">
        {[0, 1].map((pass) => (
          <div className="mantra-group" key={pass}>
            {PHRASES.map((phrase) => (
              <span key={phrase}>{phrase}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Mantra;
