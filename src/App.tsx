import AliceCarousel from "react-alice-carousel";
import {
  Bs1Square,
  BsClock,
  BsEnvelopeAt,
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsPhone,
  BsQuote,
  BsTelephone,
  BsTwitter,
} from "react-icons/bs";

function App() {
  const items = [
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/31.jpg" alt="" />
            <div className="testimony-title">
              <h6>Kadin Herwitz</h6>
              <p>Fuel Company</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur. Id sed id nulla felis
          porttitor erat est tincidunt. Pulvinar ut fringilla ante viverra non.
          Leo blandit accumsan donec laoreet diam ultrices. Urna quis volutpat
          vitae amet enim sagittis dolor. Id at mattis risus dolor tortor.
          Euismod non quam turpis sit nam sed nulla. Sit.
        </p>
        <div className="stars">stars</div>
      </div>
    </div>,
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/41.jpg" alt="" />
            <div className="testimony-title">
              <h6>Kadin Herwitz</h6>
              <p>Fuel Company</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur. Id sed id nulla felis
          porttitor erat est tincidunt. Pulvinar ut fringilla ante viverra non.
          Leo blandit accumsan donec laoreet diam ultrices. Urna quis volutpat
          vitae amet enim sagittis dolor. Id at mattis risus dolor tortor.
          Euismod non quam turpis sit nam sed nulla. Sit.
        </p>
        <div className="stars">stars</div>
      </div>
    </div>,
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/63.jpg" alt="" />
            <div className="testimony-title">
              <h6>Kadin Herwitz</h6>
              <p>Fuel Company</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur. Id sed id nulla felis
          porttitor erat est tincidunt. Pulvinar ut fringilla ante viverra non.
          Leo blandit accumsan donec laoreet diam ultrices. Urna quis volutpat
          vitae amet enim sagittis dolor. Id at mattis risus dolor tortor.
          Euismod non quam turpis sit nam sed nulla. Sit.
        </p>
        <div className="stars">stars</div>
      </div>
    </div>,
  ];

  return (
    <>
      <header className="header">
        <div className="inner-container">
          <img src="./logo1.png" alt="" />
          <div className="header-info">
            <div className="header-info-item">
              <span>
                <BsEnvelopeAt color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Email</h6>
                <p>contact@nyl-services.com</p>
              </div>
            </div>

            <div className="header-info-item">
              <span>
                <BsTelephone color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Call Us</h6>
                <p>(00) 234 223 877</p>
              </div>
            </div>

            <div className="header-info-item">
              <span>
                <BsClock color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Mon - Sat 9.00 - 17.30</h6>
                <p>Sunday Closed</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="landing">
        <div className="inner-container-nav">
          <nav className="navbar">
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Project</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
            </ul>
            <div className="social-media">
              <span>
                <BsFacebook size={22} color="#fff" />
              </span>
              <span>
                <BsInstagram size={22} color="#fff" />
              </span>
              <span>
                <BsTwitter size={22} color="#fff" />
              </span>
              <span>
                <BsLinkedin size={22} color="#fff" />
              </span>
              <button className="request-quote">Request Quote</button>
            </div>
          </nav>
        </div>
        <div className="inner-container">
          <div className="landing-content">
            <span>Solution Logistique et chaine d'approvisionnement</span>
            <h4>Un acteur majeur du supply chain en R.D. Congo</h4>
            <p>
              Nous mettons a la disposition de nos clients notre expertise et
              offrons une gamme complete de services d'expedition et de
              livraison des materiels et marchandises.
            </p>
            <button>Contact-us</button>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="inner-container">
          <div className="about-title">
            <span>Ce que nous faisons</span>
            <h2>Des solutions creatrices de valeur</h2>
          </div>

          <div className="about-maincontainer">
            <div className="about-container">
              <span>
                <Bs1Square size={64} color="#0f9450" />
              </span>
              <div className="about-details-list">
                <h4>Supply chain global</h4>
                <p>Une approche de bout-en-bout pour une vision globale.</p>
                <ul>
                  <li>Pilotage globale des flux</li>
                  <li>
                    Gestion centralisée des sous-traitants (Lead Logistics/
                    Transport Provider)
                  </li>
                  <li>Démarche d’amélioration continue</li>
                </ul>
              </div>
            </div>

            <div className="about-container">
              <span>
                <Bs1Square size={64} color="#0f9450" />
              </span>
              <div className="about-details-list">
                <h4>Transport multimodal</h4>
                <p>Une gestion optimisés des flux</p>
                <ul>
                  <li>Fret maritime, aérien, ferroviaire, routier</li>
                  <li>Door-to-Door</li>
                  <li>Express</li>
                </ul>
              </div>
            </div>

            <div className="about-container">
              <span>
                <Bs1Square size={64} color="#0f9450" />
              </span>
              <div className="about-details-list">
                <h4>Douane et conformité reglementaire</h4>
                <p>Un atout pour la fluidité de la chaine logistique</p>
                <ul>
                  <li>Opérations douanières</li>
                  <li>Conseil personnalisé et formation</li>
                  <li>Sécurité cargo et sûreté</li>
                </ul>
              </div>
            </div>

            <div className="about-container">
              <span>
                <Bs1Square size={64} color="#0f9450" />
              </span>
              <div className="about-details-list">
                <h4>Projets industriels</h4>
                <p>Des solutions sur mesure pour des projets d’envergure</p>
                <ul>
                  <li>Plans opérationnels et méthodes</li>
                  <li>Equipements spécialisés/Transports Exceptionnels</li>
                  <li>Du début à la fin du projet</li>
                </ul>
              </div>
            </div>

            <div className="about-container">
              <span>
                <Bs1Square size={64} color="#0f9450" />
              </span>
              <div className="about-details-list">
                <h4>Logistique contractuelle</h4>
                <p>
                  Une gestion des stocks à haute valeur ajoutée Stockage et
                  services à valeur ajoutée
                </p>
                <ul>
                  <li>Centres d’approvisionnement et de distribution</li>
                  <li>Distribution locale</li>
                  <li>Logistique des retours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-img"></section>

      <section className="about-single">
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
                  <Bs1Square size={24} color="#fff" />{" "}
                </div>
                <h4>Delivery on time</h4>
              </div>
              <div className="icon-container">
                <div className="iconish">
                  <Bs1Square size={24} color="#fff" />{" "}
                </div>
                <h4>Optimized Travel Cost</h4>
              </div>
            </div>
          </div>
          <div className="single-rightsection">
            <img src="./bg5.jpg" alt="" />
          </div>
          <img className="floating-img" src="./img2.jpg" alt="" />
        </div>
      </section>

      <section className="stats">
        <div className="inner-container">
          <div
            className="stat-details"
            style={{ borderRight: "1px solid #cacaca" }}
          >
            <span>15</span>
            <p>Pays</p>
          </div>

          <div className="stat-details">
            <span>25</span>
            <p>partenaires</p>
          </div>

          <div
            className="stat-details"
            style={{
              borderRight: "1px solid #cacaca",
              borderBottom: "1px solid #cacaca",
            }}
          >
            <span>5</span>
            <p>Agences</p>
          </div>

          <div
            className="stat-details"
            style={{ borderBottom: "1px solid #cacaca" }}
          >
            <span>100</span>
            <p>professionnels</p>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="inner-container">
          <h2>
            Apporter de la valeur à votre chaine <br />
            d’approvisionnement
          </h2>
          <div className="value-section">
            <div className="value-container">
              <img src="./bg4.jpg" alt="" />
              <div className="value-content">
                <h3>Supply chain global</h3>
                <p>Une approche de bout-en-bout pour une vision globale</p>
              </div>
            </div>

            <div className="value-container">
              <img src="./bg4.jpg" alt="" />
              <div className="value-content">
                <h3>Logistique contractuelle</h3>
                <p>Une gestion des stocks à haute valeur ajoutée</p>
              </div>
            </div>

            <div className="value-container">
              <img src="./bg4.jpg" alt="" />
              <div className="value-content">
                <h3>Projets industriels</h3>
                <p>Des solutions sur mesure pour des projets d’envergure</p>
              </div>
            </div>
          </div>
          <button>Voir plus...</button>
        </div>
      </section>

      <section className="background-cover"></section>

      <section className="partners">
        <div className="inner-container">
          <span>Nos partenaires</span>
          <h4>Ils nous font confiance</h4>
          <p>
            Leverage agile frameworks to provide a robust synopsis for strategy
            foster collaborative thinking to further the overall value.
          </p>
          <div className="partner-list">
            <img src="partner1.JPEG" alt="" />
            <img src="partner1.JPG" alt="" />
            <img src="partner1.PNG" alt="" />
            <img src="partner2.JPG" alt="" />
            <img src="partner7.JPG" alt="" />
            <img src="partner3.JPG" alt="" />
            <img src="partner4.JPG" alt="" />
            <img src="partner5.JPG" alt="" />
            <img src="partner6.JPG" alt="" />
            <img src="partner2.PNG" alt="" />
          </div>
        </div>
      </section>

      <section className="testimonies">
        <div className="inner-container">
          <div className="testi-header">
            <div className="testi-title">
              <span>Témoignages</span>
              <h4>Ce que disent nos clients</h4>
            </div>
            <div className="testi-action">
              {/* <button className="alice-carousel__prev-btn">
                <BsArrowLeft color="#ffffff" size={18} />
              </button>
              <button>
                <BsArrowRight color="#ffffff" size={18} />
              </button> */}
            </div>
          </div>
          <div className="testi-monies">
            <AliceCarousel
              mouseTracking
              items={items}
              infinite={true}
              responsive={{
                0: { items: 1 },
                1140: {
                  items: 3,
                  itemsFit: "contain",
                },
              }}
              // disableButtonsControls
              disableDotsControls
            />
          </div>
        </div>
      </section>

      <section className="team">
        <div className="inner-container">
          <div className="team-title">
            <span>L'équipe des experts</span>
            <h4>Rencontrer notre équipe</h4>
          </div>
          <div className="team-container">
            <div className="team-item">
              <img src="./31.jpg" alt="" />
              <div className="team-social-media">
                <BsTwitter size={24} color="#ffffff" />
                <BsFacebook size={24} color="#ffffff" />
                <BsInstagram size={24} color="#ffffff" />
              </div>
              <div className="team-identifier">
                <h6>Jessica Arow</h6>
                <p>Designer</p>
              </div>
            </div>

            <div className="team-item">
              <img src="./41.jpg" alt="" />
              <div className="team-social-media">
                <BsTwitter size={24} color="#ffffff" />
                <BsFacebook size={24} color="#ffffff" />
                <BsInstagram size={24} color="#ffffff" />
              </div>
              <div className="team-identifier">
                <h6>Jessica Arow</h6>
                <p>Designer</p>
              </div>
            </div>

            <div className="team-item">
              <img src="./63.jpg" alt="" />
              <div className="team-social-media">
                <BsTwitter size={24} color="#ffffff" />
                <BsFacebook size={24} color="#ffffff" />
                <BsInstagram size={24} color="#ffffff" />
              </div>
              <div className="team-identifier">
                <h6>Jessica Arow</h6>
                <p>Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="inner-container">
          <div className="contact-left">
            <span>Nos contacts</span>
            <h4>Get in touch with us</h4>
            <p>
              Leverage agile frameworks to provide a robust synopsis for
              strategy foster collaborative thinking to further the overall
              value.
            </p>
            <div className="contact-info">
              <div className="contact-info-section">
                <div className="icon-container">
                  <BsEnvelopeAt size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Email</h6>
                  <p>contact@nyl-services.com</p>
                </div>
              </div>

              <div className="contact-info-section">
                <div className="icon-container">
                  <BsTelephone size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Call Us</h6>
                  <p>(00) 112 354 878</p>
                </div>
              </div>

              <div className="contact-info-section">
                <div className="icon-container">
                  <BsClock size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Mon - Sat 9.00 - 18.00</h6>
                  <p>Sunday Closed</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-right">
            <form>
              <div className="input-row">
                <input type="text" placeholder="Your name*" />
                <input type="text" placeholder="Email*" />
              </div>
              <div className="input-row">
                <input type="text" placeholder="Phone Number*" />
                <input type="text" placeholder="City*" />
              </div>

              <div className="input-area">
                <textarea placeholder="Your message*" />
              </div>

              <button>Send message</button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-img2"></section>

      <section className="footer">
        <div className="inner-container-title">
          <div className="inner-container-wrapper">
            <div className="title-logo">
              <img src="./logo2.png" alt="" />
            </div>
            <div className="title-pages">
              <h6>Pages</h6>
            </div>
            <div className="title-subs">
              <h6>Subscribe</h6>
            </div>
          </div>
        </div>
        <div className="inner-container">
          <div className="inner-container-wrapper">
            <div className="footer-section1">
              <p>
                Lorem ipsum dolor sit amet consectetur. Semper maecenas pretium
                at commodo sem. Luctus quisque urna egestas et viverra varius.
                Arcu facilisis nisl non et.
              </p>
              <div className="footer-items">
                <div className="footer-item-wrapper">
                  <div className="footer-item-icon">
                    <BsEnvelopeAt size={24} />
                  </div>
                  <div className="footer-item-content">
                    <h6>Email</h6>
                    <p>contact@nyl-services.com</p>
                  </div>
                </div>

                <div className="footer-item-wrapper">
                  <div className="footer-item-icon">
                    <BsTelephone size={24} />
                  </div>
                  <div className="footer-item-content">
                    <h6>Call Us</h6>
                    <p>(+243) 999 000 000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-section2">
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Our team</a>
                </li>
                <li>
                  <a href="#">Our Project</a>
                </li>
                <li>
                  <a href="#">Pricing</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer-section3">
              <input type="text" placeholder="Email here*" />
              <div className="actions-media">
                <button>Send now</button>
                <ul>
                  <li>
                    <a href="#">
                      <BsLinkedin size={24} />
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <BsTwitter size={24} />
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <BsFacebook size={24} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright">
          <p>
            Copyright &#169; {new Date().getFullYear()} Tout droits reservés |
            Designed by D-CCB
          </p>
        </div>
      </section>
    </>
  );
}

export default App;
