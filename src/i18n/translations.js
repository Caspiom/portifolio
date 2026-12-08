export const t = {
  en: {
    nav: {
      links: ['About', 'Experience', 'Skills', 'Projects', 'Contact'],
      github: 'GitHub',
    },
    hero: {
      role: 'Full-Stack Software Engineer',
      bio: 'I build APIs and applications that run in production, focused on systems integration and on AI engineering backed by evaluation. I work with <strong>Java, Python and Rust</strong>, on <strong>AWS and Azure</strong>.',
      viewProjects: 'See my work',
      getInTouch: 'Get in touch',
      scroll: 'scroll',
      status: 'Open to opportunities',
      based: 'Salvador, BA',
      socials: 'Elsewhere',
      proof: [
        { label: 'In production', text: 'Rust API + Power BI Embedded, real client' },
        { label: 'Current', text: 'Mid-level Full-Stack at Ninot Media, international team' },
        { label: 'Education', text: 'B.Sc. Software Engineering, UCSAL 2026' },
      ],
    },
    about: {
      label: 'about',
      title: 'A bit about me',
      p1: 'I\'m graduating in software engineering at UCSAL in Salvador, and I\'ve been writing code seriously for a few years now. I got into it through audio/video production, editing and live streaming mostly, and somewhere along the way I got hooked on the software side.',
      p2: 'Right now I\'m working at <strong>Gaspari Tecnologia</strong>, managing cloud infrastructure on AWS and Azure, writing Python scripts to automate the boring parts, and building full-stack apps with Rust, Java, and React. At <strong>UCSAL\'s software factory</strong> I worked on real projects end-to-end using Java and React.',
      p3: 'What I enjoy most is integration: wiring together systems that were never meant to talk to each other, and making that run reliably. I reach for Rust when the problem calls for performance and memory safety, and Python for everything else. Lately I\'ve been applying the same rigor to AI: RAG, agents and tool-use, backed by evaluation and tests rather than guesswork.',
      stats: {
        experience: 'Years in Development',
        repos: 'GitHub Repositories',
        languages: 'Languages',
        cloud: 'Cloud Platforms',
      },
    },
    experience: {
      label: 'experience',
      title: 'Where I\'ve worked',
      jobs: [
        {
          period: 'Jan 2026 - Present',
          role: 'Full-Stack Developer (Mid-Level)',
          company: 'Ninot Media',
          location: 'Remote',
          bullets: [
            'Hands-on full-stack development on products with an international team (Spain, Argentina and Brazil): React/TypeScript on the frontend and Rust, Java or Python with PostgreSQL on the backend, depending on the project.',
            'Active in code reviews and engineering best practices across projects with different stacks.',
          ],
        },
        {
          period: 'Sep 2025 - Present',
          role: 'Junior Full-Stack Developer',
          company: 'Gaspari Tecnologia',
          location: 'Salvador, BA',
          bullets: [
            'Built a Rust (Axum) API integrating Power BI Embedded through app-owns-data (Entra ID app registration), delivering reports to end users inside the application. In production, serving a real client.',
            'Built Microsoft Graph API integrations (Entra ID authentication, SharePoint, scope-based permissions) to automate client file workflows.',
            'Developed full-stack web applications with React on the frontend and Java/Python on the backend, covering the full product lifecycle from prototyping to deploy.',
            'Wrote Python automations that cut repetitive tasks from ~2h down to ~15min.',
            'Worked with cloud environments (AWS and Azure), Docker and CI/CD to ship the applications.',
            'Administered Microsoft 365 and Google Workspace platforms (50+ users) and provided N2 technical support to internal users.',
          ],
        },
        {
          period: 'Oct 2024 - Present',
          role: 'Software Engineer',
          company: 'Fábrica de Software Acadêmica UCSAL',
          location: 'Salvador, BA',
          bullets: [
            'Full-cycle software development, from conception to deployment and maintenance.',
            'Built full-stack applications using Java and React, covering both backend services and interactive frontends.',
            'Requirements analysis, prototyping, and system implementation.',
            'Software testing for quality assurance and production environment deployments.',
          ],
        },
        {
          period: 'Jan 2020 - Oct 2024',
          role: 'Freelance Audio/Video Technician',
          company: 'M2 AudioVisual',
          location: 'Salvador, BA',
          bullets: [
            'Technical production of audio and video for artistic and corporate events.',
            'Filming, audiovisual editing, and live-stream operations.',
          ],
        },
      ],
      edu: {
        degree: 'B.Sc. Software Engineering',
        school: 'Universidade Católica do Salvador (UCSAL)',
        period: 'Jan 2023 - Dec 2026',
      },
    },
    skills: {
      label: 'skills',
      title: 'What I work with',
      groups: [
        { category: 'Languages', icon: '{ }' },
        { category: 'Cloud & Infrastructure', icon: '☁' },
        { category: 'Tools & Platforms', icon: '⚙' },
        { category: 'AI / LLM Engineering', icon: '✦' },
        { category: 'Practices', icon: '◈' },
      ],
      langNative: 'Native',
      langFluent: 'Fluent',
    },
    projects: {
      label: 'projects',
      title: 'Featured work',
      filters: { all: 'All', ai: 'AI', fullstack: 'Full-stack', frontend: 'Websites' },
      groups: { ai: 'AI / LLM', fullstack: 'Full-stack', frontend: 'Website' },
      groupHeads: { ai: 'AI / LLM Engineering', fullstack: 'Full-stack & Production', frontend: 'Front-end' },
      badges: { prod: 'Production · Real client', live: 'Live', wip: 'In development' },
      caseTag: 'Case study',
      caseLabels: { problem: 'Problem', solution: 'What I built', result: 'Result' },
      links: { code: 'Code', live: 'Live site' },
      imagePending: 'Screenshot pending',
      moreLead: '9 more projects on GitHub:',
      moreText: 'TJBA 2025 hackathon, microservices with Eureka, a neural network from scratch, PacmanIA, a Rust CLI and other experiments.',
      githubCta: 'See all on GitHub',
      items: {
        powerbi: {
          name: 'Power BI reports inside the application',
          problem: 'The client needed to show Power BI reports to end users inside their own system, without giving each of them a Microsoft account.',
          solution: 'A Rust (Axum) API using the app-owns-data model, authenticated through an Entra ID app registration, that issues the tokens and delivers the reports in the application.',
          // TODO: add a measurable result (users served, reports, hours saved).
          result: 'In production, serving a real client.',
        },
        'rag-citations': {
          name: 'Hybrid RAG with citations and evaluation',
          summary: 'Answers extractively and verifies every citation. Hybrid retrieval (BM25 + dense via RRF) and a from-scratch evaluation suite, negative results documented.',
        },
        'mcp-agent': {
          name: 'AI agent with tool-use (MCP)',
          summary: 'A ReAct agent with tool-use over the Model Context Protocol: transient-only retries, a hard cost cap and JSONL tracing. Interop tested against the official SDK.',
        },
        'rag-acl': {
          name: 'Multi-tenant RAG with ACL security',
          summary: 'ACL security trimming before ranking (default-deny), pgvector with WHERE filters and row-level security, and an isolation eval against a hand-made oracle.',
        },
        bookferry: {
          name: 'Bookferry',
          summary: 'A local-first book and comic reader with real-time sync between PC and Android. Rust + Tauri, Kotlin and SQLite, self-hostable.',
        },
        achadinhos: {
          name: 'AchadinhosBr',
          summary: 'Deals aggregator: scrapes 12 stores with Playwright, de-duplicates and posts to Telegram, Discord and X. FastAPI service and Next.js site, all on Docker Compose.',
        },
        otica: {
          name: 'Ótica Pague Menos',
          summary: 'Storefront for an optical retailer: responsive catalogue and product pages, built with React, Vite and Tailwind.',
        },
        grafica: {
          name: 'Gráfica Design Artes',
          summary: 'Website for a print and design studio: product showcase and lead capture, built with React and Vite.',
        },
      },
    },
    contact: {
      label: 'contact',
      title: 'Let\'s talk',
      desc: 'Open to opportunities, freelance work, or just talking shop. Email is best.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Location',
      location: 'Salvador, Bahia, Brazil',
      cta: 'Send an email',
      marquee: ['<h1>contact</h1>', '<p>drop me a line</p>', '<a>lucas gaspari</a>'],
    },
    game: {
      label: 'just for fun',
      title: 'Kill some time',
      desc: 'Bored scrolling? Here\'s a Space Invaders. Arrow keys / WASD to move, Space to shoot.',
      controls: 'Arrow keys / WASD to move · Space to shoot',
      play: 'Play',
      retry: 'Try Again',
      playAgain: 'Play Again',
      gameOver: 'Game Over',
      win: 'You cleared it!',
    },
    footer: {
      built: 'Designed & Built by',
      backToTop: 'Back to top',
    },
  },

  pt: {
    nav: {
      links: ['Sobre', 'Experiência', 'Habilidades', 'Projetos', 'Contato'],
      github: 'GitHub',
    },
    hero: {
      role: 'Engenheiro de Software Full-Stack',
      bio: 'Construo APIs e aplicações em produção, com foco em integração de sistemas e em engenharia de IA medida com avaliação. Trabalho com <strong>Java, Python e Rust</strong>, na <strong>AWS e Azure</strong>.',
      viewProjects: 'Ver meus projetos',
      getInTouch: 'Entrar em contato',
      scroll: 'rolar',
      status: 'Aberto a oportunidades',
      based: 'Salvador, BA',
      socials: 'Em outros lugares',
      proof: [
        { label: 'Em produção', text: 'API em Rust + Power BI Embedded, cliente real' },
        { label: 'Atual', text: 'Full-Stack Pleno na Ninot Media, time internacional' },
        { label: 'Formação', text: 'Bacharel em Engenharia de Software, UCSAL 2026' },
      ],
    },
    about: {
      label: 'sobre',
      title: 'Um pouco sobre mim',
      p1: 'Sou formando em engenharia de software na UCSAL, em Salvador, e escrevo código de forma séria há alguns anos. Comecei pela produção audiovisual, mais edição e transmissão ao vivo, e em algum momento fui fisgado pelo lado do software.',
      p2: 'Hoje trabalho na <strong>Gaspari Tecnologia</strong>, gerenciando infraestrutura em nuvem na AWS e Azure, escrevendo scripts Python para automatizar tarefas operacionais e desenvolvendo aplicações full-stack com Rust, Java e React. Na <strong>fábrica de software da UCSAL</strong> trabalhei em projetos reais do início ao fim com Java e React.',
      p3: 'O que mais gosto é de integração: conectar sistemas que não foram feitos para conversar e fazer isso rodar de forma confiável. Uso Rust quando o problema pede desempenho e segurança de memória, e Python para todo o resto. Ultimamente venho levando esse mesmo rigor para a IA: RAG, agentes e tool-use, sempre com avaliação (evals) e testes, não no chute.',
      stats: {
        experience: 'Anos em Desenvolvimento',
        repos: 'Repositórios no GitHub',
        languages: 'Linguagens',
        cloud: 'Plataformas Cloud',
      },
    },
    experience: {
      label: 'experiência',
      title: 'Onde trabalhei',
      jobs: [
        {
          period: 'Jan 2026 - Atual',
          role: 'Desenvolvedor Full-Stack (Pleno)',
          company: 'Ninot Media',
          location: 'Remoto',
          bullets: [
            'Desenvolvimento full-stack hands-on em produtos com time internacional (Espanha, Argentina e Brasil): React/TypeScript no front e Rust, Java ou Python com PostgreSQL no back, conforme o projeto.',
            'Atuação em code reviews e boas práticas de engenharia em projetos com stacks diferentes.',
          ],
        },
        {
          period: 'Set 2025 - Atual',
          role: 'Desenvolvedor Full-Stack Júnior',
          company: 'Gaspari Tecnologia',
          location: 'Salvador, BA',
          bullets: [
            'Desenvolvi uma API em Rust (Axum) que integra o Power BI Embedded no modelo app-owns-data (autenticação via registro de app no Entra ID), entregando relatórios a usuários finais direto na aplicação. Em produção, com cliente real.',
            'Construí integrações com a Microsoft Graph API (autenticação via Entra ID, SharePoint, permissionamento por escopo) para automatizar fluxos de arquivos de clientes.',
            'Desenvolvi aplicações web full-stack com React no frontend e Java/Python no backend, cobrindo todo o ciclo do produto, da prototipação ao deploy.',
            'Criei automações em Python que reduziram tarefas repetitivas de ~2h para ~15min.',
            'Trabalhei com ambientes de nuvem (AWS e Azure), Docker e CI/CD na entrega das aplicações.',
            'Administrei plataformas Microsoft 365 e Google Workspace (+50 usuários) e prestei suporte técnico N2 a usuários internos.',
          ],
        },
        {
          period: 'Out 2024 - Atual',
          role: 'Engenheiro de Software',
          company: 'Fábrica de Software Acadêmica UCSAL',
          location: 'Salvador, BA',
          bullets: [
            'Desenvolvimento completo de software, da concepção à implantação e manutenção.',
            'Construção de aplicações full-stack utilizando Java e React, cobrindo desde serviços backend até interfaces interativas.',
            'Análise de requisitos, elaboração de protótipos e implementação de sistemas.',
            'Testes de software para garantia de qualidade e implantação em ambiente de produção.',
          ],
        },
        {
          period: 'Jan 2020 - Out 2024',
          role: 'Freelancer, Técnico em Áudio e Vídeo',
          company: 'M2 AudioVisual',
          location: 'Salvador, BA',
          bullets: [
            'Produção técnica de áudio e vídeo para eventos artísticos e corporativos.',
            'Filmagem, edição audiovisual e operação de transmissões ao vivo.',
          ],
        },
      ],
      edu: {
        degree: 'Bacharelado em Engenharia de Software',
        school: 'Universidade Católica do Salvador (UCSAL)',
        period: 'Jan 2023 - Dez 2026',
      },
    },
    skills: {
      label: 'habilidades',
      title: 'Com o que trabalho',
      groups: [
        { category: 'Linguagens', icon: '{ }' },
        { category: 'Cloud & Infraestrutura', icon: '☁' },
        { category: 'Ferramentas & Plataformas', icon: '⚙' },
        { category: 'Engenharia de IA / LLM', icon: '✦' },
        { category: 'Práticas', icon: '◈' },
      ],
      langNative: 'Nativo',
      langFluent: 'Fluente',
    },
    projects: {
      label: 'projetos',
      title: 'Projetos em destaque',
      filters: { all: 'Todos', ai: 'IA', fullstack: 'Full-stack', frontend: 'Sites' },
      groups: { ai: 'IA / LLM', fullstack: 'Full-stack', frontend: 'Site' },
      groupHeads: { ai: 'Engenharia de IA / LLM', fullstack: 'Full-stack & Produção', frontend: 'Front-end' },
      badges: { prod: 'Produção · Cliente real', live: 'Ao vivo', wip: 'Em desenvolvimento' },
      caseTag: 'Estudo de caso',
      caseLabels: { problem: 'Problema', solution: 'O que fiz', result: 'Resultado' },
      links: { code: 'Código', live: 'Site ao vivo' },
      imagePending: 'Print pendente',
      moreLead: 'Mais 9 projetos no GitHub:',
      moreText: 'hackathon do TJBA 2025, microsserviços com Eureka, rede neural do zero, PacmanIA, uma CLI em Rust e outros experimentos.',
      githubCta: 'Ver todos no GitHub',
      items: {
        powerbi: {
          name: 'Relatórios Power BI dentro da aplicação',
          problem: 'O cliente precisava mostrar relatórios do Power BI aos usuários finais dentro do próprio sistema, sem dar a cada um uma conta Microsoft.',
          solution: 'API em Rust (Axum) no modelo app-owns-data, autenticada por registro de app no Entra ID, que gera os tokens e entrega os relatórios na aplicação.',
          // TODO: acrescentar um resultado medido (usuários atendidos, relatórios, horas economizadas).
          result: 'Em produção, atendendo cliente real.',
        },
        'rag-citations': {
          name: 'RAG híbrido com citações e avaliação',
          summary: 'Responde de forma extrativa e verifica cada citação. Busca híbrida (BM25 + denso via RRF) e suíte de avaliação própria, com os resultados negativos documentados.',
        },
        'mcp-agent': {
          name: 'Agente de IA com tool-use (MCP)',
          summary: 'Agente ReAct com tool-use via Model Context Protocol: retry só em falhas transitórias, teto de custo e tracing em JSONL. Interoperabilidade testada contra o SDK oficial.',
        },
        'rag-acl': {
          name: 'RAG multi-tenant com segurança por ACL',
          summary: 'Security trimming por ACL antes do ranking (default-deny), pgvector com filtro WHERE e row-level security, e um eval de isolamento contra gabarito feito à mão.',
        },
        bookferry: {
          name: 'Bookferry',
          summary: 'Leitor de livros e quadrinhos local-first, com sincronização em tempo real entre PC e Android. Rust + Tauri, Kotlin e SQLite, self-hostable.',
        },
        achadinhos: {
          name: 'AchadinhosBr',
          summary: 'Agregador de promoções: raspa 12 lojas com Playwright, remove duplicatas e publica no Telegram, Discord e X. API FastAPI e site em Next.js, tudo em Docker Compose.',
        },
        otica: {
          name: 'Ótica Pague Menos',
          summary: 'Vitrine online de uma ótica: catálogo responsivo e páginas de produto, feita com React, Vite e Tailwind.',
        },
        grafica: {
          name: 'Gráfica Design Artes',
          summary: 'Site de uma gráfica e estúdio de design: vitrine de produtos e captação de contato, feito com React e Vite.',
        },
      },
    },
    contact: {
      label: 'contato',
      title: 'Vamos conversar',
      desc: 'Aberto a oportunidades, freelas ou só trocar uma ideia sobre tecnologia. E-mail é o melhor jeito.',
      emailLabel: 'E-mail',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Localização',
      location: 'Salvador, Bahia, Brasil',
      cta: 'Enviar e-mail',
      marquee: ['<h1>contato</h1>', '<p>vamos conversar</p>', '<a>lucas gaspari</a>'],
    },
    game: {
      label: 'só pra divertir',
      title: 'Mate o tempo',
      desc: 'Entediado rolando a página? Aqui tem um Space Invaders. Setas / WASD pra mover, Espaço pra atirar.',
      controls: 'Setas / WASD pra mover · Espaço pra atirar',
      play: 'Jogar',
      retry: 'Tentar de novo',
      playAgain: 'Jogar de novo',
      gameOver: 'Game Over',
      win: 'Você zerou!',
    },
    footer: {
      built: 'Desenhado & Desenvolvido por',
      backToTop: 'Voltar ao topo',
    },
  },
}

/**
 * Section index and its Japanese counterpart, used by the section headers.
 * Neither value is localised, so they live outside `t` instead of being
 * duplicated across both locales.
 */
export const sectionMeta = {
  about:      { index: '01', ja: '私について' },
  experience: { index: '02', ja: '経歴' },
  skills:     { index: '03', ja: '技術' },
  projects:   { index: '04', ja: '作品' },
  contact:    { index: '05', ja: '連絡' },
}
