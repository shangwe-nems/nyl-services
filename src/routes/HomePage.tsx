import AboutSingle from "../sections/AboutSingle";
import Catalogue from "../sections/Catalogue";
import Contact from "../sections/Contact";
import CtaBand from "../sections/CtaBand";
import HeroServices from "../sections/HeroServices";
import Mantra from "../sections/Mantra";
import Partners from "../sections/Partners";
import Process from "../sections/Process";
import Projects from "../sections/Projects";
import Services from "../sections/Services";
import Stats from "../sections/Stats";
import Team from "../sections/Team";
import Testimonies from "../sections/Testimonies";
import Values from "../sections/Values";

/**
 * The whole site, in scroll order.
 *
 * Every block is a section of this one document, which is what makes the
 * navigation work as anchors rather than routes. The order is also the reading
 * order of the argument: what we promise, what we do, who we are, what we have
 * delivered, the equipment we build, how we deliver it, with whom, and how to
 * reach us.
 *
 * The bare bands that used to separate the sections (`bg-img`, `bg-img2`,
 * `background-cover`) are gone: each full-bleed surface is now owned by the
 * section it belongs to, so a band can no longer drift away from its content.
 */
function HomePage() {
  return (
    <>
      <HeroServices />
      <Mantra />
      <Services />
      <AboutSingle />
      <Stats />
      <Values />
      <Projects />
      <Catalogue />
      <Process />
      <Partners />
      <Testimonies />
      <Team />
      <CtaBand />
      <Contact />
    </>
  );
}

export default HomePage;
