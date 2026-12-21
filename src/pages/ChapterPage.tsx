import { MDXProvider } from "@mdx-js/react";
import {
  AcademicTable,
  BroadsheetCol,
  BroadsheetColumns,
  BroadsheetSpan,
  DropCapParagraph,
  FramedBox,
  MilestoneTimeline,
  ProcessFlow,
  RuleBand,
  SectionHeading,
  SourcesFooter,
} from "../components/EditorialPrimitives";
import { AbstractionLayersDemo } from "../components/interactive/AbstractionLayersDemo";
import { BrailleCellDemo } from "../components/interactive/BrailleCellDemo";
import { MorseTreeDemo } from "../components/interactive/MorseTreeDemo";
import { PositionalBaseDemo } from "../components/interactive/PositionalBaseDemo";
import { TriStateBusDemo } from "../components/interactive/TriStateBusDemo";
import { VonNeumannCycleDemo } from "../components/interactive/VonNeumannCycleDemo";
import type { ChapterMeta } from "../content/chapters";
import { CHAPTERS } from "../content/chapters";

const MDX_COMPONENTS = {
  BroadsheetColumns,
  BroadsheetCol,
  BroadsheetSpan,
  SectionHeading,
  DropCapParagraph,
  RuleBand,
  FramedBox,
  AcademicTable,
  MilestoneTimeline,
  ProcessFlow,
  SourcesFooter,
  MorseTreeDemo,
  BrailleCellDemo,
  PositionalBaseDemo,
  AbstractionLayersDemo,
  TriStateBusDemo,
  VonNeumannCycleDemo,
};

export function ChapterPage({ chapter }: { chapter: ChapterMeta }) {
  const ChapterContent = chapter.component;
  const currentIdx = CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const nextPublished = CHAPTERS.slice(currentIdx + 1).find(
    (c) => c.status === "published"
  );
  const prevPublished = [...CHAPTERS.slice(0, currentIdx)]
    .reverse()
    .find((c) => c.status === "published");

  return (
    <article>
      {ChapterContent ? (
        <MDXProvider components={MDX_COMPONENTS}>
          <ChapterContent components={MDX_COMPONENTS} />
        </MDXProvider>
      ) : (
        <header className="masthead">
          <p className="masthead-eyebrow">Em breve</p>
          <h1 className="masthead-title masthead-title--chapter">
            {chapter.title}
          </h1>
          <p className="masthead-subtitle">{chapter.subtitle}</p>
        </header>
      )}

      <nav className="chapter-nav" aria-label="Navegação entre capítulos">
        {prevPublished ? (
          <a
            href={`#/cap/${prevPublished.slug}`}
            className="chapter-nav-link"
          >
            ← Cap. {prevPublished.number}
          </a>
        ) : (
          <a href="#/" className="chapter-nav-link">
            ← Voltar à capa
          </a>
        )}

        {nextPublished ? (
          <a
            href={`#/cap/${nextPublished.slug}`}
            className="chapter-nav-link"
          >
            Cap. {nextPublished.number} →
          </a>
        ) : (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--ink-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Próximo capítulo em breve
          </span>
        )}
      </nav>
    </article>
  );
}
