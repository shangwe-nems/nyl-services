import type { RefObject } from "react";
import { STATS } from "../data/site";

interface StatsProps {
  domRef: RefObject<HTMLDivElement>;
}

function Stats({ domRef }: StatsProps) {
  return (
    <section className="stats" ref={domRef}>
      <div className="inner-container">
        {STATS.map((stat) => {
          const className = [
            "stat-details",
            ...stat.borders.map((border) => `stat-details--border-${border}`),
          ].join(" ");
          return (
            <div className={className} key={stat.label}>
              <span>{stat.value}</span>
              <p>{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Stats;
