import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇"] as const;

interface MintermRow {
  idx: number;
  sub: string;
  a: Bit;
  b: Bit;
  c: Bit;
  mintermExpr: string;
}

const ROWS: MintermRow[] = Array.from({ length: 8 }, (_, idx) => {
  const a = ((idx >> 2) & 1) as Bit;
  const b = ((idx >> 1) & 1) as Bit;
  const c = (idx & 1) as Bit;
  const litA = a === 1 ? "A" : "¬A";
  const litB = b === 1 ? "B" : "¬B";
  const litC = c === 1 ? "C" : "¬C";
  return {
    idx,
    sub: SUBSCRIPTS[idx],
    a,
    b,
    c,
    mintermExpr: `${litA}·${litB}·${litC}`,
  };
});

const EXAMPLES: { label: string; outputs: Bit[] }[] = [
  { label: "Maioria", outputs: [0, 0, 0, 1, 0, 1, 1, 1] },
  { label: "Paridade ímpar", outputs: [0, 1, 1, 0, 1, 0, 0, 1] },
  { label: "A > B", outputs: [0, 0, 0, 0, 1, 1, 0, 0] },
  { label: "Tudo 1", outputs: [1, 1, 1, 1, 1, 1, 1, 1] },
  { label: "Zerar", outputs: [0, 0, 0, 0, 0, 0, 0, 0] },
];

function arraysEqual(a: Bit[], b: Bit[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function bitNot(x: Bit): Bit {
  return (x ^ 1) as Bit;
}

function handleRowKeyDown(
  e: KeyboardEvent<HTMLTableRowElement>,
  onSelect: () => void
) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    onSelect();
  }
}

export function SopSynthesizerDemo() {
  const [outputs, setOutputs] = useState<Bit[]>([0, 0, 0, 1, 0, 1, 1, 1]);
  const [testA, setTestA] = useState<Bit>(1);
  const [testB, setTestB] = useState<Bit>(0);
  const [testC, setTestC] = useState<Bit>(1);

  const toggleRow = (idx: number) => {
    setOutputs((prev) =>
      prev.map((val, i) => (i === idx ? ((val ^ 1) as Bit) : val))
    );
  };

  const testedIdx = (testA << 2) | (testB << 1) | testC;
  const testedRow = ROWS[testedIdx];
  const testedOut = outputs[testedIdx];

  const activeRows = ROWS.filter((row) => outputs[row.idx] === 1);
  const isAllZero = activeRows.length === 0;
  const isAllOne = activeRows.length === 8;

  const sigmaNotation = isAllZero
    ? "0"
    : `Σm(${activeRows.map((r) => r.idx).join(", ")})`;

  const sopExpression = isAllZero
    ? "0"
    : isAllOne
      ? "1"
      : activeRows.map((r) => r.mintermExpr).join(" + ");

  const testInputs: { key: "A" | "B" | "C"; value: Bit; toggle: () => void }[] =
    [
      { key: "A", value: testA, toggle: () => setTestA((prev) => bitNot(prev)) },
      { key: "B", value: testB, toggle: () => setTestB((prev) => bitNot(prev)) },
      { key: "C", value: testC, toggle: () => setTestC((prev) => bitNot(prev)) },
    ];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 4.1 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Sintetizador de Soma de Produtos (SOP)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique na coluna f para editar a função ou alterne A, B e C para
          testar qual mintermo é ativado.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Testador de entrada A, B, C */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem 1rem",
            padding: "0.35rem 0 0.8rem",
            marginBottom: "0.8rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.65rem 0.9rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                fontWeight: 600,
              }}
            >
              Testar entrada:
            </span>
            {testInputs.map((inp) => {
              const isOne = inp.value === 1;
              return (
                <button
                  key={inp.key}
                  type="button"
                  aria-pressed={isOne}
                  aria-label={`Alternar entrada de teste ${inp.key}, valor atual ${inp.value}`}
                  onClick={inp.toggle}
                  style={{
                    appearance: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    padding: "0.3rem 0.6rem",
                    borderRadius: 0,
                    cursor: "pointer",
                    backgroundColor: isOne ? "var(--accent)" : "var(--paper)",
                    color: isOne ? "var(--paper)" : "var(--ink)",
                    border: isOne
                      ? "1.5px solid var(--accent)"
                      : "1px solid var(--rule-strong)",
                  }}
                >
                  {inp.key}={inp.value}
                </button>
              );
            })}
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--ink)",
              padding: "0.28rem 0.55rem",
              border: "1px dashed var(--accent)",
              backgroundColor:
                testedOut === 1 ? "var(--accent-wash)" : "var(--paper-subtle)",
            }}
          >
            Mintermo ativado:{" "}
            <strong style={{ color: "var(--accent-deep)" }}>
              m{testedRow.sub} ({testedRow.mintermExpr})
            </strong>{" "}
            · f ={" "}
            <strong
              style={{
                color:
                  testedOut === 1 ? "var(--accent-deep)" : "var(--ink-muted)",
              }}
            >
              {testedOut}
            </strong>
          </div>
        </div>

        {/* Tabela-verdade interativa de 3 variáveis */}
        <div
          style={{
            overflowX: "auto",
            border: "1px solid var(--rule-strong)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontFamily: "var(--font-mono)",
              fontSize: "0.76rem",
              textAlign: "center",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--paper-subtle)",
                  borderBottom: "1px solid var(--rule-strong)",
                  color: "var(--ink-muted)",
                  fontSize: "0.66rem",
                }}
              >
                <th style={{ padding: "0.45rem 0.3rem" }}>#</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>A</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>B</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>C</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>f(A,B,C)</th>
                <th style={{ padding: "0.45rem 0.4rem", textAlign: "left" }}>
                  Mintermo
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const fVal = outputs[row.idx];
                const isOne = fVal === 1;
                const isTested = row.idx === testedIdx;
                const selectTestRow = () => {
                  setTestA(row.a);
                  setTestB(row.b);
                  setTestC(row.c);
                };
                return (
                  <tr
                    key={row.idx}
                    tabIndex={0}
                    aria-selected={isTested}
                    aria-label={`Selecionar entrada de teste m${row.sub} (A=${row.a}, B=${row.b}, C=${row.c}), f=${fVal}`}
                    onClick={selectTestRow}
                    onKeyDown={(e) => handleRowKeyDown(e, selectTestRow)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: isTested
                        ? "var(--accent-wash)"
                        : isOne
                          ? "var(--accent-tint)"
                          : "var(--paper)",
                      borderBottom: "1px solid var(--rule)",
                      outline: isTested ? "1.5px solid var(--accent)" : "none",
                      outlineOffset: "-1.5px",
                      color: "var(--ink)",
                    }}
                  >
                    <td
                      style={{
                        padding: "0.35rem 0.3rem",
                        color:
                          isTested || isOne
                            ? "var(--accent-deep)"
                            : "var(--ink-muted)",
                        fontWeight: isTested || isOne ? 600 : 400,
                      }}
                    >
                      m{row.sub}
                    </td>
                    <td style={{ padding: "0.35rem 0.3rem" }}>{row.a}</td>
                    <td style={{ padding: "0.35rem 0.3rem" }}>{row.b}</td>
                    <td style={{ padding: "0.35rem 0.3rem" }}>{row.c}</td>
                    <td style={{ padding: "0.3rem 0.3rem" }}>
                      <button
                        type="button"
                        aria-pressed={isOne}
                        aria-label={`Alternar saída f da linha m${row.sub} (${row.a}${row.b}${row.c}), valor atual ${fVal}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRow(row.idx);
                        }}
                        style={{
                          appearance: "none",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          width: "2.15rem",
                          height: "1.75rem",
                          padding: 0,
                          borderRadius: 0,
                          cursor: "pointer",
                          backgroundColor: isOne
                            ? "var(--accent)"
                            : "var(--paper)",
                          color: isOne ? "var(--paper)" : "var(--ink)",
                          border: isOne
                            ? "1.5px solid var(--accent)"
                            : "1px solid var(--rule-strong)",
                        }}
                      >
                        {fVal}
                      </button>
                    </td>
                    <td
                      style={{
                        padding: "0.35rem 0.4rem",
                        textAlign: "left",
                        color:
                          isTested || isOne
                            ? "var(--accent-deep)"
                            : "var(--ink-muted)",
                        fontWeight: isTested || isOne ? 600 : 400,
                      }}
                    >
                      {row.mintermExpr}
                      {isTested ? " ←" : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Exemplos */}
        <div className="interactive-controls">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Exemplos:
          </span>
          {EXAMPLES.map((example) => {
            const active = arraysEqual(outputs, example.outputs);
            return (
              <button
                key={example.label}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setOutputs([...example.outputs])}
              >
                {example.label}
              </button>
            );
          })}
        </div>

        {/* Mintermos ativos, Σm(...) e SOP completa */}
        <div
          style={{
            marginTop: "0.8rem",
            padding: "0.7rem 0.8rem",
            border: "1px solid var(--rule-strong)",
            backgroundColor: "var(--paper-subtle)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.76rem",
            lineHeight: 1.55,
            color: "var(--ink)",
            overflowWrap: "anywhere",
          }}
        >
          <div style={{ marginBottom: "0.35rem" }}>
            <span
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginRight: "0.45rem",
              }}
            >
              Mintermos ativos:
            </span>
            {isAllZero ? (
              <span style={{ color: "var(--ink-muted)" }}>nenhum</span>
            ) : (
              activeRows.map((r) => `m${r.sub}`).join(", ")
            )}
          </div>
          <div style={{ marginBottom: "0.35rem" }}>
            <span
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginRight: "0.45rem",
              }}
            >
              Notação Σm:
            </span>
            <strong style={{ color: "var(--accent-deep)" }}>
              f(A, B, C) = {sigmaNotation}
            </strong>
          </div>
          <div>
            <span
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginRight: "0.45rem",
              }}
            >
              Expressão SOP:
            </span>
            <code>{sopExpression}</code>
          </div>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">SÍNTESE</span>
          {isAllZero ? (
            <>
              Função constante <code>0</code>: nenhuma combinação ativa a saída.
            </>
          ) : isAllOne ? (
            <>
              Função constante <code>1</code>: todos os <strong>8</strong>{" "}
              mintermos estão ativos, simplificando para <code>1</code>.
            </>
          ) : (
            <>
              <strong>{activeRows.length}</strong>{" "}
              {activeRows.length === 1 ? "mintermo ativo" : "mintermos ativos"}{" "}
              · para <code>({testA},{testB},{testC})</code>, apenas{" "}
              <code>m{testedRow.sub}</code> vale 1 e{" "}
              <code>f = {testedOut}</code>.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
