import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;
type Family = "NAND" | "NOR";
type TargetOp = "NOT" | "AND" | "OR" | "XOR";

interface GateStage {
  id: string;
  colHeader: string;
  inputsLabel: string;
  in1: Bit;
  in2: Bit;
  output: Bit;
  meaning: string;
}

function nand(x: Bit, y: Bit): Bit {
  return ((x & y) ^ 1) as Bit;
}

function nor(x: Bit, y: Bit): Bit {
  return ((x | y) ^ 1) as Bit;
}

function buildNandNetwork(
  op: TargetOp,
  a: Bit,
  b: Bit
): { stages: GateStage[]; result: Bit } {
  if (op === "NOT") {
    const n1 = nand(a, a);
    return {
      stages: [
        {
          id: "N1",
          colHeader: "N1",
          inputsLabel: "NAND(A, A)",
          in1: a,
          in2: a,
          output: n1,
          meaning: "¬A",
        },
      ],
      result: n1,
    };
  }

  if (op === "AND") {
    const n1 = nand(a, b);
    const n2 = nand(n1, n1);
    return {
      stages: [
        {
          id: "N1",
          colHeader: "N1",
          inputsLabel: "NAND(A, B)",
          in1: a,
          in2: b,
          output: n1,
          meaning: "¬(A · B)",
        },
        {
          id: "N2",
          colHeader: "N2",
          inputsLabel: "NAND(N1, N1)",
          in1: n1,
          in2: n1,
          output: n2,
          meaning: "A · B",
        },
      ],
      result: n2,
    };
  }

  if (op === "OR") {
    const n1 = nand(a, a);
    const n2 = nand(b, b);
    const n3 = nand(n1, n2);
    return {
      stages: [
        {
          id: "N1",
          colHeader: "N1",
          inputsLabel: "NAND(A, A)",
          in1: a,
          in2: a,
          output: n1,
          meaning: "¬A",
        },
        {
          id: "N2",
          colHeader: "N2",
          inputsLabel: "NAND(B, B)",
          in1: b,
          in2: b,
          output: n2,
          meaning: "¬B",
        },
        {
          id: "N3",
          colHeader: "N3",
          inputsLabel: "NAND(N1, N2)",
          in1: n1,
          in2: n2,
          output: n3,
          meaning: "¬(¬A · ¬B) = A + B",
        },
      ],
      result: n3,
    };
  }

  // XOR: 4 blocos NAND (N1 = T, N2 = U = ¬A+B, N3 = V = A+¬B, N4 = A ⊕ B)
  const t = nand(a, b);
  const u = nand(a, t);
  const v = nand(b, t);
  const n4 = nand(u, v);
  return {
    stages: [
      {
        id: "N1",
        colHeader: "N1 (T)",
        inputsLabel: "T = NAND(A, B)",
        in1: a,
        in2: b,
        output: t,
        meaning: "T = ¬(A · B)",
      },
      {
        id: "N2",
        colHeader: "N2 (U)",
        inputsLabel: "U = NAND(A, T)",
        in1: a,
        in2: t,
        output: u,
        meaning: "U = ¬A + B",
      },
      {
        id: "N3",
        colHeader: "N3 (V)",
        inputsLabel: "V = NAND(B, T)",
        in1: b,
        in2: t,
        output: v,
        meaning: "V = A + ¬B",
      },
      {
        id: "N4",
        colHeader: "N4",
        inputsLabel: "NAND(U, V)",
        in1: u,
        in2: v,
        output: n4,
        meaning: "A ⊕ B",
      },
    ],
    result: n4,
  };
}

function buildNorNetwork(
  op: TargetOp,
  a: Bit,
  b: Bit
): { stages: GateStage[]; result: Bit } {
  if (op === "NOT") {
    const r1 = nor(a, a);
    return {
      stages: [
        {
          id: "R1",
          colHeader: "R1",
          inputsLabel: "NOR(A, A)",
          in1: a,
          in2: a,
          output: r1,
          meaning: "¬A",
        },
      ],
      result: r1,
    };
  }

  if (op === "OR") {
    const r1 = nor(a, b);
    const r2 = nor(r1, r1);
    return {
      stages: [
        {
          id: "R1",
          colHeader: "R1",
          inputsLabel: "NOR(A, B)",
          in1: a,
          in2: b,
          output: r1,
          meaning: "¬(A + B)",
        },
        {
          id: "R2",
          colHeader: "R2",
          inputsLabel: "NOR(R1, R1)",
          in1: r1,
          in2: r1,
          output: r2,
          meaning: "A + B",
        },
      ],
      result: r2,
    };
  }

  if (op === "AND") {
    const r1 = nor(a, a);
    const r2 = nor(b, b);
    const r3 = nor(r1, r2);
    return {
      stages: [
        {
          id: "R1",
          colHeader: "R1",
          inputsLabel: "NOR(A, A)",
          in1: a,
          in2: a,
          output: r1,
          meaning: "¬A",
        },
        {
          id: "R2",
          colHeader: "R2",
          inputsLabel: "NOR(B, B)",
          in1: b,
          in2: b,
          output: r2,
          meaning: "¬B",
        },
        {
          id: "R3",
          colHeader: "R3",
          inputsLabel: "NOR(R1, R2)",
          in1: r1,
          in2: r2,
          output: r3,
          meaning: "¬(¬A + ¬B) = A · B",
        },
      ],
      result: r3,
    };
  }

  // XOR: 5 blocos NOR (4 para XNOR + 1 inversor)
  const r1 = nor(a, b);
  const r2 = nor(a, r1);
  const r3 = nor(b, r1);
  const r4 = nor(r2, r3);
  const r5 = nor(r4, r4);
  return {
    stages: [
      {
        id: "R1",
        colHeader: "R1",
        inputsLabel: "NOR(A, B)",
        in1: a,
        in2: b,
        output: r1,
        meaning: "¬(A + B)",
      },
      {
        id: "R2",
        colHeader: "R2",
        inputsLabel: "NOR(A, R1)",
        in1: a,
        in2: r1,
        output: r2,
        meaning: "¬A · B",
      },
      {
        id: "R3",
        colHeader: "R3",
        inputsLabel: "NOR(B, R1)",
        in1: b,
        in2: r1,
        output: r3,
        meaning: "A · ¬B",
      },
      {
        id: "R4",
        colHeader: "R4",
        inputsLabel: "NOR(R2, R3)",
        in1: r2,
        in2: r3,
        output: r4,
        meaning: "¬(A ⊕ B) (XNOR)",
      },
      {
        id: "R5",
        colHeader: "R5",
        inputsLabel: "NOR(R4, R4)",
        in1: r4,
        in2: r4,
        output: r5,
        meaning: "A ⊕ B",
      },
    ],
    result: r5,
  };
}

function buildNetwork(family: Family, op: TargetOp, a: Bit, b: Bit) {
  return family === "NAND"
    ? buildNandNetwork(op, a, b)
    : buildNorNetwork(op, a, b);
}

const OPERATOR_COUNTS: Record<Family, { op: TargetOp; subtitle: string }[]> = {
  NAND: [
    { op: "NOT", subtitle: "1 bloco" },
    { op: "AND", subtitle: "2 blocos" },
    { op: "OR", subtitle: "3 blocos" },
    { op: "XOR", subtitle: "4 blocos" },
  ],
  NOR: [
    { op: "NOT", subtitle: "1 bloco" },
    { op: "AND", subtitle: "3 blocos" },
    { op: "OR", subtitle: "2 blocos" },
    { op: "XOR", subtitle: "5 blocos" },
  ],
};

function handleRowKeyDown(
  e: KeyboardEvent<HTMLTableRowElement>,
  onSelect: () => void
) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    onSelect();
  }
}

export function NandBuilderDemo() {
  const [family, setFamily] = useState<Family>("NAND");
  const [targetOp, setTargetOp] = useState<TargetOp>("XOR");
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);

  const network = buildNetwork(family, targetOp, a, b);
  const operators = OPERATOR_COUNTS[family];
  const opSymbol = family === "NAND" ? "·" : "+";

  const truthRows =
    targetOp === "NOT"
      ? ([0, 1] as const).map((rowA) => ({
          a: rowA,
          b: null as Bit | null,
          net: buildNetwork(family, "NOT", rowA, 0),
        }))
      : ([0, 1] as const).flatMap((rowA) =>
          ([0, 1] as const).map((rowB) => ({
            a: rowA,
            b: rowB as Bit | null,
            net: buildNetwork(family, targetOp, rowA, rowB),
          }))
        );

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 4.4 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Universalidade das portas NAND e NOR
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Escolha a família (NAND ou NOR), o operador alvo e alterne as entradas
          A e B.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Seletor de família NAND / NOR */}
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.65rem",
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
            Família:
          </span>
          {(["NAND", "NOR"] as const).map((fam) => {
            const active = family === fam;
            return (
              <button
                key={fam}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setFamily(fam)}
              >
                {fam}
              </button>
            );
          })}
        </div>

        {/* Seletor de operador alvo */}
        <div
          className="interactive-controls"
          style={{
            marginTop: "0.65rem",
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
            Operador:
          </span>
          {operators.map(({ op, subtitle }) => {
            const active = targetOp === op;
            return (
              <button
                key={op}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setTargetOp(op)}
              >
                {op} ({subtitle})
              </button>
            );
          })}
        </div>

        {/* Entradas clicáveis A e B + caixa de saída somente-leitura */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.85rem 1.35rem",
            padding: "0.85rem 0",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.64rem",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                fontWeight: 600,
              }}
            >
              Entrada A
            </span>
            <button
              type="button"
              aria-pressed={a === 1}
              aria-label={`Alternar entrada A, valor atual ${a}`}
              onClick={() => setA((prev) => (prev ^ 1) as Bit)}
              style={{
                appearance: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "1.05rem",
                fontWeight: 600,
                width: "2.5rem",
                height: "2.4rem",
                padding: 0,
                borderRadius: 0,
                cursor: "pointer",
                backgroundColor: a === 1 ? "var(--accent)" : "var(--paper)",
                color: a === 1 ? "var(--paper)" : "var(--ink)",
                border:
                  a === 1
                    ? "1.5px solid var(--accent)"
                    : "1px solid var(--rule-strong)",
              }}
            >
              {a}
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.25rem",
              opacity: targetOp === "NOT" ? 0.45 : 1,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.64rem",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                fontWeight: 600,
              }}
            >
              Entrada B{targetOp === "NOT" ? " (não usado)" : ""}
            </span>
            <button
              type="button"
              disabled={targetOp === "NOT"}
              aria-pressed={b === 1}
              aria-label={`Alternar entrada B, valor atual ${b}`}
              onClick={() => setB((prev) => (prev ^ 1) as Bit)}
              style={{
                appearance: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "1.05rem",
                fontWeight: 600,
                width: "2.5rem",
                height: "2.4rem",
                padding: 0,
                borderRadius: 0,
                cursor: targetOp === "NOT" ? "not-allowed" : "pointer",
                backgroundColor:
                  targetOp !== "NOT" && b === 1
                    ? "var(--accent)"
                    : "var(--paper)",
                color:
                  targetOp !== "NOT" && b === 1
                    ? "var(--paper)"
                    : "var(--ink)",
                border:
                  targetOp !== "NOT" && b === 1
                    ? "1.5px solid var(--accent)"
                    : "1px solid var(--rule-strong)",
              }}
            >
              {targetOp === "NOT" ? "–" : b}
            </button>
          </div>

          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "1rem",
              color: "var(--ink-muted)",
              paddingTop: "1rem",
            }}
          >
            →
          </span>

          {/* Indicador de saída somente-leitura, visualmente distinto de botão */}
          <div
            role="status"
            aria-live="polite"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.2rem",
              padding: "0.42rem 0.85rem",
              borderLeft: "3px solid var(--accent)",
              borderTop: "1px dashed var(--rule-strong)",
              borderRight: "1px dashed var(--rule-strong)",
              borderBottom: "1px dashed var(--rule-strong)",
              backgroundColor:
                network.result === 1
                  ? "var(--accent-wash)"
                  : "var(--paper-subtle)",
              cursor: "default",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent-deep)",
                fontWeight: 600,
              }}
            >
              Saída {targetOp}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.15rem",
                fontWeight: 700,
                lineHeight: 1.15,
                color:
                  network.result === 1 ? "var(--accent-deep)" : "var(--ink)",
              }}
            >
              {network.result}
            </span>
          </div>
        </div>

        {/* Estágios intermediários da rede */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
            gap: "0.6rem",
            marginTop: "0.85rem",
          }}
        >
          {network.stages.map((stage, idx) => {
            const isLast = idx === network.stages.length - 1;
            const isOne = stage.output === 1;
            return (
              <div
                key={stage.id}
                style={{
                  border: isLast
                    ? "1.5px solid var(--accent)"
                    : "1px solid var(--rule-strong)",
                  backgroundColor: isLast
                    ? "var(--accent-tint)"
                    : "var(--paper-subtle)",
                  padding: "0.6rem 0.7rem",
                  borderRadius: 0,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: isLast ? "var(--accent)" : "var(--ink-muted)",
                      fontWeight: 600,
                    }}
                  >
                    Bloco {stage.id}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      padding: "0.08rem 0.42rem",
                      backgroundColor: isOne ? "var(--accent)" : "var(--paper)",
                      color: isOne ? "var(--paper)" : "var(--ink)",
                      border: isOne
                        ? "1px solid var(--accent)"
                        : "1px solid var(--rule-strong)",
                    }}
                  >
                    {stage.output}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.76rem",
                    color: "var(--ink)",
                    marginTop: "0.3rem",
                    fontWeight: 500,
                  }}
                >
                  {stage.inputsLabel}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "var(--ink-secondary)",
                    marginTop: "0.15rem",
                  }}
                >
                  ¬({stage.in1} {opSymbol} {stage.in2}) ={" "}
                  <strong>{stage.output}</strong> · {stage.meaning}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabela-verdade completa destacando a linha ativa */}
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
                {targetOp !== "NOT" && (
                  <th style={{ padding: "0.45rem 0.3rem" }}>B</th>
                )}
                {network.stages.slice(0, -1).map((st) => (
                  <th key={st.id} style={{ padding: "0.45rem 0.3rem" }}>
                    {st.colHeader}
                  </th>
                ))}
                <th style={{ padding: "0.45rem 0.3rem" }}>
                  Saída ({targetOp})
                </th>
              </tr>
            </thead>
            <tbody>
              {truthRows.map((row) => {
                const isActive =
                  targetOp === "NOT"
                    ? row.a === a
                    : row.a === a && row.b === b;
                const selectRow = () => {
                  setA(row.a);
                  if (row.b !== null) setB(row.b);
                };
                return (
                  <tr
                    key={`${row.a}-${row.b ?? "x"}`}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={
                      targetOp === "NOT"
                        ? `Selecionar linha A=${row.a}, saída=${row.net.result}`
                        : `Selecionar linha A=${row.a}, B=${row.b}, saída=${row.net.result}`
                    }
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
                    {targetOp !== "NOT" && (
                      <td style={{ padding: "0.42rem 0.3rem" }}>{row.b}</td>
                    )}
                    {row.net.stages.slice(0, -1).map((st) => (
                      <td key={st.id} style={{ padding: "0.42rem 0.3rem" }}>
                        {st.output}
                      </td>
                    ))}
                    <td style={{ padding: "0.42rem 0.3rem" }}>
                      {row.net.result}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">REDE {family}</span>
          <code>{targetOp}</code> construído com{" "}
          <strong>{network.stages.length}</strong>{" "}
          {network.stages.length === 1
            ? `bloco ${family}`
            : `blocos ${family}`}{" "}
          ·{" "}
          {targetOp === "NOT"
            ? `NOT(${a}) = ${network.result}`
            : `${targetOp}(${a}, ${b}) = ${network.result}`}
          .
        </div>
      </div>
    </div>
  );
}
