import { useId, useState } from "react";

const PRESETS = ["A", "Café", "π ≈ 3,14", "🚀"] as const;

interface ByteBreakdown {
  hex: string;
  bin: string;
  prefixLen: number;
  isContinuation: boolean;
}

interface CodePointRow {
  char: string;
  label: string;
  codePointHex: string;
  utf8Bytes: ByteBreakdown[];
  utf16Bytes: number;
}

function getUtf8PrefixLength(byte: number, index: number): number {
  if (index > 0) return 2; // byte de continuação 10xxxxxx
  if ((byte & 0x80) === 0) return 1; // 0xxxxxxx
  if ((byte & 0xe0) === 0xc0) return 3; // 110xxxxx
  if ((byte & 0xf0) === 0xe0) return 4; // 1110xxxx
  return 5; // 11110xxx
}

function formatGlyphLabel(char: string, cp: number): string {
  if (cp === 0x20) return "espaço";
  if (cp < 0x20 || cp === 0x7f) return "controle";
  if (cp === 0x0a) return "LF";
  return char;
}

export function TextEncodingDemo() {
  const inputId = useId();
  const [text, setText] = useState<string>("Café");

  const encoder = new TextEncoder();
  const codePoints = Array.from(text);

  const rows: CodePointRow[] = codePoints.map((char) => {
    const cp = char.codePointAt(0) ?? 0;
    const codePointHex = `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;
    const bytes = Array.from(encoder.encode(char));
    const utf8Bytes: ByteBreakdown[] = bytes.map((b, idx) => ({
      hex: b.toString(16).toUpperCase().padStart(2, "0"),
      bin: b.toString(2).padStart(8, "0"),
      prefixLen: getUtf8PrefixLength(b, idx),
      isContinuation: idx > 0,
    }));
    const utf16Bytes = cp > 0xffff ? 4 : 2;
    return {
      char,
      label: formatGlyphLabel(char, cp),
      codePointHex,
      utf8Bytes,
      utf16Bytes,
    };
  });

  const totalUtf8 = rows.reduce((acc, r) => acc + r.utf8Bytes.length, 0);
  const totalUtf16 = rows.reduce((acc, r) => acc + r.utf16Bytes, 0);
  const totalUtf32 = rows.length * 4;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 3.8 · LABORATÓRIO INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Unicode e codificação UTF-8, UTF-16 e UTF-32
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Digite um texto para comparar os bytes gerados.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Campo de entrada */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
            paddingBottom: "0.85rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <label
            htmlFor={inputId}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.64rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Texto de entrada
          </label>
          <input
            id={inputId}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite caracteres, acentos, símbolos ou emoji"
            style={{
              width: "100%",
              boxSizing: "border-box",
              fontFamily: "var(--font-mono)",
              fontSize: "1rem",
              padding: "0.55rem 0.7rem",
              borderRadius: 0,
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper)",
              color: "var(--ink)",
            }}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.4rem",
              marginTop: "0.2rem",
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
              Presets:
            </span>
            {PRESETS.map((preset) => {
              const active = text === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  className={
                    active
                      ? "editorial-btn editorial-btn--active"
                      : "editorial-btn"
                  }
                  aria-pressed={active}
                  onClick={() => setText(preset)}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        {/* Resumo comparativo UTF-8 vs UTF-16 vs UTF-32 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))",
            gap: "0.55rem",
            marginTop: "0.85rem",
          }}
        >
          {[
            {
              label: "UTF-8",
              bytes: totalUtf8,
              note: "1 a 4 B / ponto",
              highlight: true,
            },
            {
              label: "UTF-16",
              bytes: totalUtf16,
              note: "2 ou 4 B / ponto",
              highlight: false,
            },
            {
              label: "UTF-32",
              bytes: totalUtf32,
              note: "4 B fixos / ponto",
              highlight: false,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                border: stat.highlight
                  ? "1.5px solid var(--accent)"
                  : "1px solid var(--rule-strong)",
                backgroundColor: stat.highlight
                  ? "var(--accent-tint)"
                  : "var(--paper-subtle)",
                padding: "0.55rem 0.65rem",
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: stat.highlight ? "var(--accent)" : "var(--ink-muted)",
                  fontWeight: stat.highlight ? 600 : 400,
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "1.2rem",
                  fontWeight: 500,
                  color: stat.highlight ? "var(--accent-deep)" : "var(--ink)",
                  marginTop: "0.1rem",
                }}
              >
                {stat.bytes} {stat.bytes === 1 ? "byte" : "bytes"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.58rem",
                  color: "var(--ink-muted)",
                }}
              >
                {stat.note}
              </div>
            </div>
          ))}
        </div>

        {/* Lista responsiva de code points (sem overflow em 375px) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.55rem",
            marginTop: "0.9rem",
          }}
        >
          {rows.length === 0 ? (
            <div
              style={{
                padding: "0.75rem",
                border: "1px solid var(--rule)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "var(--ink-muted)",
              }}
            >
              Nenhum caractere digitado.
            </div>
          ) : (
            rows.map((row, idx) => (
              <div
                key={`${row.codePointHex}-${idx}`}
                style={{
                  border: "1px solid var(--rule-strong)",
                  backgroundColor: "var(--paper)",
                  padding: "0.55rem 0.65rem",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "0.6rem 0.9rem",
                  minWidth: 0,
                }}
              >
                {/* Glifo + Code point */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    minWidth: "104px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: "2.2rem",
                      height: "2.2rem",
                      padding: "0 0.3rem",
                      border: "1px solid var(--rule-strong)",
                      backgroundColor: "var(--paper-subtle)",
                      fontSize: row.label.length > 2 ? "0.65rem" : "1.15rem",
                      fontFamily:
                        row.label.length > 2 ? "var(--font-mono)" : "inherit",
                      color: "var(--ink)",
                    }}
                  >
                    {row.label}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      {row.codePointHex}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.6rem",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {row.utf8Bytes.length}{" "}
                      {row.utf8Bytes.length === 1 ? "byte" : "bytes"} UTF-8
                    </span>
                  </div>
                </div>

                {/* Bytes UTF-8 com prefixo/continuação destacados */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    flex: "1 1 200px",
                    minWidth: 0,
                  }}
                >
                  {row.utf8Bytes.map((b, bIdx) => {
                    const prefix = b.bin.slice(0, b.prefixLen);
                    const payload = b.bin.slice(b.prefixLen);
                    return (
                      <div
                        key={bIdx}
                        style={{
                          border: "1px solid var(--rule)",
                          backgroundColor: "var(--paper-subtle)",
                          padding: "0.25rem 0.4rem",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          lineHeight: 1.3,
                        }}
                      >
                        <div
                          style={{
                            fontWeight: 600,
                            color: "var(--ink)",
                            fontSize: "0.74rem",
                          }}
                        >
                          0x{b.hex}
                        </div>
                        <div style={{ display: "inline-flex" }}>
                          <span
                            title={
                              b.isContinuation
                                ? "Bits de continuação"
                                : "Bits de prefixo"
                            }
                            style={{
                              backgroundColor: "var(--accent)",
                              color: "var(--paper)",
                              padding: "0 2px",
                              fontWeight: 500,
                            }}
                          >
                            {prefix}
                          </span>
                          <span
                            style={{
                              color: "var(--ink)",
                              padding: "0 2px",
                            }}
                          >
                            {payload}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">LEGENDA</span>
          Os bits destacados em{" "}
          <span
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--paper)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              padding: "0 4px",
            }}
          >
            azul
          </span>{" "}
          são os <strong>prefixos e marcadores de continuação</strong> (
          <code>0</code>, <code>110</code>, <code>1110</code>,{" "}
          <code>11110</code> e <code>10</code>); os demais bits carregam o valor
          do <em>code point</em> Unicode. Total: <strong>{rows.length}</strong>{" "}
          {rows.length === 1 ? "code point" : "code points"} ({totalUtf8} B em
          UTF-8 vs {totalUtf16} B em UTF-16 vs {totalUtf32} B em UTF-32).
        </div>
      </div>
    </div>
  );
}
