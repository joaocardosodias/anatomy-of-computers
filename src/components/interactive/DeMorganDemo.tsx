import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;

interface DeMorganRow {
  a: Bit;
  b: Bit;
  notAnd: Bit;
  notAOrNotB: Bit;
  notOr: Bit;
  notAAndNotB: Bit;
}

function bitNot(x: Bit): Bit {
  return (x ^ 1) as Bit;
}

const ROWS: DeMorganRow[] = ([0, 1] as const).flatMap((a) =>
  ([0, 1] as const).map((b) => {
    const notA = bitNot(a);
    const notB = bitNot(b);
    return {
      a,
      b,
      notAnd: bitNot((a & b) as Bit),
      notAOrNotB: (notA | notB) as Bit,
      notOr: bitNot((a | b) as Bit),
      notAAndNotB: (notA & notB) as Bit,
    };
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

export function DeMorganDemo() {
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);

  const notA = bitNot(a);
  const notB = bitNot(b);

  const law1Left = bitNot((a & b) as Bit); // ¬(A · B)
  const law1Right = (notA | notB) as Bit; // ¬A + ¬B

  const law2Left = bitNot((a | b) as Bit); // ¬(A + B)
  const law2Right = (notA & notB) as Bit; // ¬A · ¬B

  const inputs: { key: "A" | "B"; value: Bit; toggle: () => void }[] = [
    { key: "A", value: a, toggle: () => setA((prev) => bitNot(prev)) },
    { key: "B", value: b, toggle: () => setB((prev) => bitNot(prev)) },
  ];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 4.2 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Verificador das leis de De Morgan
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Alterne os bits A e B ou selecione uma linha da tabela para conferir
          ambas as identidades.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Entradas clicáveis A e B */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.9rem 1.5rem",
            padding: "0.4rem 0 0.85rem",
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

        {/* Verificação ao vivo das duas leis de De Morgan */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.65rem",
            marginTop: "0.85rem",
          }}
        >
          {/* 1ª Lei */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.76rem",
              color: "var(--ink)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.5rem",
                marginBottom: "0.45rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontWeight: 600,
                }}
              >
                1ª Lei · Negação da conjunção
              </span>
              <span
                style={{
                  padding: "0.1rem 0.4rem",
                  backgroundColor: "var(--accent)",
                  color: "var(--paper)",
                  fontSize: "0.64rem",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {law1Left} = {law1Right}
              </span>
            </div>
            <div style={{ marginBottom: "0.28rem" }}>
              <code>¬(A · B)</code> = ¬({a} · {b}) ={" "}
              <strong style={{ color: "var(--accent-deep)" }}>
                {law1Left}
              </strong>
            </div>
            <div>
              <code>¬A + ¬B</code> = {notA} + {notB} ={" "}
              <strong style={{ color: "var(--accent-deep)" }}>
                {law1Right}
              </strong>
            </div>
          </div>

          {/* 2ª Lei */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.76rem",
              color: "var(--ink)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.5rem",
                marginBottom: "0.45rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontWeight: 600,
                }}
              >
                2ª Lei · Negação da disjunção
              </span>
              <span
                style={{
                  padding: "0.1rem 0.4rem",
                  backgroundColor: "var(--accent)",
                  color: "var(--paper)",
                  fontSize: "0.64rem",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {law2Left} = {law2Right}
              </span>
            </div>
            <div style={{ marginBottom: "0.28rem" }}>
              <code>¬(A + B)</code> = ¬({a} + {b}) ={" "}
              <strong style={{ color: "var(--accent-deep)" }}>
                {law2Left}
              </strong>
            </div>
            <div>
              <code>¬A · ¬B</code> = {notA} · {notB} ={" "}
              <strong style={{ color: "var(--accent-deep)" }}>
                {law2Right}
              </strong>
            </div>
          </div>
        </div>

        {/* Tabela-verdade de 4 linhas acessível por teclado */}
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
                <th style={{ padding: "0.45rem 0.3rem" }}>¬(A·B)</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>¬A+¬B</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>¬(A+B)</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>¬A·¬B</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const isActive = row.a === a && row.b === b;
                const selectRow = () => {
                  setA(row.a);
                  setB(row.b);
                };
                return (
                  <tr
                    key={`${row.a}${row.b}`}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={`Selecionar linha A=${row.a}, B=${row.b}: ¬(A·B)=${row.notAnd}, ¬(A+B)=${row.notOr}`}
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
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.a}</td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.b}</td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.notAnd}</td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>
                      {row.notAOrNotB}
                    </td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.notOr}</td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>
                      {row.notAAndNotB}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">CONFERÊNCIA</span>
          Para <code>A={a}</code>, <code>B={b}</code>: ambas as leis coincidem
          (<code>¬(A·B) = ¬A+¬B = {law1Left}</code> e{" "}
          <code>¬(A+B) = ¬A·¬B = {law2Left}</code>).
        </div>
      </div>
    </div>
  );
}
