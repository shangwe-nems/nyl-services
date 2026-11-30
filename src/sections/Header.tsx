import { Link } from "react-router";
import { BsClock, BsEnvelopeAt, BsList, BsTelephone, BsX } from "react-icons/bs";
import { CONTACT_INFO, SITE_NAME } from "../content/site";

interface HeaderProps {
  isNavExpanded: boolean;
  onToggleNav: () => void;
}

/**
 * Masthead: logo, the three contact shortcuts and - below 1140px, where the
 * navigation bar is hidden - the button that opens the mobile drawer. While
 * the drawer is open the button shows a close mark instead, and still takes
 * the visitor back to the collapsed state.
 *
 * The header and the footer show the *first* email and phone only; the full
 * list, including the office address, is published in the contact section.
 */
function Header({ isNavExpanded, onToggleNav }: HeaderProps) {
  return (
    <header className="header">
      <div className="inner-container">
        <Link to="/" aria-label={SITE_NAME}>
          <img src="/logo1.png" alt={SITE_NAME} />
        </Link>
        <button
          type="button"
          className={isNavExpanded ? "hamburger active" : "hamburger"}
          onClick={onToggleNav}
          aria-expanded={isNavExpanded}
          aria-label={isNavExpanded ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {isNavExpanded ? <BsX size={28} /> : <BsList size={28} />}
        </button>
        <div className="header-info">
          <div className="header-info-item">
            <span>
              <BsEnvelopeAt size={22.3} />
            </span>
            <div className="header-info-item-content">
              <h6>Email</h6>
              <p>{CONTACT_INFO.emails[0]}</p>
            </div>
          </div>

          <div className="header-info-item">
            <span>
              <BsTelephone size={22.3} />
            </span>
            <div className="header-info-item-content">
              <h6>Appelez-nous</h6>
              <p>{CONTACT_INFO.phones[0]}</p>
            </div>
          </div>

          <div className="header-info-item">
            <span>
              <BsClock size={22.3} />
            </span>
            <div className="header-info-item-content">
              <h6>{CONTACT_INFO.openingHours}</h6>
              <p>{CONTACT_INFO.closedDay}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
