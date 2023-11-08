import {
  Button,
  Checkbox,
  Divider,
  Grid,
  Modal,
  Rating,
  Select,
  TextInput,
  Textarea,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import {
  BsClock,
  BsEnvelopeAt,
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsList,
  BsQuote,
  BsTelephone,
  BsTwitter,
} from "react-icons/bs";
import {
  GiBackwardTime,
  GiCargoCrane,
  GiCommercialAirplane,
  GiCrossedChains,
  GiHandTruck,
  GiMicroscope,
  GiReceiveMoney,
  GiSpikedFence,
} from "react-icons/gi";
import { toast } from "react-toastify";
import { useIsVisible } from "./hooks/useIsVisible";

function App() {
  const theme = useMantineTheme();
  const [opened, { open, close }] = useDisclosure(false);
  const [stickyClass, setStickyClass] = useState("");
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  const refHome = useRef<null | HTMLDivElement>(null);
  const refLanding = useRef<null | HTMLDivElement>(null);
  const refServices = useRef<null | HTMLDivElement>(null);
  const refBgImg = useRef<null | HTMLDivElement>(null);
  const refAbtSingle = useRef<null | HTMLDivElement>(null);
  const refStats = useRef<null | HTMLDivElement>(null);
  const refValues = useRef<null | HTMLDivElement>(null);
  const refPartners = useRef<null | HTMLDivElement>(null);
  const refTestimonies = useRef<null | HTMLDivElement>(null);
  const refTeam = useRef<null | HTMLDivElement>(null);
  const refContacts = useRef<null | HTMLDivElement>(null);
  const refBgImg2 = useRef<null | HTMLDivElement>(null);
  const refFooter = useRef<null | HTMLDivElement>(null);

  const isHomeVisible = useIsVisible(refHome);
  const isServicesVisible = useIsVisible(refServices);
  const isBgImgVisible = useIsVisible(refBgImg);
  const isAbtSingleVisible = useIsVisible(refAbtSingle);
  const isStatsVisible = useIsVisible(refStats);
  const isPartnersVisible = useIsVisible(refPartners);
  const isTeamVisible = useIsVisible(refTeam);
  const isContactsVisible = useIsVisible(refContacts);
  const isFooterVisible = useIsVisible(refFooter);

  const handleClickHome = () => {
    refHome.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const handleClickServices = () => {
    refServices.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const handleClickPArtners = () => {
    refPartners.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const handleClickTeam = () => {
    refTeam.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const handleClickContacts = () => {
    refContacts.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const items = [
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/test1.jpg" alt="" />
            <div className="testimony-title">
              <h6>Prof Ir Bienvenue</h6>
              <p>PICAGL Projet</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Nous avons reçu des machines de transformation agricole de bonne
          qualité et dans un délai réduit grâce à NYL SERVICES
        </p>
        <div className="stars">
          <Rating value={5} size="lg" readOnly />
        </div>
      </div>
    </div>,
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/test2.jpg" alt="" />
            <div className="testimony-title">
              <h6>Michael Mulumba</h6>
              <p>Fonds Social</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Nos équipements médicaux nous sont bien parvenus et ont été bien
          installés. Merci NYL SERVICES.
        </p>
        <div className="stars">
          <Rating value={5} size="lg" readOnly />
        </div>
      </div>
    </div>,
    <div className="testimony">
      <div className="testimony-main-container">
        <div className="testimony-header">
          <div className="testimony-header-content">
            <img src="/test3.jpg" alt="" />
            <div className="testimony-title">
              <h6>Olivier RUKENGWA</h6>
              <p>CEO de Oliver Soft</p>
            </div>
          </div>
          <span>
            <BsQuote color="#ffffff" size={32} />
          </span>
        </div>
        <p>
          Je n’y croyais pas encore jusqu’à ce que je sois servi en fourniture
          par Nyl services au moment où je le voulais.
        </p>
        <div className="stars">
          <Rating value={5} size="lg" readOnly />
        </div>
      </div>
    </div>,
  ];

  useEffect(() => {
    window.addEventListener("scroll", stickNavbar);
    return () => window.removeEventListener("scroll", stickNavbar);
  }, []);

  const stickNavbar = () => {
    if (window !== undefined) {
      const windowHeight = window.scrollY;
      // window height changed for the demo
      windowHeight > 132 ? setStickyClass("sticky-nav") : setStickyClass("");
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const values = {
      full_name: e.target.full_name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
      message: e.target.message.value,
    };

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    };

    fetch(
      "https://email-api-mjum.onrender.com/email/contact",
      requestOptions
    ).then((response) => {
      console.log("Res: ", response);
      if (response.status === 201) {
        toast("Votre message a été envoyé avec succés");
      }
    });
    e.target.reset();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmitQuote = async (e: any) => {
    e.preventDefault();

    const values = {
      full_name: e.target.full_name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
      message: e.target.message.value,
      evaluation: e.target.evaluation.checked,
      installation: e.target.installation.checked,
      maintenance: e.target.maintenance.checked,
      livraison: e.target.livraison.checked,
      autre: e.target.autre.checked,
      urgency: e.target.urgency.value,
    };

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    };

    fetch(
      "https://email-api-mjum.onrender.com/email/quote",
      requestOptions
    ).then((response) => {
      if (response.status === 201) {
        toast("Votre requete a été envoyé avec succés");

        close();
      }
    });
    e.target.reset();
  };

  return (
    <>
      <header className="header" ref={refHome}>
        <div
          className={
            isNavExpanded ? "inner-container expanded" : "inner-container"
          }
        >
          <img src="./logo1.png" alt="" />
          <button
            className="hamburger"
            onClick={() => {
              setIsNavExpanded(!isNavExpanded);
            }}
          >
            <BsList size={28} />
          </button>
          <div className="header-info">
            <div className="header-info-item">
              <span>
                <BsEnvelopeAt color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Email</h6>
                <p>contact@nylservices.com</p>
              </div>
            </div>

            <div className="header-info-item">
              <span>
                <BsTelephone color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Appelez-nous</h6>
                <p>(+243) 994 653 363</p>
              </div>
            </div>

            <div className="header-info-item">
              <span>
                <BsClock color="#ffffff" size={22.3} />
              </span>
              <div className="header-info-item-content">
                <h6>Lun - Sam 9.00 - 17.30</h6>
                <p>Dim Fermé</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="landing" ref={refLanding}>
        <div className={`inner-container-nav ${stickyClass}`}>
          <nav className={isNavExpanded ? "navbar expanded" : "navbar"}>
            <ul>
              <li>
                <a
                  className={isHomeVisible ? "active" : ""}
                  onClick={() => handleClickHome()}
                >
                  Acceuil
                </a>
              </li>
              <li>
                <a
                  className={
                    isServicesVisible ||
                    isBgImgVisible ||
                    isAbtSingleVisible ||
                    isStatsVisible
                      ? "active"
                      : ""
                  }
                  onClick={() => handleClickServices()}
                >
                  Nos services
                </a>
              </li>
              <li>
                <a
                  className={isPartnersVisible ? "active" : ""}
                  onClick={() => handleClickPArtners()}
                >
                  Nos partenaires
                </a>
              </li>
              <li>
                <a
                  className={isTeamVisible ? "active" : ""}
                  onClick={() => handleClickTeam()}
                >
                  Notre équipe
                </a>
              </li>
              <li>
                <a
                  className={
                    isContactsVisible || isFooterVisible ? "active" : ""
                  }
                  onClick={() => handleClickContacts()}
                >
                  Contacts
                </a>
              </li>
            </ul>
            <div className="social-media">
              <span>
                <a
                  href="https://instagram.com/nylservices?igshid=NGExMmI2YTkyZg=="
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsInstagram size={22} color="#fff" />
                </a>
              </span>
              <span>
                <a
                  href="https://twitter.com/NylSarl?t=igCK6RC8FrN9ofBJ4dBtSQ&s=08"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsTwitter size={22} color="#fff" />
                </a>
              </span>
              <span>
                <a
                  href="https://www.linkedin.com/company/nylservices/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsLinkedin size={22} color="#fff" />
                </a>
              </span>
              <button className="request-quote" onClick={open}>
                Démander Dévis
              </button>
            </div>
          </nav>
        </div>
        <div className="inner-container">
          <div className="landing-content">
            <span>Solution Logistique et chaine d'approvisionnement</span>
            <h4>Un acteur majeur du supply chain en R.D. Congo</h4>
            <p>
              Nous mettons à la disposition de nos clients notre expertise et
              offrons une gamme complète de services d'expédition et de
              livraison des matériels et marchandises.
            </p>
            <a
              href="https://drive.google.com/file/d/1caYj3ewufLasgQJ6xdisszWAK-d62LNW/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explorer
            </a>
          </div>
        </div>
      </section>

      <section className="about" ref={refServices}>
        <div className="inner-container">
          <div className="about-title">
            <span>Ce que nous faisons</span>
            <h2>Des solutions créatrices de valeur</h2>
          </div>

          <div className="about-maincontainer">
            <div className="about-container">
              <div className="icon-cont">
                <GiCrossedChains />
              </div>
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
              <div className="icon-cont">
                <GiCommercialAirplane />
              </div>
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
              <div className="icon-cont">
                <GiSpikedFence />
              </div>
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
              <div className="icon-cont">
                <GiCargoCrane />
              </div>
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
              <div className="icon-cont">
                <GiHandTruck />
              </div>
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

            <div className="about-container">
              <div className="icon-cont">
                <GiMicroscope />
              </div>
              <div className="about-details-list">
                <h4>Laboratoire Industriel</h4>
                <p>
                  Des mesures et des analyses de conformité sur la qualité avec
                  des solutions rapides et adaptées.
                </p>
                <ul>
                  <li>
                    Conception, Fabrication et réparation des machines sur
                    mesures
                  </li>
                  <li>Entretien et Maintenance industriel</li>
                  <li>Formation et renforcement des capacités</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-img" ref={refBgImg}></section>

      <section className="about-single" ref={refAbtSingle}>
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

      <section className="stats" ref={refStats}>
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
            <p>Partenaires</p>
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
            <p>Professionnels</p>
          </div>
        </div>
      </section>

      <section className="values" ref={refValues}>
        <div className="inner-container">
          <h2>
            Apportez de la valeur à votre chaine <br />
            d’approvisionnement
          </h2>
          <div className="value-section">
            <div className="value-container">
              <img src="./supplychain.png" alt="" />
              <div className="value-content">
                <h3>Supply chain global</h3>
                <p>Une approche de bout-en-bout pour une vision globale</p>
              </div>
            </div>

            <div className="value-container">
              <img src="./warehouse.jpg" alt="" />
              <div className="value-content">
                <h3>Logistique contractuelle</h3>
                <p>Une gestion des stocks à haute valeur ajoutée</p>
              </div>
            </div>

            <div className="value-container">
              <img src="./industrial.jpg" alt="" />
              <div className="value-content">
                <h3>Projets industriels</h3>
                <p>Des solutions sur mesure pour des projets d’envergure</p>
              </div>
            </div>
          </div>
          {/* <button>Voir plus...</button> */}
        </div>
      </section>

      <section className="background-cover"></section>

      <section className="partners" ref={refPartners}>
        <div className="inner-container">
          <span>Nos parténaires</span>
          <h4>Ils nous ont fait confiance</h4>
          <p>
            A cause de nos solutions à la hauteur de leurs attentes, nous avons
            gagné une place de choix dans leur coeurs.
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

      <section className="testimonies" ref={refTestimonies}>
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

      <section className="team" ref={refTeam}>
        <div className="inner-container">
          <div className="team-title">
            <span>L'équipe des experts</span>
            <h4>Rencontrer notre équipe</h4>
          </div>
          <div className="team-container">
{/*             <div className="team-item">
              <img src="./boss.jpg" alt="" />
              <div className="team-social-media">
                <a
                  href="https://twitter.com/nyembwecedric/status/1460531950645649409?s=12&t=xH_P-ZXzWOtZPazaeO1dxg "
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsTwitter size={24} color="#ffffff" />
                </a>
                {/* {/* <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsFacebook size={24} color="#ffffff" />
                </a> */}
                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsInstagram size={24} color="#ffffff" />
                </a>
              </div>
              <div className="team-identifier">
                <h6>Cedric NYEMBWE</h6>
                <p>Fondateur</p>
              </div>
            </div> */}

            <div className="team-item">
              <img src="./team2.jpg" alt="" />
              <div className="team-social-media">
                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsTwitter size={24} color="#ffffff" />
                </a>
                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsFacebook size={24} color="#ffffff" />
                </a>
                {/* <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsInstagram size={24} color="#ffffff" />
                </a> */}
              </div>
              <div className="team-identifier">
                <h6>Sarah KUBANGU</h6>
                <p>CEO & Co-fondateur</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" ref={refContacts}>
        <div className="inner-container">
          <div className="contact-left">
            <span>Nos contacts</span>
            <h4>Contactez-nous</h4>
            <p>
              Nous sommes disposé à vous écouter, il vous suffit de nous
              contacter par les moyens ci-dessous ou passer dans nos locaux.
            </p>
            <div className="contact-info">
              <div className="contact-info-section">
                <div className="icon-container">
                  <BsEnvelopeAt size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Email</h6>
                  <p>contact@nylservices.com</p>
                </div>
              </div>

              <div className="contact-info-section">
                <div className="icon-container">
                  <BsTelephone size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Appelez-nous</h6>
                  <p>(+243) 994 653 363</p>
                </div>
              </div>

              <div className="contact-info-section">
                <div className="icon-container">
                  <BsClock size={24} />
                </div>
                <div className="contact-info-data">
                  <h6>Lun - Sam 9.00 - 17.30</h6>
                  <p>Dim Fermé</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-right">
            <form onSubmit={handleSubmit}>
              <div className="input-row">
                <input
                  type="text"
                  placeholder="Votre nom*"
                  name="full_name"
                  required
                />
                <input type="text" placeholder="Email*" name="email" required />
              </div>
              <div className="input-row">
                <input
                  type="text"
                  placeholder="Numéro de téléphone*"
                  name="phone"
                  required
                />
                <input type="text" placeholder="Ville*" name="city" />
              </div>

              <div className="input-area">
                <textarea
                  placeholder="Votre message*"
                  name="message"
                  required
                />
              </div>

              <button type="submit">Envoyer message</button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-img2" ref={refBgImg2}></section>

      <section className="footer" ref={refFooter}>
        <div className="inner-container-title">
          <div className="inner-container-wrapper">
            <div className="title-logo">
              <img src="./logo2.png" alt="" />
            </div>
            <div className="title-pages">
              <h6>Menu</h6>
            </div>
            <div className="title-subs">
              <h6>Médias sociaux</h6>
            </div>
          </div>
        </div>
        <div className="inner-container">
          <div className="inner-container-wrapper">
            <div className="footer-section1">
              <p>
                Nous mettons à la disposition de nos clients notre expertise et
                offrons une gamme complète de services d'expédition et de
                livraison des materiels et marchandises.
              </p>
              <div className="footer-items">
                <div className="footer-item-wrapper">
                  <div className="footer-item-icon">
                    <BsEnvelopeAt size={24} />
                  </div>
                  <div className="footer-item-content">
                    <h6>Email</h6>
                    <p>contact@nylservices.com</p>
                  </div>
                </div>

                <div className="footer-item-wrapper">
                  <div className="footer-item-icon">
                    <BsTelephone size={24} />
                  </div>
                  <div className="footer-item-content">
                    <h6>Appelez-nous</h6>
                    <p>(+243) 994 653 363</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-section2">
              <ul>
                <li>
                  <a onClick={() => handleClickHome()}>Acceuil</a>
                </li>
                <li>
                  <a onClick={() => handleClickServices()}>Nos services</a>
                </li>
                <li>
                  <a onClick={() => handleClickPArtners()}>Nos partenaires</a>
                </li>
                <li>
                  <a onClick={() => handleClickTeam()}>Notre équipe</a>
                </li>
                <li>
                  <a onClick={() => handleClickContacts()}>Contacts</a>
                </li>
              </ul>
            </div>

            <div className="footer-section3">
              {/* <input type="text" placeholder="Email here*" /> */}
              <div className="actions-media">
                {/* <button>Send now</button> */}
                <ul>
                  <li>
                    <a
                      href="https://www.linkedin.com/company/nylservices/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BsLinkedin size={24} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/NylSarl?t=igCK6RC8FrN9ofBJ4dBtSQ&s=08"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BsTwitter size={24} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/nylservices?igshid=NGExMmI2YTkyZg=="
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BsInstagram size={24} />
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

      <Modal
        opened={opened}
        onClose={close}
        radius="xs"
        padding="md"
        size="lg"
        bg={theme.colors.dark["2"]}
        withOverlay
        withCloseButton={false}
      >
        {/* <FormLayout title="Nouvelle école"> */}
        {/* <CreateSchool /> */}
        {/* </FormLayout> */}
        <div className="quote-form">
          <div className="quote-form">
            <form onSubmit={handleSubmitQuote}>
              <Grid className="input-check">
                <Grid.Col span={12}>
                  <h4>Formulaire de demande de dévis</h4>
                  <p>
                    Demandez un devis pour obtenir une tarification
                    personnalisée. Veuillez prendre un moment pour remplir le
                    formulaire.
                  </p>
                  <Divider />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Checkbox label="Evaluation" name="evaluation" />
                  <Checkbox label="Installation" name="installation" />
                  <Checkbox label="Maintenance" name="maintenance" />
                  <Checkbox label="Livraison" name="livraison" />
                  <Checkbox label="Autre" name="autre" />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Textarea
                    label="Veuillez nous fournir toute information que vous jugez importante"
                    name="message"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Select
                    data={["Critique", "Majeur", "Moyen", "Mineur"]}
                    label="Veuillez indiquer l'urgence de votre demande"
                    name="urgency"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    type="text"
                    placeholder="Votre nom complet*"
                    name="full_name"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    type="text"
                    placeholder="Ville*"
                    name="city"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    type="text"
                    placeholder="Numéro de téléphone*"
                    name="phone"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    type="text"
                    placeholder="Adresse email"
                    name="email"
                    required
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Button type="submit">Envoyer message</Button>
                </Grid.Col>
              </Grid>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default App;
