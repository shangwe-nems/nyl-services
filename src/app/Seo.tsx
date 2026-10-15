import { useEffect } from "react";
import { useLocation } from "react-router";
import { SITE_URL } from "../content/site";
import { useSeo } from "../hooks/useSeo";

function upsertMetaTag(key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${key}"]`);

  if (tag === null) {
    tag = document.createElement("meta");
    tag.setAttribute("name", key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );

  if (link === null) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
}

/**
 * Keeps `document.title`, the description, the robots directive and the
 * canonical URL in sync with the metadata declared on the matched route.
 *
 * Mounted once, in the root layout: a second instance deeper in the tree would
 * run its effect first and then be overwritten by this one.
 */
function Seo() {
  const meta = useSeo();
  const { pathname } = useLocation();

  useEffect(() => {
    if (meta === undefined) {
      return;
    }

    document.title = meta.title;
    upsertMetaTag("description", meta.description);
    upsertMetaTag(
      "robots",
      meta.noindex === true ? "noindex, nofollow" : "index, follow"
    );
  }, [meta]);

  useEffect(() => {
    upsertCanonical(`${SITE_URL}${pathname}`);
  }, [pathname]);

  return null;
}

export default Seo;
