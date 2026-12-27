import { useEffect, useState } from "react";
import { MDXProvider } from "@mdx-js/react";
import {
  getCachedChapter,
  loadChapter,
} from "../content/chapterRegistry";
import type { ChapterModule } from "../content/chapterRegistry";
import type { SubchapterMeta } from "../content/chapters";
import { ALL_SUBCHAPTERS } from "../content/chapters";
import { Code } from "../components/RichText";

export function ChapterPage({ chapter }: { chapter: SubchapterMeta }) {
  const [loaded, setLoaded] = useState<{
    chapterNumber: string;
    mod: ChapterModule | undefined;
  } | null>(() => {
    const mod = getCachedChapter(chapter.chapterNumber);
    return mod ? { chapterNumber: chapter.chapterNumber, mod } : null;
  });

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedChapter(chapter.chapterNumber);
    if (cached) {
      setLoaded({ chapterNumber: chapter.chapterNumber, mod: cached });
      return;
    }
    setLoaded(null);
    loadChapter(chapter.chapterNumber).then((mod) => {
      if (!cancelled) {
        setLoaded({ chapterNumber: chapter.chapterNumber, mod });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [chapter.chapterNumber]);

  const cachedModule = getCachedChapter(chapter.chapterNumber);
  const currentModule =
    cachedModule ??
    (loaded && loaded.chapterNumber === chapter.chapterNumber
      ? loaded.mod
      : undefined);

  const ChapterContent = currentModule?.sections[chapter.slug];
  const components = currentModule?.components
    ? { ...currentModule.components, code: Code }
    : undefined;

  const currentIdx = ALL_SUBCHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const nextPublished = ALL_SUBCHAPTERS.slice(currentIdx + 1).find(
    (c) => c.status === "published"
  );
  const prevPublished = [...ALL_SUBCHAPTERS.slice(0, currentIdx)]
    .reverse()
    .find((c) => c.status === "published");

  const isLoading =
    chapter.status === "published" && !currentModule && loaded === null;

  return (
    <article>
      {ChapterContent && components ? (
        <MDXProvider components={components}>
          <ChapterContent components={components} />
        </MDXProvider>
      ) : isLoading ? (
        <p className="chapter-loading" role="status">
          Carregando seção…
        </p>
      ) : (
        <header className="masthead">
          <p className="masthead-eyebrow">Em breve</p>
          <h1 className="masthead-title masthead-title--chapter">
            {chapter.title}
          </h1>
          <p className="masthead-subtitle">Conteúdo planejado.</p>
        </header>
      )}

      <nav className="chapter-nav" aria-label="Navegação entre seções">
        {prevPublished ? (
          <a
            href={`#/cap/${prevPublished.slug}`}
            className="chapter-nav-link"
          >
            ← {prevPublished.number} · {prevPublished.title}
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
            {nextPublished.number} · {nextPublished.title} →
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
            Próxima seção em breve
          </span>
        )}
      </nav>
    </article>
  );
}
