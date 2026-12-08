export const t = {
  en: {
    nav: {
      links: ['About', 'Experience', 'Skills', 'Projects', 'Contact'],
      github: 'GitHub',
    },
    hero: {
      greeting: '// Salvador, BA',
      roleBig: 'Software Engineer',
      student: 'Full-Stack · graduating in Software Engineering, Dec 2026',
      bio: 'I build and maintain full-stack applications and APIs in production, with a focus on systems integration, reliability and backend work. I work with <strong>Java, Python and Rust</strong>, across <strong>AWS and Azure</strong>, and I bring the same engineering rigor to AI: <strong>RAG, agents and evaluation</strong>. Graduating in Software Engineering at <strong>UCSAL</strong>.',
      viewProjects: 'See my work',
      getInTouch: 'Get in touch',
      scroll: 'scroll',
      status: 'Open to opportunities',
      based: 'Salvador, BA',
      socials: 'Elsewhere',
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
      title: 'Things I\'ve built',
      otherTitle: 'other stuff',
      githubCta: 'All my repos on GitHub →',
      prodBadge: 'Production · Real client',
      wipBadge: 'In development',
      liveBadge: 'Live',
      groups: {
        ai: 'AI / LLM Engineering',
        fullstack: 'Full-stack & Production',
        frontend: 'Front-end',
        systems: 'Systems & experiments',
      },
      items: [
        {
          name: 'Power BI Embedded Reports (Rust API)',
          description: 'A Rust (Axum) API that integrates Power BI Embedded using app-owns-data, authenticating through an Entra ID app registration to deliver reports to end users right inside the application. In production, serving a real client.',
        },
        {
          name: 'Hybrid RAG with Citations & Eval',
          description: 'A hybrid retrieval system (BM25 + dense via RRF) that answers extractively and verifies every citation, paired with a from-scratch evaluation suite. Built to be measured, not just demoed. Results, including the negative ones, are documented honestly.',
        },
        {
          name: 'AI Agent with Tool-Use (MCP)',
          description: 'A ReAct agent with tool-use over the Model Context Protocol: transient-only retries, a hard cost cap and JSONL tracing. The policy is enforced by rules, and interop is proven against the official MCP SDK.',
        },
        {
          name: 'Multi-tenant RAG with ACL Security',
          description: 'Retrieval-augmented generation with security trimming by ACL applied before ranking (default-deny), a pgvector retriever enforcing both WHERE filters and row-level security, and an isolation eval written against a hand-made oracle.',
        },
        {
          name: 'Bookferry',
          description: 'A local-first book and comic reader with real-time sync between PC and Android. Rust + Tauri core, Kotlin on Android, SQLite for storage, and self-hostable. Live demo and docs online.',
        },
        {
          name: 'AchadinhosBr',
          description: 'Full-stack deals aggregator. The Python backend scrapes 12 stores with Playwright, classifies and de-duplicates the results, rewrites them as affiliate links and publishes to Telegram, Discord and X on a schedule. A FastAPI service serves the same catalogue to the Next.js site, with search, filters and pagination, all orchestrated with Docker Compose.',
        },
        {
          name: 'Ótica Pague Menos',
          description: 'Storefront for an optical retailer, built with React, Vite and Tailwind: a responsive catalogue, product pages and a clean, fast interface.',
        },
        {
          name: 'Gráfica Design Artes',
          description: 'Website for a print and design studio, built with React and Vite: product showcase and lead capture, focused on performance and clarity.',
        },
        {
          name: 'HACKATHON-TJBA-2025',
          description: 'Full-stack solution built for the TJBA 2025 hackathon, serving the Tribunal de Justiça da Bahia: Java and Spring Boot on the backend, React on the frontend.',
        },
        {
          name: 'Microservices with Eureka (Spring Boot)',
          description: 'Microservices architecture using Netflix Eureka for service discovery and Spring Boot, with independent services registering and finding each other at runtime.',
        },
        {
          name: 'Neural Network From Scratch',
          description: 'A neural network built from the ground up in Python, no ML frameworks, just math and code to understand how deep learning actually works.',
        },
        {
          name: 'PacmanIA',
          description: 'An intelligent agent that plays Pac-Man using AI pathfinding algorithms, built entirely in Python.',
        },
        {
          name: 'TodoList CLI (Rust)',
          description: 'A simple but solid command-line to-do list manager written in Rust. Fast, minimal, and memory-safe.',
        },
        {
          name: 'Google Workspace User Filter',
          description: 'CLI tool for analyzing and filtering Google Workspace users. Handy for IT admins managing large orgs.',
        },
        {
          name: 'DiscordBotAi',
          description: 'A Discord bot with an AI personality, built in Python. Responds to messages with generated content.',
        },
        {
          name: 'PDF to CSV',
          description: 'A Python utility to extract and convert data from PDF files into structured CSV format.',
        },
        {
          name: 'flappyfox',
          description: 'A Flappy Bird clone written in Rust. A fun little systems programming exercise with game loop logic.',
        },
      ],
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
      greeting: '// Salvador, BA',
      roleBig: 'Engenheiro de Software',
      student: 'Full-Stack · formando em Engenharia de Software (dez/2026)',
      bio: 'Construo e mantenho aplicações full-stack e APIs em produção, com foco em integração de sistemas, confiabilidade e backend. Trabalho com <strong>Java, Python e Rust</strong>, em ambientes <strong>AWS e Azure</strong>, e levo o mesmo rigor de engenharia para IA: <strong>RAG, agentes e avaliação (evals)</strong>. Formando em Engenharia de Software na <strong>UCSAL</strong>.',
      viewProjects: 'Ver meus projetos',
      getInTouch: 'Entrar em contato',
      scroll: 'rolar',
      status: 'Aberto a oportunidades',
      based: 'Salvador, BA',
      socials: 'Em outros lugares',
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
      title: 'O que construí',
      otherTitle: 'outras coisas',
      githubCta: 'Todos os repositórios no GitHub →',
      prodBadge: 'Produção · Cliente real',
      wipBadge: 'Em desenvolvimento',
      liveBadge: 'Ao vivo',
      groups: {
        ai: 'Engenharia de IA / LLM',
        fullstack: 'Full-stack & Produção',
        frontend: 'Front-end',
        systems: 'Sistemas & experimentos',
      },
      items: [
        {
          name: 'Relatórios Power BI Embedded (API em Rust)',
          description: 'API em Rust (Axum) que integra o Power BI Embedded no modelo app-owns-data, com autenticação via registro de app no Entra ID, entregando relatórios a usuários finais direto na aplicação. Em produção, atendendo cliente real.',
        },
        {
          name: 'RAG Híbrido com Citações e Avaliação',
          description: 'Sistema de recuperação híbrido (BM25 + denso via RRF) que responde de forma extrativa e verifica cada citação, acompanhado de uma suíte de avaliação feita do zero. Construído para ser medido, não só demonstrado. Os resultados, inclusive os negativos, estão documentados com honestidade.',
        },
        {
          name: 'Agente de IA com Tool-Use (MCP)',
          description: 'Agente ReAct com tool-use via Model Context Protocol: retry só em falhas transitórias, teto de custo duro e tracing em JSONL. A política é aplicada por regras, e a interoperabilidade é comprovada contra o SDK oficial do MCP.',
        },
        {
          name: 'RAG Multi-tenant com Segurança por ACL',
          description: 'Geração aumentada por recuperação com security trimming por ACL aplicado antes do ranking (default-deny), retriever em pgvector com filtro WHERE + row-level security, e um eval de isolamento escrito contra um gabarito feito à mão.',
        },
        {
          name: 'Bookferry',
          description: 'Leitor de livros e quadrinhos local-first com sincronização em tempo real entre PC e Android. Núcleo em Rust + Tauri, Kotlin no Android, SQLite para armazenamento e self-hostable. Demo e documentação no ar.',
        },
        {
          name: 'AchadinhosBr',
          description: 'Agregador de promoções full-stack. O backend em Python raspa 12 lojas com Playwright, classifica, remove duplicatas, converte em links de afiliado e publica no Telegram, Discord e X em intervalos agendados. Uma API FastAPI serve o mesmo catálogo para o site em Next.js, com busca, filtros e paginação, tudo orquestrado com Docker Compose.',
        },
        {
          name: 'Ótica Pague Menos',
          description: 'Vitrine online para uma ótica, feita com React, Vite e Tailwind: catálogo responsivo, páginas de produto e uma interface limpa e rápida.',
        },
        {
          name: 'Gráfica Design Artes',
          description: 'Site para uma gráfica e estúdio de design, feito com React e Vite: vitrine de produtos e captação de contato, com foco em performance e clareza.',
        },
        {
          name: 'HACKATHON-TJBA-2025',
          description: 'Solução full-stack desenvolvida no hackathon do TJBA 2025 para o Tribunal de Justiça da Bahia: backend em Java com Spring Boot e frontend em React.',
        },
        {
          name: 'Microsserviços com Eureka (Spring Boot)',
          description: 'Arquitetura de microsserviços usando Netflix Eureka para descoberta de serviços e Spring Boot, com serviços independentes se registrando e se encontrando em tempo de execução.',
        },
        {
          name: 'Neural Network From Scratch',
          description: 'Uma rede neural feita do zero em Python, sem frameworks de ML, só matemática e código para entender como o deep learning funciona por dentro.',
        },
        {
          name: 'PacmanIA',
          description: 'Um agente inteligente que joga Pac-Man usando algoritmos de pathfinding com IA, desenvolvido inteiramente em Python.',
        },
        {
          name: 'TodoList CLI (Rust)',
          description: 'Um gerenciador de tarefas por linha de comando simples e sólido escrito em Rust. Rápido, minimalista e com segurança de memória.',
        },
        {
          name: 'Filtro de Usuários do Google Workspace',
          description: 'Ferramenta CLI para análise e filtragem de usuários do Google Workspace. Útil para administradores de TI em grandes organizações.',
        },
        {
          name: 'DiscordBotAi',
          description: 'Um bot do Discord com personalidade de IA, desenvolvido em Python. Responde a mensagens com conteúdo gerado por IA.',
        },
        {
          name: 'PDF para CSV',
          description: 'Um utilitário Python para extrair e converter dados de arquivos PDF em formato CSV estruturado.',
        },
        {
          name: 'flappyfox',
          description: 'Um clone do Flappy Bird escrito em Rust. Um exercício divertido de programação de sistemas com lógica de game loop.',
        },
      ],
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
