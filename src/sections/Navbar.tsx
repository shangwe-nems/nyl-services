import { SOCIAL_LINKS } from "../content/site";
import { NAV_IDS, NAV_ITEMS, sectionHref } from "../content/navigation";
import { useScrollSpy } from "../hooks/useScrollSpy";

interface NavbarProps {
  isNavExpanded: boolean;
  onOpenQuote: () => void;
  /** Collapses the mobile drawer once a destination has been picked. */
  onNavigate: () => void;
}

/**
 * Primary navigation: one anchor per section of the single page.
 *
 * The active state comes from `useScrollSpy`, not from the router: every entry
 * points at a section of the same document, so "which one am I on?" is a scroll
 * question. The spy returns exactly the ids `navigation.ts` declares, which is
 * also what each section renders as its `id` - the three can never disagree.
 *
 * The bar pins itself for the rest of the page with `position: sticky`, so it
 * keeps no scroll state of its own here.
 *
 * Plain `<a href="#…">` rather than a router `Link`, because there is no route
 * to navigate to; the drawer closes on click either way.
 */
function Navbar({ isNavExpanded, onOpenQuote, onNavigate }: NavbarProps) {
  const activeId = useScrollSpy(NAV_IDS);

  return (
    <div className="inner-container-nav">
      <nav className={isNavExpanded ? "navbar expanded" : "navbar"}>
        <ul>
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;

            return (
              <li key={item.id}>
                <a
                  href={sectionHref(item.id)}
                  className={isActive ? "active" : ""}
                  aria-current={isActive ? "true" : undefined}
                  onClick={onNavigate}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="social-media">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;

            return (
              <span key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <Icon size={22} />
                </a>
              </span>
            );
          })}
          <button type="button" className="request-quote" onClick={onOpenQuote}>
            Démander Dévis
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
