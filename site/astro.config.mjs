import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { paresDePaginas } from "./src/i18n.ts";

const site = "https://barbosarenan.com.br";
const alternativas = new Map(Object.entries(paresDePaginas));
const porIdioma = new Map();
for (const [pt, en] of alternativas) {
  const links = [
    { lang: "pt-BR", url: new URL(pt, site).href },
    { lang: "en", url: new URL(en, site).href },
    { lang: "x-default", url: new URL(pt, site).href },
  ];
  porIdioma.set(pt, links);
  porIdioma.set(en, links);
}

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [sitemap({
    filter: (page) => {
      const caminho = new URL(page).pathname;
      // Keep only canonical public HTML. The demos remain crawlable so noindex can be read.
      return !caminho.startsWith("/demonstracoes/")
        && !caminho.startsWith("/materiais/")
        && !/^\/404(?:\/|\.html)?$/.test(caminho)
        && !/\.(?:txt|xml|md)(?:\/)?$/i.test(caminho);
    },
    serialize: (item) => {
      const caminho = new URL(item.url).pathname;
      if (porIdioma.has(caminho)) item.links = porIdioma.get(caminho);
      return item;
    },
  })],
});
