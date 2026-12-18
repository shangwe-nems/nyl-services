import { PageHero } from "~/components/sections/PageHero";
import { Section } from "~/components/sections/Section";
import { Tx } from "~/components/ui/Tx";
import { COMPANY, CONTACT, LEGAL, PAGES, PHOTO_CREDITS } from "~/content";
import { ROUTES } from "~/content/navigation";
import { seo } from "~/lib/seo";
import { SITE_URL } from "~/lib/site-url";
import type { Route } from "./+types/legal";

const copy = PAGES.legal;

export const meta: Route.MetaFunction = () =>
  seo({
    ...copy.seo,
    path: ROUTES.legal,
    breadcrumbs: [{ name: copy.seo.title, path: ROUTES.legal }],
  });

export default function Legal() {
  const rows = [
    ["Raison sociale", COMPANY.legalName],
    ["Forme juridique", "Société à responsabilité limitée (SARL)"],
    ["Capital social", LEGAL.shareCapital],
    [
      "Siège social",
      `${CONTACT.address.street}, ${CONTACT.address.city}, ${CONTACT.address.country}`,
    ],
    ["RCCM", LEGAL.rccm],
    ["Identification nationale", LEGAL.idNat],
    ["Numéro d’impôt", LEGAL.taxId],
    ["Téléphone", CONTACT.phone],
    ["E-mail", CONTACT.email],
    ["Directeur de la publication", LEGAL.publicationDirector],
    ["Hébergement", LEGAL.host],
  ].filter(([, value]) => value !== "");
  return (
    <>
      <PageHero crumbs={[{ name: copy.seo.title, path: ROUTES.legal }]} title={copy.seo.title} />
      <Section tone="white">
        <div className="prose-nyl">
          <h2>Éditeur du site</h2>
          <p>
            Le site <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a> est édité par{" "}
            {COMPANY.legalName}.
          </p>
          <table className="w-full border-collapse text-left text-[0.9375rem]">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t border-stone-200 last:border-b">
                  <th scope="row" className="w-2/5 py-3 pr-6 font-normal text-stone-600">
                    {label}
                  </th>
                  <td className="py-3 font-medium text-navy-900">
                    <Tx>{value!}</Tx>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus de ce site (textes, photographies, logos, graphismes) est la
            propriété de {COMPANY.legalName} ou de leurs auteurs respectifs. Toute reproduction,
            totale ou partielle, sans autorisation écrite préalable est interdite. Les logos des
            partenaires et références restent la propriété de leurs titulaires.
          </p>
          <h2>Crédits photographiques</h2>
          <p>
            Certaines photographies d’illustration proviennent de banques d’images libres. Elles
            illustrent nos métiers et ne représentent pas nécessairement des réalisations de{" "}
            {COMPANY.name}. Certaines ont été recadrées.
          </p>
          <ul>
            {PHOTO_CREDITS.map((credit) => (
              <li key={credit.file}>
                <a href={credit.source} rel="noopener">
                  {credit.file.replace(/-/g, " ")}
                </a>{" "}
                : {credit.author},{" "}
                {credit.licenseUrl ? (
                  <a href={credit.licenseUrl} rel="license noopener">
                    {credit.license}
                  </a>
                ) : (
                  credit.license
                )}
              </li>
            ))}
          </ul>
          <h2>Responsabilité</h2>
          <p>
            Les informations publiées sur ce site sont fournies à titre indicatif. Les
            caractéristiques techniques des équipements présentés peuvent évoluer ; seule une offre
            écrite de {COMPANY.name} engage l’entreprise.
          </p>
          <h2>Données personnelles</h2>
          <p>
            Le traitement des données transmises via les formulaires est décrit dans notre{" "}
            <a href={ROUTES.privacy}>politique de confidentialité</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
