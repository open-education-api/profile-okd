/**
 * Documentation site for the OKP profile of the OEAPI.
 *
 * - Guide pages:    *.mdx
 * - API Reference:  build/profile-okp.zudoku.json (made by `npm run build`)
 *
 * The theme is taken from the main OEAPI site (base/oeapi/zudoku.config.mjs),
 * so the profile looks like oeapi.eu and picks up its fixes when the submodule moves.
 */

import type { ZudokuConfig } from "zudoku";
import rehypeRaw from "rehype-raw";
// @ts-ignore - plain JavaScript config from the OEAPI submodule
import oeapi from "./base/oeapi/zudoku.config.mjs";

const config: ZudokuConfig = {
  markdown: {
    rehypePlugins: [rehypeRaw],
  },

  // The GitHub Action sets the published path.
  basePath: process.env.ZUDOKU_PUBLIC_BASEPATH ??
    "/specification/consumers-and-profiles/profile-okp/unreleased",
  prerender: false,

  docs: oeapi.docs,

  site: {
    title: "OEAPI profile OKP",
  },

  navigation: [
    { type: "link", to: "https://oeapi.eu", label: "OEAPI" },
    { type: "doc", file: "index.mdx", path: "/", label: "Home" },
    { type: "link", to: "api", label: "API Reference" }
  ],

  apis: {
    type: "file",
    input: "build/profile-okp.zudoku.json",
    path: "api",
    options: {
      expandAllTags: false,
    },
  },

  theme: oeapi.theme,
};

export default config;
