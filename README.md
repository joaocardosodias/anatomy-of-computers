# Anatomy of Computers

Caderno visual e interativo explorando arquitetura de computadores — da porta lógica até a inferência moderna de LLMs — com estética editorial *broadsheet* (papel claro, serifa clássica, filetes finos e único acento azul cobalto com hachura diagonal nos elementos em foco).

Construído com **Vite + React + TypeScript + MDX** para total liberdade nas ilustrações SVG e simulações interativas, sem temas engessados de documentação.

## Como rodar localmente

```bash
npm install
npm run dev
```

Outros comandos:

- `npm run typecheck` — verifica tipos TypeScript (`tsc --noEmit`)
- `npm run build` — gera a build estática em `dist/` (pronta para GitHub Pages / Cloudflare Pages)
- `npm run preview` — pré-visualiza a build de produção localmente

## Como adicionar um novo capítulo

1. Crie um arquivo `.mdx` em `src/content/`, por exemplo `src/content/02-portas-logicas-e-somadores.mdx`.
2. Use livremente os componentes editoriais já prontos (`<BroadsheetColumns>`, `<BroadsheetCol>`, `<BroadsheetSpan>`, `<SectionHeading>`, `<DropCapParagraph>`, `<RuleBand>`, `<FramedBox>`, `<AcademicTable>`, `<ProcessFlow>`, `<MilestoneTimeline>`, `<SourcesFooter>`) e qualquer novo componente interativo criado em `src/components/interactive/`.
3. Registre o capítulo em `src/content/chapters.ts` (alterando `status` para `"published"` e importando o `.mdx`).
