import { NAV_ITEMS, SOCIAL_LINKS } from "../data/site";
import type { NavHandlers, NavTarget, VisibleSections } from "../types";

interface NavbarProps {
  stickyClassName: string;
  isNavExpanded: boolean;
  visible: VisibleSections;
  handlers: NavHandlers;
  onOpenQuote: () => void;
}

function isSectionActive(
  target: NavTarget,
  visible: VisibleSections
): boolean {
  switch (target) {
    case "home":
      return visible.home;
    case "services":
      return (
        visible.services || visible.bgImg || visible.abtSingle || visible.stats
      );
    case "partners":
      return visible.partners;
    case "team":
      return visible.team;
    case "contacts":
      return visible.contacts || visible.footer;
  }
}

function Navbar({
  stickyClassName,
  isNavExpanded,
  visible,
  handlers,
  onOpenQuote,
}: NavbarProps) {
  return (
    <div className={`inner-container-nav ${stickyClassName}`}>
      <nav className={isNavExpanded ? "navbar expanded" : "navbar"}>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.target}>
              <a
                className={isSectionActive(item.target, visible) ? "active" : ""}
                onClick={() => handlers[item.target]()}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="social-media">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <span key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <Icon size={22} color="#fff" />
                </a>
              </span>
            );
          })}
          <button className="request-quote" onClick={onOpenQuote}>
            Démander Dévis
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
