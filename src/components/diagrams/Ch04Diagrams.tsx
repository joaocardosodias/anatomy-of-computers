import React from "react";

const PAPER = "var(--paper)";
const PAPER_SUBTLE = "var(--paper-subtle)";
const INK = "var(--ink)";
const COBALT = "var(--accent)";
const COBALT_DARK = "var(--accent-deep)";
const COBALT_WASH = "var(--accent-wash)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";
const RULE_STRONG = "var(--rule-strong)";

const SERIF = "Newsreader, Georgia, serif";
const MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

interface DiagramProps {
  caption?: string;
}

function useSvgPrefix(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

function ArrowDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 8 6"
        refX="7"
        refY="3"
        markerWidth="6.5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 0 0 L 8 3 L 0 6 Z" fill={INK} />
      </marker>
      <marker
        id={`${prefix}-arrow-cobalt`}
        viewBox="0 0 8 6"
        refX="7"
        refY="3"
        markerWidth="6.5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 0 0 L 8 3 L 0 6 Z" fill={COBALT} />
      </marker>
      <marker
        id={`${prefix}-arrow-muted`}
        viewBox="0 0 8 6"
        refX="7"
        refY="3"
        markerWidth="6.5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 0 0 L 8 3 L 0 6 Z" fill={MUTED} />
      </marker>
    </defs>
  );
}

/**
 * Símbolo geométrico de porta NAND (apenas linhas e arcos circulares, sem Q/C).
 * Largura total: 33px (corpo 26px + bolha 7px). Pinos de entrada em (x, cy±6), saída em (x+33, cy).
 */
function NandGate({
  x,
  cy,
  label,
  highlight = false,
}: {
  x: number;
  cy: number;
  label?: string;
  highlight?: boolean;
}) {
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <path
        d={`M ${x} ${cy - 14} L ${x + 12} ${cy - 14} A 14 14 0 0 1 ${x + 12} ${cy + 14} L ${x} ${cy + 14} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <circle
        cx={x + 29.5}
        cy={cy}
        r="3.5"
        fill={PAPER}
        stroke={stroke}
        strokeWidth="1.25"
      />
      {label && (
        <text
          x={x + 12}
          y={cy + 2.8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.2"
          fontWeight="600"
          fill={highlight ? COBALT_DARK : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * 4.1: Operadores booleanos fundamentais: NOT, AND, OR e XOR, com destaque na divergência em (1, 1).
 */
export function BooleanOperatorsDiagram({
  caption = "Os três operadores fundamentais e o XOR, com suas portas e tabelas-verdade: NOT inverte uma entrada; AND exige ambas em 1; OR e XOR coincidem nas três primeiras linhas e divergem apenas em (1, 1), onde o OR inclusivo resulta em 1 e o XOR exclusivo em 0.",
}: DiagramProps) {
  const panelW = 153;
  const panelXs = [16, 181, 346, 511];

  const renderHeader = (x: number, title: string, expr: string, accent: boolean) => (
    <g>
      <rect
        x={x}
        y="18"
        width={panelW}
        height="208"
        fill="none"
        stroke={accent ? COBALT : RULE_STRONG}
        strokeWidth={accent ? "1.2" : "1"}
      />
      <line
        x1={x}
        y1="18"
        x2={x + panelW}
        y2="18"
        stroke={accent ? COBALT : INK}
        strokeWidth="1.2"
      />
      <text
        x={x + 8}
        y="36"
        fontFamily={MONO}
        fontSize="11"
        fontWeight="700"
        fill={accent ? COBALT_DARK : INK}
      >
        {title}
      </text>
      <text
        x={x + panelW - 8}
        y="36"
        textAnchor="end"
        fontFamily={MONO}
        fontSize="9.5"
        fontWeight="600"
        fill={accent ? COBALT_DARK : MUTED}
      >
        {expr}
      </text>
      <line x1={x} y1="44" x2={x + panelW} y2="44" stroke={RULE_STRONG} strokeWidth="0.9" />
    </g>
  );

  const renderGateSymbol = (x: number, kind: "NOT" | "AND" | "OR" | "XOR") => {
    const cy = 78;
    const gx = x + 56;
    if (kind === "NOT") {
      return (
        <g>
          <line x1={x + 26} y1={cy} x2={gx} y2={cy} stroke={INK} strokeWidth="1.2" />
          <path
            d={`M ${gx} ${cy - 13} L ${gx + 26} ${cy} L ${gx} ${cy + 13} Z`}
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.25"
          />
          <circle cx={gx + 29.5} cy={cy} r="3.5" fill={PAPER} stroke={INK} strokeWidth="1.25" />
          <line x1={gx + 33} y1={cy} x2={x + 126} y2={cy} stroke={INK} strokeWidth="1.2" />
          <text x={x + 16} y={cy + 3} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
            A
          </text>
          <text x={x + 137} y={cy + 3} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={INK}>
            ¬A
          </text>
        </g>
      );
    }

    if (kind === "AND") {
      return (
        <g>
          <line x1={x + 26} y1={cy - 7} x2={gx} y2={cy - 7} stroke={INK} strokeWidth="1.2" />
          <line x1={x + 26} y1={cy + 7} x2={gx} y2={cy + 7} stroke={INK} strokeWidth="1.2" />
          <path
            d={`M ${gx} ${cy - 14} L ${gx + 14} ${cy - 14} A 14 14 0 0 1 ${gx + 14} ${cy + 14} L ${gx} ${cy + 14} Z`}
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.25"
          />
          <line x1={gx + 28} y1={cy} x2={x + 120} y2={cy} stroke={INK} strokeWidth="1.2" />
          <text x={x + 16} y={cy - 4} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
            A
          </text>
          <text x={x + 16} y={cy + 10} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
            B
          </text>
          <text x={x + 135} y={cy + 3} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={INK}>
            A·B
          </text>
        </g>
      );
    }

    const isXor = kind === "XOR";
    const stroke = isXor ? COBALT_DARK : INK;
    const fill = isXor ? COBALT_WASH : PAPER;
    return (
      <g>
        <line
          x1={x + 26}
          y1={cy - 7}
          x2={isXor ? gx - 0.3 : gx + 4.7}
          y2={cy - 7}
          stroke={INK}
          strokeWidth="1.2"
        />
        <line
          x1={x + 26}
          y1={cy + 7}
          x2={isXor ? gx - 0.3 : gx + 4.7}
          y2={cy + 7}
          stroke={INK}
          strokeWidth="1.2"
        />
        {isXor && (
          <path
            d={`M ${gx - 5} ${cy - 14} A 16 18 0 0 1 ${gx - 5} ${cy + 14}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.25"
          />
        )}
        <path
          d={`M ${gx} ${cy - 14} L ${gx + 13} ${cy - 14} A 24 18 0 0 1 ${gx + 32} ${cy} A 24 18 0 0 1 ${gx + 13} ${cy + 14} L ${gx} ${cy + 14} A 16 18 0 0 0 ${gx} ${cy - 14} Z`}
          fill={fill}
          stroke={stroke}
          strokeWidth="1.25"
        />
        <line x1={gx + 32} y1={cy} x2={x + 120} y2={cy} stroke={INK} strokeWidth="1.2" />
        <text x={x + 16} y={cy - 4} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
          A
        </text>
        <text x={x + 16} y={cy + 10} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
          B
        </text>
        <text
          x={x + 136}
          y={cy + 3}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight={isXor ? "600" : "400"}
          fill={stroke}
        >
          {isXor ? "A⊕B" : "A+B"}
        </text>
      </g>
    );
  };

  const renderNotTable = (x: number) => {
    const colA = x + 46;
    const colOut = x + 106;
    const rows = [
      { a: "0", out: "1" },
      { a: "1", out: "0" },
    ];
    return (
      <g>
        <rect x={x} y="112" width={panelW} height="22" fill={PAPER_SUBTLE} />
        <rect x={x} y="112" width={panelW} height="68" fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={x} y1="134" x2={x + panelW} y2="134" stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={x + 76} y1="112" x2={x + 76} y2="180" stroke={RULE} strokeWidth="0.8" />
        <text x={colA} y="126.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          A
        </text>
        <text x={colOut} y="126.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          ¬A
        </text>
        {rows.map((r, i) => {
          const yTop = 134 + i * 23;
          return (
            <g key={r.a}>
              <line x1={x} y1={yTop + 23} x2={x + panelW} y2={yTop + 23} stroke={RULE} strokeWidth="0.8" />
              <text x={colA} y={yTop + 15} textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
                {r.a}
              </text>
              <text
                x={colOut}
                y={yTop + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight="700"
                fill={r.out === "1" ? INK : MUTED}
              >
                {r.out}
              </text>
            </g>
          );
        })}
        <text x={x + panelW / 2} y="206" textAnchor="middle" fontFamily={SERIF} fontSize="10" fontStyle="italic" fill={MUTED}>
          Operador unário (1 entrada)
        </text>
      </g>
    );
  };

  const renderBinaryTable = (
    x: number,
    outHeader: string,
    outputs: [string, string, string, string],
    highlightLastRow: boolean
  ) => {
    const colA = x + 28;
    const colB = x + 72;
    const colOut = x + 122;
    const inputs: [string, string][] = [
      ["0", "0"],
      ["0", "1"],
      ["1", "0"],
      ["1", "1"],
    ];

    return (
      <g>
        <rect x={x} y="112" width={panelW} height="22" fill={PAPER_SUBTLE} />
        <rect x={x} y="112" width={panelW} height="114" fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={x} y1="134" x2={x + panelW} y2="134" stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={x + 94} y1="112" x2={x + 94} y2="226" stroke={RULE} strokeWidth="0.8" />
        <text x={colA} y="126.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          A
        </text>
        <text x={colB} y="126.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          B
        </text>
        <text
          x={colOut}
          y="126.5"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="700"
          fill={highlightLastRow ? COBALT_DARK : INK}
        >
          {outHeader}
        </text>

        {inputs.map(([a, b], i) => {
          const yTop = 134 + i * 23;
          const isDiverge = highlightLastRow && i === 3;
          const out = outputs[i];
          return (
            <g key={`${a}${b}`}>
              {isDiverge && (
                <rect
                  x={x}
                  y={yTop}
                  width={panelW}
                  height="23"
                  fill={COBALT_WASH}
                  stroke={COBALT}
                  strokeWidth="1"
                />
              )}
              <line x1={x} y1={yTop + 23} x2={x + panelW} y2={yTop + 23} stroke={RULE} strokeWidth="0.8" />
              <text
                x={colA}
                y={yTop + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight={isDiverge ? "700" : "400"}
                fill={isDiverge ? COBALT_DARK : MUTED}
              >
                {a}
              </text>
              <text
                x={colB}
                y={yTop + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight={isDiverge ? "700" : "400"}
                fill={isDiverge ? COBALT_DARK : MUTED}
              >
                {b}
              </text>
              <text
                x={colOut}
                y={yTop + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight="700"
                fill={isDiverge ? COBALT_DARK : out === "1" ? INK : MUTED}
              >
                {out}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 282" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="282" fill={PAPER} />

        {/* NOT */}
        {renderHeader(panelXs[0], "NOT", "¬A", false)}
        {renderGateSymbol(panelXs[0], "NOT")}
        {renderNotTable(panelXs[0])}

        {/* AND */}
        {renderHeader(panelXs[1], "AND", "A · B", false)}
        {renderGateSymbol(panelXs[1], "AND")}
        {renderBinaryTable(panelXs[1], "A·B", ["0", "0", "0", "1"], false)}

        {/* OR */}
        {renderHeader(panelXs[2], "OR", "A + B", false)}
        {renderGateSymbol(panelXs[2], "OR")}
        {renderBinaryTable(panelXs[2], "A+B", ["0", "1", "1", "1"], true)}

        {/* XOR */}
        {renderHeader(panelXs[3], "XOR", "A ⊕ B", true)}
        {renderGateSymbol(panelXs[3], "XOR")}
        {renderBinaryTable(panelXs[3], "A⊕B", ["0", "1", "1", "0"], true)}

        {/* Chave ortogonal de 90° ligando as colunas de saída A+B (x=468) e A⊕B (x=633) na linha (1, 1) */}
        <path
          d="M 468 227 L 468 244 L 633 244 L 633 227"
          fill="none"
          stroke={COBALT}
          strokeWidth="1.2"
        />
        <line x1="550.5" y1="244" x2="550.5" y2="253" stroke={COBALT} strokeWidth="1.2" />
        <text
          x="550.5"
          y="267"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          Em (1, 1): OR = 1  ≠  XOR = 0
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 4.2: Simetria dual das duas Leis de De Morgan alinhando as 4 linhas (0,0) a (1,1).
 */
export function DeMorganDualityDiagram({
  caption = "Simetria dual de De Morgan: negar um produto equivale à soma das negações (NAND equivale a um OR com as entradas invertidas), e negar uma soma equivale ao produto das negações (NOR equivale a um AND com as entradas invertidas) nas quatro combinações de entrada.",
}: DiagramProps) {
  const renderHalf = (opts: {
    x: number;
    title: string;
    formula: string;
    leftOpLabel: string;
    rightOpLabel: string;
    leftGate: "NAND" | "NOR";
    midColHeader: string;
    lhsHeader: string;
    rhsHeader: string;
    midVals: [string, string, string, string];
    outVals: [string, string, string, string];
  }) => {
    const w = 312;
    const { x } = opts;

    // Mini circuito equivalente (y=52..102)
    const cy = 77;
    const gxL = x + 64;
    const gxR = x + 206;
    const isLeftNor = opts.leftGate === "NOR";
    const isRightOr = opts.leftGate === "NAND";
    const leftInX2 = isLeftNor ? gxL + 4.4 : gxL;
    const leftOutX1 = isLeftNor ? gxL + 36 : gxL + 33;
    const leftWireEnd = gxL + 54;
    const rightLabelX = gxR - 36;
    const eqX = (leftWireEnd + rightLabelX) / 2;
    const bubbleCx = isRightOr ? gxR + 1.2 : gxR - 3.2;
    const rightInX2 = bubbleCx - 3.2;
    const rightOutX1 = isRightOr ? gxR + 29 : gxR + 28;

    // Tabela verdade (8 colunas totalizando 304px, centrada em w=312 -> startX = x+4)
    const tx = x + 4;
    const cw = [26, 26, 40, 58, 18, 36, 36, 64];
    const colCenters: number[] = [];
    let acc = tx;
    for (const width of cw) {
      colCenters.push(acc + width / 2);
      acc += width;
    }
    const lhsX = tx + cw[0] + cw[1] + cw[2];
    const rhsX = lhsX + cw[3] + cw[4] + cw[5] + cw[6];

    const inputs: [string, string][] = [
      ["0", "0"],
      ["0", "1"],
      ["1", "0"],
      ["1", "1"],
    ];

    return (
      <g>
        {/* Cabeçalho */}
        <line x1={x} y1="18" x2={x + w} y2="18" stroke={INK} strokeWidth="1.2" />
        <text x={x} y="36" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
          {opts.title}
        </text>
        <text
          x={x + w}
          y="36"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          {opts.formula}
        </text>
        <line x1={x} y1="44" x2={x + w} y2="44" stroke={RULE_STRONG} strokeWidth="0.9" />

        {/* Equivalência de portas */}
        <rect x={x} y="50" width={w} height="54" rx="2" fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="0.8" />
        <text x={x + 16} y={cy - 4} fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          A
        </text>
        <text x={x + 16} y={cy + 10} fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          B
        </text>
        <line x1={x + 26} y1={cy - 7} x2={leftInX2} y2={cy - 7} stroke={INK} strokeWidth="1.15" />
        <line x1={x + 26} y1={cy + 7} x2={leftInX2} y2={cy + 7} stroke={INK} strokeWidth="1.15" />

        {opts.leftGate === "NAND" ? (
          <NandGate x={gxL} cy={cy} />
        ) : (
          <g>
            <path
              d={`M ${gxL} ${cy - 14} L ${gxL + 11} ${cy - 14} A 22 18 0 0 1 ${gxL + 29} ${cy} A 22 18 0 0 1 ${gxL + 11} ${cy + 14} L ${gxL} ${cy + 14} A 15 18 0 0 0 ${gxL} ${cy - 14} Z`}
              fill={PAPER}
              stroke={INK}
              strokeWidth="1.25"
            />
            <circle cx={gxL + 32.5} cy={cy} r="3.5" fill={PAPER} stroke={INK} strokeWidth="1.25" />
          </g>
        )}
        <line x1={leftOutX1} y1={cy} x2={leftWireEnd} y2={cy} stroke={INK} strokeWidth="1.15" />
        <text x={gxL + 16} y={cy + 23} textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={MUTED}>
          {opts.leftOpLabel}
        </text>

        {/* Sinal de igualdade centralizado no ponto médio entre os circuitos esquerdo e direito */}
        <text
          x={eqX}
          y={cy + 4}
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="16"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          =
        </text>

        {/* Lado direito: entradas invertidas + porta dual */}
        <text x={rightLabelX} y={cy - 4} fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          A
        </text>
        <text x={rightLabelX} y={cy + 10} fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          B
        </text>
        <line x1={gxR - 26} y1={cy - 7} x2={rightInX2} y2={cy - 7} stroke={INK} strokeWidth="1.15" />
        <line x1={gxR - 26} y1={cy + 7} x2={rightInX2} y2={cy + 7} stroke={INK} strokeWidth="1.15" />

        {isRightOr ? (
          <path
            d={`M ${gxR} ${cy - 14} L ${gxR + 11} ${cy - 14} A 22 18 0 0 1 ${gxR + 29} ${cy} A 22 18 0 0 1 ${gxR + 11} ${cy + 14} L ${gxR} ${cy + 14} A 15 18 0 0 0 ${gxR} ${cy - 14} Z`}
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.25"
          />
        ) : (
          <path
            d={`M ${gxR} ${cy - 14} L ${gxR + 14} ${cy - 14} A 14 14 0 0 1 ${gxR + 14} ${cy + 14} L ${gxR} ${cy + 14} Z`}
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.25"
          />
        )}
        <circle cx={bubbleCx} cy={cy - 7} r="3.2" fill={PAPER} stroke={COBALT_DARK} strokeWidth="1.2" />
        <circle cx={bubbleCx} cy={cy + 7} r="3.2" fill={PAPER} stroke={COBALT_DARK} strokeWidth="1.2" />
        <line x1={rightOutX1} y1={cy} x2={gxR + 50} y2={cy} stroke={COBALT_DARK} strokeWidth="1.15" />
        <text x={gxR + 14} y={cy + 23} textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={COBALT_DARK}>
          {opts.rightOpLabel}
        </text>

        {/* Tabela-verdade alinhada */}
        <rect x={tx} y="114" width="304" height="23" fill={PAPER_SUBTLE} />
        <rect x={lhsX} y="114" width={cw[3]} height="119" fill={COBALT_WASH} />
        <rect x={rhsX} y="114" width={cw[7]} height="119" fill={COBALT_WASH} />
        <rect x={tx} y="114" width="304" height="119" fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />

        <line x1={tx} y1="137" x2={tx + 304} y2="137" stroke={RULE_STRONG} strokeWidth="0.9" />

        {[
          "A",
          "B",
          opts.midColHeader,
          opts.lhsHeader,
          "=",
          "¬A",
          "¬B",
          opts.rhsHeader,
        ].map((hdr, idx) => (
          <text
            key={hdr + idx}
            x={colCenters[idx]}
            y="129"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.6"
            fontWeight="700"
            fill={idx === 3 || idx === 7 || idx === 4 ? COBALT_DARK : MUTED}
          >
            {hdr}
          </text>
        ))}

        {inputs.map(([a, b], rIdx) => {
          const yTop = 137 + rIdx * 24;
          const notA = a === "0" ? "1" : "0";
          const notB = b === "0" ? "1" : "0";
          const vals = [
            a,
            b,
            opts.midVals[rIdx],
            opts.outVals[rIdx],
            "=",
            notA,
            notB,
            opts.outVals[rIdx],
          ];
          return (
            <g key={`${a}${b}`}>
              <line x1={tx} y1={yTop + 24} x2={tx + 304} y2={yTop + 24} stroke={RULE} strokeWidth="0.8" />
              {vals.map((val, cIdx) => {
                const isKey = cIdx === 3 || cIdx === 7;
                const isEq = cIdx === 4;
                return (
                  <text
                    key={cIdx}
                    x={colCenters[cIdx]}
                    y={yTop + 15.5}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="9.8"
                    fontWeight={isKey || isEq ? "700" : "400"}
                    fill={isKey || isEq ? COBALT_DARK : MUTED}
                  >
                    {val}
                  </text>
                );
              })}
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 284" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="284" fill={PAPER} />
        <line x1="340" y1="18" x2="340" y2="236" stroke={RULE} strokeWidth="0.9" />

        {renderHalf({
          x: 16,
          title: "1ª Lei",
          formula: "¬(A · B) = ¬A + ¬B",
          leftOpLabel: "NAND",
          rightOpLabel: "OR, entradas inv.",
          leftGate: "NAND",
          midColHeader: "A·B",
          lhsHeader: "¬(A·B)",
          rhsHeader: "¬A+¬B",
          midVals: ["0", "0", "0", "1"],
          outVals: ["1", "1", "1", "0"],
        })}

        {renderHalf({
          x: 352,
          title: "2ª Lei",
          formula: "¬(A + B) = ¬A · ¬B",
          leftOpLabel: "NOR",
          rightOpLabel: "AND, entradas inv.",
          leftGate: "NOR",
          midColHeader: "A+B",
          lhsHeader: "¬(A+B)",
          rhsHeader: "¬A·¬B",
          midVals: ["0", "1", "1", "1"],
          outVals: ["1", "0", "0", "0"],
        })}

        {/* Barra de dualidade no rodapé */}
        <line x1="16" y1="248" x2="664" y2="248" stroke={RULE_STRONG} strokeWidth="0.9" />
        <text
          x="340"
          y="269"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.3"
          fontWeight="600"
          fill={INK}
        >
          Princípio da dualidade: trocar ( · ↔ + ) e ( 0 ↔ 1 ) preserva a identidade lógica em todas as linhas
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 4.3: Anatomia da Soma de Produtos (SOP) para a função maioria Maj(A, B, C).
 */
export function MintermsSopDiagram({
  caption = "Construção da Soma de Produtos (SOP) para a função maioria Maj(A, B, C): apenas as quatro linhas com saída 1 geram mintermos (produtos AND), que são então somados (OR) na expressão canônica.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("minterms-sop");

  const rows = [
    { idx: 0, a: "0", b: "0", c: "0", m: "0", term: null },
    { idx: 1, a: "0", b: "0", c: "1", m: "0", term: null },
    { idx: 2, a: "0", b: "1", c: "0", m: "0", term: null },
    { idx: 3, a: "0", b: "1", c: "1", m: "1", term: { id: "m₃", expr: "¬A · B · C", boxY: 88 } },
    { idx: 4, a: "1", b: "0", c: "0", m: "0", term: null },
    { idx: 5, a: "1", b: "0", c: "1", m: "1", term: { id: "m₅", expr: "A · ¬B · C", boxY: 132 } },
    { idx: 6, a: "1", b: "1", c: "0", m: "1", term: { id: "m₆", expr: "A · B · ¬C", boxY: 176 } },
    { idx: 7, a: "1", b: "1", c: "1", m: "1", term: { id: "m₇", expr: "A · B · C", boxY: 220 } },
  ];

  // Canais verticais distintos (x) para setas ortogonais 90° sem cruzamento de texto
  const channelXs = new Map<number, number>([
    [3, 250],
    [5, 258],
    [6, 266],
    [7, 274],
  ]);

  const tx = 18;
  const tw = 216;
  const rowH = 25;
  const tableTop = 44;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 310" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <ArrowDefs prefix={idPrefix} />
        <rect x="0" y="0" width="680" height="310" fill={PAPER} />

        {/* Títulos de coluna / seção */}
        <text x={tx} y="24" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={INK}>
          1. Tabela-verdade Maj(A, B, C)
        </text>
        <text x="372" y="24" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={COBALT_DARK}>
          2. Mintermos (AND)
        </text>
        <text x="582" y="24" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={INK}>
          3. Soma (OR)
        </text>

        {/* Cabeçalho da tabela */}
        <rect x={tx} y={tableTop} width={tw} height="22" fill={PAPER_SUBTLE} />
        <rect x={tx} y={tableTop} width={tw} height={22 + 8 * rowH} fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={tx} y1={tableTop} x2={tx + tw} y2={tableTop} stroke={INK} strokeWidth="1.2" />
        <line x1={tx} y1={tableTop + 22} x2={tx + tw} y2={tableTop + 22} stroke={RULE_STRONG} strokeWidth="0.9" />
        <line x1={tx + 132} y1={tableTop} x2={tx + 132} y2={tableTop + 22 + 8 * rowH} stroke={RULE} strokeWidth="0.8" />

        <text x={tx + 24} y={tableTop + 14.5} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          A
        </text>
        <text x={tx + 60} y={tableTop + 14.5} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          B
        </text>
        <text x={tx + 96} y={tableTop + 14.5} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
          C
        </text>
        <text x={tx + 174} y={tableTop + 14.5} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          Maj(A,B,C)
        </text>

        {/* 8 linhas da tabela */}
        {rows.map((r) => {
          const yTop = tableTop + 22 + r.idx * rowH;
          const cy = yTop + rowH / 2;
          const active = r.m === "1";

          return (
            <g key={r.idx}>
              {active && (
                <rect x={tx} y={yTop} width={tw} height={rowH} fill={COBALT_WASH} />
              )}
              <line
                x1={tx}
                y1={yTop + rowH}
                x2={tx + tw}
                y2={yTop + rowH}
                stroke={RULE}
                strokeWidth="0.8"
              />
              <text
                x={tx + 24}
                y={yTop + 16}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9.8"
                fontWeight={active ? "700" : "400"}
                fill={active ? COBALT_DARK : MUTED}
              >
                {r.a}
              </text>
              <text
                x={tx + 60}
                y={yTop + 16}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9.8"
                fontWeight={active ? "700" : "400"}
                fill={active ? COBALT_DARK : MUTED}
              >
                {r.b}
              </text>
              <text
                x={tx + 96}
                y={yTop + 16}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9.8"
                fontWeight={active ? "700" : "400"}
                fill={active ? COBALT_DARK : MUTED}
              >
                {r.c}
              </text>
              <text
                x={tx + 174}
                y={yTop + 16}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight={active ? "700" : "400"}
                fill={active ? COBALT_DARK : MUTED}
              >
                {r.m}
              </text>

              {/* Setas ortogonais de 90° e caixas de mintermo */}
              {r.term && (
                <g>
                  <path
                    d={`M ${tx + tw} ${cy} L ${channelXs.get(r.idx)} ${cy} L ${channelXs.get(r.idx)} ${r.term.boxY + 15} L 292 ${r.term.boxY + 15}`}
                    fill="none"
                    stroke={COBALT}
                    strokeWidth="1.2"
                    markerEnd={`url(#${idPrefix}-arrow-cobalt)`}
                  />
                  <rect
                    x="296"
                    y={r.term.boxY}
                    width="152"
                    height="30"
                    rx="2"
                    fill={COBALT_WASH}
                    stroke={COBALT}
                    strokeWidth="1.15"
                  />
                  <text
                    x="314"
                    y={r.term.boxY + 18.5}
                    fontFamily={MONO}
                    fontSize="9.2"
                    fontWeight="700"
                    fill={COBALT_DARK}
                  >
                    {r.term.id}
                  </text>
                  <text
                    x="388"
                    y={r.term.boxY + 18.5}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="9.6"
                    fontWeight="600"
                    fill={INK}
                  >
                    {r.term.expr}
                  </text>

                  {/* Conector ortogonal da caixa de mintermo até a chave coletora */}
                  <line
                    x1="448"
                    y1={r.term.boxY + 15}
                    x2="472"
                    y2={r.term.boxY + 15}
                    stroke={INK}
                    strokeWidth="1.15"
                  />
                </g>
              )}
            </g>
          );
        })}

        {/* Chave ortogonal coletora + seta para a Soma OR */}
        <line x1="472" y1="103" x2="472" y2="235" stroke={INK} strokeWidth="1.25" />
        <line
          x1="472"
          y1="169"
          x2="498"
          y2="169"
          stroke={INK}
          strokeWidth="1.25"
          markerEnd={`url(#${idPrefix}-arrow)`}
        />

        {/* Caixa final da Soma OR (SOP) */}
        <rect
          x="502"
          y="108"
          width="160"
          height="122"
          rx="2"
          fill={PAPER_SUBTLE}
          stroke={INK}
          strokeWidth="1.25"
        />
        <rect x="502" y="108" width="160" height="24" fill={COBALT_WASH} />
        <line x1="502" y1="132" x2="662" y2="132" stroke={INK} strokeWidth="1" />
        <text
          x="582"
          y="123.5"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          Expressão SOP (OR)
        </text>
        <text
          x="582"
          y="153"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.4"
          fontWeight="700"
          fill={INK}
        >
          Maj(A, B, C) =
        </text>
        <text
          x="582"
          y="174"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          ¬A·B·C + A·¬B·C
        </text>
        <text
          x="582"
          y="194"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          + A·B·¬C + A·B·C
        </text>
        <text
          x="582"
          y="216"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="9.5"
          fontStyle="italic"
          fill={MUTED}
        >
          m₃ + m₅ + m₆ + m₇
        </text>

        {/* Regra no rodapé */}
        <line x1="18" y1="278" x2="662" y2="278" stroke={RULE_STRONG} strokeWidth="0.9" />
        <text
          x="340"
          y="297"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          fill={INK}
        >
          Anatomia SOP: cada linha com saída 1 vira um produto AND; a função é a soma OR desses mintermos
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * Símbolo geométrico de porta NOR com a mesma geometria de pinos da NandGate:
 * entradas em (x, cy±6), saída em (x+33, cy). O dorso côncavo recebe pequenos
 * prolongamentos dos fios de entrada até a curva (x+4,7).
 */
function NorGate({
  x,
  cy,
  label,
  highlight = false,
}: {
  x: number;
  cy: number;
  label?: string;
  highlight?: boolean;
}) {
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <line x1={x} y1={cy - 6} x2={x + 4.7} y2={cy - 6} stroke={stroke} strokeWidth="1.2" />
      <line x1={x} y1={cy + 6} x2={x + 4.7} y2={cy + 6} stroke={stroke} strokeWidth="1.2" />
      <path
        d={`M ${x} ${cy - 14} L ${x + 8} ${cy - 14} A 20 18 0 0 1 ${x + 26} ${cy} A 20 18 0 0 1 ${x + 8} ${cy + 14} L ${x} ${cy + 14} A 15 18 0 0 0 ${x} ${cy - 14} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <circle cx={x + 29.5} cy={cy} r="3.5" fill={PAPER} stroke={stroke} strokeWidth="1.25" />
      {label && (
        <text
          x={x + 13}
          y={cy + 2.8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.2"
          fontWeight="600"
          fill={highlight ? COBALT_DARK : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

type GateFamily = "NAND" | "NOR";

/**
 * 4.4: Universalidade das portas NAND e NOR. A mesma estrutura de quatro painéis
 * serve às duas famílias; com NOR, os papéis de AND e OR se invertem e o XOR
 * exige um quinto bloco (a rede de quatro blocos entrega o XNOR).
 */
function UniversalityDiagram({ family, caption }: { family: GateFamily; caption: string }) {
  const idPrefix = useSvgPrefix(family === "NAND" ? "nand-univ" : "nor-univ");
  const Gate = family === "NAND" ? NandGate : NorGate;
  const isNand = family === "NAND";
  const unit = (n: number) => `${n} × ${family}`;

  const renderCardFrame = (
    x: number,
    y: number,
    w: number,
    h: number,
    title: string,
    countLabel: string,
    highlight = false
  ) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="0.9" />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke={highlight ? COBALT : INK} strokeWidth="1.25" />
      <text
        x={x + 12}
        y={y + 20}
        fontFamily={MONO}
        fontSize="10.2"
        fontWeight="700"
        fill={highlight ? COBALT_DARK : INK}
      >
        {title}
      </text>
      <text
        x={x + w - 12}
        y={y + 20}
        textAnchor="end"
        fontFamily={MONO}
        fontSize="9"
        fontWeight="700"
        fill={COBALT_DARK}
      >
        {countLabel}
      </text>
      <line x1={x + 10} y1={y + 28} x2={x + w - 10} y2={y + 28} stroke={RULE_STRONG} strokeWidth="0.8" />
    </g>
  );

  /** Bifurcação de um fio em dois pinos de entrada (cy±6) de uma porta em gx. */
  const fork = (fromX: number, forkX: number, gx: number, cy: number, color: string = INK) => (
    <g>
      <path
        d={`M ${fromX} ${cy} L ${forkX} ${cy} M ${forkX} ${cy - 6} L ${forkX} ${cy + 6} M ${forkX} ${cy - 6} L ${gx} ${cy - 6} M ${forkX} ${cy + 6} L ${gx} ${cy + 6}`}
        fill="none"
        stroke={color}
        strokeWidth="1.2"
      />
      <circle cx={forkX} cy={cy} r="2.2" fill={color} />
    </g>
  );

  const output = (fromX: number, toX: number, cy: number, labelX: number, text: string, accent = false) => (
    <g>
      <line
        x1={fromX}
        y1={cy}
        x2={toX}
        y2={cy}
        stroke={accent ? COBALT_DARK : INK}
        strokeWidth="1.2"
        markerEnd={`url(#${idPrefix}-${accent ? "arrow-cobalt" : "arrow"})`}
      />
      <text
        x={labelX}
        y={cy + 3}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9.5"
        fontWeight="700"
        fill={accent ? COBALT_DARK : INK}
      >
        {text}
      </text>
    </g>
  );

  // Painel 1 (16, 16): NOT com 1 bloco, entradas unidas.
  const renderNot = () => {
    const x = 16;
    const y = 16;
    const cy = y + 90;
    const gx = x + 136;
    return (
      <g>
        {renderCardFrame(x, y, 316, 152, "NOT (A) = ¬A", unit(1))}
        <text x={x + 56} y={cy + 3} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          A
        </text>
        {fork(x + 68, x + 108, gx, cy)}
        <Gate x={gx} cy={cy} label="N1" />
        {output(gx + 33, x + 236, cy, x + 258, "¬A")}
      </g>
    );
  };

  // Painel 2 (348, 16): porta seguida de inversor (AND com NAND; OR com NOR).
  const renderTwoGate = () => {
    const x = 348;
    const y = 16;
    const cy = y + 90;
    const g1x = x + 78;
    const g2x = x + 190;
    const title = isNand ? "AND (A, B) = A · B" : "OR (A, B) = A + B";
    const mid = isNand ? "¬(A·B)" : "¬(A+B)";
    const out = isNand ? "A·B" : "A+B";
    return (
      <g>
        {renderCardFrame(x, y, 316, 152, title, unit(2))}
        <text x={x + 26} y={cy - 3} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          A
        </text>
        <text x={x + 26} y={cy + 10} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          B
        </text>
        <line x1={x + 38} y1={cy - 6} x2={g1x} y2={cy - 6} stroke={INK} strokeWidth="1.2" />
        <line x1={x + 38} y1={cy + 6} x2={g1x} y2={cy + 6} stroke={INK} strokeWidth="1.2" />
        <Gate x={g1x} cy={cy} label="N1" />
        {fork(g1x + 33, g2x - 22, g2x, cy)}
        <text x={g1x + 56} y={cy - 9} textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={MUTED}>
          {mid}
        </text>
        <Gate x={g2x} cy={cy} label="N2" />
        {output(g2x + 33, x + 266, cy, x + 286, out)}
      </g>
    );
  };

  // Painel 3 (16, 184): entradas invertidas e uma terceira porta (OR com NAND; AND com NOR).
  const renderThreeGate = () => {
    const x = 16;
    const y = 184;
    const cyTop = y + 60;
    const cyBot = y + 120;
    const cyMid = y + 90;
    const g1x = x + 78;
    const g3x = x + 190;
    const title = isNand ? "OR (A, B) = A + B" : "AND (A, B) = A · B";
    const out = isNand ? "A+B" : "A·B";
    return (
      <g>
        {renderCardFrame(x, y, 316, 154, title, unit(3))}
        <text x={x + 24} y={cyTop + 3} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          A
        </text>
        <text x={x + 24} y={cyBot + 3} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          B
        </text>
        {fork(x + 36, g1x - 18, g1x, cyTop)}
        <Gate x={g1x} cy={cyTop} label="N1" />
        {fork(x + 36, g1x - 18, g1x, cyBot)}
        <Gate x={g1x} cy={cyBot} label="N2" />
        <path
          d={`M ${g1x + 33} ${cyTop} L ${g3x - 28} ${cyTop} L ${g3x - 28} ${cyMid - 6} L ${g3x} ${cyMid - 6}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
        />
        <path
          d={`M ${g1x + 33} ${cyBot} L ${g3x - 28} ${cyBot} L ${g3x - 28} ${cyMid + 6} L ${g3x} ${cyMid + 6}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
        />
        <text x={g1x + 48} y={cyTop - 6} textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          ¬A
        </text>
        <text x={g1x + 48} y={cyBot + 12} textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          ¬B
        </text>
        <Gate x={g3x} cy={cyMid} label="N3" />
        {output(g3x + 33, x + 266, cyMid, x + 286, out)}
      </g>
    );
  };

  /** Fio intermediário rotulado em cobalto. */
  const midLabel = (lx: number, ly: number, text: string) => (
    <text x={lx} y={ly} textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={COBALT_DARK}>
      {text}
    </text>
  );

  // Painel 4 (348, 184): rede de quatro portas com termo compartilhado; com NOR,
  // ela entrega o XNOR e recebe um quinto bloco como inversor final.
  const renderXor = () => {
    const x = 348;
    const y = 184;
    const cyTop = y + 58;
    const cyMid = y + 90;
    const cyBot = y + 122;

    // Com NAND: 4 blocos. Com NOR: mesmas posições comprimidas + N5.
    const g1x = isNand ? x + 64 : x + 56;
    const g2x = isNand ? x + 144 : x + 120;
    const g4x = isNand ? x + 224 : x + 182;
    const g5x = x + 238;
    const busFork = isNand ? x + 48 : x + 44;
    const tJunction = isNand ? g1x + 52 : g1x + 44;
    const uvJunction = isNand ? g4x - 22 : g4x - 18;
    const names = isNand ? ["T", "U", "V"] : ["T'", "U'", "V'"];

    return (
      <g>
        {renderCardFrame(x, y, 316, 154, "XOR (A, B) = A ⊕ B", unit(isNand ? 4 : 5), true)}
        <text x={x + 22} y={cyTop - 3} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          A
        </text>
        <text x={x + 22} y={cyBot + 9} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          B
        </text>

        {/* Barramentos A (superior) e B (inferior), com derivação para N1 */}
        <path d={`M ${x + 34} ${cyTop - 6} L ${g2x} ${cyTop - 6}`} fill="none" stroke={INK} strokeWidth="1.2" />
        <path
          d={`M ${busFork} ${cyTop - 6} L ${busFork} ${cyMid - 6} L ${g1x} ${cyMid - 6}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle cx={busFork} cy={cyTop - 6} r="2.2" fill={INK} />
        <path d={`M ${x + 34} ${cyBot + 6} L ${g2x} ${cyBot + 6}`} fill="none" stroke={INK} strokeWidth="1.2" />
        <path
          d={`M ${busFork} ${cyBot + 6} L ${busFork} ${cyMid + 6} L ${g1x} ${cyMid + 6}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
        />
        <circle cx={busFork} cy={cyBot + 6} r="2.2" fill={INK} />

        {/* N1 -> N2 e N3 (termo compartilhado) */}
        <Gate x={g1x} cy={cyMid} label="N1" highlight />
        <path
          d={`M ${g1x + 33} ${cyMid} L ${tJunction} ${cyMid} L ${tJunction} ${cyTop + 6} L ${g2x} ${cyTop + 6}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.2"
        />
        <path
          d={`M ${tJunction} ${cyMid} L ${tJunction} ${cyBot - 6} L ${g2x} ${cyBot - 6}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.2"
        />
        <circle cx={tJunction} cy={cyMid} r="2.2" fill={COBALT_DARK} />
        {midLabel((g1x + 33 + tJunction) / 2, cyMid - 5, names[0])}

        {/* N2 e N3 -> N4 */}
        <Gate x={g2x} cy={cyTop} label="N2" highlight />
        <Gate x={g2x} cy={cyBot} label="N3" highlight />
        <path
          d={`M ${g2x + 33} ${cyTop} L ${uvJunction} ${cyTop} L ${uvJunction} ${cyMid - 6} L ${g4x} ${cyMid - 6}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.2"
        />
        <path
          d={`M ${g2x + 33} ${cyBot} L ${uvJunction} ${cyBot} L ${uvJunction} ${cyMid + 6} L ${g4x} ${cyMid + 6}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.2"
        />
        {midLabel((g2x + 33 + uvJunction) / 2, cyTop - 5, names[1])}
        {midLabel((g2x + 33 + uvJunction) / 2, cyBot + 11, names[2])}

        <Gate x={g4x} cy={cyMid} label="N4" highlight />

        {isNand ? (
          output(g4x + 33, x + 276, cyMid, x + 295, "A⊕B", true)
        ) : (
          <g>
            {/* N4 entrega o XNOR (W); N5, com entradas unidas, inverte para XOR */}
            {fork(g4x + 33, g5x - 14, g5x, cyMid, COBALT_DARK)}
            {midLabel((g4x + 33 + g5x - 14) / 2, cyMid - 5, "W")}
            <Gate x={g5x} cy={cyMid} label="N5" highlight />
            {output(g5x + 33, x + 285, cyMid, x + 301, "A⊕B", true)}
          </g>
        )}
      </g>
    );
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 354" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <ArrowDefs prefix={idPrefix} />
        <rect x="0" y="0" width="680" height="354" fill={PAPER} />
        {renderNot()}
        {renderTwoGate()}
        {renderThreeGate()}
        {renderXor()}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 4.4: Universalidade da porta NAND: NOT (1), AND (2), OR (3) e XOR (4).
 */
export function NandUniversalityDiagram({
  caption = "Universalidade funcional da porta NAND: todos os operadores booleanos básicos podem ser construídos exclusivamente com NANDs: NOT exige 1 porta, AND exige 2, OR exige 3 e XOR exige 4.",
}: DiagramProps) {
  return <UniversalityDiagram family="NAND" caption={caption} />;
}

/**
 * 4.4: Universalidade da porta NOR: NOT (1), OR (2), AND (3) e XOR (5).
 */
export function NorUniversalityDiagram({
  caption = "Universalidade funcional da porta NOR, dual da NAND: NOT exige 1 porta, OR exige 2, AND exige 3 e XOR exige 5, pois a rede de quatro NORs com termo compartilhado entrega o XNOR (W), e um quinto bloco, com as entradas unidas, o inverte.",
}: DiagramProps) {
  return <UniversalityDiagram family="NOR" caption={caption} />;
}
