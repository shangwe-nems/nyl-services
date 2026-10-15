import { Link } from "react-router";
import { useReveal } from "../hooks/useReveal";

interface NotFoundProps {
  badge?: string;
  title?: string;
  message?: string;
}

/** Shared by the 404 route and by the page-level error boundary. */
function NotFound({
  badge = "Erreur 404",
  title = "Cette page n’existe pas",
  message = "La page que vous recherchez a été déplacée ou n’est plus disponible. Revenez à l’accueil pour découvrir nos services et nos réalisations.",
}: NotFoundProps) {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section className="not-found reveal" ref={ref} data-revealed={revealed}>
      <div className="inner-container reveal-stagger">
        <span>{badge}</span>
        <h2>{title}</h2>
        <p>{message}</p>
        <Link to="/">Retour à l’accueil</Link>
      </div>
    </section>
  );
}

export default NotFound;

