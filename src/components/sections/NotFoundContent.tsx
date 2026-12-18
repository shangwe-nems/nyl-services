import { ROUTES } from "~/content/navigation";
import { ButtonLink } from "../ui/Button";

export function NotFoundContent({
  code = "Erreur 404",
  title = "Cette page n’existe pas ou a été déplacée.",
  text = "Le lien que vous avez suivi est peut-être ancien. Voici quelques points de départ pour retrouver ce que vous cherchez.",
}: {
  code?: string;
  title?: string;
  text?: string;
}) {
  const links = [
    { to: ROUTES.services, label: "Nos services" },
    { to: ROUTES.projects, label: "Nos réalisations" },
    { to: ROUTES.catalogue, label: "Le catalogue" },
    { to: ROUTES.contact, label: "Nous contacter" },
  ];
  return (
    <section className="blueprint relative overflow-hidden bg-navy-900 text-white">
      <div className="container-page grid min-h-[70vh] grid-cols-1 content-center gap-10 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-brand-300">{code}</p>
          <h1 className="mt-5 text-h1">{title}</h1>
          <p className="mt-6 max-w-xl text-lead text-navy-100">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/" arrow>
              Retour à l’accueil
            </ButtonLink>
            <ButtonLink to={ROUTES.quote} variant="outline-light">
              Demander un devis
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Pages utiles" className="lg:col-span-4 lg:col-start-9 lg:self-center">
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {links.map((link) => (
              <li key={link.to}>
                <ButtonLink
                  to={link.to}
                  variant="link-light"
                  arrow
                  className="w-full justify-between py-4"
                >
                  {link.label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
