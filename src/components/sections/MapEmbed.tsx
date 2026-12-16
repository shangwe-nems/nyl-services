import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { CONTACT, PAGES } from "~/content";

/**
 * OpenStreetMap, loaded only on request: no third-party request on page load
 * (performance, privacy), and a static, accessible address block meanwhile.
 */
export function MapEmbed() {
  const copy = PAGES.contact.map;
  const [loaded, setLoaded] = useState(false);
  const { lat, lng } = CONTACT.geo;
  const bbox = [lng - 0.012, lat - 0.008, lng + 0.012, lat + 0.008].join(",");
  const link = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

  return (
    <figure className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="relative aspect-[16/10] bg-navy-900">
        {loaded ? (
          <iframe
            title="Plan d’accès au siège de NYL SERVICES"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
          />
        ) : (
          <div className="blueprint absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
            <MapPin aria-hidden="true" className="size-8 text-brand-400" />
            <p className="max-w-xs text-sm text-navy-100">
              {CONTACT.address.street}, {CONTACT.address.city}
            </p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="rounded-md bg-white px-4 py-2.5 font-display text-sm font-semibold text-navy-900 hover:bg-navy-50"
            >
              {copy.load}
            </button>
            <p className="text-xs text-navy-200">{copy.notice}</p>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-4 p-4 text-sm">
        <span className="text-stone-600">{CONTACT.address.landmark}</span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-700 hover:underline"
        >
          {copy.open} <ExternalLink aria-hidden="true" className="size-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}
