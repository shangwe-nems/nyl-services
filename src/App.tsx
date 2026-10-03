import { useDisclosure } from "@mantine/hooks";
import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { API_ENDPOINTS } from "./data/site";
import { useIsVisible } from "./hooks/useIsVisible";
import AboutSingle from "./sections/AboutSingle";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Header from "./sections/Header";
import Landing from "./sections/Landing";
import Partners from "./sections/Partners";
import QuoteModal from "./sections/QuoteModal";
import Services from "./sections/Services";
import Stats from "./sections/Stats";
import Team from "./sections/Team";
import Testimonies from "./sections/Testimonies";
import Values from "./sections/Values";
import type { FormSubmitHandler, NavHandlers, VisibleSections } from "./types";

function postJson(url: string, body: unknown) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/** Reads the fields shared by the contact and quote forms. */
function readSharedFormValues(form: HTMLFormElement) {
  const data = new FormData(form);
  return {
    full_name: data.get("full_name"),
    email: data.get("email"),
    phone: data.get("phone"),
    city: data.get("city"),
    message: data.get("message"),
  };
}

function App() {
  const [opened, { open, close }] = useDisclosure(false);
  const [stickyClass, setStickyClass] = useState("");
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  const refHome = useRef<null | HTMLDivElement>(null);
  const refServices = useRef<null | HTMLDivElement>(null);
  const refBgImg = useRef<null | HTMLDivElement>(null);
  const refAbtSingle = useRef<null | HTMLDivElement>(null);
  const refStats = useRef<null | HTMLDivElement>(null);
  const refPartners = useRef<null | HTMLDivElement>(null);
  const refTeam = useRef<null | HTMLDivElement>(null);
  const refContacts = useRef<null | HTMLDivElement>(null);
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

  useEffect(() => {
    window.addEventListener("scroll", stickNavbar);
    return () => window.removeEventListener("scroll", stickNavbar);
  }, []);

  const stickNavbar = () => {
    const windowHeight = window.scrollY;
    // window height changed for the demo
    windowHeight > 132 ? setStickyClass("sticky-nav") : setStickyClass("");
  };

  const scrollToSection = (ref: RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setIsNavExpanded(false);
  };

  const handlers: NavHandlers = {
    home: () => scrollToSection(refHome),
    services: () => scrollToSection(refServices),
    partners: () => scrollToSection(refPartners),
    team: () => scrollToSection(refTeam),
    contacts: () => scrollToSection(refContacts),
  };

  const visible: VisibleSections = {
    home: isHomeVisible,
    services: isServicesVisible,
    bgImg: isBgImgVisible,
    abtSingle: isAbtSingleVisible,
    stats: isStatsVisible,
    partners: isPartnersVisible,
    team: isTeamVisible,
    contacts: isContactsVisible,
    footer: isFooterVisible,
  };

  const handleSubmit: FormSubmitHandler = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    postJson(API_ENDPOINTS.contact, readSharedFormValues(form)).then(
      (response) => {
        if (response.status === 201) {
          toast("Votre message a été envoyé avec succés");
        }
      }
    );
    form.reset();
  };

  const handleSubmitQuote: FormSubmitHandler = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const values = {
      ...readSharedFormValues(form),
      evaluation: data.has("evaluation"),
      installation: data.has("installation"),
      maintenance: data.has("maintenance"),
      livraison: data.has("livraison"),
      autre: data.has("autre"),
      urgency: data.get("urgency"),
    };

    postJson(API_ENDPOINTS.quote, values).then((response) => {
      if (response.status === 201) {
        toast("Votre requete a été envoyé avec succés");

        close();
      }
    });
    form.reset();
  };

  return (
    <>
      <Header
        domRef={refHome}
        isNavExpanded={isNavExpanded}
        onToggleNav={() => setIsNavExpanded(!isNavExpanded)}
      />
      <Landing
        stickyClassName={stickyClass}
        isNavExpanded={isNavExpanded}
        visible={visible}
        handlers={handlers}
        onOpenQuote={open}
      />

      <Services domRef={refServices} />

      <section className="bg-img" ref={refBgImg}></section>

      <AboutSingle domRef={refAbtSingle} />
      <Stats domRef={refStats} />
      <Values />

      <section className="background-cover"></section>

      <Partners domRef={refPartners} />
      <Testimonies />
      <Team domRef={refTeam} />
      <Contact domRef={refContacts} onSubmit={handleSubmit} />

      <section className="bg-img2"></section>

      <Footer domRef={refFooter} handlers={handlers} />

      <QuoteModal
        opened={opened}
        onClose={close}
        onSubmit={handleSubmitQuote}
      />
    </>
  );
}

export default App;
