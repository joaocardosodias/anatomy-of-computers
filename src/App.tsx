import { useEffect, useState } from "react";
import { BroadsheetLayout } from "./components/BroadsheetLayout";
import { ALL_SUBCHAPTERS } from "./content/chapters";
import { ChapterPage } from "./pages/ChapterPage";
import { HomePage } from "./pages/HomePage";

function getHashPath(): string {
  const raw = window.location.hash.replace(/^#/, "");
  return raw || "/";
}

export function App() {
  const [path, setPath] = useState<string>(getHashPath);

  useEffect(() => {
    const onHashChange = () => {
      setPath(getHashPath());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const isHome = path === "/" || path === "";
  const match = path.match(/^\/cap\/([^/]+)$/);
  const activeSubchapter = match
    ? ALL_SUBCHAPTERS.find((s) => s.slug === match[1])
    : undefined;
  const isNotFound = !isHome && !activeSubchapter;

  useEffect(() => {
    const title = activeSubchapter
      ? `${activeSubchapter.number} · ${activeSubchapter.title} — Anatomy of Computers`
      : isNotFound
        ? "Seção não encontrada — Anatomy of Computers"
        : "Anatomy of Computers";
    const description = activeSubchapter
      ? `${activeSubchapter.number} · ${activeSubchapter.title}: anotações e diagramas interativos sobre arquitetura e organização de computadores.`
      : isNotFound
        ? "O endereço solicitado não corresponde a nenhuma seção publicada."
        : "Anotações e diagramas interativos sobre arquitetura e organização de computadores.";
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", description);
  }, [activeSubchapter, isNotFound]);

  return (
    <BroadsheetLayout
      currentPath={path}
      sectionLabel={
        activeSubchapter
          ? `${activeSubchapter.number} · ${activeSubchapter.title}`
          : undefined
      }
    >
      {activeSubchapter ? (
        <ChapterPage chapter={activeSubchapter} />
      ) : isNotFound ? (
        <article>
          <header className="masthead">
            <p className="masthead-eyebrow">Erro 404</p>
            <h1 className="masthead-title masthead-title--chapter">
              Seção não encontrada
            </h1>
            <p className="masthead-subtitle">
              O endereço solicitado não corresponde a nenhuma seção publicada.
            </p>
          </header>
          <nav className="chapter-nav" aria-label="Retorno à capa">
            <a href="#/" className="chapter-nav-link">
              ← Voltar à capa
            </a>
          </nav>
        </article>
      ) : (
        <HomePage />
      )}
    </BroadsheetLayout>
  );
}

export default App;
