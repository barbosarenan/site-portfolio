import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import { paresDePaginas } from "./src/i18n.ts";

const site = "https://barbosarenan.com.br";
const alternativas = new Map(Object.entries(paresDePaginas));
const artigosPt = new Map();
const datasArtigos = new Map();

// Only real article revision or publication dates; never the build date.
function metadados(pasta, prefixo) {
  const pastaArtigos = new URL(`./src/content/${pasta}/`, import.meta.url);
  return fs.readdirSync(pastaArtigos).filter((arquivo) => arquivo.endsWith(".md")).flatMap((arquivo) => {
    const markdown = fs.readFileSync(new URL(arquivo, pastaArtigos), "utf8");
    const front = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    if (/^rascunho:[ \t]*true\b/m.test(front)) return [];
    const slug = arquivo.replace(/\.md$/, "");
    const caminho = prefixo + slug + "/";
    const data = (front.match(/^atualizado:[ \t]*["']?(\d{4}-\d{2}-\d{2})/m) ?? front.match(/^data:[ \t]*["']?(\d{4}-\d{2}-\d{2})/m))?.[1];
    if (data) datasArtigos.set(caminho, data);
    return [{ slug, caminho, pt: front.match(/^pt:[ \t]*["']?([\w-]+)/m)?.[1] }];
  });
}

for (const { slug, caminho } of metadados("artigos", "/artigos/")) artigosPt.set(slug, caminho);
for (const { caminho, pt } of metadados("articles", "/en/articles/")) {
  if (artigosPt.has(pt)) alternativas.set(artigosPt.get(pt), caminho);
}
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
      if (datasArtigos.has(caminho)) item.lastmod = datasArtigos.get(caminho);
      if (porIdioma.has(caminho)) item.links = porIdioma.get(caminho);
      return item;
    },
  })],
});
