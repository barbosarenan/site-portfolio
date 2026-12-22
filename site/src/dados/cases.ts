// Conteúdo dos três cases profissionais, nos dois idiomas. Usado na home, em Projetos e na página de cada case.
export type ChaveCase = "web" | "seo" | "video";
type Passo = { id?: string; etapa?: string; titulo: string; texto: string };
export type Case = {
  href: string;
  titulo: string;
  assunto: string;
  /** Resumo da home e da lista de projetos. */
  resumo: string;
  /** Resumo curto de "Outros trabalhos". */
  curto: string;
  /** Texto de abertura da página do case. */
  abertura: string;
  assuntos: string[];
  tituloPagina: string;
  descricao: string;
  secao: string;
  introducao?: string;
  passos: Passo[];
  destaque?: { titulo: string; texto: string };
  nota: string;
  contato: { titulo: string; texto: string; assunto: string };
};

const contatoSite = {
  pt: { titulo: "Precisa de algo parecido?", texto: "Me conta o que você quer mudar ou construir.", assunto: "Projeto de site ou SEO" },
  en: { titulo: "Need something similar?", texto: "Tell me what you’re looking to change or build.", assunto: "Website or SEO project" },
};

export const cases: Record<"pt" | "en", Record<ChaveCase, Case>> = {
  pt: {
    web: {
      href: "/projetos/site-institucional/",
      titulo: "Redesign de um site B2B",
      assunto: "WordPress",
      resumo: "A empresa mudou de posicionamento. Reorganizei a home e transformei a nova estrutura de conteúdo em um tema WordPress.",
      curto: "Da nova estrutura das páginas à publicação em WordPress.",
      abertura: "A empresa mudou de posicionamento. Reorganizei a home e transformei a nova estrutura de conteúdo em um tema WordPress.",
      assuntos: ["WordPress", "Arquitetura de conteúdo", "SEO técnico"],
      tituloPagina: "Redesign de um site B2B · Renan Barbosa",
      descricao: "A empresa mudou de posicionamento. Reorganizei a home e transformei a nova estrutura de conteúdo em um tema WordPress.",
      secao: "Do problema à entrega",
      passos: [
        { id: "contexto", titulo: "O problema", texto: "O site precisava acompanhar o novo posicionamento institucional, em vez de manter a estrutura de uma oferta anterior." },
        { id: "estrutura", titulo: "A decisão", texto: "A página começa pelo que a empresa ajuda o cliente a decidir. Só depois mostra processo, resultado e tecnologia." },
        { id: "implementacao", titulo: "O que entreguei", texto: "Arquitetura de conteúdo, tema WordPress, organização dos campos editáveis, SEO técnico e ajustes de imagens." },
        { id: "metodo", titulo: "Como conduzi", texto: "Conduzi o projeto do conteúdo ao tema, em quatro fases semanais, revisando as mudanças em homologação antes de publicar." },
      ],
      nota: "A ilustração representa a estrutura do trabalho. Não reproduz a tela do cliente, e o case não divulga métricas internas.",
      contato: contatoSite.pt,
    },
    seo: {
      href: "/projetos/artigos-seo-geo/",
      titulo: "O que atualizar em cerca de 20 artigos B2B",
      assunto: "SEO de conteúdo",
      resumo: "Organizei o acompanhamento mensal para decidir quais artigos revisar e quais deixar como estavam, em vez de atualizar tudo por rotina.",
      curto: "Como uso dados de busca para decidir quais artigos revisar.",
      abertura: "Organizei o acompanhamento mensal para decidir quais artigos revisar e quais deixar como estavam, em vez de atualizar tudo por rotina.",
      assuntos: ["Search Console", "Conteúdo B2B", "Links internos"],
      tituloPagina: "O que atualizar em cerca de 20 artigos B2B · Renan Barbosa",
      descricao: "Organizei o acompanhamento mensal para decidir quais artigos revisar e quais deixar como estavam, em vez de atualizar tudo por rotina.",
      secao: "Do problema à entrega",
      passos: [
        { id: "contexto", titulo: "O problema", texto: "Publicar conteúdo sem acompanhamento torna difícil saber o que vale revisar e em que ordem." },
        { id: "acompanhamento", titulo: "A decisão", texto: "Juntei dados de busca e verificações de visibilidade em respostas de IA para separar os artigos por prioridade de revisão." },
        { id: "otimizacoes", titulo: "O que acompanho", texto: "Consultas, impressões, cliques e posição no Google, além de verificações editoriais de como o assunto aparece em respostas de IA." },
        { id: "metodo", titulo: "Como isso vira ação", texto: "De acordo com o diagnóstico, reviso título, organização do texto, links internos ou trechos que precisam de atualização." },
      ],
      nota: "Na ilustração, cada folha é um artigo; as marcadas são um exemplo de seleção. O número se refere ao volume acompanhado, não a um aumento de tráfego. Dados internos da empresa não estão neste case.",
      contato: contatoSite.pt,
    },
    video: {
      href: "/projetos/producao-videos-youtube/",
      titulo: "Da gravação ao YouTube",
      assunto: "Vídeo e YouTube",
      resumo: "Meu processo de gravação, edição, publicação e otimização de vídeos para um canal corporativo.",
      curto: "Gravação, edição e otimização de vídeos e Shorts.",
      abertura: "Como trabalho na produção de vídeos para um canal corporativo: participo da gravação, edito episódios e cortes, publico e reviso como cada vídeo aparece no canal.",
      assuntos: ["Produção de vídeo", "YouTube", "Shorts"],
      tituloPagina: "Da gravação ao YouTube · Renan Barbosa",
      descricao: "Case profissional de Renan Barbosa sobre gravação, edição, publicação de episódios e Shorts e otimização de um canal corporativo no YouTube.",
      secao: "Meu processo",
      introducao: "O episódio completo dá espaço pro assunto. Os cortes destacam uma ideia que funciona sozinha. Cada formato pede decisões diferentes na edição e na publicação.",
      passos: [
        { etapa: "Gravação", titulo: "Preparar o que vai pra câmera", texto: "Antes de gravar, é preciso saber qual assunto o vídeo vai explicar e o que a pessoa deve entender ao final. Na captação, áudio inteligível e enquadramento consistente dão uma base melhor pra edição." },
        { etapa: "Edição", titulo: "Dar ritmo sem perder o contexto", texto: "No episódio completo, corto pausas e repetições sem quebrar o raciocínio. Para os Shorts, seleciono trechos que fazem sentido sem o resto da conversa e adapto o corte ao formato vertical." },
        { etapa: "Publicação", titulo: "Deixar claro o que o vídeo entrega", texto: "Reviso título e descrição pra indicar o assunto sem prometer algo que o vídeo não aborda. Antes de publicar, confiro se o arquivo e as informações correspondem à versão certa." },
        { etapa: "Otimização", titulo: "Olhar além do vídeo isolado", texto: "Reviso a apresentação dos vídeos e como temas relacionados aparecem no canal. A ideia é facilitar dois passos: encontrar o vídeo certo e saber o que assistir depois." },
      ],
      destaque: { titulo: "Uma decisão que resume o trabalho", texto: "Nem todo trecho bom vira um Short. Se a fala precisa dos minutos anteriores pra fazer sentido, é melhor deixá-la no episódio ou escolher outro trecho. O corte tem que entregar uma ideia completa, não só chamar atenção." },
      nota: "Este case descreve o processo, sem identificar a empresa, reproduzir vídeos do canal ou divulgar métricas internas.",
      contato: { titulo: "Tem um projeto de vídeo?", texto: "Me conte o formato, o prazo e o material que você já tem.", assunto: "Projeto de edição de vídeo" },
    },
  },
  en: {
    web: {
      href: "/en/projects/institutional-website/",
      titulo: "Redesigning a B2B website",
      assunto: "WordPress",
      resumo: "The company changed its positioning. I reorganized the homepage and built a WordPress theme around the new content structure.",
      curto: "From a new page structure to publication in WordPress.",
      abertura: "The company changed its positioning. I reorganized the homepage and built a WordPress theme around the new content structure.",
      assuntos: ["WordPress", "Content architecture", "Technical SEO"],
      tituloPagina: "Redesigning a B2B website · Renan Barbosa",
      descricao: "A WordPress redesign case study covering content architecture, a new theme and technical SEO.",
      secao: "From problem to delivery",
      passos: [
        { id: "contexto", titulo: "The problem", texto: "The website needed to reflect the company’s new positioning rather than retain the structure of an earlier offering." },
        { id: "estrutura", titulo: "The decision", texto: "The page opens with the decisions the company helps customers make. Then it explains the process, results and technology." },
        { id: "implementacao", titulo: "What I delivered", texto: "Content architecture, a WordPress theme, editable fields, technical SEO and image adjustments." },
        { id: "metodo", titulo: "How I ran the project", texto: "I led the project from content to theme in four weekly phases, reviewing changes in staging before publishing." },
      ],
      nota: "The illustration shows the structure of the work. It does not reproduce the client’s site, and this case study does not share internal metrics.",
      contato: contatoSite.en,
    },
    seo: {
      href: "/en/projects/seo-geo-articles/",
      titulo: "What to update across about 20 B2B articles",
      assunto: "Content SEO",
      resumo: "I set up a monthly review to decide which articles needed work and which could stay as they were instead of updating everything by default.",
      curto: "How I use search data to decide which articles to revisit.",
      abertura: "I set up a monthly review to decide which articles needed work and which could stay as they were instead of updating everything by default.",
      assuntos: ["Search Console", "B2B content", "Internal links"],
      tituloPagina: "What to update across about 20 B2B articles · Renan Barbosa",
      descricao: "How I use search data and AI visibility checks to prioritize updates to B2B articles.",
      secao: "From problem to delivery",
      passos: [
        { id: "context", titulo: "The problem", texto: "Publishing without tracking performance makes it hard to know what to revise and in what order." },
        { id: "tracking", titulo: "The decision", texto: "I combined search data with checks on visibility in AI answers to prioritize which articles to review." },
        { id: "optimizations", titulo: "What I track", texto: "Google queries, impressions, clicks and position, plus editorial checks on how the topic appears in AI answers." },
        { id: "method", titulo: "How I turn findings into changes", texto: "Depending on what I find, I revise the title, structure, internal links or sections that need updating." },
      ],
      nota: "In the illustration, each sheet is an article; the marked ones are an example of a selection. The number refers to the articles tracked, not a traffic increase. This case study does not include internal company data.",
      contato: contatoSite.en,
    },
    video: {
      href: "/en/projects/youtube-video-production/",
      titulo: "From recording to YouTube",
      assunto: "Video and YouTube",
      resumo: "How I record, edit, publish and optimize videos for a corporate channel.",
      curto: "Recording, editing and optimizing videos and Shorts.",
      abertura: "How I produce videos for a corporate channel: I help record, edit episodes and clips, publish them and review how each video appears on the channel.",
      assuntos: ["Video production", "YouTube", "Shorts"],
      tituloPagina: "From recording to YouTube · Renan Barbosa",
      descricao: "How I record, edit, publish and optimize videos for a corporate channel.",
      secao: "My process",
      introducao: "A full episode gives the topic room to develop. Short clips highlight a single idea that stands on its own. Each format calls for different choices in editing and publishing.",
      passos: [
        { etapa: "Recording", titulo: "Preparing for the camera", texto: "Before recording, I clarify what the video should explain and what viewers should take away. Clear audio and consistent framing make editing easier." },
        { etapa: "Editing", titulo: "Finding the right pace without losing context", texto: "In full episodes, I cut pauses and repetition without interrupting the thread. For Shorts, I choose clips that make sense on their own and edit them for vertical viewing." },
        { etapa: "Publishing", titulo: "Setting clear expectations", texto: "I review the title and description to make the subject clear without promising anything the video doesn’t cover. Before publishing, I check that the file and details match the correct version." },
        { etapa: "Optimization", titulo: "Looking beyond individual videos", texto: "I review how the videos are presented and how related topics appear on the channel. The goal is to help viewers find the right video and decide what to watch next." },
      ],
      destaque: { titulo: "One editing decision that sums it up", texto: "Not every good moment makes a good Short. If a clip needs the preceding minutes to make sense, I leave it in the full episode or pick another. A short clip should deliver a complete idea, not just grab attention." },
      nota: "This case study describes the process without naming the company, reproducing its videos or sharing internal metrics.",
      contato: { titulo: "Working on a video project?", texto: "Tell me the format, your deadline and what material you already have.", assunto: "Video editing project" },
    },
  },
};
export const ordemCases: ChaveCase[] = ["web", "seo", "video"];
