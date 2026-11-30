import { useDisclosure, useMediaQuery, useScrollLock } from "@mantine/hooks";
import { useState } from "react";
import { Outlet } from "react-router";
import { useQuoteForm } from "../../hooks/useSiteForms";
import Footer from "../../sections/Footer";
import Header from "../../sections/Header";
import Navbar from "../../sections/Navbar";
import QuoteModal from "../../sections/QuoteModal";
import ScrollToTop from "../ScrollToTop";
import Seo from "../Seo";

/** The drawer only exists below 1141px - the two queries `shell-collapse` uses. */
const DRAWER_QUERY = "(max-width: 1140px)";

/**
 * Chrome shared by every route: header, primary navigation, footer, document
 * metadata and the quote modal. The modal lives here so any page can open it.
 */
function RootLayout() {
  const [opened, { open, close }] = useDisclosure(false);
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const isDrawerWidth = useMediaQuery(DRAWER_QUERY, false);
  const handleQuoteSubmit = useQuoteForm(close);

  /* The drawer covers the page, so the document must not scroll behind it.
     Mantine's lock also stops touch panning, which is what keeps iOS Safari
     from scrolling the page under the drawer; it releases itself on close and
     on unmount. The width check keeps a window that grows past the drawer
     widths from leaving a desktop page locked - up there the button that could
     close the drawer is hidden.

     `disableBodyPadding` stops the lock reserving the scrollbar's width on the
     body, which Mantine publishes as `--removed-scroll-width` and applies as
     `padding-right` on the body. It measures that width before locking, from a
     scrollbar the lock then takes away: phones and tablets overlay it, so there
     is nothing to measure, and where a classic one does exist - a narrow
     desktop window, a browser's device emulation - `overflow: hidden` removes
     it. Either way the reserved space is never filled, so it showed as a strip
     of page down the right edge that also held the drawer off that edge. The
     page behind is covered by the drawer, so there is no shift to compensate. */
  useScrollLock(isNavExpanded && isDrawerWidth, { disableBodyPadding: true });

  return (
    <>
      <Seo />
      <ScrollToTop />
      <Header
        isNavExpanded={isNavExpanded}
        onToggleNav={() => setIsNavExpanded(!isNavExpanded)}
      />
      <Navbar
        isNavExpanded={isNavExpanded}
        onOpenQuote={open}
        onNavigate={() => setIsNavExpanded(false)}
      />
      <main>
        <Outlet />
      </main>
      <Footer />
      <QuoteModal opened={opened} onClose={close} onSubmit={handleQuoteSubmit} />
    </>
  );
}

export default RootLayout;
