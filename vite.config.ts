import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";
import tsconfigPaths from "vite-tsconfig-paths";
import { typo } from "./src/lib/typo";

/** Applies French typography to the text of every MDX article. */
function remarkTypo() {
  type Node = { type: string; value?: string; children?: Node[] };
  const walk = (node: Node) => {
    if (node.type === "text" && typeof node.value === "string") node.value = typo(node.value);
    node.children?.forEach(walk);
  };
  return (tree: Node) => walk(tree);
}

export default defineConfig({
  plugins: [
    // Responsive AVIF/WebP derivatives for every photograph imported with a
    // query (see src/lib/media.ts). Encodes are cached between builds.
    imagetools({ cache: { enabled: true, dir: "node_modules/.cache/imagetools" } }),
    // News articles are MDX with a YAML frontmatter exported as `frontmatter`.
    {
      enforce: "pre",
      ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkTypo] }),
    },
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
  ],
});
