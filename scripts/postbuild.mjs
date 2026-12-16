/**
 * After `react-router build`:
 *  - promote the prerendered /404 page to build/client/404.html, which Vercel
 *    and Apache (ErrorDocument) serve with a real 404 status;
 *  - write sitemap.xml from the HTML pages actually prerendered, so it can
 *    never list a URL that does not exist or miss one that does.
 */
import { existsSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const CLIENT = "build/client";
const SITE_URL = (process.env.VITE_SITE_URL || "https://nylservices.com").replace(/\/$/, "");

if (existsSync(join(CLIENT, "404/index.html"))) {
  renameSync(join(CLIENT, "404/index.html"), join(CLIENT, "404.html"));
  rmSync(join(CLIENT, "404"), { recursive: true, force: true });
}
rmSync(join(CLIENT, "404.data"), { force: true });

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "assets" ? [] : pages(path);
    return name === "index.html" ? [path] : [];
  });
}

const urls = pages(CLIENT)
  .map(
    (file) =>
      "/" +
      relative(CLIENT, file)
        .replace(/index\.html$/, "")
        .replace(/\\/g, "/"),
  )
  .map((path) => (path === "/" ? "/" : path.replace(/\/$/, "")))
  .sort((a, b) => a.split("/").length - b.split("/").length || a.localeCompare(b));

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(CLIENT, "sitemap.xml"), xml);
writeFileSync(
  join(CLIENT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
console.log(`postbuild: 404.html + sitemap.xml (${urls.length} URLs)`);
