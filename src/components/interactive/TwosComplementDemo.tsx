import { useState } from "react";

const BIT_INDICES = [7, 6, 5, 4, 3, 2, 1, 0] as const;
const C2_WEIGHTS = [-128, 64, 32, 16, 8, 4, 2, 1] as const;

const PRESETS: { label: string; value: number }[] = [
  { label: "0", value: 0 },
  { label: "1", value: 1 },
  { label: "42", value: 42 },
  { label: "−1", value: 0xff },
  { label: "−42", value: 0xd6 },
  { label: "−128", value: 0x80 },
];

interface NegationTrace {
  original: number;
  inverted: number;
  result: number;
}

function toBin8(n: number): string {
  return (n & 0xff).toString(2).padStart(8, "0");
}

function toBinGrouped(n: number): string {
  const b = toBin8(n);
  return `${b.slice(0, 4)} ${b.slice(4, 8)}`;
}

function toHex8(n: number): string {
  return `0x${(n & 0xff).toString(16).toUpperCase().padStart(2, "0")}`;
}

function interpretSignMagnitude(v: number): string {
  const sign = (v >> 7) & 1;
  const mag = v & 0x7f;
  if (mag === 0) return sign === 1 ? "−0" : "+0";
  return sign === 1 ? `−${mag}` : `+${mag}`;
}

function interpretOnesComplement(v: number): string {
  if (v === 0) return "+0";
  if (v === 0xff) return "−0";
  const sign = (v >> 7) & 1;
  if (sign === 0) return `+${v}`;
  const mag = (~v) & 0xff;
  return `−${mag}`;
}

function interpretTwosComplement(v: number): number {
  const b = v & 0xff;
  return b >= 128 ? b - 256 : b;
}

function formatSigned(n: number): string {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

export function TwosComplementDemo() {
  const [value, setValue] = useState<number>(42);
  const [trace, setTrace] = useState<NegationTrace | null>(null);

  const unsignedVal = value & 0xff;
  const twosVal = interpretTwosComplement(unsignedVal);
  const signMagStr = interpretSignMagnitude(unsignedVal);
  const onesCompStr = interpretOnesComplement(unsignedVal);
  const hexStr = toHex8(unsignedVal);
  const bits = BIT_INDICES.map((bitIdx) => ((unsignedVal >> bitIdx) & 1) as 0 | 1);

  const activeTerms = C2_WEIGHTS.filter((_, i) => bits[i] === 1).map((w) =>
    w < 0 ? `(−${Math.abs(w)})` : String(w)
  );
  const c2Formula =
    activeTerms.length === 0
      ? "0"
      : activeTerms.length === 1
        ? `${activeTerms[0]} = ${formatSigned(twosVal)}`
        : `${activeTerms.join(" + ")} = ${formatSigned(twosVal)}`;

  const toggleBit = (bitIdx: number) => {
    setValue((prev) => (prev ^ (1 << bitIdx)) & 0xff);
    setTrace(null);
  };

  const applyPreset = (v: number) => {
    setValue(v & 0xff);
    setTrace(null);
  };

  const handleNegate = () => {
    const original = unsignedVal;
    const inverted = (~original) & 0xff;
    const result = (inverted + 1) & 0xff;
    setTrace({ original, inverted, result });
    setValue(result);
  };

  const isIntMin = unsignedVal === 0x80;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 3.2 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Um mesmo byte em quatro interpretações de sinal
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique nos bits ou negue o valor passo a passo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Faixa responsiva de 8 bits clicáveis */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: "0.75rem 0.9rem",
            padding: "0.4rem 0 0.85rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          {[BIT_INDICES.slice(0, 4), BIT_INDICES.slice(4, 8)].map(
            (group, gIdx) => (
              <div
                key={gIdx}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.3rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--ink-muted)",
                  }}
                >
                  {gIdx === 0 ? "Nibble alto · b7 (sinal)–b4" : "Nibble baixo · b3–b0"}
                </span>
                <div
                  style={{ display: "flex", gap: "4px" }}
                  aria-label={gIdx === 0 ? "Bits b7 a b4" : "Bits b3 a b0"}
                >
                  {group.map((bitIdx) => {
                    const pos = 7 - bitIdx;
                    const bit = bits[pos];
                    const weight = C2_WEIGHTS[pos];
                    const isOne = bit === 1;
                    const isMsb = bitIdx === 7;
                    return (
                      <div
                        key={bitIdx}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "2px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.6rem",
                            color: isMsb ? "var(--accent)" : "var(--ink-muted)",
                            fontWeight: isMsb ? 600 : 400,
                          }}
                        >
                          b{bitIdx}
                        </span>
                        <button
                          type="button"
                          aria-pressed={isOne}
                          aria-label={`Alternar bit b${bitIdx}, peso em complemento de 2 ${weight}, valor atual ${bit}`}
                          onClick={() => toggleBit(bitIdx)}
                          style={{
                            appearance: "none",
                            fontFamily: "var(--font-mono)",
                            fontSize: "1.05rem",
                            fontWeight: 500,
                            width: "2.1rem",
                            height: "2.35rem",
                            padding: 0,
                            borderRadius: 0,
                            cursor: "pointer",
                            backgroundColor: isOne ? "#1b4f9c" : "var(--paper)",
                            color: isOne ? "#ffffff" : "var(--ink)",
                            border: isOne
                              ? "1.5px solid #1b4f9c"
                              : isMsb
                                ? "1.5px solid var(--accent)"
                                : "1px solid var(--rule-strong)",
                          }}
                        >
                          {bit}
                        </button>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.62rem",
                            color: isOne
                              ? "var(--accent-deep)"
                              : isMsb
                                ? "var(--accent)"
                                : "var(--ink-muted)",
                            fontWeight: isMsb || isOne ? 500 : 400,
                          }}
                        >
                          {weight < 0 ? `−${Math.abs(weight)}` : weight}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>

        {/* Padrão hexadecimal e binário compacto */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem 1rem",
            padding: "0.55rem 0",
            borderBottom: "1px solid var(--rule)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            color: "var(--ink-secondary)",
          }}
        >
          <span>
            BINÁRIO: <strong style={{ color: "var(--ink)" }}>{toBinGrouped(unsignedVal)}₂</strong>
          </span>
          <span>
            HEXADECIMAL: <strong style={{ color: "var(--ink)" }}>{hexStr}</strong>
          </span>
        </div>

        {/* 4 interpretações simultâneas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "0.6rem",
            marginTop: "0.85rem",
          }}
        >
          {[
            {
              label: "Sem sinal",
              range: "0 .. 255",
              val: String(unsignedVal),
              highlight: false,
            },
            {
              label: "Sinal-magnitude",
              range: "−127 .. +127",
              val: signMagStr,
              highlight: false,
            },
            {
              label: "Complemento de 1",
              range: "−127 .. +127",
              val: onesCompStr,
              highlight: false,
            },
            {
              label: "Complemento de 2",
              range: "−128 .. +127",
              val: formatSigned(twosVal),
              highlight: true,
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                border: card.highlight
                  ? "1.5px solid var(--accent)"
                  : "1px solid var(--rule-strong)",
                backgroundColor: card.highlight
                  ? "var(--accent-tint)"
                  : "var(--paper-subtle)",
                padding: "0.6rem 0.7rem",
                borderRadius: 0,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: card.highlight ? "var(--accent)" : "var(--ink-muted)",
                  fontWeight: card.highlight ? 600 : 400,
                }}
              >
                {card.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "1.35rem",
                  fontWeight: 500,
                  color: card.highlight ? "var(--accent-deep)" : "var(--ink)",
                  margin: "0.18rem 0 0.1rem",
                  lineHeight: 1.2,
                }}
              >
                {card.val}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  color: "var(--ink-muted)",
                }}
              >
                faixa {card.range}
              </div>
            </div>
          ))}
        </div>

        {/* Passo a passo da negação quando executada */}
        {trace && (
          <div
            aria-live="polite"
            style={{
              marginTop: "0.85rem",
              padding: "0.65rem 0.8rem",
              border: "1px solid var(--accent)",
              backgroundColor: "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              lineHeight: 1.55,
              color: "var(--ink)",
              overflowWrap: "anywhere",
            }}
          >
            <div
              style={{
                fontSize: "0.64rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Passos da negação em complemento de 2
            </div>
            <div>
              1. Original <code>x</code>: <strong>{toBinGrouped(trace.original)}</strong> (
              {toHex8(trace.original)}, C2 = {formatSigned(interpretTwosComplement(trace.original))})
            </div>
            <div>
              2. Inverter bits <code>~x</code>: <strong>{toBinGrouped(trace.inverted)}</strong> (
              {toHex8(trace.inverted)})
            </div>
            <div>
              3. Somar 1 (<code>~x + 1</code> mod 256):{" "}
              <strong>{toBinGrouped(trace.result)}</strong> ({toHex8(trace.result)}, C2 ={" "}
              <strong>{formatSigned(interpretTwosComplement(trace.result))}</strong>)
            </div>
            {trace.original === 0x80 && (
              <div style={{ color: "var(--accent-deep)", marginTop: "0.25rem" }}>
                Atenção: +128 não cabe em 8 bits com sinal, então negar −128 retorna −128 (overflow).
              </div>
            )}
          </div>
        )}

        {/* Controles e presets */}
        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn editorial-btn--active"
            onClick={handleNegate}
          >
            Negar (−x): inverter + 1
          </button>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              marginLeft: "0.25rem",
            }}
          >
            Presets:
          </span>
          {PRESETS.map((preset) => {
            const active = unsignedVal === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => applyPreset(preset.value)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div
          className={isIntMin ? "lab-readout lab-readout--alert" : "lab-readout"}
          aria-live="polite"
        >
          <span className="lab-readout-tag">SOMA C2</span>
          <code>{c2Formula}</code>
          {isIntMin ? (
            <>
              {" "}
              · este é o menor valor possível em 8 bits (<code>INT8_MIN</code>), sem
              oposto positivo na mesma largura.
            </>
          ) : unsignedVal === 0 ? (
            <>
              {" "}
              · zero único em complemento de 2 (sem representação separada para −0).
            </>
          ) : unsignedVal === 0xff ? (
            <>
              {" "}
              · todos os bits em <code>1</code> representam <strong>−1</strong> em C2,
              enquanto valem <code>−0</code> em complemento de 1.
            </>
          ) : (
            <>
              {" "}
              · o bit mais significativo (<code>b7</code>) tem peso negativo{" "}
              <code>−128</code>.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
