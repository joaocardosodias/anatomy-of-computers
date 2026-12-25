import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;
type CmosGate = "NOT" | "NAND" | "NOR";

interface GateSpec {
  id: CmosGate;
  label: string;
  expression: string;
  usesB: boolean;
  punTopology: string;
  pdnTopology: string;
}

const GATE_SPECS: GateSpec[] = [
  {
    id: "NOT",
    label: "NOT",
    expression: "Y = ¬A",
    usesB: false,
    punTopology: "1 pMOS (A)",
    pdnTopology: "1 nMOS (A)",
  },
  {
    id: "NAND",
    label: "NAND",
    expression: "Y = ¬(A · B)",
    usesB: true,
    punTopology: "2 pMOS em paralelo (A || B)",
    pdnTopology: "2 nMOS em série (A · B)",
  },
  {
    id: "NOR",
    label: "NOR",
    expression: "Y = ¬(A + B)",
    usesB: true,
    punTopology: "2 pMOS em série (A · B)",
    pdnTopology: "2 nMOS em paralelo (A || B)",
  },
];

interface TransistorState {
  id: string;
  type: "pMOS" | "nMOS";
  network: "PUN" | "PDN";
  gateInput: "A" | "B";
  gateValue: Bit;
  conducting: boolean;
}

interface CmosTruthRow {
  a: Bit;
  b: Bit | null;
  out: Bit;
}

function bitNot(x: Bit): Bit {
  return (x ^ 1) as Bit;
}

function computeGateOutput(gate: CmosGate, a: Bit, b: Bit): Bit {
  if (gate === "NOT") return bitNot(a);
  if (gate === "NAND") return bitNot((a & b) as Bit);
  return bitNot((a | b) as Bit);
}

function getTransistors(gate: CmosGate, a: Bit, b: Bit): TransistorState[] {
  if (gate === "NOT") {
    return [
      {
        id: "Q1",
        type: "pMOS",
        network: "PUN",
        gateInput: "A",
        gateValue: a,
        conducting: a === 0,
      },
      {
        id: "Q2",
        type: "nMOS",
        network: "PDN",
        gateInput: "A",
        gateValue: a,
        conducting: a === 1,
      },
    ];
  }

  return [
    {
      id: "Q1",
      type: "pMOS",
      network: "PUN",
      gateInput: "A",
      gateValue: a,
      conducting: a === 0,
    },
    {
      id: "Q2",
      type: "pMOS",
      network: "PUN",
      gateInput: "B",
      gateValue: b,
      conducting: b === 0,
    },
    {
      id: "Q3",
      type: "nMOS",
      network: "PDN",
      gateInput: "A",
      gateValue: a,
      conducting: a === 1,
    },
    {
      id: "Q4",
      type: "nMOS",
      network: "PDN",
      gateInput: "B",
      gateValue: b,
      conducting: b === 1,
    },
  ];
}

function getTruthRows(gate: CmosGate): CmosTruthRow[] {
  if (gate === "NOT") {
    return ([0, 1] as const).map((a) => ({
      a,
      b: null,
      out: computeGateOutput(gate, a, 0),
    }));
  }
  return ([0, 1] as const).flatMap((a) =>
    ([0, 1] as const).map((b) => ({
      a,
      b,
      out: computeGateOutput(gate, a, b),
    }))
  );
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

export function CmosGateDemo() {
  const [gate, setGate] = useState<CmosGate>("NAND");
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);

  const spec = GATE_SPECS.find((g) => g.id === gate) ?? GATE_SPECS[0];
  const output = computeGateOutput(gate, a, b);
  const transistors = getTransistors(gate, a, b);
  const punTransistors = transistors.filter((t) => t.network === "PUN");
  const pdnTransistors = transistors.filter((t) => t.network === "PDN");
  const rows = getTruthRows(gate);

  const punActive = output === 1;
  const pdnActive = output === 0;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.14 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Portas CMOS complementares (PUN e PDN)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Selecione a porta lógica e alterne A e B para inspecionar os
          transistores pMOS e nMOS.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Seletor de porta */}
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
            Porta CMOS:
          </span>
          {GATE_SPECS.map((item) => {
            const active = item.id === gate;
            return (
              <button
                key={item.id}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setGate(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Entradas clicáveis A e B */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.9rem 1.5rem",
            padding: "0.8rem 0",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div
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
              Entrada A
            </span>
            <button
              type="button"
              aria-pressed={a === 1}
              aria-label={`Alternar entrada A, valor atual ${a}`}
              onClick={() => setA((prev) => bitNot(prev))}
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
              Entrada B
            </span>
            <button
              type="button"
              disabled={!spec.usesB}
              aria-pressed={spec.usesB ? b === 1 : undefined}
              aria-label={
                spec.usesB
                  ? `Alternar entrada B, valor atual ${b}`
                  : "Entrada B não utilizada na porta NOT"
              }
              onClick={() => setB((prev) => bitNot(prev))}
              style={{
                appearance: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "1.1rem",
                fontWeight: 600,
                width: "2.6rem",
                height: "2.5rem",
                padding: 0,
                borderRadius: 0,
                cursor: spec.usesB ? "pointer" : "not-allowed",
                opacity: spec.usesB ? 1 : 0.45,
                backgroundColor:
                  spec.usesB && b === 1 ? "var(--accent)" : "var(--paper)",
                color:
                  spec.usesB && b === 1 ? "var(--paper)" : "var(--ink)",
                border:
                  spec.usesB && b === 1
                    ? "1.5px solid var(--accent)"
                    : "1px solid var(--rule-strong)",
              }}
            >
              {spec.usesB ? b : "–"}
            </button>
          </div>
        </div>

        {/* Redes PUN (pMOS no topo) e PDN (nMOS na base) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.65rem",
            marginTop: "0.85rem",
          }}
        >
          {/* PUN - Topo */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: punActive
                ? "1.5px solid var(--accent)"
                : "1px solid var(--rule-strong)",
              backgroundColor: punActive
                ? "var(--accent-wash)"
                : "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--ink)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.4rem",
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
                PUN · Topo (pMOS)
              </span>
              <span
                style={{
                  padding: "0.1rem 0.4rem",
                  backgroundColor: punActive ? "var(--accent)" : "var(--paper)",
                  color: punActive ? "var(--paper)" : "var(--ink-muted)",
                  border: "1px solid var(--rule-strong)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                }}
              >
                {punActive ? "VDD → Saída (1)" : "ABERTA"}
              </span>
            </div>
            <div
              style={{
                fontSize: "0.66rem",
                color: "var(--ink-muted)",
                marginBottom: "0.45rem",
              }}
            >
              {spec.punTopology} (conduz com gate = 0)
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {punTransistors.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.4rem",
                    padding: "0.35rem 0.45rem",
                    backgroundColor: "var(--paper)",
                    border: t.conducting
                      ? "1px solid var(--accent)"
                      : "1px solid var(--rule)",
                  }}
                >
                  <span>
                    {t.id} (pMOS, {t.gateInput}={t.gateValue})
                  </span>
                  <strong
                    style={{
                      color: t.conducting
                        ? "var(--accent-deep)"
                        : "var(--ink-muted)",
                    }}
                  >
                    {t.conducting ? "CONDUZ" : "CORTADO"}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* PDN - Base */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: pdnActive
                ? "1.5px solid var(--accent)"
                : "1px solid var(--rule-strong)",
              backgroundColor: pdnActive
                ? "var(--accent-wash)"
                : "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--ink)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.4rem",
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
                PDN · Base (nMOS)
              </span>
              <span
                style={{
                  padding: "0.1rem 0.4rem",
                  backgroundColor: pdnActive ? "var(--accent)" : "var(--paper)",
                  color: pdnActive ? "var(--paper)" : "var(--ink-muted)",
                  border: "1px solid var(--rule-strong)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                }}
              >
                {pdnActive ? "Saída → GND (0)" : "ABERTA"}
              </span>
            </div>
            <div
              style={{
                fontSize: "0.66rem",
                color: "var(--ink-muted)",
                marginBottom: "0.45rem",
              }}
            >
              {spec.pdnTopology} (conduz com gate = 1)
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {pdnTransistors.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.4rem",
                    padding: "0.35rem 0.45rem",
                    backgroundColor: "var(--paper)",
                    border: t.conducting
                      ? "1px solid var(--accent)"
                      : "1px solid var(--rule)",
                  }}
                >
                  <span>
                    {t.id} (nMOS, {t.gateInput}={t.gateValue})
                  </span>
                  <strong
                    style={{
                      color: t.conducting
                        ? "var(--accent-deep)"
                        : "var(--ink-muted)",
                    }}
                  >
                    {t.conducting ? "CONDUZ" : "CORTADO"}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resumo de caminho ativo e consumo estático */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.65rem",
            marginTop: "0.75rem",
            padding: "0.65rem 0.8rem",
            border: "1px solid var(--rule-strong)",
            backgroundColor: "var(--paper-subtle)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
          }}
        >
          <div>
            Caminho ativo:{" "}
            <strong style={{ color: "var(--accent-deep)" }}>
              {punActive ? "VDD → Saída (1)" : "Saída → GND (0)"}
            </strong>
          </div>
          <div>
            Consumo estático:{" "}
            <strong style={{ color: "var(--accent-deep)" }}>≈ 0</strong>{" "}
            <span style={{ color: "var(--ink-muted)", fontSize: "0.68rem" }}>
              (sem caminho direto VDD → GND)
            </span>
          </div>
        </div>

        {/* Tabela-verdade acessível por teclado */}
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
                <th style={{ padding: "0.45rem 0.3rem" }}>Caminho ativo</th>
                <th style={{ padding: "0.45rem 0.3rem" }}>
                  Saída ({spec.expression})
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const isActive =
                  row.a === a && (row.b === null || row.b === b);
                const selectRow = () => {
                  setA(row.a);
                  if (row.b !== null) setB(row.b);
                };
                return (
                  <tr
                    key={`${row.a}-${row.b ?? "na"}`}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={
                      row.b === null
                        ? `Selecionar linha A=${row.a}: saída ${row.out}`
                        : `Selecionar linha A=${row.a}, B=${row.b}: saída ${row.out}`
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
                    <td style={{ padding: "0.42rem 0.3rem" }}>
                      {row.b === null ? "–" : row.b}
                    </td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>
                      {row.out === 1 ? "VDD → Saída" : "Saída → GND"}
                    </td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.out}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">CMOS</span>
          Porta <strong>{spec.label}</strong> com <code>A={a}</code>
          {spec.usesB ? (
            <>
              , <code>B={b}</code>
            </>
          ) : null}
          : rede {punActive ? "PUN conduz (VDD → Saída)" : "PDN conduz (Saída → GND)"}
          , saída <code>Y = {output}</code> e consumo estático <code>≈ 0</code>.
        </div>
      </div>
    </div>
  );
}
