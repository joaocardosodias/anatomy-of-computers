import { useState, type KeyboardEvent } from "react";

type Bit = 0 | 1;
type RelayConfig = "NOT" | "AND" | "OR";

interface RelaySpec {
  id: RelayConfig;
  label: string;
  topology: string;
  expression: string;
  usesB: boolean;
}

const RELAY_CONFIGS: RelaySpec[] = [
  {
    id: "NOT",
    label: "NOT (NC)",
    topology: "1 relé normalmente fechado (NC)",
    expression: "S = ¬A",
    usesB: false,
  },
  {
    id: "AND",
    label: "AND (série)",
    topology: "2 relés normalmente abertos (NO) em série",
    expression: "S = A · B",
    usesB: true,
  },
  {
    id: "OR",
    label: "OR (paralelo)",
    topology: "2 relés normalmente abertos (NO) em paralelo",
    expression: "S = A + B",
    usesB: true,
  },
];

interface TruthRow {
  a: Bit;
  b: Bit | null;
  out: Bit;
}

function bitNot(x: Bit): Bit {
  return (x ^ 1) as Bit;
}

function computeRelayOutput(config: RelayConfig, a: Bit, b: Bit): Bit {
  if (config === "NOT") return bitNot(a);
  if (config === "AND") return (a & b) as Bit;
  return (a | b) as Bit;
}

function getTruthRows(config: RelayConfig): TruthRow[] {
  if (config === "NOT") {
    return ([0, 1] as const).map((a) => ({
      a,
      b: null,
      out: computeRelayOutput(config, a, 0),
    }));
  }
  return ([0, 1] as const).flatMap((a) =>
    ([0, 1] as const).map((b) => ({
      a,
      b,
      out: computeRelayOutput(config, a, b),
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

export function RelaySwitchDemo() {
  const [config, setConfig] = useState<RelayConfig>("NOT");
  const [a, setA] = useState<Bit>(0);
  const [b, setB] = useState<Bit>(1);

  const spec = RELAY_CONFIGS.find((c) => c.id === config) ?? RELAY_CONFIGS[0];
  const output = computeRelayOutput(config, a, b);
  const rows = getTruthRows(config);

  const relayACoiled = a === 1;
  const relayAClosed = config === "NOT" ? a === 0 : a === 1;

  const relayBCoiled = b === 1;
  const relayBClosed = b === 1;

  const pathClosed = output === 1;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.14 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Lógica com relés eletromecânicos
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Escolha a configuração, alterne as chaves A e B ou selecione uma linha
          da tabela.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Seletor de configuração */}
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
            Configuração:
          </span>
          {RELAY_CONFIGS.map((item) => {
            const active = item.id === config;
            return (
              <button
                key={item.id}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setConfig(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Chaves de entrada A e B */}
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
              Chave A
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
              Chave B
            </span>
            <button
              type="button"
              disabled={!spec.usesB}
              aria-pressed={spec.usesB ? b === 1 : undefined}
              aria-label={
                spec.usesB
                  ? `Alternar entrada B, valor atual ${b}`
                  : "Entrada B não utilizada na configuração NOT"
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

        {/* Estado dos relés e caminho VDD -> Saída */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0.65rem",
            marginTop: "0.85rem",
          }}
        >
          {/* Relé A */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: relayAClosed
                ? "1px solid var(--accent)"
                : "1px solid var(--rule-strong)",
              backgroundColor: relayAClosed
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
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.4rem",
                marginBottom: "0.35rem",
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
                Relé A ({config === "NOT" ? "NC" : "NO"})
              </span>
              <span
                style={{
                  padding: "0.1rem 0.4rem",
                  backgroundColor: relayAClosed
                    ? "var(--accent)"
                    : "var(--paper)",
                  color: relayAClosed ? "var(--paper)" : "var(--ink-muted)",
                  border: "1px solid var(--rule-strong)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                }}
              >
                {relayAClosed ? "FECHADO" : "ABERTO"}
              </span>
            </div>
            <div>
              Bobina A: <strong>{relayACoiled ? "ENERGIZADA" : "DESLIGADA"}</strong>
            </div>
            <div style={{ color: "var(--ink-muted)", fontSize: "0.68rem" }}>
              Contato {relayAClosed ? "conduz corrente" : "interrompe o circuito"}
            </div>
          </div>

          {/* Relé B (quando aplicável) */}
          {spec.usesB && (
            <div
              style={{
                padding: "0.7rem 0.8rem",
                border: relayBClosed
                  ? "1px solid var(--accent)"
                  : "1px solid var(--rule-strong)",
                backgroundColor: relayBClosed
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
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.4rem",
                  marginBottom: "0.35rem",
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
                  Relé B (NO)
                </span>
                <span
                  style={{
                    padding: "0.1rem 0.4rem",
                    backgroundColor: relayBClosed
                      ? "var(--accent)"
                      : "var(--paper)",
                    color: relayBClosed ? "var(--paper)" : "var(--ink-muted)",
                    border: "1px solid var(--rule-strong)",
                    fontSize: "0.62rem",
                    fontWeight: 600,
                  }}
                >
                  {relayBClosed ? "FECHADO" : "ABERTO"}
                </span>
              </div>
              <div>
                Bobina B:{" "}
                <strong>{relayBCoiled ? "ENERGIZADA" : "DESLIGADA"}</strong>
              </div>
              <div style={{ color: "var(--ink-muted)", fontSize: "0.68rem" }}>
                Contato {relayBClosed ? "conduz corrente" : "interrompe o circuito"}
              </div>
            </div>
          )}

          {/* Caminho VDD -> Saída */}
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: "1px solid var(--rule-strong)",
              backgroundColor: pathClosed
                ? "var(--accent)"
                : "var(--paper-subtle)",
              color: pathClosed ? "var(--paper)" : "var(--ink)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: pathClosed ? "var(--paper)" : "var(--accent)",
                fontWeight: 600,
                marginBottom: "0.35rem",
              }}
            >
              Caminho VDD → Saída
            </div>
            <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>
              {pathClosed ? "FECHADO (S = 1)" : "ABERTO (S = 0)"}
            </div>
            <div
              style={{
                fontSize: "0.68rem",
                color: pathClosed ? "var(--paper)" : "var(--ink-muted)",
                marginTop: "0.15rem",
              }}
            >
              {spec.topology}
            </div>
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
                <th style={{ padding: "0.45rem 0.3rem" }}>VDD → Saída</th>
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
                      {row.out === 1 ? "Fechado" : "Aberto"}
                    </td>
                    <td style={{ padding: "0.42rem 0.3rem" }}>{row.out}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">CIRCUITO</span>
          Em <strong>{spec.label}</strong> com <code>A={a}</code>
          {spec.usesB ? (
            <>
              , <code>B={b}</code>
            </>
          ) : null}
          : caminho <code>VDD → Saída</code> está{" "}
          <strong>{pathClosed ? "fechado" : "aberto"}</strong>, logo{" "}
          <code>S = {output}</code>.
        </div>
      </div>
    </div>
  );
}
