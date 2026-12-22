// Conteúdo da página de serviços nos dois idiomas.
export const servicos = {
  pt: {
    titulo: "Serviços freelance: sites, SEO e edição de vídeo · Renan Barbosa",
    descricao: "Freelance de criação de sites, SEO, GEO e AEO e edição de vídeo: cortes verticais, YouTube e vídeos institucionais. Orçamento por e-mail.",
    curto: "Serviços", catalogo: "Serviços freelance de Renan Barbosa", rota: "/servicos/", area: "BR", lang: "pt-BR",
    h1: "Sites, SEO e edição de vídeo.",
    aberto: "Aceitando projetos freelance.",
    abertura: "Atendo projetos pontuais e contínuos. Você me conta o que precisa, o prazo e onde o material vai ser publicado, e eu respondo com escopo e orçamento.",
    pedir: "Pedir orçamento por e-mail", assunto: "Projeto freelance", exemplos: "Exemplos:",
    grupos: [
      {
        titulo: "Sites e visibilidade na busca",
        itens: [
          { titulo: "Criação de site", texto: "Site institucional ou landing page, do conteúdo ao código, com SEO técnico desde o início.", entrega: "Estrutura e site no ar" },
          { titulo: "Auditoria e otimização de SEO", texto: "Diagnóstico técnico e de conteúdo do seu site, com prioridades definidas e as correções aplicadas.", entrega: "Diagnóstico e correções" },
          { titulo: "Presença nas respostas de IA", texto: "Ajustes para o conteúdo ser encontrado e citado por ferramentas de IA: respostas diretas, dados estruturados e links internos.", entrega: "GEO e AEO" },
        ],
        provas: [
          { href: "/projetos/site-institucional/", texto: "Case de redesign de site" },
          { href: "/projetos/artigos-seo-geo/", texto: "Case dos artigos no Google e na IA" },
          { href: "/projetos/compasso/", texto: "Projeto demonstrativo Compasso" },
        ],
      },
      {
        titulo: "Edição de vídeo",
        itens: [
          { titulo: "Cortes e vídeos verticais", texto: "Shorts, Reels e TikTok, a partir de vídeos longos ou de material bruto.", entrega: "Vertical 9:16" },
          { titulo: "Vídeos para YouTube", texto: "Edição de vídeos longos: cortes, ritmo, trilha e legendas.", entrega: "Vídeo longo" },
          { titulo: "Institucional e produto", texto: "Apresentação de empresa, demonstração de produto e unboxing.", entrega: "Vídeo de marca" },
        ],
        nota: "No meu trabalho de marketing, também edito vídeos e shorts para um canal corporativo no YouTube.",
        provas: [{ href: "/projetos/producao-videos-youtube/", texto: "Case de produção de vídeos" }],
      },
    ],
    como: "Como funciona a contratação",
    etapas: [
      { titulo: "Você me conta o projeto", texto: "Por e-mail: o que precisa, o prazo e exemplos de referência." },
      { titulo: "Eu respondo com uma proposta", texto: "Escopo, prazo e orçamento." },
      { titulo: "Começamos", texto: "Com tudo combinado, o trabalho começa." },
    ],
    contato: { titulo: "Me conte o projeto", texto: "O que você precisa, o prazo e exemplos de referência. Eu respondo com escopo e orçamento.", assunto: "Projeto freelance" },
  },
  en: {
    titulo: "Freelance services: websites, SEO and video editing · Renan Barbosa",
    descricao: "Freelance website development, SEO, GEO and AEO, and video editing: vertical shorts, YouTube and company videos. Quotes by email.",
    curto: "Services", catalogo: "Freelance services by Renan Barbosa", rota: "/en/services/", area: "Worldwide", lang: "en",
    h1: "Websites, SEO and video editing.",
    aberto: "Open to freelance projects.",
    abertura: "I take one-off and ongoing projects. Tell me what you need, the deadline and where the material will be published, and I will reply with a scope and a quote.",
    pedir: "Ask for a quote by email", assunto: "Freelance project", exemplos: "Examples:",
    grupos: [
      {
        titulo: "Websites and SEO, GEO and AEO",
        itens: [
          { titulo: "Website development", texto: "An institutional website or landing page, from content to code, with technical SEO from the start.", entrega: "Structure and live site" },
          { titulo: "SEO audit and optimization", texto: "Technical and content diagnosis of your website, with clear priorities and the fixes applied.", entrega: "Diagnosis and fixes" },
          { titulo: "Presence in AI answers", texto: "Changes that help AI tools find and cite your content: direct answers, structured data and internal links.", entrega: "GEO and AEO" },
        ],
        provas: [
          { href: "/en/projects/institutional-website/", texto: "Website redesign case" },
          { href: "/en/projects/seo-geo-articles/", texto: "Articles in search and AI case" },
        ],
      },
      {
        titulo: "Video editing",
        itens: [
          { titulo: "Short-form and vertical video", texto: "Shorts, Reels and TikTok, cut from long videos or raw footage.", entrega: "Vertical 9:16" },
          { titulo: "YouTube videos", texto: "Long-form editing: cuts, pacing, music and captions.", entrega: "Long-form" },
          { titulo: "Company and product videos", texto: "Company presentations, product demos and unboxing videos.", entrega: "Brand video" },
        ],
        nota: "In my marketing job, I also edit videos and shorts for a corporate YouTube channel.",
        provas: [{ href: "/en/projects/youtube-video-production/", texto: "Video production case" }],
      },
    ],
    como: "How we work together",
    etapas: [
      { titulo: "You describe the project", texto: "By email: what you need, the deadline and reference examples." },
      { titulo: "I reply with a proposal", texto: "Scope, deadline and quote." },
      { titulo: "We get started", texto: "Once everything is agreed, the work begins." },
    ],
    contato: { titulo: "Tell me about the project", texto: "What you need, the deadline and reference examples. I’ll reply with a scope and a quote.", assunto: "Freelance project" },
  },
};
