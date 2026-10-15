import { isRouteErrorResponse, useRouteError } from "react-router";
import NotFound from "./NotFound";

/**
 * Error boundary for the page area, rendered inside the shared chrome so the
 * navigation stays available. A loader that rejects with a 404 lands on the
 * not-found copy.
 */
function RouteErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound />;
  }

  return (
    <NotFound
      badge="Erreur"
      title="Une erreur est survenue"
      message="Impossible d’afficher cette page pour le moment. Merci de réessayer dans quelques instants."
    />
  );
}

export default RouteErrorBoundary;

