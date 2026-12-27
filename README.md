# Anatomy of Computers

Site de notas de estudo em arquitetura e organização de computadores, com
conteúdo em português, diagramas SVG e laboratórios interativos executados no
navegador.

## Stack

- React 18 + TypeScript + Vite 6
- MDX (`@mdx-js/rollup`) para o conteúdo das seções
- CSS próprio em `src/styles/editorial.css` (tema claro/escuro, layout editorial)
- Roteamento por hash (`#/cap/<slug>`), compatível com GitHub Pages

## Desenvolvimento

```bash
npm install
npm run dev        # servidor local
npm run typecheck  # verificação de tipos
npm run build      # build de produção em dist/
npm run preview    # pré-visualiza o build
```

## Estrutura

- `src/pages/` — capa e página de seção
- `src/components/` — layout, primitivas editoriais, diagramas e labs interativos
- `src/content/chapters.ts` — metadados do sumário (capítulos publicados e planejados)
- `src/content/ch*/` — arquivos MDX das seções
- `src/content/registry/` — componentes e MDX carregados sob demanda por capítulo
- `public/images/` — pranchas em WebP usadas em produção
- `media/plates-originals/` — JPEGs originais e imagens ainda não referenciadas
  (fora de `public/` para não entrarem no bundle publicado)

## Publicação

O workflow `.github/workflows/deploy-pages.yml` roda `typecheck` e `build` a cada
push em `main` e publica `dist/` no GitHub Pages.

## Regras editoriais

As regras pedagógicas de escrita ficam em `.agents/rules/writing-rules.md`
(sem referências antecipadas a seções futuras, remissões apenas a conteúdo já
apresentado e definição antes do jargão).
