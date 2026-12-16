import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { COMPANY, CONTACT, PAGES } from "~/content";
import { ROUTES } from "~/content/navigation";
import { seo } from "~/lib/seo";
import type { Route } from "./+types/privacy";

const copy = PAGES.privacy;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.privacy,
    breadcrumbs: [{ name: copy.seo.title, path: ROUTES.privacy }],
  });

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ name: copy.seo.title, path: ROUTES.privacy }]} title={copy.seo.title} />
      <Section tone="white">
        <div className="prose-nyl">
          <p>
            {COMPANY.legalName} attache une grande importance à la protection des données
            personnelles que vous nous confiez. Cette page explique quelles données nous collectons,
            pourquoi et comment exercer vos droits.
          </p>
          <h2>Données collectées</h2>
          <p>
            Nous collectons uniquement les données que vous saisissez dans nos formulaires de
            contact, de demande de devis et de candidature : nom, société, adresse e-mail,
            téléphone, ville et contenu de votre message ou de votre demande.
          </p>
          <p>
            Le site ne dépose aucun cookie de mesure d’audience ni de publicité. La carte de la page
            Contact, fournie par OpenStreetMap, ne se charge que si vous la demandez.
          </p>
          <h2>Finalités</h2>
          <ul>
            <li>Répondre à vos demandes d’information et de devis ;</li>
            <li>Étudier votre candidature ;</li>
            <li>Assurer le suivi de la relation commerciale.</li>
          </ul>
          <h2>Destinataires et sous-traitants</h2>
          <p>
            Vos données sont destinées aux équipes de {COMPANY.name}. Les messages envoyés depuis le
            site transitent par un service d’envoi d’e-mails hébergé par Render.
            {/* [À COMPLÉTER : préciser le prestataire d’envoi et la localisation des serveurs] */}
          </p>
          {/* [À COMPLÉTER : section « Durée de conservation » (par exemple 3 ans pour les
              prospects, 2 ans pour les candidatures)] */}
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l’accès, la rectification ou la suppression de vos données en
            écrivant à <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
          {/* [À COMPLÉTER : cadre légal applicable (loi congolaise sur la protection des
              données) et date de mise à jour] */}
        </div>
      </Section>
    </>
  );
}
