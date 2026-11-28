import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import UnoCSS from "@unocss/astro";
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: unified({ remarkPlugins: [remarkReadingTime] }),
    shikiConfig: {
      theme: "dracula"
    },
  },
  site: "https://lemosl.com.br/",
  integrations: [
    sitemap(),
    icon({
      include: {
        lucide: ["chevron-left", "chevron-right", "external-link"],
        ri: ["github-fill", "linkedin-box-fill"],
      },
    }),
    UnoCSS({ injectReset: true })
  ],
});
