import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;
type ExprId = "expr1" | "expr2" | "expr3";

interface IntermediateCol {
  header: string;
  compute: (a: Bit, b: Bit, c: Bit) => Bit;
  formatStep: (a: Bit, b: Bit, c: Bit, val: Bit) => string;
}

interface ExpressionSpec {
  id: ExprId;
  label: string;
  formula: string;
  intermediates: IntermediateCol[];
  evaluate: (a: Bit, b: Bit, c: Bit) => Bit;
  formatFinal: (a: Bit, b: Bit, c: Bit, val: Bit) => string;
}

function bitNot(x: Bit): Bit {
  return (x ^ 1) as Bit;
}

const EXPRESSIONS: ExpressionSpec[] = [
  {
    id: "expr1",
    label: "¬A · B + A · ¬C",
    formula: "f(A, B, C) = ¬A · B + A · ¬C",
    intermediates: [
      {
        header: "¬A",
        compute: (a) => bitNot(a),
        formatStep: (a, _b, _c, v) => `¬${a} = ${v}`,
      },
      {
        header: "¬A·B",
        compute: (a, b) => (bitNot(a) & b) as Bit,
        formatStep: (a, b, _c, v) => `${bitNot(a)} · ${b} = ${v}`,
      },
      {
        header: "¬C",
        compute: (_a, _b, c) => bitNot(c),
        formatStep: (_a, _b, c, v) => `¬${c} = ${v}`,
      },
      {
        header: "A·¬C",
        compute: (a, _b, c) => (a & bitNot(c)) as Bit,
        formatStep: (a, _b, c, v) => `${a} · ${bitNot(c)} = ${v}`,
      },
    ],
    evaluate: (a, b, c) => (((bitNot(a) & b) | (a & bitNot(c))) & 1) as Bit,
    formatFinal: (a, b, c, v) =>
      `${(bitNot(a) & b) as Bit} + ${(a & bitNot(c)) as Bit} = ${v}`,
  },
  {
    id: "expr2",
    label: "A ⊕ (B · C)",
    formula: "f(A, B, C) = A ⊕ (B · C)",
    intermediates: [
      {
        header: "B·C",
        compute: (_a, b, c) => (b & c) as Bit,
        formatStep: (_a, b, c, v) => `${b} · ${c} = ${v}`,
      },
    ],
    evaluate: (a, b, c) => (a ^ (b & c)) as Bit,
    formatFinal: (a, b, c, v) => `${a} ⊕ ${(b & c) as Bit} = ${v}`,
  },
  {
    id: "expr3",
    label: "(A + B) · ¬C",
    formula: "f(A, B, C) = (A + B) · ¬C",
    intermediates: [
      {
        header: "A+B",
        compute: (a, b) => (a | b) as Bit,
        formatStep: (a, b, _c, v) => `${a} + ${b} = ${v}`,
      },
      {
        header: "¬C",
        compute: (_a, _b, c) => bitNot(c),
        formatStep: (_a, _b, c, v) => `¬${c} = ${v}`,
      },
    ],
    evaluate: (a, b, c) => ((a | b) & bitNot(c)) as Bit,
    formatFinal: (a, b, c, v) => `${(a | b) as Bit} · ${bitNot(c)} = ${v}`,
  },
];

const ALL_TRIPLES: { a: Bit; b: Bit; c: Bit }[] = Array.from(
  { length: 8 },
  (_, idx) => ({
    a: ((idx >> 2) & 1) as Bit,
    b: ((idx >> 1) & 1) as Bit,
    c: (idx & 1) as Bit,
  })
);

function handleRowKeyDown(
  e: KeyboardEvent<HTMLTableRowElement>,
  onSelect: () => void
) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    onSelect();
  }
}

export function BooleanTruthTableDemo() {
  const [exprId, setExprId] = useState<ExprId>("expr1");
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);
  const [c, setC] = useState<Bit>(0);

  const spec = EXPRESSIONS.find((e) => e.id === exprId) ?? EXPRESSIONS[0];
  const currentIntermediates = spec.intermediates.map((col) => {
    const val = col.compute(a, b, c);
    return {
      header: col.header,
      val,
      step: col.formatStep(a, b, c, val),
    };
  });
  const currentOutput = spec.evaluate(a, b, c);
  const currentFinalStep = spec.formatFinal(a, b, c, currentOutput);

  const inputs: { key: "A" | "B" | "C"; value: Bit; toggle: () => void }[] = [
    { key: "A", value: a, toggle: () => setA((prev) => bitNot(prev)) },
    { key: "B", value: b, toggle: () => setB((prev) => bitNot(prev)) },
    { key: "C", value: c, toggle: () => setC((prev) => bitNot(prev)) },
  ];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 4.1 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Avaliador de expressões booleanas compostas
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Escolha uma expressão, alterne os bits A, B e C ou selecione uma linha
          da tabela.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Seletor de expressão */}
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Expressão:
          </span>
          {EXPRESSIONS.map((item) => {
            const active = item.id === spec.id;
            return (
              <button
                key={item.id}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setExprId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Seletor interativo de bits A, B, C */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.85rem 1.25rem",
            padding: "0.8rem 0",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          {inputs.map((inp) => {
            const isOne = inp.value === 1;
            return (
              <div
                key={inp.key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.28rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--ink-muted)",
                    fontWeight: 600,
                  }}
                >
                  Bit {inp.key}
                </span>
                <button
                  type="button"
                  aria-pressed={isOne}
                  aria-label={`Alternar entrada ${inp.key}, valor atual ${inp.value}`}
                  onClick={inp.toggle}
                  style={{
                    appearance: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    width: "2.6rem",
                    height: "2.5rem",
                    padding: 0,
                    borderRadius: 0,
                    cursor: "pointer",
                    backgroundColor: isOne ? "var(--accent)" : "var(--paper)",
                    color: isOne ? "var(--paper)" : "var(--ink)",
                    border: isOne
                      ? "1.5px solid var(--accent)"
                      : "1px solid var(--rule-strong)",
                  }}
                >
                  {inp.value}
                </button>
              </div>
            );
          })}
        </div>

        {/* Avaliação passo a passo dos subtermos e da saída final */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
            gap: "0.55rem",
            marginTop: "0.85rem",
          }}
        >
          {currentIntermediates.map((step) => {
            const active = step.val === 1;
            return (
              <div
                key={step.header}
                style={{
                  border: active
                    ? "1.5px solid var(--accent)"
                    : "1px solid var(--rule-strong)",
                  backgroundColor: active
                    ? "var(--accent-wash)"
                    : "var(--paper-subtle)",
                  padding: "0.5rem 0.65rem",
                  borderRadius: 0,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.64rem",
                    letterSpacing: "0.06em",
                    color: active ? "var(--accent-deep)" : "var(--ink-muted)",
                    fontWeight: 600,
                  }}
                >
                  {step.header}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: active ? "var(--accent-deep)" : "var(--ink)",
                    margin: "0.14rem 0 0.08rem",
                    lineHeight: 1.2,
                  }}
                >
                  {step.val}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.64rem",
                    color: "var(--ink-secondary)",
                  }}
                >
                  {step.step}
                </div>
              </div>
            );
          })}

          <div
            style={{
              border: "1.5px solid var(--accent)",
              backgroundColor:
                currentOutput === 1 ? "var(--accent)" : "var(--accent-wash)",
              padding: "0.5rem 0.65rem",
              borderRadius: 0,
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.64rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color:
                  currentOutput === 1 ? "var(--paper)" : "var(--accent-deep)",
                fontWeight: 600,
              }}
            >
              Saída f
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.2rem",
                fontWeight: 600,
                color:
                  currentOutput === 1 ? "var(--paper)" : "var(--accent-deep)",
                margin: "0.14rem 0 0.08rem",
                lineHeight: 1.2,
              }}
            >
              {currentOutput}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.64rem",
                color:
                  currentOutput === 1 ? "var(--paper)" : "var(--ink-secondary)",
              }}
            >
              {currentFinalStep}
            </div>
          </div>
        </div>

        {/* Tabela-verdade completa de 8 linhas com colunas intermediárias */}
        <div
          style={{
            marginTop: "0.85rem",
            overflowX: "auto",
            border: "1px solid var(--rule-strong)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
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
                <th style={{ padding: "0.45rem 0.3rem" }}>A</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>B</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>C</th>
                {spec.intermediates.map((col) => (
                  <th key={col.header} style={{ padding: "0.45rem 0.3rem" }}>
                    {col.header}
                  </th>
                ))}
                <th style={{ padding: "0.45rem 0.3rem" }}>f</th>
              </tr>
            </thead>
            <tbody>
              {ALL_TRIPLES.map((row) => {
                const isActive = row.a === a && row.b === b && row.c === c;
                const outVal = spec.evaluate(row.a, row.b, row.c);
                const selectRow = () => {
                  setA(row.a);
                  setB(row.b);
                  setC(row.c);
                };
                return (
                  <tr
                    key={`${row.a}${row.b}${row.c}`}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={`Selecionar linha A=${row.a}, B=${row.b}, C=${row.c}, resultado f=${outVal}`}
                    onClick={selectRow}
                    onKeyDown={(e) => handleRowKeyDown(e, selectRow)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: isActive
                        ? "var(--accent)"
                        : "var(--paper)",
                      color: isActive ? "var(--paper)" : "var(--ink)",
                      fontWeight: isActive ? 600 : 400,
                      borderBottom: "1px solid var(--rule)",
                    }}
                  >
                    <td style={{ padding: "0.4rem 0.3rem" }}>{row.a}</td>
                    <td style={{ padding: "0.4rem 0.3rem" }}>{row.b}</td>
                    <td style={{ padding: "0.4rem 0.3rem" }}>{row.c}</td>
                    {spec.intermediates.map((col) => (
                      <td
                        key={col.header}
                        style={{ padding: "0.4rem 0.3rem" }}
                      >
                        {col.compute(row.a, row.b, row.c)}
                      </td>
                    ))}
                    <td
                      style={{
                        padding: "0.4rem 0.3rem",
                        fontWeight: 600,
                        color: isActive
                          ? "var(--paper)"
                          : outVal === 1
                            ? "var(--accent-deep)"
                            : "var(--ink-muted)",
                      }}
                    >
                      {outVal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">AVALIAÇÃO</span>
          <code>{spec.formula}</code> com <code>A={a}</code>, <code>B={b}</code>
          , <code>C={c}</code> resulta em <code>f = {currentOutput}</code> (
          {currentFinalStep}).
        </div>
      </div>
    </div>
  );
}
