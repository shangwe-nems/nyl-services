import Navbar from "./Navbar";
import type { NavHandlers, VisibleSections } from "../types";

interface LandingProps {
  stickyClassName: string;
  isNavExpanded: boolean;
  visible: VisibleSections;
  handlers: NavHandlers;
  onOpenQuote: () => void;
}

function Landing({
  stickyClassName,
  isNavExpanded,
  visible,
  handlers,
  onOpenQuote,
}: LandingProps) {
  return (
    <section className="landing">
      <Navbar
        stickyClassName={stickyClassName}
        isNavExpanded={isNavExpanded}
        visible={visible}
        handlers={handlers}
        onOpenQuote={onOpenQuote}
      />
      <div className="inner-container">
        <div className="landing-content">
          <span>Solution Logistique et chaine d'approvisionnement</span>
          <h4>Un acteur majeur du supply chain en R.D. Congo</h4>
          <p>
            Nous mettons à la disposition de nos clients notre expertise et
            offrons une gamme complète de services d'expédition et de livraison
            des matériels et marchandises.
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
  );
}

export default Landing;
