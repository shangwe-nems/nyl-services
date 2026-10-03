import type { RefObject } from "react";
import { GiBackwardTime, GiReceiveMoney } from "react-icons/gi";

interface AboutSingleProps {
  domRef: RefObject<HTMLDivElement>;
}

function AboutSingle({ domRef }: AboutSingleProps) {
  return (
    <section className="about-single" ref={domRef}>
      <div className="inner-container">
        <div className="single-leftsection">
          <span>Pourquoi travailler avec nous ?</span>
          <h2>La force d’un vaste réseau</h2>
          <p>
            NYL Services dispose d’un vaste réseau en Afrique et dans le monde
            et poursuit le déploiement de ses structures opérationnelles.
          </p>
          <p>
            Nos plateformes de consolidations aériennes et maritimes sur les
            grands hubs intercontinentaux, assurent une gestion optimisée des
            flux de bout-en-bout.
          </p>

          <div className="left-icons">
            <div className="icon-container">
              <div className="iconish">
                <GiBackwardTime size={24} color="#fff" />{" "}
              </div>
              <h4>Livraison dans les délais</h4>
            </div>
            <div className="icon-container">
              <div className="iconish">
                <GiReceiveMoney size={24} color="#fff" />{" "}
              </div>
              <h4>Dépenses réduites</h4>
            </div>
          </div>
        </div>
        <div className="single-rightsection">
          <img src="./photo2.jpg" alt="" />
        </div>
        <img className="floating-img" src="./bg4.jpg" alt="" />
      </div>
    </section>
  );
}

export default AboutSingle;
