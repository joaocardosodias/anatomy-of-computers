import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

const MIN_COUNT = 0;
const MAX_COUNT = 31;
const INITIAL_COUNT = 7;

const DOT_SLOTS = Array.from({ length: MAX_COUNT }, (_, idx) => {
  const col = idx % 8;
  const row = Math.floor(idx / 8);
  return {
    idx,
    cx: 60.5 + col * 21,
    cy: 115 + row * 27,
  };
});

const BIN_WEIGHTS = [16, 8, 4, 2, 1] as const;

function toPaddedDigits(value: number, base: number, length: number): string[] {
  return value.toString(base).padStart(length, "0").split("");
}

function hasColumnRollover(prev: number, curr: number, base: number): boolean {
  if (prev === curr) return false;
  return Math.floor(prev / base) !== Math.floor(curr / base);
}

export function PositionalCounterDemo() {
  const idPrefix = `pc-${React.useId().replace(/:/g, "")}`;
  const [count, setCount] = useState<number>(INITIAL_COUNT);
  const [prevCount, setPrevCount] = useState<number>(INITIAL_COUNT);

  const stepCount = (delta: number) => {
    setCount((curr) => {
      const next = Math.max(MIN_COUNT, Math.min(MAX_COUNT, curr + delta));
      if (next !== curr) {
        setPrevCount(curr);
      }
      return next;
    });
  };

  const resetCount = () => {
    setPrevCount(0);
    setCount(0);
  };

  const decDigits = toPaddedDigits(count, 10, 2);
  const octDigits = toPaddedDigits(count, 8, 2);
  const binDigits = toPaddedDigits(count, 2, 5);

  const decRollover = hasColumnRollover(prevCount, count, 10);
  const octRollover = hasColumnRollover(prevCount, count, 8);
  const binRollover = hasColumnRollover(prevCount, count, 2);

  const prevDecDigits = toPaddedDigits(prevCount, 10, 2);
  const prevOctDigits = toPaddedDigits(prevCount, 8, 2);
  const prevBinDigits = toPaddedDigits(prevCount, 2, 5);

  const rolledBases: string[] = [];
  if (decRollover) rolledBases.push("decimal");
  if (octRollover) rolledBases.push("octal");
  if (binRollover) rolledBases.push("binária");

  const isIncrement = count > prevCount;

  // Caminhos ortogonais do bloco QUANTIDADE até os três odômetros
  // Todos começam com M x0 y0 L x1 y1 e terminam com L xn yn para as máscaras de borda.
  const decWirePath = "M 240 168 L 274 168 L 274 77 L 306 77";
  const octWirePath = "M 240 168 L 306 168";
  const binWirePath = "M 240 168 L 274 168 L 274 259 L 306 259";

  const flowSegments: FlowSegment[] = [
    {
      path: decWirePath,
      dur: 1.05,
      color: decRollover || count > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
    {
      path: octWirePath,
      dur: 0.75,
      color: octRollover || count > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
    {
      path: binWirePath,
      dur: 1.05,
      color: binRollover || count > 0 ? "var(--accent)" : "var(--ink-muted)",
    },
  ];

  const decExpansion = `${decDigits[0]}×10 + ${decDigits[1]}×1 = ${count}`;
  const octExpansion = `${octDigits[0]}×8 + ${octDigits[1]}×1 = ${count.toString(8)}₈`;
  const binExpansion = `${BIN_WEIGHTS.map((w, i) => `${binDigits[i]}×${w}`).join(" + ")} = ${binDigits.join("")}`;

  const baseCards: {
    key: string;
    y: number;
    title: string;
    range: string;
    digits: string[];
    prevDigits: string[];
    weights: readonly string[];
    rolled: boolean;
  }[] = [
    {
      key: "dec",
      y: 38,
      title: "BASE 10 · DECIMAL",
      range: "0–9",
      digits: decDigits,
      prevDigits: prevDecDigits,
      weights: ["10¹=10", "10⁰=1"],
      rolled: decRollover,
    },
    {
      key: "oct",
      y: 129,
      title: "BASE 8 · OCTAL",
      range: "0–7",
      digits: octDigits,
      prevDigits: prevOctDigits,
      weights: ["8¹=8", "8⁰=1"],
      rolled: octRollover,
    },
    {
      key: "bin",
      y: 220,
      title: "BASE 2 · BINÁRIO",
      range: "0–1",
      digits: binDigits,
      prevDigits: prevBinDigits,
      weights: ["16", "8", "4", "2", "1"],
      rolled: binRollover,
    },
  ];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 2.1 · ODÔMETRO POSICIONAL
          </div>
          <h3 className="interactive-lab-title">
            A mesma quantidade nas bases 10, 8 e 2
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Avance ou recue de 0 a 31 para ver o vai-um em cada base.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 336"
          role="img"
          aria-label={`Grade com ${count} pontos representando a mesma quantidade nas bases decimal (${decDigits.join("")}), octal (${octDigits.join("")}) e binária (${binDigits.join("")})`}
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Rótulos superiores */}
          <text
            x="134"
            y="24"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            QUANTIDADE
          </text>
          <text
            x="519"
            y="24"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill={rolledBases.length > 0 ? "var(--accent)" : "var(--ink-muted)"}
          >
            ODÔMETROS POSICIONAIS
          </text>

          {/* Fios ortogonais de ramificação */}
          <path
            d={decWirePath}
            fill="none"
            stroke={decRollover ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={decRollover ? "1.6" : "1.15"}
          />
          <path
            d={octWirePath}
            fill="none"
            stroke={octRollover ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={octRollover ? "1.6" : "1.15"}
          />
          <path
            d={binWirePath}
            fill="none"
            stroke={binRollover ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={binRollover ? "1.6" : "1.15"}
          />

          {/* Pontos de junção e contato */}
          <circle
            cx="240"
            cy="168"
            r="2.8"
            fill={count > 0 ? "var(--accent)" : "var(--ink-muted)"}
          />
          <circle
            cx="274"
            cy="168"
            r="2.8"
            fill={count > 0 ? "var(--accent)" : "var(--ink-muted)"}
          />
          <circle
            cx="306"
            cy="77"
            r="2.8"
            fill={decRollover ? "var(--accent)" : "var(--ink-muted)"}
          />
          <circle
            cx="306"
            cy="168"
            r="2.8"
            fill={octRollover ? "var(--accent)" : "var(--ink-muted)"}
          />
          <circle
            cx="306"
            cy="259"
            r="2.8"
            fill={binRollover ? "var(--accent)" : "var(--ink-muted)"}
          />

          {/* Fluxo sequencial animado */}
          <SequentialPathFlow key={count} segments={flowSegments} />

          {/* Cartão esquerdo: QUANTIDADE (31 posições fixas) */}
          <rect
            x="28"
            y="38"
            width="212"
            height="260"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <text
            x="134"
            y="62"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.1em"
            fill="var(--ink-muted)"
          >
            GRADE DE 31 POSIÇÕES
          </text>
          <text
            x="134"
            y="78"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="11.5"
            fontStyle="italic"
            fill="var(--ink-muted)"
          >
            o total físico não muda
          </text>
          <line
            x1="44"
            y1="91"
            x2="224"
            y2="91"
            stroke="var(--rule)"
            strokeWidth="1"
          />

          {DOT_SLOTS.map((slot) => {
            const active = slot.idx < count;
            return (
              <circle
                key={slot.idx}
                cx={slot.cx}
                cy={slot.cy}
                r={active ? 6.2 : 5.4}
                fill={active ? "var(--accent)" : "var(--paper)"}
                stroke={active ? "var(--accent)" : "var(--rule)"}
                strokeWidth="1"
              />
            );
          })}

          <line
            x1="44"
            y1="220"
            x2="224"
            y2="220"
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x="134"
            y="258"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="28"
            fontWeight="500"
            fill={count > 0 ? "var(--accent-deep)" : "var(--ink)"}
          >
            {count}
          </text>
          <text
            x="134"
            y="279"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fill="var(--ink-muted)"
          >
            {count === 1 ? "1 objeto" : `${count} objetos`}
          </text>

          {/* Três cartões de odômetro empilhados à direita */}
          {baseCards.map((card) => {
            const numDigits = card.digits.length;
            const cellW = 38;
            const cellH = 38;
            const cellGap = 6;
            const rightEdge = 714;
            const startX =
              rightEdge - numDigits * cellW - (numDigits - 1) * cellGap;

            return (
              <g key={card.key}>
                <rect
                  x="306"
                  y={card.y}
                  width="426"
                  height="78"
                  fill={
                    card.rolled ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"
                  }
                  stroke={card.rolled ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={card.rolled ? "1.5" : "1.15"}
                />
                <rect
                  x="311"
                  y={card.y + 5}
                  width="416"
                  height="68"
                  fill="var(--paper)"
                />

                {/* Identificação da base */}
                <text
                  x="324"
                  y={card.y + 29}
                  textAnchor="start"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.2"
                  fontWeight="500"
                  letterSpacing="0.09em"
                  fill={card.rolled ? "var(--accent-deep)" : "var(--ink)"}
                >
                  {card.title}
                </text>

                {/* Faixa de dígitos permitidos */}
                <rect
                  x="324"
                  y={card.y + 40}
                  width="40"
                  height="18"
                  fill="var(--paper)"
                  stroke="var(--ink-muted)"
                  strokeWidth="0.9"
                />
                <text
                  x="344"
                  y={card.y + 52.5}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.8"
                  fill="var(--ink-muted)"
                >
                  {card.range}
                </text>

                {/* Selo VAI-UM / EMPRÉSTIMO quando uma coluna superior vira */}
                {card.rolled && (
                  <g>
                    <rect
                      x="372"
                      y={card.y + 40}
                      width={isIncrement ? "56" : "76"}
                      height="18"
                      fill="var(--accent)"
                    />
                    <text
                      x={isIncrement ? "400" : "410"}
                      y={card.y + 52.5}
                      textAnchor="middle"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="8.2"
                      fontWeight="500"
                      letterSpacing="0.08em"
                      fill="var(--paper)"
                    >
                      {isIncrement ? "VAI-UM" : "EMPRÉSTIMO"}
                    </text>
                  </g>
                )}

                {/* Células de dígitos alinhadas pela coluna das unidades */}
                {card.digits.map((digit, i) => {
                  const cx = startX + i * (cellW + cellGap);
                  const isChangedHigherCol =
                    card.rolled &&
                    i < numDigits - 1 &&
                    digit !== card.prevDigits[i];
                  const isNonZero = digit !== "0";

                  return (
                    <g key={i}>
                      <rect
                        x={cx}
                        y={card.y + 12}
                        width={cellW}
                        height={cellH}
                        fill={
                          isChangedHigherCol
                            ? "var(--accent)"
                            : isNonZero
                              ? "var(--accent-wash)"
                              : "var(--paper)"
                        }
                        stroke={
                          isChangedHigherCol || isNonZero
                            ? "var(--accent)"
                            : "var(--ink)"
                        }
                        strokeWidth={isChangedHigherCol ? "1.5" : "1.1"}
                      />
                      <text
                        x={cx + cellW / 2}
                        y={card.y + 39}
                        textAnchor="middle"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="21"
                        fontWeight="500"
                        fill={
                          isChangedHigherCol
                            ? "var(--paper)"
                            : isNonZero
                              ? "var(--accent-deep)"
                              : "var(--ink-muted)"
                        }
                      >
                        {digit}
                      </text>
                      <text
                        x={cx + cellW / 2}
                        y={card.y + 64}
                        textAnchor="middle"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="8.2"
                        fill={isChangedHigherCol ? "var(--accent)" : "var(--ink-muted)"}
                      >
                        {card.weights[i]}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn"
            onClick={() => stepCount(-1)}
            disabled={count <= MIN_COUNT}
            aria-label="Decrementar quantidade em 1"
          >
            -1
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => stepCount(1)}
            disabled={count >= MAX_COUNT}
            aria-label="Incrementar quantidade em 1"
          >
            +1
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={resetCount}
            aria-label="Zerar quantidade"
          >
            Zerar
          </button>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">EXPANSÃO</span>
          <strong>Base 10:</strong> <code>{decExpansion}</code>
          {" · "}
          <strong>Base 8:</strong> <code>{octExpansion}</code>
          {" · "}
          <strong>Base 2:</strong> <code>{binExpansion}</code>.
          {rolledBases.length > 0 && (
            <>
              {" "}
              <strong>{isIncrement ? "Vai-um:" : "Empréstimo:"}</strong> ao passar de <code>{prevCount}</code>{" "}
              para <code>{count}</code> ({isIncrement ? "soma" : "recuo"}), a
              coluna superior mudou na base{" "}
              <strong>{rolledBases.join(", ")}</strong>.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
