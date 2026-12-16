import type { Config } from "@react-router/dev/config";
import { dynamicPaths } from "./src/content/paths";

/**
 * Static site: no server at runtime. Every route below is rendered to HTML at
 * build time, so each page ships its own content, title, description, Open
 * Graph tags and JSON-LD - crawlers and link previews no longer depend on
 * JavaScript. `getStaticPaths()` lists the routes without parameters; the
 * detail pages (`/realisations/:slug`, `/catalogue/:slug`, `/actualites/:slug`)
 * come from the content itself, so adding an entry adds its page.
 */
export default {
  appDirectory: "src",
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [...getStaticPaths(), ...(await dynamicPaths()), "/404"];
  },
} satisfies Config;
