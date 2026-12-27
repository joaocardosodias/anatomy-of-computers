import {
  BroadsheetCol,
  BroadsheetColumns,
  DropCapParagraph,
  SectionHeading,
  SourcesFooter,
} from "../components/EditorialPrimitives";
import { ALL_SUBCHAPTERS, BOOK_CHAPTERS } from "../content/chapters";

export function HomePage() {
  const firstSection = ALL_SUBCHAPTERS.find((s) => s.status === "published");
  const publishedChapters = BOOK_CHAPTERS.map((ch) => ({
    ...ch,
    subchapters: ch.subchapters.filter((s) => s.status === "published"),
  })).filter((ch) => ch.subchapters.length > 0);
  const publishedSectionsCount = ALL_SUBCHAPTERS.filter(
    (s) => s.status === "published"
  ).length;

  const scrollToIndex = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document.getElementById("indice-de-capitulos")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <article>
      <header className="masthead masthead--cover">
        <p className="masthead-eyebrow">Arquitetura de Computadores</p>
        <h1 className="masthead-title">
          Anatomy of <span className="accent-word">Computers</span>
        </h1>
        <p className="masthead-subtitle">
          Anotações técnicas e diagramas interativos sobre computadores.
        </p>
        <div className="masthead-actions">
          {firstSection && (
            <a
              href={`#/cap/${firstSection.slug}`}
              className="editorial-btn editorial-btn--primary"
            >
              Começar pela Seção {firstSection.number}
            </a>
          )}
          <button
            type="button"
            className="editorial-btn"
            onClick={scrollToIndex}
          >
            Índice de capítulos
          </button>
        </div>
      </header>

      <BroadsheetColumns>
        <BroadsheetCol>
          <DropCapParagraph>
            Este repositório reúne minhas anotações de estudo em arquitetura e
            organização de computadores. A ideia é documentar cada mecanismo
            junto com um diagrama executável no navegador, onde dá para alterar
            bits, sinais de controle e instruções e observar o efeito direto no
            circuito.
          </DropCapParagraph>
        </BroadsheetCol>

        <BroadsheetCol>
          <p>
            Cada capítulo cobre um mecanismo isolado com foco no que acontece
            entre os registradores, a memória e os sinais de controle durante a
            execução de um programa.
          </p>
        </BroadsheetCol>
      </BroadsheetColumns>

      <section
        className="home-index"
        id="indice-de-capitulos"
        aria-labelledby="home-index-title"
      >
        <div id="home-index-title">
          <SectionHeading number="Índice" title="Capítulos publicados" />
        </div>
        <p className="home-index-summary">
          {publishedSectionsCount} seções publicadas em{" "}
          {publishedChapters.length} capítulos.
        </p>

        <ol className="home-index-list">
          {publishedChapters.map((ch) => (
            <li key={ch.number} className="home-index-item">
              <div className="home-index-chapter">
                <span className="home-index-num">{ch.number}</span>
                <div className="home-index-chapter-meta">
                  <h3 className="home-index-chapter-title">{ch.title}</h3>
                  <span className="home-index-part">{ch.part}</span>
                </div>
              </div>
              <ul className="home-index-sections">
                {ch.subchapters.map((sub) => (
                  <li key={sub.slug}>
                    <a
                      href={`#/cap/${sub.slug}`}
                      className="home-index-section-link"
                    >
                      <span className="home-index-section-num">
                        {sub.number}
                      </span>
                      <span>{sub.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <SourcesFooter
        items={[
          "Petzold, C. — Code: The Hidden Language of Computer Hardware and Software.",
          "Patt, Y. N. & Patel, S. J. — Introduction to Computing Systems: From Bits & Gates to C/C++ & Beyond.",
          "Bryant, R. E. & O'Hallaron, D. R. — Computer Systems: A Programmer's Perspective (CS:APP).",
          "Hennessy, J. L. & Patterson, D. A. — Computer Architecture: A Quantitative Approach.",
        ]}
      />
    </article>
  );
}
