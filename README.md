# Manual Startup

Site em Next.js que organiza o guia "Da ideia ao Exit" e apresenta timelines (fase inicial e ciclo recorrente) com visual moderno e responsivo.

## Tecnologias
- Next.js (App Router, TypeScript)
- Tailwind CSS
- React Markdown (renderização do conteúdo em Markdown)

## Como rodar localmente
1. Requisitos: Node 18+
2. Instale dependências:
   npm install
3. Desenvolver:
   npm run dev
4. Abra no navegador: http://localhost:3000/

## Estrutura principal
- app/: páginas e layout (App Router)
- content/: arquivos .md do manual e _index.json
- timelines/: CSVs com as fases (inicial e recorrente)
- scripts/docx-to-md.js: conversão DOCX → Markdown
- tailwind.config.js: configuração de estilos

## Deploy
- Recomendado Vercel: importando o repositório, as configurações padrão do Next.js já funcionam.

## Licença
Defina aqui a licença do projeto, se desejar.