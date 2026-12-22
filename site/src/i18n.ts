// Textos da interface em português (padrão, sem prefixo) e inglês (/en/).
// O conteúdo de cada página fica na própria página; aqui ficam só as partes compartilhadas.

export const textos = {
  pt: {
    lang: "pt-BR",
    ogLocale: "pt_BR",
    inicio: "/",
    rotas: [
      { href: "/projetos/", texto: "Projetos" },
      { href: "/servicos/", texto: "Serviços" },
      { href: "/sobre/", texto: "Sobre" },
    ],
    nomesTrilha: { projetos: "Projetos", sobre: "Sobre", compasso: "Compasso", "site-institucional": "Site institucional B2B", "artigos-seo-geo": "Artigos no Google e na IA", servicos: "Serviços" },
    nomeInicio: "Início",
    pularConteudo: "Pular para o conteúdo",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    menuPrincipal: "Principal",
    contato: "Contato",
    nomeIdioma: "Português",
    trocarIdioma: "View in English",
    copiarEmail: "Copiar e-mail",
    copiado: "Copiado",
    copiaFalhou: "Não copiou",
    rodape: "Rodapé",
    contatoPadrao: { titulo: "Vamos conversar?", texto: "Para oportunidades profissionais ou projetos, me escreva por e-mail.", assunto: "Contato profissional" },
    cargo: "Analista de Marketing",
    descricaoSite: "Renan Barbosa é analista de marketing em Campinas, SP, e trabalha com SEO técnico, conteúdo B2B e IA aplicada ao marketing.",
    locale: "pt-BR",
  },
  en: {
    lang: "en",
    ogLocale: "en_US",
    inicio: "/en/",
    rotas: [
      { href: "/en/projects/", texto: "Projects" },
      { href: "/en/services/", texto: "Services" },
      { href: "/en/about/", texto: "About" },
    ],
    nomesTrilha: { projects: "Projects", about: "About", "institutional-website": "B2B institutional website", "seo-geo-articles": "Articles in search and AI", services: "Services" },
    nomeInicio: "Home",
    pularConteudo: "Skip to content",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    menuPrincipal: "Main",
    contato: "Contact",
    nomeIdioma: "English",
    trocarIdioma: "Ver em português",
    copiarEmail: "Copy email",
    copiado: "Copied",
    copiaFalhou: "Copy failed",
    rodape: "Footer",
    contatoPadrao: { titulo: "Let’s talk", texto: "Email me about professional opportunities or projects.", assunto: "Professional inquiry" },
    cargo: "Marketing Analyst",
    descricaoSite: "Renan Barbosa is a marketing analyst in Campinas, Brazil, working with technical SEO, B2B content and AI applied to marketing.",
    locale: "en-US",
  },
} as const;

export type Idioma = keyof typeof textos;

// Equivalência entre páginas fixas, usada no seletor de idioma e no hreflang.
export const paresDePaginas: Record<string, string> = {
  "/": "/en/",
  "/projetos/": "/en/projects/",
  "/projetos/site-institucional/": "/en/projects/institutional-website/",
  "/sobre/": "/en/about/",
  "/servicos/": "/en/services/",
  "/projetos/artigos-seo-geo/": "/en/projects/seo-geo-articles/",
  "/projetos/producao-videos-youtube/": "/en/projects/youtube-video-production/",
};
