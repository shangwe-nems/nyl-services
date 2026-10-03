import type { RefObject } from "react";
import { BsClock, BsEnvelopeAt, BsList, BsTelephone } from "react-icons/bs";
import { CONTACT_INFO } from "../data/site";

interface HeaderProps {
  domRef: RefObject<HTMLDivElement>;
  isNavExpanded: boolean;
  onToggleNav: () => void;
}

function Header({ domRef, isNavExpanded, onToggleNav }: HeaderProps) {
  return (
    <header className="header" ref={domRef}>
      <div
        className={
          isNavExpanded ? "inner-container expanded" : "inner-container"
        }
      >
        <img src="./logo1.png" alt="" />
        <button className="hamburger" onClick={onToggleNav}>
          <BsList size={28} />
        </button>
        <div className="header-info">
          <div className="header-info-item">
            <span>
              <BsEnvelopeAt color="#ffffff" size={22.3} />
            </span>
            <div className="header-info-item-content">
              <h6>Email</h6>
              <p>{CONTACT_INFO.email}</p>
            </div>
          </div>

          <div className="header-info-item">
            <span>
              <BsTelephone color="#ffffff" size={22.3} />
            </span>
            <div className="header-info-item-content">
              <h6>Appelez-nous</h6>
              <p>{CONTACT_INFO.phone}</p>
            </div>
          </div>

          <div className="header-info-item">
            <span>
              <BsClock color="#ffffff" size={22.3} />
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
