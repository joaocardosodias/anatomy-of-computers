import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

const INITIAL_VALUE = 73; // 01001001₂ = 0x49 = 0o111

const BIT_INDICES = [7, 6, 5, 4, 3, 2, 1, 0] as const;

export function PositionalBaseDemo() {
  const idPrefix = `pb-${React.useId().replace(/:/g, "")}`;
  const [value, setValue] = useState<number>(INITIAL_VALUE);

  const bits = BIT_INDICES.map((bitIdx) => ((value >> bitIdx) & 1) as 0 | 1);
  const weights = BIT_INDICES.map((bitIdx) => 1 << bitIdx);
  const binStr = bits.join("");
  const hiBits = binStr.slice(0, 4);
  const loBits = binStr.slice(4, 8);

  const hiVal = (value >> 4) & 0x0f;
  const loVal = value & 0x0f;
  const hiHex = hiVal.toString(16).toUpperCase();
  const loHex = loVal.toString(16).toUpperCase();
  const hexStr = `${hiHex}${loHex}`;
  const octStr = value.toString(8).padStart(3, "0");
  const octGroups = `${binStr.slice(0, 2)} ${binStr.slice(2, 5)} ${binStr.slice(5, 8)}`;

  const activeWeights = weights.filter((_, idx) => bits[idx] === 1);
  const activeCount = activeWeights.length;

  const toggleBit = (bitIdx: number) => {
    setValue((prev) => (prev ^ (1 << bitIdx)) & 0xff);
  };

  const stepValue = (delta: number) => {
    setValue((prev) => (prev + delta + 256) & 0xff);
  };

  // Coordenadas das células de bits dentro dos dois nibbles (viewBox 760×318)
  const highCellXs = [52, 128, 204, 280];
  const lowCellXs = [416, 492, 568, 644];
  const cellXs = [...highCellXs, ...lowCellXs];

  // Caminhos ortogonais dos nibbles até os 3 blocos de saída (todos começam com M..L e terminam com L..)
  const hiToHexPath = "M 120 134 L 120 206";
  const loToHexPath =
    "M 440 134 L 440 150 A 6 6 0 0 1 440 162 L 440 184 L 386 184 A 6 6 0 0 0 374 184 L 184 184 L 184 206";
  const hiToDecPath = "M 280 134 L 280 156 L 380 156 L 380 206";
  const loToOctPath = "M 500 134 L 500 156 L 616 156 L 616 206";

  const flowSegments: FlowSegment[] = [
    {
      path: hiToHexPath,
      dur: 0.9,
      color: hiVal > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
    {
      path: loToHexPath,
      dur: 1.8,
      color: loVal > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
    {
      path: hiToDecPath,
      dur: 1.2,
      color: value > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
    {
      path: loToOctPath,
      dur: 1.4,
      color: value > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
  ];

  const hiWireColor = hiVal > 0 ? "var(--accent)" : "var(--ink-muted)";
  const loWireColor = loVal > 0 ? "var(--accent)" : "var(--ink-muted)";
  const busColor = value > 0 ? "var(--accent)" : "var(--ink-muted)";

  const binaryEquation =
    activeCount === 0
      ? `${binStr}₂ = 0₁₀ = 0x00`
      : activeCount === 1
        ? `${binStr}₂ = ${value}₁₀ = ${hiVal}×16 + ${loVal} = 0x${hexStr}`
        : `${binStr}₂ = ${activeWeights.join(" + ")} = ${value}₁₀ = ${hiVal}×16 + ${loVal} = 0x${hexStr}`;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 2.2 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Pesos posicionais, nibbles e conversão de bases
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique nos bits no esquema ou nos botões abaixo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 318"
          role="img"
          aria-label="Representação de um byte em dois nibbles de 4 bits com conversão direta para hexadecimal, decimal e octal"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Rótulos dos dois nibbles */}
          <text
            x="198"
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill={hiVal > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            NIBBLE ALTO · b7–b4
          </text>
          <text
            x="562"
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill={loVal > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            NIBBLE BAIXO · b3–b0
          </text>

          {/* Contêiner tracejado: nibble alto */}
          <rect
            x="38"
            y="28"
            width="320"
            height="106"
            fill="var(--paper)"
            stroke={hiVal > 0 ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={hiVal > 0 ? "1.3" : "1.1"}
            strokeDasharray="5 3"
          />

          {/* Contêiner tracejado: nibble baixo */}
          <rect
            x="402"
            y="28"
            width="320"
            height="106"
            fill="var(--paper)"
            stroke={loVal > 0 ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={loVal > 0 ? "1.3" : "1.1"}
            strokeDasharray="5 3"
          />

          {/* Separador central entre os dois nibbles */}
          <text
            x="380"
            y="84"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fill="var(--ink-muted)"
          >
            ·
          </text>

          {/* 8 células de bits clicáveis (b7..b0) */}
          {BIT_INDICES.map((bitIdx, i) => {
            const x = cellXs[i];
            const cx = x + 32;
            const bit = bits[i];
            const weight = weights[i];
            const isOne = bit === 1;

            return (
              <g
                key={bitIdx}
                role="button"
                tabIndex={0}
                aria-pressed={isOne}
                aria-label={`Alternar bit b${bitIdx} (peso ${weight}, valor atual ${bit})`}
                onClick={() => toggleBit(bitIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleBit(bitIdx);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <text
                  x={cx}
                  y="45"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.5"
                  fontWeight={isOne ? "500" : "400"}
                  fill={isOne ? "var(--accent)" : "var(--ink-muted)"}
                >
                  b{bitIdx}
                </text>
                <rect
                  x={x}
                  y="53"
                  width="64"
                  height="46"
                  fill={isOne ? "var(--accent)" : "var(--paper)"}
                  stroke={isOne ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={isOne ? "1.4" : "1.1"}
                />
                <text
                  x={cx}
                  y="83"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="22"
                  fontWeight="500"
                  fill={isOne ? "var(--paper)" : "var(--ink)"}
                >
                  {bit}
                </text>
                <text
                  x={cx}
                  y="117"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight={isOne ? "500" : "400"}
                  fill={isOne ? "var(--accent-deep)" : "var(--ink-muted)"}
                >
                  {weight}
                </text>
              </g>
            );
          })}

          {/* Barramento horizontal de 8 bits (alimenta Decimal e Octal) */}
          <line
            x1="280"
            y1="156"
            x2="616"
            y2="156"
            stroke={busColor}
            strokeWidth={value > 0 ? "1.6" : "1.1"}
          />
          <line
            x1="280"
            y1="134"
            x2="280"
            y2="156"
            stroke={hiWireColor}
            strokeWidth={hiVal > 0 ? "1.5" : "1.1"}
          />
          <line
            x1="500"
            y1="134"
            x2="500"
            y2="156"
            stroke={loWireColor}
            strokeWidth={loVal > 0 ? "1.5" : "1.1"}
          />
          <line
            x1="380"
            y1="156"
            x2="380"
            y2="206"
            stroke={busColor}
            strokeWidth={value > 0 ? "1.6" : "1.1"}
          />
          <line
            x1="616"
            y1="156"
            x2="616"
            y2="206"
            stroke={busColor}
            strokeWidth={value > 0 ? "1.6" : "1.1"}
          />

          {/* Rótulo do barramento de 8 bits entre os dois nibbles */}
          <text
            x="380"
            y="147"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={value > 0 ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            byte /8
          </text>

          {/* Fios diretos de 4 bits: nibble alto → hi, nibble baixo → lo */}
          <path
            d={hiToHexPath}
            fill="none"
            stroke={hiWireColor}
            strokeWidth={hiVal > 0 ? "1.6" : "1.1"}
          />
          <path
            d={loToHexPath}
            fill="none"
            stroke={loWireColor}
            strokeWidth={loVal > 0 ? "1.6" : "1.1"}
          />

          {/* Etiquetas de mapeamento nibble → dígito hexadecimal */}
          <text
            x="112"
            y="167"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={hiVal > 0 ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            hi: {hiBits}
          </text>
          <text
            x="112"
            y="179"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fontWeight="500"
            fill={hiVal > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            → {hiHex}
          </text>

          <rect x="200" y="168" width="90" height="12" fill="var(--paper)" />
          <text
            x="202"
            y="178"
            textAnchor="start"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={loVal > 0 ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            lo: {loBits} → {loHex}
          </text>

          {/* Pontos de junção e contato */}
          <circle cx="120" cy="134" r="2.6" fill={hiWireColor} />
          <circle cx="120" cy="206" r="2.8" fill={hiWireColor} />
          <circle cx="280" cy="134" r="2.6" fill={hiWireColor} />
          <circle cx="440" cy="134" r="2.6" fill={loWireColor} />
          <circle cx="184" cy="206" r="2.8" fill={loWireColor} />
          <circle cx="500" cy="134" r="2.6" fill={loWireColor} />
          <circle cx="380" cy="156" r="2.8" fill={busColor} />
          <circle cx="500" cy="156" r="2.6" fill={busColor} />
          <circle cx="380" cy="206" r="2.8" fill={busColor} />
          <circle cx="616" cy="206" r="2.8" fill={busColor} />

          {/* Fluxo sequencial animado (1 seta por ciclo) */}
          <SequentialPathFlow key={value} segments={flowSegments} />

          {/* Bloco 1: Hexadecimal (base 16) */}
          <rect
            x="38"
            y="206"
            width="212"
            height="96"
            fill={value > 0 ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={value > 0 ? "var(--accent)" : "var(--ink)"}
            strokeWidth={value > 0 ? "1.4" : "1.1"}
          />
          <rect x="44" y="212" width="200" height="84" fill="var(--paper)" />
          <text
            x="144"
            y="226"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.1em"
            fill={value > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            HEXADECIMAL · BASE 16
          </text>
          <text
            x="72"
            y="265"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="18"
            fill="var(--ink-muted)"
          >
            0x
          </text>
          <rect
            x="96"
            y="236"
            width="48"
            height="42"
            fill={hiVal > 0 ? "var(--accent)" : "var(--paper)"}
            stroke={hiVal > 0 ? "var(--accent)" : "var(--ink)"}
            strokeWidth="1.2"
          />
          <text
            x="120"
            y="265"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="22"
            fontWeight="500"
            fill={hiVal > 0 ? "var(--paper)" : "var(--ink)"}
          >
            {hiHex}
          </text>
          <rect
            x="160"
            y="236"
            width="48"
            height="42"
            fill={loVal > 0 ? "var(--accent)" : "var(--paper)"}
            stroke={loVal > 0 ? "var(--accent)" : "var(--ink)"}
            strokeWidth="1.2"
          />
          <text
            x="184"
            y="265"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="22"
            fontWeight="500"
            fill={loVal > 0 ? "var(--paper)" : "var(--ink)"}
          >
            {loHex}
          </text>
          <text
            x="120"
            y="291"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fill="var(--ink-muted)"
          >
            {hiVal}×16
          </text>
          <text
            x="184"
            y="291"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fill="var(--ink-muted)"
          >
            + {loVal}
          </text>

          {/* Bloco 2: Decimal (base 10) */}
          <rect
            x="278"
            y="206"
            width="204"
            height="96"
            fill={value > 0 ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={value > 0 ? "var(--accent)" : "var(--ink)"}
            strokeWidth={value > 0 ? "1.4" : "1.1"}
          />
          <rect x="284" y="212" width="192" height="84" fill="var(--paper)" />
          <text
            x="380"
            y="226"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.1em"
            fill={value > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            DECIMAL · BASE 10
          </text>
          <text
            x="380"
            y="267"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="28"
            fontWeight="500"
            fill={value > 0 ? "var(--accent-deep)" : "var(--ink)"}
          >
            {value}
          </text>
          <text
            x="380"
            y="290"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fill="var(--ink-muted)"
          >
            {activeCount} {activeCount === 1 ? "bit ativo" : "bits ativos"} ·
            soma dos pesos
          </text>

          {/* Bloco 3: Octal (base 8) */}
          <rect
            x="510"
            y="206"
            width="212"
            height="96"
            fill={value > 0 ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={value > 0 ? "var(--accent)" : "var(--ink)"}
            strokeWidth={value > 0 ? "1.4" : "1.1"}
          />
          <rect x="516" y="212" width="200" height="84" fill="var(--paper)" />
          <text
            x="616"
            y="226"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.1em"
            fill={value > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            OCTAL · BASE 8
          </text>
          <text
            x="616"
            y="266"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="24"
            fontWeight="500"
            fill={value > 0 ? "var(--accent-deep)" : "var(--ink)"}
          >
            0o{octStr}
          </text>
          <text
            x="616"
            y="290"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fill="var(--ink-muted)"
          >
            grupos de 3: {octGroups}
          </text>
        </svg>

        {/* Faixa de 8 botões individuais para alternar bits */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            marginTop: "0.9rem",
            paddingTop: "0.85rem",
            borderTop: "1px solid var(--rule)",
          }}
        >
          {[BIT_INDICES.slice(0, 4), BIT_INDICES.slice(4, 8)].map(
            (group, gIdx) => (
              <div
                key={gIdx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--ink-muted)",
                  }}
                >
                  {gIdx === 0 ? "b7–b4" : "b3–b0"}
                </span>
                <div
                  style={{ display: "flex", gap: "3px" }}
                  aria-label={
                    gIdx === 0 ? "Bits do nibble alto" : "Bits do nibble baixo"
                  }
                >
                  {group.map((bitIdx) => {
                    const bit = ((value >> bitIdx) & 1) as 0 | 1;
                    const weight = 1 << bitIdx;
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
                        <button
                          type="button"
                          className={
                            bit === 1
                              ? "bit-toggle bit-toggle--one"
                              : "bit-toggle"
                          }
                          aria-pressed={bit === 1}
                          aria-label={`Alternar bit b${bitIdx} (peso ${weight})`}
                          title={`b${bitIdx} · peso ${weight}`}
                          onClick={() => toggleBit(bitIdx)}
                        >
                          {bit}
                        </button>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.58rem",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {weight}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>

        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn"
            onClick={() => stepValue(-1)}
            aria-label="Decrementar valor em 1 (módulo 256)"
          >
            -1
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => stepValue(1)}
            aria-label="Incrementar valor em 1 (módulo 256)"
          >
            +1
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => setValue(0)}
            aria-label="Zerar byte"
          >
            Zerar
          </button>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">DECOMPOSIÇÃO</span>
          <code>{binaryEquation}</code>
          {value === 0 ? (
            <>
              {" "}
              — nenhum bit ativo; em octal corresponde a <code>0o000</code>.
            </>
          ) : (
            <>
              {" "}
              — em octal: <code>0o{octStr}</code> ({octGroups}).
            </>
          )}
        </div>
      </div>
    </div>
  );
}
