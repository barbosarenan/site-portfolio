import { getCollection } from "astro:content";
import { perfil } from "../dados/perfil";

export async function GET({ site }) {
  const base = site ?? new URL(perfil.site);
  const url = (path: string) => new URL(path, base).href;
  const link = (title: string, path: string, summary?: string) =>
    `- [${title}](${url(path)}): ${summary ?? ""}`.trimEnd().replace(/:$/, "");
  const selected = ["pauta-search-console", "encontrado-citado-visitado", "geo-aeo-llmo-escopo", "auditoria-antes-de-publicar"];
  const pt = await getCollection("artigos", ({ data }) => !data.rascunho);
  const en = await getCollection("articles", ({ data }) => !data.rascunho);
  const selectedPt = selected.flatMap((id) => pt.filter((a) => a.id === id));
  const selectedEn = selected.flatMap((id) => en.filter((a) => a.data.pt === id));

  const markdown = `# ${perfil.nome}

> Portfólio de Renan Barbosa, analista de marketing em Campinas, São Paulo, Brasil. Atua com SEO técnico, conteúdo B2B, sites em WordPress e IA aplicada à análise e à revisão editorial. Também oferece serviços freelance de criação de sites, SEO e edição de vídeo.

Os três cases profissionais descrevem projetos reais e preservam a identidade da empresa e os dados internos. Nenhum deles divulga ganhos de tráfego ou conversão. O Compasso é um estudo demonstrativo com empresa, produto e briefing fictícios, não uma entrega a cliente. O AI Lab reúne experimentos autorais. O site está disponível em português (principal) e em inglês.

## Páginas principais

${link("Início", "/", "Apresentação e trabalhos selecionados.")}
${link("Sobre Renan Barbosa", "/sobre/", "Trajetória, formação, competências e ferramentas.")}
${link("Serviços freelance", "/servicos/", "Escopo para sites, SEO, GEO, AEO e edição de vídeo; orçamento por e-mail.")}
${link("Projetos", "/projetos/", "Índice de cases profissionais e projetos demonstrativos.")}
${link("AI Lab", "/lab/", "Experimentos de IA e automação, com links para repositórios quando disponíveis.")}

## Cases profissionais

${link("Site institucional B2B", "/projetos/site-institucional/", "Redesign em WordPress, da estrutura de conteúdo ao tema, com SEO técnico e performance.")}
${link("Artigos no Google e na IA", "/projetos/artigos-seo-geo/", "Método de acompanhamento e otimização de cerca de 20 artigos B2B por mês.")}

${link("Da gravação ao YouTube", "/projetos/producao-videos-youtube/", "Processo de gravação, edição, publicação e otimização de vídeos para um canal corporativo.")}

## Artigos

${link("Todos os artigos em português", "/artigos/", "Métodos e exemplos sobre SEO, conteúdo e IA.")}
${selectedPt.map((a) => link(a.data.titulo, "/artigos/" + a.id + "/", a.data.resumo)).join("\n")}

## English

${link("Home", "/en/")}
${link("About Renan Barbosa", "/en/about/")}
${link("Freelance services", "/en/services/")}
${link("Professional projects", "/en/projects/")}
${link("B2B institutional website redesign", "/en/projects/institutional-website/")}
${link("Tracking articles in search and AI", "/en/projects/seo-geo-articles/")}
${link("From recording to YouTube", "/en/projects/youtube-video-production/")}
${link("AI Lab", "/en/lab/")}
${link("All articles in English", "/en/articles/")}
${selectedEn.map((a) => link(a.data.titulo, "/en/articles/" + a.id + "/", a.data.resumo)).join("\n")}

## Optional

${link("Compasso", "/projetos/compasso/", "Estudo demonstrativo para um software fictício de agendamento.")}
${link("Estudo Compasso em Markdown", "/materiais/compasso-estudo.md")}
${link("Artigos completos em português", "/llms-full.txt", "Textos, datas e respectivos links canônicos.")}
${link("Sitemap XML", "/sitemap-index.xml")}
- [Contato por e-mail](mailto:${perfil.email}): canal público para propostas de trabalho.
`;

  return new Response(markdown, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
