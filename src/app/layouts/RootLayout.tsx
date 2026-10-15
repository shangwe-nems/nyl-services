import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import { Outlet } from "react-router";
import { useQuoteForm } from "../../hooks/useSiteForms";
import Footer from "../../sections/Footer";
import Header from "../../sections/Header";
import Navbar from "../../sections/Navbar";
import QuoteModal from "../../sections/QuoteModal";
import ScrollToTop from "../ScrollToTop";
import Seo from "../Seo";

/**
 * Chrome shared by every route: header, primary navigation, footer, document
 * metadata and the quote modal. The modal lives here so any page can open it.
 */
function RootLayout() {
  const [opened, { open, close }] = useDisclosure(false);
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const handleQuoteSubmit = useQuoteForm(close);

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
