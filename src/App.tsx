import { useEffect, useState } from "react";
import { BroadsheetLayout } from "./components/BroadsheetLayout";
import { ALL_SUBCHAPTERS } from "./content/chapters";
import { ChapterPage } from "./pages/ChapterPage";
import { HomePage } from "./pages/HomePage";

const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  "6-1-meio-somador-e-somador-completo": "6-1-half-adder-e-full-adder",
  "6-2-somador-cascata-e-subtrator": "6-2-ripple-carry-adder-e-subtrator",
  "6-3-carry-lookahead-multiplicador-shifter":
    "6-5-carry-lookahead-multiplicador-shifter",
  "6-4-decodificadores": "6-3-decodificadores",
  "6-5-multiplexadores": "6-4-multiplexadores",
};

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
  const requestedSlug = match?.[1];
  const redirectedSlug = requestedSlug
    ? LEGACY_SLUG_REDIRECTS[requestedSlug]
    : undefined;
  const canonicalSlug = redirectedSlug ?? requestedSlug;
  const canonicalPath = canonicalSlug ? `/cap/${canonicalSlug}` : path;
  const activeSubchapter = canonicalSlug
    ? ALL_SUBCHAPTERS.find((s) => s.slug === canonicalSlug)
    : undefined;
  const isNotFound = !isHome && !activeSubchapter;

  useEffect(() => {
    if (!redirectedSlug) return;
    const targetPath = `/cap/${redirectedSlug}`;
    window.history.replaceState(null, "", `#${targetPath}`);
    setPath(targetPath);
  }, [path, redirectedSlug]);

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
      currentPath={canonicalPath}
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
