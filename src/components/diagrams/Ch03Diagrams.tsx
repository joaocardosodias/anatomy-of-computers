import React from "react";
import { RedHatchDefs } from "../EditorialPrimitives";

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

function polarToCartesian(cx: number, cy: number, r: number, angleRad: number) {
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function ringSectorPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number
): string {
  const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, endAngle);
  const p3 = polarToCartesian(cx, cy, rInner, endAngle);
  const p4 = polarToCartesian(cx, cy, rInner, startAngle);
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

/**
 * 3.1 — Círculo modular de 4 bits: sem sinal (0..15) vs complemento de 2 (-8..+7).
 */
export function TwosComplementWheelDiagram({
  caption = "Círculo modular de 4 bits (mod 16): os 16 padrões são os mesmos nos dois anéis, mas o complemento de 2 atribui a metade esquerda aos negativos (−8 a −1) e preserva um único zero (0000). A fronteira crítica fica entre +7 (0111) e −8 (1000).",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("twos-wheel");
  const cx = 300;
  const cy = 216;
  const rOuter = 166;
  const rMidOut = 134;
  const rMidIn = 96;
  const rInner = 64;
  const step = (Math.PI * 2) / 16;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 442" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="442" fill={PAPER} />

        {/* Legendas nos cantos superiores */}
        <text
          x="20"
          y="26"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          ANEL EXTERNO
        </text>
        <text x="20" y="40" fontFamily={SERIF} fontSize="11.5" fill={INK}>
          Sem sinal (0 .. 15)
        </text>

        <text
          x="580"
          y="26"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={COBALT_DARK}
        >
          ANEL INTERNO
        </text>
        <text x="580" y="40" textAnchor="end" fontFamily={SERIF} fontSize="11.5" fill={INK}>
          Complemento de 2 (−8 .. +7)
        </text>

        {/* Anéis de 16 setores */}
        {Array.from({ length: 16 }, (_, i) => {
          // Desloca 0.5 setor para colocar a fronteira 15|0 no topo (12h) e 7|8 embaixo (6h)
          const a0 = -Math.PI / 2 + i * step;
          const a1 = a0 + step;
          const aMid = a0 + step / 2;

          const signed = i < 8 ? i : i - 16;
          const isNeg = signed < 0;
          const isBoundaryNeighbor = i === 7 || i === 8;
          const isZero = i === 0;
          const bits = i.toString(2).padStart(4, "0");

          const pOuter = polarToCartesian(cx, cy, (rOuter + rMidOut) / 2, aMid);
          const pBits = polarToCartesian(cx, cy, (rMidOut + rMidIn) / 2, aMid);
          const pInner = polarToCartesian(cx, cy, (rMidIn + rInner) / 2, aMid);

          return (
            <g key={i}>
              {/* Externo: sem sinal */}
              <path
                d={ringSectorPath(cx, cy, rMidOut, rOuter, a0, a1)}
                fill={isZero ? PAPER_SUBTLE : PAPER}
                stroke={RULE}
                strokeWidth="0.8"
              />
              {/* Médio: 4 bits */}
              <path
                d={ringSectorPath(cx, cy, rMidIn, rMidOut, a0, a1)}
                fill={isBoundaryNeighbor ? COBALT_WASH : PAPER_SUBTLE}
                stroke={RULE}
                strokeWidth="0.8"
              />
              {/* Interno: complemento de 2 */}
              <path
                d={ringSectorPath(cx, cy, rInner, rMidIn, a0, a1)}
                fill={isNeg ? COBALT_WASH : PAPER}
                stroke={RULE}
                strokeWidth="0.8"
              />

              {/* Texto sem sinal */}
              <text
                x={pOuter.x}
                y={pOuter.y + 3.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10.5"
                fontWeight={isZero ? "700" : "500"}
                fill={INK}
              >
                {i}
              </text>

              {/* Texto binário */}
              <text
                x={pBits.x}
                y={pBits.y + 3}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8.5"
                fontWeight={isBoundaryNeighbor || isZero ? "700" : "400"}
                fill={isBoundaryNeighbor ? COBALT_DARK : MUTED}
              >
                {bits}
              </text>

              {/* Texto complemento de 2 */}
              <text
                x={pInner.x}
                y={pInner.y + 3.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10"
                fontWeight={isBoundaryNeighbor || isZero ? "700" : "500"}
                fill={isNeg ? COBALT_DARK : INK}
              >
                {signed > 0 ? `+${signed}` : `${signed}`}
              </text>
            </g>
          );
        })}

        {/* Contornos principais dos anéis */}
        <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke={INK} strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={rMidOut} fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />
        <circle cx={cx} cy={cy} r={rMidIn} fill="none" stroke={RULE_STRONG} strokeWidth="0.9" />
        <circle cx={cx} cy={cy} r={rInner} fill={PAPER} stroke={INK} strokeWidth="1.2" />

        {/* Destaque do topo: zero único (15 | 0) */}
        <line
          x1={cx}
          y1={cy - rOuter - 12}
          x2={cx}
          y2={cy - rInner}
          stroke={INK}
          strokeWidth="2"
        />
        <rect
          x={cx - 72}
          y="16"
          width="144"
          height="22"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1"
        />
        <text
          x={cx}
          y="30.5"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          fill={INK}
        >
          zero único: 0000 (15 → 0)
        </text>

        {/* Destaque inferior: fronteira crítica +7 / -8 */}
        <line
          x1={cx}
          y1={cy + rInner}
          x2={cx}
          y2={cy + rOuter + 14}
          stroke={COBALT}
          strokeWidth="2.4"
        />
        <rect
          x={cx - 118}
          y="398"
          width="236"
          height="24"
          fill={COBALT_WASH}
          stroke={COBALT}
          strokeWidth="1.2"
        />
        <text
          x={cx}
          y="414"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          fronteira +7 / −8 (0111 ↔ 1000)
        </text>

        {/* Miolo do círculo */}
        <text
          x={cx}
          y={cy - 10}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="11.5"
          fontWeight="700"
          fill={INK}
        >
          4 bits
        </text>
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fill={MUTED}
        >
          mod 16
        </text>
        <text
          x={cx}
          y={cy + 21}
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10"
          fontStyle="italic"
          fill={MUTED}
        >
          ↻ +1  ·  ↺ −1
        </text>

        {/* Rótulos laterais de sinal */}
        <text
          x="52"
          y={cy - 4}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          MSB = 1
        </text>
        <text
          x="52"
          y={cy + 10}
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={MUTED}
        >
          negativos
        </text>

        <text
          x="548"
          y={cy - 4}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          fill={INK}
        >
          MSB = 0
        </text>
        <text
          x="548"
          y={cy + 10}
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={MUTED}
        >
          não negativos
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.2 — Extensão por zero vs extensão de sinal de 8 para 16 bits (11111011₂ = -5).
 */
export function SignExtensionDiagram({
  caption = "Expansão de 11111011₂ (−5 em 8 bits) para 16 bits: preencher os 8 novos bits à esquerda com zero transforma o número em +251; replicar o bit de sinal (1) preserva o valor −5.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("sign-ext");
  const lowBits = ["1", "1", "1", "1", "1", "0", "1", "1"];
  const cellW = 24;
  const cellH = 28;
  const gap = 8;

  const origX = 198;
  const origY = 34;

  const extStartX = 28;
  const zeroY = 122;
  const signY = 198;

  const renderByte = (
    x: number,
    y: number,
    bits: string[],
    opts: { fill: string; stroke: string; textFill: string; highlightFirst?: boolean; bold?: boolean }
  ) =>
    bits.map((b, idx) => {
      const isMsb = Boolean(opts.highlightFirst && idx === 0);
      return (
        <g key={idx}>
          <rect
            x={x + idx * cellW}
            y={y}
            width={cellW}
            height={cellH}
            fill={isMsb ? COBALT_WASH : opts.fill}
            stroke={isMsb ? COBALT : opts.stroke}
            strokeWidth={isMsb ? "1.4" : "1"}
          />
          <text
            x={x + idx * cellW + cellW / 2}
            y={y + cellH / 2 + 4.5}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="12.5"
            fontWeight={isMsb || opts.bold ? "700" : "500"}
            fill={isMsb ? COBALT_DARK : opts.textFill}
          >
            {b}
          </text>
        </g>
      );
    });

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 286" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="286" fill={PAPER} />

        {/* Origem: 8 bits */}
        <text
          x={origX - 14}
          y={origY + 18}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={MUTED}
        >
          8 BITS
        </text>
        {renderByte(origX, origY, lowBits, {
          fill: PAPER,
          stroke: INK,
          textFill: INK,
          highlightFirst: true,
        })}
        <text
          x={origX + cellW / 2}
          y={origY - 8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.2"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          sinal = 1
        </text>
        <text
          x={origX + 8 * cellW + 14}
          y={origY + 18}
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={INK}
        >
          0xFB = −5 (C2)
        </text>

        {/* Conectores verticais suaves */}
        <path
          d={`M ${origX + 4 * cellW} ${origY + cellH} L ${origX + 4 * cellW} ${origY + cellH + 14} L ${extStartX + 12 * cellW + gap} ${origY + cellH + 14} L ${extStartX + 12 * cellW + gap} ${zeroY - 18}`}
          fill="none"
          stroke={RULE_STRONG}
          strokeWidth="1"
          markerEnd={`url(#${idPrefix}-arrow)`}
        />
        <line
          x1={origX + cellW / 2}
          y1={origY + cellH}
          x2={origX + cellW / 2}
          y2={origY + cellH + 22}
          stroke={COBALT}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <path
          d={`M ${origX + cellW / 2} ${origY + cellH + 22} L ${extStartX + 4 * cellW} ${origY + cellH + 22} L ${extStartX + 4 * cellW} ${signY - 18}`}
          fill="none"
          stroke={COBALT}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />

        {/* Caso A: Extensão por zero */}
        <text
          x={extStartX}
          y={zeroY - 9}
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="0.04em"
          fill={MUTED}
        >
          A. ZERO EXTENSION (preenche com 0)
        </text>
        {renderByte(extStartX, zeroY, Array(8).fill("0"), {
          fill: PAPER_SUBTLE,
          stroke: RULE,
          textFill: MUTED,
        })}
        {renderByte(extStartX + 8 * cellW + gap, zeroY, lowBits, {
          fill: PAPER,
          stroke: INK,
          textFill: INK,
        })}
        <text
          x={extStartX + 16 * cellW + gap + 14}
          y={zeroY + 12}
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill={INK}
        >
          0x00FB = +251
        </text>
        <text
          x={extStartX + 16 * cellW + gap + 14}
          y={zeroY + 25}
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={MUTED}
        >
          valor alterado
        </text>

        {/* Caso B: Extensão de sinal */}
        <text
          x={extStartX}
          y={signY - 9}
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="0.04em"
          fill={COBALT_DARK}
        >
          B. SIGN EXTENSION (replica o bit de sinal 1)
        </text>
        {renderByte(extStartX, signY, Array(8).fill("1"), {
          fill: COBALT_WASH,
          stroke: COBALT,
          textFill: COBALT_DARK,
          bold: true,
        })}
        {renderByte(extStartX + 8 * cellW + gap, signY, lowBits, {
          fill: PAPER,
          stroke: INK,
          textFill: INK,
          highlightFirst: true,
        })}
        <text
          x={extStartX + 16 * cellW + gap + 14}
          y={signY + 12}
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          0xFFFB = −5
        </text>
        <text
          x={extStartX + 16 * cellW + gap + 14}
          y={signY + 25}
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={COBALT_DARK}
        >
          valor preservado
        </text>

        {/* Chaves inferiores / nota algébrica */}
        <line x1="28" y1="246" x2="572" y2="246" stroke={RULE} strokeWidth="0.9" />
        <text
          x="300"
          y="268"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fill={INK}
        >
          −2⁸ + 2⁷ = −256 + 128 = −128   ·   replicar o MSB compensa a mudança de peso
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.3 — Carry-out vs overflow com sinal em 8 bits.
 */
export function SignedOverflowDiagram({
  caption = "Comparação lado a lado em 8 bits (C2): em (−5) + (+7) = +2 há vai-um externo (C_out = 1), mas C_in(MSB) = C_out(MSB), logo V = 0 (resultado válido). Em (+100) + (+50) = −106 não há vai-um externo (C_out = 0), mas C_in(MSB) ≠ C_out(MSB), logo V = 1 (overflow).",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("signed-ovf");

  const renderPanel = (opts: {
    x: number;
    title: string;
    aBits: string;
    aLabel: string;
    bBits: string;
    bLabel: string;
    sumBits: string;
    sumLabel: string;
    carries: string; // 9 chars: index 0 = C_out(MSB), index 1 = C_in(MSB) ... index 8 = C_in(LSB)
    cOut: number;
    cInMsb: number;
    vFlag: number;
    badge: string;
    isOverflow: boolean;
  }) => {
    const cellW = 24;
    const cellH = 26;
    const startX = opts.x + 28;
    const yCarry = 74;
    const yA = 96;
    const yB = 128;
    const ySum = 170;

    return (
      <g>
        <rect
          x={opts.x}
          y="14"
          width="276"
          height="240"
          fill={opts.isOverflow ? PAPER : PAPER}
          stroke={opts.isOverflow ? COBALT : INK}
          strokeWidth={opts.isOverflow ? "1.4" : "1.1"}
        />
        {/* Cabeçalho do painel */}
        <rect
          x={opts.x}
          y="14"
          width="276"
          height="28"
          fill={opts.isOverflow ? COBALT_WASH : PAPER_SUBTLE}
          stroke={opts.isOverflow ? COBALT : INK}
          strokeWidth={opts.isOverflow ? "1.2" : "0.9"}
        />
        <text
          x={opts.x + 138}
          y="32"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10.2"
          fontWeight="700"
          fill={opts.isOverflow ? COBALT_DARK : INK}
        >
          {opts.title}
        </text>

        {/* Rótulos C_out e C_in do MSB */}
        <text
          x={startX - 4}
          y="60"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.8"
          fontWeight="700"
          fill={opts.cOut !== opts.cInMsb ? COBALT_DARK : MUTED}
        >
          C_out
        </text>
        <text
          x={startX + cellW}
          y="60"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.8"
          fontWeight="700"
          fill={opts.cOut !== opts.cInMsb ? COBALT_DARK : INK}
        >
          C_in
        </text>
        <line
          x1={startX - 4}
          y1="63"
          x2={startX - 4}
          y2="68"
          stroke={opts.cOut !== opts.cInMsb ? COBALT : MUTED}
          strokeWidth="1"
        />
        <line
          x1={startX + cellW}
          y1="63"
          x2={startX + cellW}
          y2="68"
          stroke={opts.cOut !== opts.cInMsb ? COBALT : INK}
          strokeWidth="1"
        />

        {/* Carries acima das colunas */}
        <text
          x={startX - 4}
          y={yCarry + 7}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          {opts.cOut}
        </text>
        {opts.carries
          .slice(1, 9)
          .split("")
          .map((c, idx) => (
            <text
              key={idx}
              x={startX + idx * cellW + cellW / 2}
              y={yCarry + 7}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="9.2"
              fontWeight={idx === 0 ? "700" : "400"}
              fill={idx === 0 ? COBALT_DARK : c === "1" ? MUTED : RULE}
            >
              {idx === 0 ? "" : c}
            </text>
          ))}
        {/* C_in(MSB) exatamente sobre a fronteira entre b6 e b7 */}
        <rect
          x={startX + cellW - 7}
          y={yCarry - 3}
          width="14"
          height="14"
          fill={COBALT_WASH}
          stroke={COBALT}
          strokeWidth="1"
        />
        <text
          x={startX + cellW}
          y={yCarry + 7}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          {opts.cInMsb}
        </text>

        {/* Sinal + */}
        <text
          x={opts.x + 14}
          y={yB + 18}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          fontWeight="600"
          fill={INK}
        >
          +
        </text>

        {/* Linha A */}
        {opts.aBits.split("").map((b, idx) => (
          <g key={`a-${idx}`}>
            <rect
              x={startX + idx * cellW}
              y={yA}
              width={cellW}
              height={cellH}
              fill={idx === 0 ? PAPER_SUBTLE : PAPER}
              stroke={idx === 0 ? INK : RULE}
              strokeWidth="0.9"
            />
            <text
              x={startX + idx * cellW + cellW / 2}
              y={yA + 17}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="12"
              fontWeight={idx === 0 ? "700" : "500"}
              fill={INK}
            >
              {b}
            </text>
          </g>
        ))}
        <text x={startX + 8 * cellW + 8} y={yA + 17} fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          {opts.aLabel}
        </text>

        {/* Linha B */}
        {opts.bBits.split("").map((b, idx) => (
          <g key={`b-${idx}`}>
            <rect
              x={startX + idx * cellW}
              y={yB}
              width={cellW}
              height={cellH}
              fill={idx === 0 ? PAPER_SUBTLE : PAPER}
              stroke={idx === 0 ? INK : RULE}
              strokeWidth="0.9"
            />
            <text
              x={startX + idx * cellW + cellW / 2}
              y={yB + 17}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="12"
              fontWeight={idx === 0 ? "700" : "500"}
              fill={INK}
            >
              {b}
            </text>
          </g>
        ))}
        <text x={startX + 8 * cellW + 8} y={yB + 17} fontFamily={MONO} fontSize="9.5" fill={MUTED}>
          {opts.bLabel}
        </text>

        {/* Traço da soma */}
        <line
          x1={startX - 4}
          y1="162"
          x2={startX + 8 * cellW + 4}
          y2="162"
          stroke={INK}
          strokeWidth="1.5"
        />

        {/* Resultado */}
        {opts.sumBits.split("").map((b, idx) => (
          <g key={`s-${idx}`}>
            <rect
              x={startX + idx * cellW}
              y={ySum}
              width={cellW}
              height={cellH}
              fill={idx === 0 && opts.isOverflow ? `url(#${idPrefix}-red-hatch)` : PAPER_SUBTLE}
              stroke={idx === 0 && opts.isOverflow ? COBALT : INK}
              strokeWidth={idx === 0 && opts.isOverflow ? "1.4" : "0.9"}
            />
            <text
              x={startX + idx * cellW + cellW / 2}
              y={ySum + 17}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="12"
              fontWeight="700"
              fill={idx === 0 && opts.isOverflow ? COBALT_DARK : INK}
            >
              {b}
            </text>
          </g>
        ))}
        <text
          x={startX + 8 * cellW + 8}
          y={ySum + 17}
          fontFamily={MONO}
          fontSize="9.8"
          fontWeight="700"
          fill={opts.isOverflow ? COBALT_DARK : INK}
        >
          {opts.sumLabel}
        </text>

        {/* Faixa de status */}
        <rect
          x={opts.x + 14}
          y="212"
          width="248"
          height="28"
          fill={opts.isOverflow ? COBALT_WASH : PAPER_SUBTLE}
          stroke={opts.isOverflow ? COBALT : INK}
          strokeWidth="1.1"
        />
        <text
          x={opts.x + 138}
          y="230"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9"
          fontWeight="700"
          fill={opts.isOverflow ? COBALT_DARK : INK}
        >
          {`C_out=${opts.cOut} · C_in=${opts.cInMsb} · V=${opts.vFlag} — ${opts.badge}`}
        </text>
      </g>
    );
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 300" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="300" fill={PAPER} />

        {renderPanel({
          x: 14,
          title: "(−5) + (+7) = +2",
          aBits: "11111011",
          aLabel: "−5",
          bBits: "00000111",
          bLabel: "+7",
          sumBits: "00000010",
          sumLabel: "+2",
          carries: "111111110",
          cOut: 1,
          cInMsb: 1,
          vFlag: 0,
          badge: "VÁLIDO",
          isOverflow: false,
        })}

        {renderPanel({
          x: 310,
          title: "(+100) + (+50) = −106",
          aBits: "01100100",
          aLabel: "+100",
          bBits: "00110010",
          bLabel: "+50",
          sumBits: "10010110",
          sumLabel: "−106",
          carries: "011000000",
          cOut: 0,
          cInMsb: 1,
          vFlag: 1,
          badge: "OVERFLOW",
          isOverflow: true,
        })}

        {/* Regra geral */}
        <rect x="14" y="264" width="572" height="24" fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="0.9" />
        <text
          x="300"
          y="280"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          fill={INK}
        >
          V = C_in(MSB) ⊕ C_out(MSB)   ·   overflow ocorre quando dois operandos de mesmo sinal produzem sinal oposto
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.4 — Espaçamento uniforme (ponto fixo) vs espaçamento logarítmico (ponto flutuante).
 */
export function FloatingPointSpacingDiagram({
  caption = "Comparação de densidade na reta [0, 8]: no ponto fixo o passo Δ é constante em toda a faixa; no mini ponto flutuante (mantissa de 2 bits) os valores se concentram perto de zero e o passo dobra a cada potência de 2.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("fp-spacing");
  const x0 = 42;
  const x1 = 558;
  const maxV = 8;
  const mapX = (v: number) => x0 + (v / maxV) * (x1 - x0);

  const fixedTicks: number[] = [];
  for (let i = 0; i <= 16; i++) fixedTicks.push(i * 0.5);

  const floatTicks: number[] = [0];
  for (let e = -3; e <= 2; e++) {
    const base = Math.pow(2, e);
    for (let m = 0; m < 4; m++) {
      const val = base * (1 + m / 4);
      if (val <= 8) floatTicks.push(val);
    }
  }
  floatTicks.push(8);

  const yFixed = 70;
  const yFloat = 158;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 232" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="232" fill={PAPER} />

        {/* --- Reta 1: Ponto Fixo --- */}
        <text
          x={x0}
          y="30"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="0.04em"
          fill={INK}
        >
          A. PONTO FIXO (espaçamento uniforme)
        </text>
        <line x1={x0} y1={yFixed} x2={x1} y2={yFixed} stroke={INK} strokeWidth="1.4" />
        {fixedTicks.map((v) => {
          const isInt = Number.isInteger(v);
          const tx = mapX(v);
          return (
            <g key={`fx-${v}`}>
              <line
                x1={tx}
                y1={yFixed - (isInt ? 9 : 5)}
                x2={tx}
                y2={yFixed + (isInt ? 9 : 5)}
                stroke={isInt ? INK : MUTED}
                strokeWidth={isInt ? "1.3" : "0.9"}
              />
              {isInt && (
                <text
                  x={tx}
                  y={yFixed + 23}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9"
                  fill={INK}
                >
                  {v}
                </text>
              )}
            </g>
          );
        })}
        {/* Chaves Δ = 0,5 em duas regiões */}
        {[
          [1, 1.5],
          [6.5, 7],
        ].map(([a, b], idx) => (
          <g key={idx}>
            <polyline
              points={`${mapX(a)},${yFixed - 12} ${mapX(a)},${yFixed - 18} ${mapX(b)},${yFixed - 18} ${mapX(b)},${yFixed - 12}`}
              fill="none"
              stroke={MUTED}
              strokeWidth="1"
            />
            <text
              x={(mapX(a) + mapX(b)) / 2}
              y={yFixed - 23}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.2"
              fill={MUTED}
            >
              Δ = 0,5
            </text>
          </g>
        ))}

        {/* Divisória */}
        <line x1="24" y1="110" x2="576" y2="110" stroke={RULE} strokeWidth="0.9" strokeDasharray="3 3" />

        {/* --- Reta 2: Ponto Flutuante --- */}
        <text
          x={x0}
          y="128"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="0.04em"
          fill={COBALT_DARK}
        >
          B. MINI PONTO FLUTUANTE (mantissa de 2 bits · passo dobra a cada 2ᵉ)
        </text>

        {/* Faixas sombreadas por expoente */}
        <rect
          x={mapX(1)}
          y={yFloat - 14}
          width={mapX(2) - mapX(1)}
          height="28"
          fill={COBALT_WASH}
        />
        <rect
          x={mapX(4)}
          y={yFloat - 14}
          width={mapX(8) - mapX(4)}
          height="28"
          fill={COBALT_WASH}
        />
        <line x1={x0} y1={yFloat} x2={x1} y2={yFloat} stroke={INK} strokeWidth="1.4" />

        {floatTicks.map((v, idx) => {
          const isPow2 = v === 0 || v === 1 || v === 2 || v === 4 || v === 8;
          const tx = mapX(v);
          return (
            <g key={`fl-${idx}`}>
              <line
                x1={tx}
                y1={yFloat - (isPow2 ? 10 : 6)}
                x2={tx}
                y2={yFloat + (isPow2 ? 10 : 6)}
                stroke={isPow2 ? INK : COBALT}
                strokeWidth={isPow2 ? "1.3" : "1"}
              />
              {isPow2 && (
                <text
                  x={tx}
                  y={yFloat + 25}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9"
                  fontWeight={v === 0 ? "500" : "600"}
                  fill={INK}
                >
                  {v}
                </text>
              )}
            </g>
          );
        })}

        {/* Rótulos de passo Δ em cada oitava */}
        <text x={mapX(0.5)} y={yFloat + 38} textAnchor="middle" fontFamily={MONO} fontSize="8" fill={COBALT_DARK}>
          denso perto de 0
        </text>
        <text x={mapX(1.5)} y={yFloat - 20} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill={COBALT_DARK}>
          Δ = 0,25
        </text>
        <text x={mapX(3)} y={yFloat - 20} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill={INK}>
          Δ = 0,5
        </text>
        <text x={mapX(6)} y={yFloat - 20} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill={COBALT_DARK}>
          Δ = 1,0
        </text>

        <text
          x="300"
          y="214"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
        >
          Cada potência de 2 dobra a faixa coberta, mantendo o mesmo número de subintervalos (erro relativo constante).
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.5 — Anatomia IEEE 754 binary32 de -13,625 (0xC15A0000).
 */
export function Ieee754AnatomyDiagram({
  caption = "Dissecação IEEE 754 (binary32) de −13,625 (0xC15A0000): 1 bit de sinal (S), 8 bits de expoente com viés 127 (E) e 23 bits de fração (F), precedidos pelo bit implícito 1, não armazenado.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("ieee754");
  const sBit = "1";
  const eBits = "10000010";
  const fBits = "10110100000000000000000";

  const cellW = 16.4;
  const cellH = 26;
  const gap = 8;
  const xS = 28;
  const xE = xS + cellW + gap;
  const xF = xE + 8 * cellW + gap;
  const yBits = 56;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 248" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="248" fill={PAPER} />

        {/* Cabeçalho */}
        <text x="28" y="26" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
          −13,625₁₀ = 0xC15A0000
        </text>
        <text x="572" y="26" textAnchor="end" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
          IEEE 754 binary32 · 32 bits (4 bytes)
        </text>

        {/* Rótulos de campo acima das células */}
        <text
          x={xS + cellW / 2}
          y={yBits - 10}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          S
        </text>
        <text
          x={xE + 4 * cellW}
          y={yBits - 10}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="700"
          fill={INK}
        >
          E — Expoente (8 bits)
        </text>
        <text
          x={xF + 11.5 * cellW}
          y={yBits - 10}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="700"
          fill={INK}
        >
          F — Fração / Mantissa (23 bits)
        </text>

        {/* Célula S */}
        <rect
          x={xS}
          y={yBits}
          width={cellW}
          height={cellH}
          fill={COBALT_WASH}
          stroke={COBALT}
          strokeWidth="1.4"
        />
        <text
          x={xS + cellW / 2}
          y={yBits + 17}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="11.5"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          {sBit}
        </text>
        <text
          x={xS + cellW / 2}
          y={yBits + cellH + 11}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.4"
          fill={MUTED}
        >
          31
        </text>

        {/* Células E */}
        {eBits.split("").map((b, i) => (
          <g key={`e-${i}`}>
            <rect
              x={xE + i * cellW}
              y={yBits}
              width={cellW}
              height={cellH}
              fill={PAPER_SUBTLE}
              stroke={INK}
              strokeWidth="0.95"
            />
            <text
              x={xE + i * cellW + cellW / 2}
              y={yBits + 17}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="11"
              fontWeight="600"
              fill={INK}
            >
              {b}
            </text>
          </g>
        ))}
        <text x={xE + 4} y={yBits + cellH + 11} fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          30
        </text>
        <text
          x={xE + 8 * cellW - 4}
          y={yBits + cellH + 11}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="7.4"
          fill={MUTED}
        >
          23
        </text>

        {/* Células F */}
        {fBits.split("").map((b, i) => {
          const isSig = i < 6;
          return (
            <g key={`f-${i}`}>
              <rect
                x={xF + i * cellW}
                y={yBits}
                width={cellW}
                height={cellH}
                fill={isSig ? COBALT_WASH : PAPER}
                stroke={isSig ? COBALT : RULE}
                strokeWidth={isSig ? "0.95" : "0.8"}
              />
              <text
                x={xF + i * cellW + cellW / 2}
                y={yBits + 17}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="10.8"
                fontWeight={isSig ? "700" : "400"}
                fill={isSig ? COBALT_DARK : MUTED}
              >
                {b}
              </text>
            </g>
          );
        })}
        <text x={xF + 4} y={yBits + cellH + 11} fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          22
        </text>
        <text
          x={xF + 23 * cellW - 4}
          y={yBits + cellH + 11}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="7.4"
          fill={MUTED}
        >
          0
        </text>

        {/* Conectores para os 3 cartões */}
        <line
          x1={xS + cellW / 2}
          y1={yBits + cellH + 14}
          x2={xS + cellW / 2}
          y2="118"
          stroke={COBALT}
          strokeWidth="1.2"
        />
        <line
          x1={xE + 4 * cellW}
          y1={yBits + cellH + 14}
          x2={xE + 4 * cellW}
          y2="118"
          stroke={INK}
          strokeWidth="1.1"
        />
        <line
          x1={xF + 11.5 * cellW}
          y1={yBits + cellH + 14}
          x2={xF + 11.5 * cellW}
          y2="118"
          stroke={COBALT}
          strokeWidth="1.1"
        />

        {/* Cartão S */}
        <rect x="28" y="118" width="110" height="62" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.1" />
        <text x="83" y="135" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          SINAL (S = 1)
        </text>
        <text x="83" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={INK}>
          (−1)¹ = −1
        </text>
        <text x="83" y="168" textAnchor="middle" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          negativo
        </text>

        {/* Cartão E */}
        <rect x="150" y="118" width="196" height="62" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.1" />
        <text x="248" y="135" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          EXPOENTE (E = 130)
        </text>
        <text x="248" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={INK}>
          e = 130 − 127 = +3
        </text>
        <text x="248" y="168" textAnchor="middle" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          viés 127 → fator × 2³ = 8
        </text>

        {/* Cartão F */}
        <rect x="358" y="118" width="214" height="62" fill={PAPER} stroke={COBALT} strokeWidth="1.1" />
        <text x="465" y="135" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          MANTISSA (bit implícito 1,)
        </text>
        <text x="465" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={INK}>
          1,101101₂ = 1,703125
        </text>
        <text x="465" y="168" textAnchor="middle" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          1 + 1/2 + 1/8 + 1/16 + 1/64
        </text>

        {/* Faixa de reconstrução */}
        <rect x="28" y="198" width="544" height="32" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
        <text
          x="300"
          y="218"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          (−1) × 1,703125 × 2³  =  −1,703125 × 8  =  −13,625
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

interface Utf8Row {
  glyph: string;
  codePoint: string;
  bytes: { prefix: string; payload: string; hex: string }[];
  countLabel: string;
}

const UTF8_ROWS: Utf8Row[] = [
  {
    glyph: "A",
    codePoint: "U+0041",
    countLabel: "1 byte",
    bytes: [{ prefix: "0", payload: "1000001", hex: "0x41" }],
  },
  {
    glyph: "ç",
    codePoint: "U+00E7",
    countLabel: "2 bytes",
    bytes: [
      { prefix: "110", payload: "00011", hex: "0xC3" },
      { prefix: "10", payload: "100111", hex: "0xA7" },
    ],
  },
  {
    glyph: "€",
    codePoint: "U+20AC",
    countLabel: "3 bytes",
    bytes: [
      { prefix: "1110", payload: "0010", hex: "0xE2" },
      { prefix: "10", payload: "000010", hex: "0x82" },
      { prefix: "10", payload: "101100", hex: "0xAC" },
    ],
  },
  {
    glyph: "😀",
    codePoint: "U+1F600",
    countLabel: "4 bytes",
    bytes: [
      { prefix: "11110", payload: "000", hex: "0xF0" },
      { prefix: "10", payload: "011111", hex: "0x9F" },
      { prefix: "10", payload: "011000", hex: "0x98" },
      { prefix: "10", payload: "000000", hex: "0x80" },
    ],
  },
];

/**
 * 3.6 — Gabarito de bits dos formatos de 1, 2, 3 e 4 bytes em UTF-8.
 */
export function Utf8BitLayoutDiagram({
  caption = "Gabarito UTF-8 para 1, 2, 3 e 4 bytes: os prefixos destacados em azul-cobalto (0, 110, 1110, 11110 e 10) tornam o código autossincronizante e compatível com ASCII.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("utf8-layout");
  const startX = 114;
  const byteW = 104;
  const byteGap = 12;
  const byteH = 30;
  const rowStep = 62;
  const firstY = 44;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 600 326" role="img" aria-label={caption}>
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="326" fill={PAPER} />

        {/* Cabeçalho das colunas */}
        <text x="20" y="24" fontFamily={MONO} fontSize="8.5" fontWeight="600" letterSpacing="0.06em" fill={MUTED}>
          CARACTERE
        </text>
        {["BYTE 1", "BYTE 2", "BYTE 3", "BYTE 4"].map((lbl, idx) => (
          <text
            key={lbl}
            x={startX + idx * (byteW + byteGap) + byteW / 2}
            y="24"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.06em"
            fill={MUTED}
          >
            {lbl}
          </text>
        ))}

        {/* Linhas */}
        {UTF8_ROWS.map((row, rIdx) => {
          const y = firstY + rIdx * rowStep;
          return (
            <g key={row.codePoint}>
              {/* Divisor horizontal suave */}
              {rIdx > 0 && (
                <line x1="18" y1={y - 12} x2="582" y2={y - 12} stroke={RULE} strokeWidth="0.8" />
              )}

              {/* Crachá do caractere */}
              <rect x="18" y={y - 1} width="82" height={byteH + 14} fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="0.9" />
              <text
                x="41"
                y={y + 21}
                textAnchor="middle"
                fontFamily={SERIF}
                fontSize="18"
                fontWeight="600"
                fill={INK}
              >
                {row.glyph}
              </text>
              <text
                x="76"
                y={y + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8"
                fontWeight="600"
                fill={INK}
              >
                {row.codePoint}
              </text>
              <text
                x="76"
                y={y + 28}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="7.5"
                fill={MUTED}
              >
                {row.countLabel}
              </text>

              {/* Bytes */}
              {row.bytes.map((byte, bIdx) => {
                const bx = startX + bIdx * (byteW + byteGap);
                const bitW = byteW / 8;
                const pLen = byte.prefix.length;
                const dLen = byte.payload.length;
                const prefixW = pLen * bitW;
                const payloadW = dLen * bitW;

                return (
                  <g key={bIdx}>
                    {/* Fundo prefixo */}
                    <rect
                      x={bx}
                      y={y}
                      width={prefixW}
                      height={byteH}
                      fill={COBALT_WASH}
                      stroke={COBALT}
                      strokeWidth="1.2"
                    />
                    {/* Fundo payload */}
                    <rect
                      x={bx + prefixW}
                      y={y}
                      width={payloadW}
                      height={byteH}
                      fill={PAPER}
                      stroke={INK}
                      strokeWidth="1"
                    />
                    {/* Texto prefixo */}
                    <text
                      x={bx + prefixW / 2}
                      y={y + 19}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="10.2"
                      fontWeight="700"
                      letterSpacing="0.04em"
                      fill={COBALT_DARK}
                    >
                      {byte.prefix}
                    </text>
                    {/* Texto payload */}
                    <text
                      x={bx + prefixW + payloadW / 2}
                      y={y + 19}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="10.2"
                      fontWeight="500"
                      letterSpacing="0.04em"
                      fill={INK}
                    >
                      {byte.payload}
                    </text>
                    {/* Valor hex abaixo */}
                    <text
                      x={bx + byteW / 2}
                      y={y + byteH + 13}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="8.8"
                      fontWeight="600"
                      fill={MUTED}
                    >
                      {byte.hex}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Legenda inferior */}
        <line x1="18" y1="286" x2="582" y2="286" stroke={RULE} strokeWidth="0.9" />
        <rect x="82" y="298" width="16" height="12" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.1" />
        <text x="104" y="308" fontFamily={MONO} fontSize="8.8" fill={INK}>
          prefixo / continuação (autossincronização)
        </text>
        <rect x="356" y="298" width="16" height="12" fill={PAPER} stroke={INK} strokeWidth="1" />
        <text x="378" y="308" fontFamily={MONO} fontSize="8.8" fill={INK}>
          bits de dado (code point)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.1 — Como o peso negativo (−8) da coluna da esquerda determina o valor em 4 bits.
 */
export function TwosComplementWeightsDiagram({
  caption = "Pesos posicionais em complemento de 2 de 4 bits: somente a coluna da esquerda (b₃) muda de +8 para −8. Somar os pesos onde há bit 1 produz o valor final.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("twos-weights");
  const weights = [
    { label: "b₃", weight: "−8", neg: true },
    { label: "b₂", weight: "+4", neg: false },
    { label: "b₁", weight: "+2", neg: false },
    { label: "b₀", weight: "+1", neg: false },
  ];

  const rows = [
    {
      bits: [0, 1, 1, 1],
      sum: "0 + 4 + 2 + 1",
      result: "+7",
      note: "maior positivo",
    },
    {
      bits: [1, 1, 1, 1],
      sum: "−8 + 4 + 2 + 1",
      result: "−1",
      note: "todos os bits em 1",
    },
    {
      bits: [1, 0, 1, 1],
      sum: "−8 + 0 + 2 + 1",
      result: "−5",
      note: "exemplo intermediário",
    },
    {
      bits: [1, 0, 0, 0],
      sum: "−8 + 0 + 0 + 0",
      result: "−8",
      note: "menor negativo",
    },
  ];

  const startX = 28;
  const colW = 54;
  const colGap = 10;
  const headerY = 26;
  const rowStartY = 98;
  const rowGap = 46;

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 680 296"
        className="diagram-svg"
        role="img"
        aria-label="Diagrama dos pesos posicionais −8, +4, +2 e +1 no complemento de 2 de 4 bits com quatro exemplos"
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="680" height="296" fill={PAPER} />

        {/* Rótulo superior */}
        <text
          x={startX}
          y="16"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="0.1em"
          fill={MUTED}
        >
          COLUNAS E PESOS (4 BITS)
        </text>
        <text
          x="320"
          y="16"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="0.1em"
          fill={MUTED}
        >
          SOMA DOS PESOS ATIVOS
        </text>
        <text
          x="652"
          y="16"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="0.1em"
          fill={MUTED}
        >
          VALOR
        </text>

        {/* Cabeçalhos de coluna */}
        {weights.map((col, idx) => {
          const x = startX + idx * (colW + colGap);
          return (
            <g key={col.label}>
              <rect
                x={x}
                y={headerY}
                width={colW}
                height="44"
                fill={col.neg ? COBALT_WASH : PAPER_SUBTLE}
                stroke={col.neg ? COBALT : RULE_STRONG}
                strokeWidth={col.neg ? "1.6" : "1.1"}
              />
              <text
                x={x + colW / 2}
                y={headerY + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9.5"
                fill={col.neg ? COBALT_DARK : MUTED}
              >
                {col.label}
              </text>
              <text
                x={x + colW / 2}
                y={headerY + 35}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="15"
                fontWeight="700"
                fill={col.neg ? COBALT : INK}
              >
                {col.weight}
              </text>
              {col.neg && (
                <text
                  x={x + colW / 2}
                  y={headerY + 58}
                  textAnchor="middle"
                  fontFamily={SERIF}
                  fontSize="9.5"
                  fontStyle="italic"
                  fill={COBALT_DARK}
                >
                  peso negativo
                </text>
              )}
            </g>
          );
        })}

        {/* Linha divisória abaixo do cabeçalho */}
        <line x1="20" y1="88" x2="660" y2="88" stroke={RULE_STRONG} strokeWidth="1" />

        {/* Linhas de exemplo */}
        {rows.map((row, rIdx) => {
          const y = rowStartY + rIdx * rowGap;
          const isNegResult = row.result.startsWith("−");
          return (
            <g key={row.result}>
              {rIdx > 0 && (
                <line
                  x1="20"
                  y1={y - 6}
                  x2="660"
                  y2={y - 6}
                  stroke={RULE}
                  strokeWidth="0.8"
                />
              )}

              {row.bits.map((bit, bIdx) => {
                const x = startX + bIdx * (colW + colGap);
                const isMsb = bIdx === 0;
                const active = bit === 1;
                const fill = active
                  ? isMsb
                    ? COBALT_WASH
                    : COBALT
                  : PAPER;
                const stroke = active
                  ? COBALT
                  : RULE_STRONG;
                const textColor = active
                  ? isMsb
                    ? COBALT_DARK
                    : PAPER
                  : MUTED;

                return (
                  <g key={bIdx}>
                    <rect
                      x={x}
                      y={y}
                      width={colW}
                      height="34"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={active ? "1.5" : "1"}
                    />
                    <text
                      x={x + colW / 2}
                      y={y + 22}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="15"
                      fontWeight={active ? "700" : "400"}
                      fill={textColor}
                    >
                      {bit}
                    </text>
                  </g>
                );
              })}

              {/* Seta de leitura */}
              <text
                x="294"
                y={y + 22}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="13"
                fill={MUTED}
              >
                →
              </text>

              {/* Soma explícita */}
              <text
                x="320"
                y={y + 17}
                fontFamily={MONO}
                fontSize="12.5"
                fontWeight="500"
                fill={INK}
              >
                {row.sum}
              </text>
              <text
                x="320"
                y={y + 31}
                fontFamily={SERIF}
                fontSize="10.2"
                fontStyle="italic"
                fill={MUTED}
              >
                {row.note}
              </text>

              {/* Caixa de resultado */}
              <rect
                x="568"
                y={y}
                width="84"
                height="34"
                fill={isNegResult ? COBALT_WASH : PAPER_SUBTLE}
                stroke={isNegResult ? COBALT : RULE_STRONG}
                strokeWidth={isNegResult ? "1.5" : "1.1"}
              />
              <text
                x="610"
                y={y + 22}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="16"
                fontWeight="700"
                fill={isNegResult ? COBALT_DARK : INK}
              >
                {row.result}
              </text>
            </g>
          );
        })}

        {/* Nota inferior */}
        <text
          x="340"
          y="286"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={MUTED}
        >
          Em 8 bits a regra é idêntica: apenas b₇ recebe peso negativo (−128) e b₆…b₀ mantêm +64, +32, +16, +8, +4, +2, +1.
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 3.1 — Passo a passo visual da regra "inverter todos os bits e somar 1" (+5 → −5 em 4 bits).
 */
export function TwosComplementNegationDiagram({
  caption = "Por que inverter e somar 1 funciona: somar um número com seu inverso (~x) sempre produz 1111₂ (−1). O +1 final fecha a volta exatamente em 0000₂ (0).",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("twos-neg");
  const startX = 166;
  const cellW = 48;
  const cellGap = 10;

  const steps = [
    {
      y: 26,
      tag: "PASSO 1",
      title: "Original (+5)",
      bits: [0, 1, 0, 1],
      highlight: "normal" as const,
      rightTitle: "+4 + 1 = +5",
      rightSub: "padrão positivo em 4 bits",
    },
    {
      y: 108,
      tag: "PASSO 2",
      title: "Inverter (~x)",
      bits: [1, 0, 1, 0],
      highlight: "invert" as const,
      rightTitle: "0101 + 1010 = 1111 (−1)",
      rightSub: "falta +1 para chegar em 0000",
    },
    {
      y: 190,
      tag: "PASSO 3",
      title: "Somar 1 (~x + 1)",
      bits: [1, 0, 1, 1],
      highlight: "final" as const,
      rightTitle: "−8 + 2 + 1 = −5",
      rightSub: "oposto exato em 4 bits",
    },
  ];

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 680 282"
        className="diagram-svg"
        role="img"
        aria-label="Fluxo visual em 3 passos convertendo +5 (0101) em −5 (1011) por inversão de bits e soma de 1"
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="680" height="282" fill={PAPER} />

        {/* Setas de inversão do passo 1 → 2 */}
        {[0, 1, 2, 3].map((idx) => {
          const cx = startX + idx * (cellW + cellGap) + cellW / 2;
          return (
            <g key={`inv-${idx}`}>
              <line x1={cx} y1="68" x2={cx} y2="96" stroke={COBALT} strokeWidth="1.3" />
              <polygon points={`${cx},104 ${cx - 4},95 ${cx + 4},95`} fill={COBALT} />
            </g>
          );
        })}
        <text
          x="152"
          y="91"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="9.5"
          fontWeight="600"
          fill={COBALT}
        >
          0 ↔ 1 em cada bit
        </text>

        {/* Seta de +1 do passo 2 → 3 */}
        <line
          x1={startX + 3 * (cellW + cellGap) + cellW / 2}
          y1="150"
          x2={startX + 3 * (cellW + cellGap) + cellW / 2}
          y2="178"
          stroke={COBALT}
          strokeWidth="1.6"
        />
        <polygon
          points={`${startX + 3 * (cellW + cellGap) + cellW / 2},186 ${startX + 3 * (cellW + cellGap) + cellW / 2 - 4.5},177 ${startX + 3 * (cellW + cellGap) + cellW / 2 + 4.5},177`}
          fill={COBALT}
        />
        <rect
          x="184"
          y="158"
          width="118"
          height="20"
          fill={COBALT_WASH}
          stroke={COBALT}
          strokeWidth="1"
        />
        <text
          x="243"
          y="172"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          + 0001₂ (+1)
        </text>

        {/* 3 faixas de passos */}
        {steps.map((s) => (
          <g key={s.tag}>
            {/* Rótulo à esquerda */}
            <text
              x="148"
              y={s.y + 15}
              textAnchor="end"
              fontFamily={MONO}
              fontSize="8.8"
              fontWeight="600"
              letterSpacing="0.08em"
              fill={s.highlight === "final" ? COBALT : MUTED}
            >
              {s.tag}
            </text>
            <text
              x="148"
              y={s.y + 31}
              textAnchor="end"
              fontFamily={SERIF}
              fontSize="13"
              fontWeight="600"
              fill={INK}
            >
              {s.title}
            </text>

            {/* 4 células de bit */}
            {s.bits.map((bit, bIdx) => {
              const x = startX + bIdx * (cellW + cellGap);
              const active = bit === 1;
              let fill = PAPER;
              let stroke = RULE_STRONG;
              let textFill = MUTED;

              if (s.highlight === "normal" && active) {
                fill = PAPER_SUBTLE;
                stroke = INK;
                textFill = INK;
              } else if (s.highlight === "invert" && active) {
                fill = COBALT_WASH;
                stroke = COBALT;
                textFill = COBALT_DARK;
              } else if (s.highlight === "final") {
                fill = active ? COBALT : PAPER;
                stroke = active ? COBALT : RULE_STRONG;
                textFill = active ? PAPER : MUTED;
              }

              return (
                <g key={bIdx}>
                  <rect
                    x={x}
                    y={s.y}
                    width={cellW}
                    height="38"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={active || s.highlight === "final" ? "1.5" : "1"}
                  />
                  <text
                    x={x + cellW / 2}
                    y={s.y + 25}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="17"
                    fontWeight="700"
                    fill={textFill}
                  >
                    {bit}
                  </text>
                </g>
              );
            })}

            {/* Conector à direita */}
            <text x="404" y={s.y + 24} textAnchor="middle" fontFamily={MONO} fontSize="13" fill={MUTED}>
              →
            </text>

            {/* Caixa de explicação à direita */}
            <rect
              x="422"
              y={s.y - 2}
              width="234"
              height="42"
              fill={s.highlight === "normal" ? PAPER_SUBTLE : COBALT_WASH}
              stroke={s.highlight === "normal" ? RULE_STRONG : COBALT}
              strokeWidth={s.highlight === "final" ? "1.5" : "1"}
            />
            <text
              x="436"
              y={s.y + 16}
              fontFamily={MONO}
              fontSize={s.highlight === "final" ? "13.5" : "11.5"}
              fontWeight="700"
              fill={s.highlight === "normal" ? INK : COBALT_DARK}
            >
              {s.rightTitle}
            </text>
            <text
              x="436"
              y={s.y + 32}
              fontFamily={SERIF}
              fontSize="10.2"
              fontStyle="italic"
              fill={s.highlight === "normal" ? MUTED : COBALT_DARK}
            >
              {s.rightSub}
            </text>
          </g>
        ))}

        {/* Faixa de conferência no rodapé */}
        <line x1="24" y1="244" x2="656" y2="244" stroke={RULE_STRONG} strokeWidth="1" />
        <text
          x="340"
          y="265"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="11.2"
          fontWeight="600"
          fill={INK}
        >
          Conferência: 0101₂ (+5) + 1011₂ (−5) = (1)0000₂ → 0000₂ (0)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}
