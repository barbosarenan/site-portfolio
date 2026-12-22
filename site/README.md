# Site do Renan Barbosa

Portfólio pessoal em Astro, com geração estática, sitemap, Open Graph e dados estruturados.

## Desenvolvimento

Rodar localmente:

~~~bash
cd site
npm install
npm run dev
~~~

Build de produção:

~~~bash
cd site
npm run build
npm run preview
~~~

## Arquitetura

~~~
site/
  public/portfolio/       sistema visual (portfolio.css, tokens dos temas claro e escuro no topo), ilustrações e scripts
  src/
    portfolio/            conteúdo da home, sobre e cases, PT e EN
    marca/logo.svg       logo do cabeçalho; o favicon fica em public/favicon.svg e favicon.ico
    components/           PortfolioView (essas páginas), Moldura (Projetos, Serviços, 404), cabeçalho e rodapé
    components/paginas/   Projetos e Serviços, PT e EN (recebe idioma)
    dados/perfil.ts       conteúdo profissional centralizado
    dados/servicos.ts     textos da página de serviços, PT e EN
    layouts/Portfolio.astro  estrutura, metadata e dados estruturados
    pages/                rotas do site
  astro.config.mjs
  package.json
  package-lock.json
  vercel.json             configuração de build e headers
.github/workflows/site.yml
~~~

## Conteúdo

As informações profissionais recorrentes ficam em:

site/src/dados/perfil.ts

## Vercel

O projeto usa site/ como Root Directory na Vercel. Por isso o vercel.json fica dentro de site/: na raiz do repositório ele é ignorado. O arquivo mantém o framework como Astro, define npm ci + npm run build e adiciona headers de segurança.

Antes de usar um domínio próprio, atualize a propriedade site em astro.config.mjs e o sitemap em public/robots.txt.

## Princípios

- conteúdo profissional sem métricas inventadas;
- IA como ferramenta de aceleração e auditoria, não como substituta de julgamento;
- performance por simplicidade;
- poucas dependências;
- SEO técnico como parte do produto, não como acabamento.
