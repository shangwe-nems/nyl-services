import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * The router keeps the scroll position across navigations, which drops the
 * visitor halfway down the next page. Reset it whenever the path changes -
 * unless the URL carries a section anchor, which has to be honoured instead.
 *
 * The browser cannot make that jump on its own: the page is rendered on the
 * client, so the linked section does not exist yet when the document is parsed.
 * `scrollIntoView` picks up the section's `scroll-margin-top`, so a deep link
 * lands exactly where every other anchor does.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Section ids are ASCII, so the hash is used exactly as written.
    const id = hash.replace(/^#/, "");

    if (id !== "") {
      const section = document.getElementById(id);

      if (section !== null) {
        section.scrollIntoView();
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
