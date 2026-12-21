import {
  BroadsheetCol,
  BroadsheetColumns,
  DropCapParagraph,
  SourcesFooter,
} from "../components/EditorialPrimitives";

export function HomePage() {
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
            entre os registradores, barramentos e células de memória durante a
            execução de um programa.
          </p>
        </BroadsheetCol>
      </BroadsheetColumns>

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
