import type { RefObject } from "react";
import { SERVICES } from "../data/site";

interface ServicesProps {
  domRef: RefObject<HTMLDivElement>;
}

function Services({ domRef }: ServicesProps) {
  return (
    <section className="about" ref={domRef}>
      <div className="inner-container">
        <div className="about-title">
          <span>Ce que nous faisons</span>
          <h2>Des solutions créatrices de valeur</h2>
        </div>

        <div className="about-maincontainer">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div className="about-container" key={service.title}>
                <div className="icon-cont">
                  <Icon />
                </div>
                <div className="about-details-list">
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                  <ul>
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
