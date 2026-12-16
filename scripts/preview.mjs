/**
 * Serves build/client the way the production hosts do: /path resolves to
 * /path/index.html, assets are cached, unknown URLs get 404.html with a real
 * 404 status, text compressed with Brotli or gzip (as Vercel and Apache with
 * mod_deflate do). Usage: yarn preview [port]
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { constants, createBrotliCompress, createGzip } from "node:zlib";

const ROOT = "build/client";
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".data": "text/x-script",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".pdf": "application/pdf",
};

function resolve(url) {
  const path = normalize(decodeURIComponent(url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const candidates = [join(ROOT, path), join(ROOT, path, "index.html")];
  return candidates.find((file) => existsSync(file) && statSync(file).isFile());
}

createServer((req, res) => {
  const file = resolve(req.url ?? "/");
  const target = file ?? join(ROOT, "404.html");
  const type = TYPES[extname(target)] ?? "application/octet-stream";
  const compressible = /text|javascript|json|xml|svg|x-script|manifest/.test(type);
  const accepts = String(req.headers["accept-encoding"] ?? "");
  const encoding = !compressible
    ? null
    : accepts.includes("br")
      ? "br"
      : accepts.includes("gzip")
        ? "gzip"
        : null;
  res.writeHead(file ? 200 : 404, {
    "Content-Type": type,
    "Cache-Control": target.includes("/assets/")
      ? "public, max-age=31536000, immutable"
      : "no-cache",
    ...(encoding ? { "Content-Encoding": encoding, Vary: "Accept-Encoding" } : {}),
  });
  const stream = createReadStream(target);
  // A rebuild can remove files under a running server: answer, do not crash.
  stream.on("error", () => res.destroy());
  if (encoding === "br")
    stream
      .pipe(createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }))
      .pipe(res);
  else if (encoding === "gzip") stream.pipe(createGzip({ level: 9 })).pipe(res);
  else stream.pipe(res);
}).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}`));
