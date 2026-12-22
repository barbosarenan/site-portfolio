// Conteúdo central do site. Atualize aqui informações que mudam com o tempo.

export const perfil = {
  nome: "Renan Barbosa",
  cargo: "Analista de Marketing",
  local: "Campinas, SP",
  email: "contato@barbosarenan.com.br",
  linkedin: "https://www.linkedin.com/in/barbosa-renan/",
  instagram: "https://instagram.com/testeiaqui.py",
  github: "https://github.com/barbosarenan",
  descricaoSite:
    "Renan Barbosa é analista de marketing em Campinas, SP, e trabalha com SEO técnico, conteúdo B2B e IA aplicada ao marketing.",
  // Foto de perfil usada no Sobre e no schema Person.
  foto: "/portfolio/renan.webp",
  // Instituições de formação (schema alumniOf).
  formacao: ["ETEC", "Universidade Paulista (UNIP)", "PUC-Campinas", "PUCPR"],
  site: "https://barbosarenan.com.br",
  // Temas usados no schema (knowsAbout) e no llms.txt.
  conhecimentos: ["SEO", "Estratégia de conteúdo", "Marketing digital", "IA aplicada ao marketing", "Arquitetura de informação", "Desenvolvimento web"],
};

// Identificadores estáveis para o schema.org em todas as páginas.
export const idPessoa = perfil.site + "/#renan";
export const idSite = perfil.site + "/#site";

// Case Compasso como obra criativa: deixa explícito que é demonstrativo e fictício.
export const compassoSchema = {
  "@type": "CreativeWork",
  "@id": perfil.site + "/projetos/compasso/#case",
  name: "Compasso: SEO e arquitetura de conteúdo",
  description: "Projeto demonstrativo de SEO e conteúdo para uma empresa fictícia de agendamento online, com diagnóstico, arquitetura da página e demonstração navegável.",
  url: perfil.site + "/projetos/compasso/",
  genre: "Projeto demonstrativo",
  creativeWorkStatus: "Demonstrativo · empresa e briefing fictícios",
  inLanguage: "pt-BR",
  author: { "@id": idPessoa },
  about: ["SEO", "Arquitetura de conteúdo", "Copywriting", "Experiência do usuário"],
  encoding: { "@type": "MediaObject", contentUrl: perfil.site + "/materiais/compasso-estudo.md", encodingFormat: "text/markdown" },
};

// Case profissional do redesign institucional: sem nome de empresa, dados internos ou métricas.
export const siteInstitucionalSchema = {
  "@type": "CreativeWork",
  "@id": perfil.site + "/projetos/site-institucional/#case",
  name: "Redesign de site institucional B2B",
  description: "Redesign do site WordPress de uma empresa B2B de tecnologia e análise de dados: estrutura de conteúdo, tema próprio, SEO técnico e performance.",
  url: perfil.site + "/projetos/site-institucional/",
  genre: "Case profissional",
  inLanguage: "pt-BR",
  author: { "@id": idPessoa },
  about: ["Redesign de site", "WordPress", "SEO técnico", "Arquitetura de conteúdo"],
};

// Case profissional dos artigos acompanhados em SEO, GEO e AEO: sem empresa, palavras-chave ou métricas.
export const artigosSeoSchema = {
  "@type": "CreativeWork",
  "@id": perfil.site + "/projetos/artigos-seo-geo/#case",
  name: "Artigos B2B otimizados para Google e IA",
  description: "Acompanhamento mensal e otimização de cerca de 20 artigos de um blog B2B em SEO, GEO e AEO, sem dados da empresa nem métricas.",
  url: perfil.site + "/projetos/artigos-seo-geo/",
  genre: "Case profissional",
  inLanguage: "pt-BR",
  author: { "@id": idPessoa },
  about: ["SEO", "GEO", "AEO", "Otimização de conteúdo", "Links internos"],
};

export const pilares = [
  {
    titulo: "Entender antes de executar",
    texto: "Procuro compreender o problema, seus objetivos e suas restrições antes de definir ferramentas ou soluções.",
  },
  {
    titulo: "Dados como ponto de partida",
    texto: "Utilizo dados de busca, comportamento e performance para identificar oportunidades, validar hipóteses e orientar decisões.",
  },
  {
    titulo: "IA aplicada com critério",
    texto: "Utilizo inteligência artificial para ampliar capacidade de análise, pesquisa, organização e execução, mantendo o julgamento humano como parte central do processo.",
  },
  {
    titulo: "Tecnologia como ferramenta",
    texto: "Quando o problema exige uma solução técnica, busco compreender, prototipar e desenvolver alternativas que possam ser testadas e evoluídas.",
  },
];

export const areas = [
  {
    titulo: "SEO e descoberta em IA",
    texto: "Estratégia de busca, análise de oportunidades, arquitetura de conteúdo e otimização orientada por dados.",
  },
  {
    titulo: "Conteúdo e estratégia",
    texto: "Planejamento e desenvolvimento de conteúdo alinhado à intenção de busca, objetivos de comunicação e prioridades de negócio.",
  },
  {
    titulo: "IA aplicada ao marketing",
    texto: "Experimentação com LLMs, agentes e automações aplicadas a processos de marketing, conteúdo e análise.",
  },
  {
    titulo: "Web",
    texto: "Protótipos web, APIs e integrações para resolver problemas concretos.",
  },
];

export const casos = [
  {
    titulo: "Artigos no Google e na IA",
    categoria: "Case profissional",
    papel: "SEO · GEO · AEO · conteúdo",
    texto: "Acompanhamento mensal e otimização de cerca de 20 artigos de um blog B2B, no Google e nas respostas de IA.",
    href: "/projetos/artigos-seo-geo/",
  },
  {
    titulo: "Redesign de site institucional B2B",
    categoria: "Case profissional",
    papel: "web · SEO · conteúdo",
    texto: "Redesign do site WordPress de uma empresa B2B de tecnologia e análise de dados, com estrutura de conteúdo, tema próprio, SEO técnico e performance.",
    href: "/projetos/site-institucional/",
  },
  {
    titulo: "Marketing em empresa de tecnologia",
    categoria: "Experiência profissional",
    papel: "marketing · SEO · conteúdo · web",
    texto: "Atuação em marketing digital, com foco em estratégia de conteúdo, SEO e evolução de experiências web.",
  },
  {
    titulo: "Vireo Digital",
    categoria: "Projeto paralelo",
    papel: "estratégia · marketing · produto",
    texto: "Projeto voltado à aplicação de estratégia, posicionamento, design, performance e tecnologia na construção de soluções digitais.",
  },
];


