/**
 * Projects shown in the Projects section.
 *
 * Text (name, summary, case study) lives in i18n/translations.js under
 * `projects.items[id]`, keyed by the same `id`, so adding or reordering a
 * project here can never misalign it with its copy.
 *
 * Screenshots: every project has an `image` slot. While `image` is null the
 * card shows, in `npm run dev` only, a placeholder with `imageHint`, the
 * description of what the picture should show. In the production build an
 * empty slot is simply left out. To add a picture, save it as
 * public/projects/<id>.webp and set `image: '/projects/<id>.webp'`.
 * The full list is in docs/PRINTS.md.
 */

export const caseStudy = {
  id: 'powerbi',
  group: 'fullstack',
  badge: 'prod',
  tags: ['Rust', 'Axum', 'Power BI Embedded', 'Entra ID', 'REST'],
  links: [], // client code is private
  image: '/projects/powerbi.webp',
  imageHint:
    'Print do relatório Power BI embutido na aplicação (com dados fictícios ou borrados) ' +
    'ou diagrama da arquitetura: Aplicação → API Rust (Axum) → Entra ID → Power BI Embedded. ' +
    'Proporção 4:3, por volta de 1200×900.',
}

export const projects = [
  {
    id: 'rag-citations',
    group: 'ai',
    tags: ['Python', 'RAG', 'BM25 + denso', 'Evals'],
    links: [{ kind: 'code', href: 'https://github.com/Caspiom/rag-citacoes-eval' }],
    image: null,
    imageHint: 'Gráfico ou tabela com as métricas da suíte de avaliação (ex.: precisão das citações por configuração).',
  },
  {
    id: 'mcp-agent',
    group: 'ai',
    tags: ['Python', 'Agents', 'MCP', 'Tracing'],
    links: [{ kind: 'code', href: 'https://github.com/Caspiom/agente-mcp-tooluse' }],
    image: null,
    imageHint: 'Print do terminal com uma execução do agente (passos ReAct, chamadas de ferramenta e custo) ou trecho do trace JSONL.',
  },
  {
    id: 'rag-acl',
    group: 'ai',
    tags: ['Python', 'RAG', 'pgvector', 'ACL'],
    links: [{ kind: 'code', href: 'https://github.com/Caspiom/rag-multitenant-acl' }],
    image: '/projects/rag-acl.webp',
    imageHint: 'Diagrama do fluxo: consulta → filtro por ACL (default-deny) → pgvector com RLS → ranking. Ou o resultado do eval de isolamento.',
  },
  {
    id: 'bookferry',
    group: 'fullstack',
    badge: 'live',
    tags: ['Rust', 'Tauri', 'Kotlin', 'SQLite'],
    links: [
      { kind: 'live', href: 'https://bookferry.gaspari.dev' },
      { kind: 'code', href: 'https://github.com/Caspiom/bookferry' },
    ],
    image: '/projects/bookferry.webp',
    imageHint: 'Print do app aberto no PC com um livro ou quadrinho, de preferência ao lado do Android mostrando a mesma página sincronizada.',
  },
  {
    id: 'achadinhos',
    group: 'fullstack',
    badge: 'wip',
    tags: ['Python', 'FastAPI', 'Next.js', 'Playwright', 'Docker'],
    links: [{ kind: 'code', href: 'https://github.com/Caspiom/Deals-Bot' }],
    image: null,
    imageHint: 'Print do site Next.js com a lista de promoções e os filtros, ou de uma postagem automática no Telegram.',
  },
  {
    id: 'otica',
    group: 'frontend',
    badge: 'live',
    tags: ['React', 'Vite', 'Tailwind'],
    links: [
      { kind: 'live', href: 'https://www.oticaspaguemenos.com.br/' },
      { kind: 'code', href: 'https://github.com/Caspiom/OticaPagueMenos' },
    ],
    image: '/projects/otica.webp',
    imageHint: 'Print da página inicial do site no desktop (pode incluir uma versão mobile ao lado).',
  },
  {
    id: 'grafica',
    group: 'frontend',
    badge: 'live',
    tags: ['React', 'Vite'],
    links: [
      { kind: 'live', href: 'https://designartesgraficas.com.br/' },
      { kind: 'code', href: 'https://github.com/Caspiom/GraficaDesignArtes' },
    ],
    image: '/projects/grafica.webp',
    imageHint: 'Print da página inicial do site no desktop (pode incluir uma versão mobile ao lado).',
  },
]

/** Filter tabs, in order. `all` shows everything. */
export const projectFilters = ['all', 'ai', 'fullstack', 'frontend']
