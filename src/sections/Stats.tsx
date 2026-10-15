import type { Stat } from "../content/stats";
import { STATS } from "../content/stats";
import { useCountUp } from "../hooks/useCountUp";
import { useReveal } from "../hooks/useReveal";

interface StatItemProps {
  stat: Stat;
  /** Flips to true when the section is revealed, which starts the count-up. */
  running: boolean;
}

/**
 * One figure. The count-up writes into the node instead of going through state,
 * so the markup always carries the real number - see `useCountUp`.
 */
function StatItem({ stat, running }: StatItemProps) {
  const valueRef = useCountUp(Number.parseInt(stat.value, 10), running);
  const className = [
    "stat-details",
    ...stat.borders.map((border) => `stat-details--border-${border}`),
  ].join(" ");

  return (
    <div className={className}>
      <span ref={valueRef}>{stat.value}</span>
      <p>{stat.label}</p>
    </div>
  );
}

/**
 * The four key figures, on the full-bleed brand band.
 *
 * The band is the one dark surface on the page: the figures are the loudest
 * type on the site and sit on the navy-to-green gradient, which is why the
 * section carries a heading of its own - it is a place, not a spacer.
 *
 * `stats-head` is layered on the shared `section-head`: it keeps that pair's
 * type and spacing and only inverts the colours, which is why the band's
 * heading rules in global.scss override two properties, not ten.
 */
function Stats() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="stats reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container">
        <div className="section-head stats-head reveal-stagger">
          <span>Notre empreinte</span>
          <h2>NYL SERVICES en chiffres</h2>
        </div>

        <div className="stats-grid reveal-stagger">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} running={revealed} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
