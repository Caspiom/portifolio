# Prints dos projetos

Cada card da seção **Projetos** tem um espaço para imagem. Enquanto a imagem
não existe, o espaço aparece só no `npm run dev`, como uma caixa tracejada
com a descrição abaixo. No build de produção o espaço vazio some e o card
fica só com o texto.

## Como adicionar um print

1. Salve a imagem em `public/projects/<id>.webp` (o nome exato está na tabela).
2. Em `src/data/projects.js`, no projeto correspondente, troque
   `image: null` por `image: '/projects/<id>.webp'`.

Dicas: use `.webp` com até ~200 KB. O estudo de caso usa proporção 4:3
(por volta de 1200×900); os outros cards usam uma faixa estreita à esquerda,
então prefira imagens em que o assunto esteja no centro.
Não mostre dados de clientes: use dados fictícios ou borre.

## O que vai em cada lugar

| Projeto | Arquivo | O que mostrar |
| --- | --- | --- |
| Relatórios Power BI (estudo de caso) | `public/projects/powerbi.webp` | Print do relatório Power BI embutido na aplicação, com dados fictícios ou borrados, **ou** um diagrama da arquitetura: Aplicação → API Rust (Axum) → Entra ID → Power BI Embedded. 4:3, ~1200×900. |
| RAG híbrido com citações | `public/projects/rag-citations.webp` | Gráfico ou tabela com as métricas da suíte de avaliação (ex.: precisão das citações por configuração). |
| Agente de IA (MCP) | `public/projects/mcp-agent.webp` | Print do terminal com uma execução do agente (passos ReAct, chamadas de ferramenta e custo) ou trecho do trace JSONL. |
| RAG multi-tenant com ACL | `public/projects/rag-acl.webp` | Diagrama do fluxo: consulta → filtro por ACL (default-deny) → pgvector com RLS → ranking. Ou o resultado do eval de isolamento. |
| Bookferry | `public/projects/bookferry.webp` | App aberto no PC com um livro ou quadrinho, de preferência ao lado do Android mostrando a mesma página sincronizada. |
| AchadinhosBr | `public/projects/achadinhos.webp` | Site Next.js com a lista de promoções e os filtros, ou uma postagem automática no Telegram. |
| Ótica Pague Menos | `public/projects/otica.webp` | Página inicial do site no desktop (pode ter a versão mobile ao lado). |
| Gráfica Design Artes | `public/projects/grafica.webp` | Página inicial do site no desktop (pode ter a versão mobile ao lado). |

## Outro detalhe pendente

O campo **Resultado** do estudo de caso do Power BI diz só "Em produção,
atendendo cliente real". Se tiver um número (usuários atendidos, relatórios,
horas economizadas), coloque em `src/i18n/translations.js`, em
`projects.items.powerbi.result` (PT e EN). Tem um `TODO` marcando o lugar.
