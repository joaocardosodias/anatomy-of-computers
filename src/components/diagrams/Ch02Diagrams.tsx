import React from "react";
import { RedHatchDefs } from "../EditorialPrimitives";

const PAPER = "var(--paper)";
const INK = "var(--ink)";
const COBALT = "var(--accent)";
const COBALT_DARK = "var(--accent-deep)";
const COBALT_WASH = "var(--accent-wash)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";

const SERIF = "Newsreader, Georgia, serif";
const MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

interface DiagramProps {
  caption?: string;
}

function useSvgPrefix(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

interface AbacusRowData {
  label: string;
  sublabel?: string;
  // Quantidade de fichas em cada coluna: [C(100), L(50), X(10), V(5), I(1)]
  counts: [number, number, number, number, number];
  // Quantas fichas da coluna indicada estão sendo agrupadas para troca (destacadas em cobalto)
  group?: { col: number; count: number; targetCol: number; text: string };
  isResult?: boolean;
}

// Valores matematicamente exatos de XLIV (44) + XXVII (27) = LXXI (71)
const ABACUS_ROWS: AbacusRowData[] = [
  { label: "1. XLIV", sublabel: "40 + 4", counts: [0, 0, 4, 0, 4] },
  { label: "2. + XXVII", sublabel: "20 + 5 + 2", counts: [0, 0, 2, 1, 2] },
  { label: "3. Juntar", sublabel: "60 + 5 + 6", counts: [0, 0, 6, 1, 6] },
  {
    label: "4. 5×I → 1×V",
    counts: [0, 0, 6, 2, 1],
    group: { col: 4, count: 5, targetCol: 3, text: "5×I → 1×V" },
  },
  {
    label: "5. 2×V → 1×X",
    counts: [0, 0, 7, 0, 1],
    group: { col: 3, count: 2, targetCol: 2, text: "2×V → 1×X" },
  },
  {
    label: "6. 5×X → 1×L",
    counts: [0, 1, 2, 0, 1],
    group: { col: 2, count: 5, targetCol: 1, text: "5×X → 1×L" },
    isResult: true,
  },
];

const ABACUS_COLS = [
  { sym: "C", val: "100" },
  { sym: "L", val: "50" },
  { sym: "X", val: "10" },
  { sym: "V", val: "5" },
  { sym: "I", val: "1" },
];

/**
 * 2.1 — Tábua de contar romana com calculi: XLIV (44) + XXVII (27) = LXXI (71).
 */
export function AbacusBoardDiagram({
  caption = "Soma na tábua de contar romana (calculi): cada troca local agrupa fichas da direita e deposita uma ficha equivalente na coluna à esquerda, até produzir LXXI (71).",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("abacus");

  const labelW = 128;
  const colW = 90;
  const startY = 44;
  const rowH = 42;
  const tableW = ABACUS_COLS.length * colW;

  const colLeft = (c: number) => labelW + c * colW;
  const colCenter = (c: number) => colLeft(c) + colW / 2;

  const renderPebbles = (
    cx: number,
    cy: number,
    count: number,
    cobaltHighlight: boolean
  ) => {
    if (count === 0) {
      return (
        <circle cx={cx} cy={cy} r="2" fill={RULE} />
      );
    }

    const r = 5;
    const gapX = 13.5;
    const gapY = 12.5;
    const perRow = count <= 4 ? count : Math.min(4, Math.ceil(count / 2));
    const rows = Math.ceil(count / perRow);

    const nodes: React.ReactNode[] = [];
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const itemsInRow = row === rows - 1 ? count - row * perRow : perRow;
      const x = cx + (col - (itemsInRow - 1) / 2) * gapX;
      const y = cy + (row - (rows - 1) / 2) * gapY;

      nodes.push(
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={cobaltHighlight && i === 0 ? COBALT : INK}
          stroke={cobaltHighlight && i === 0 ? COBALT_DARK : INK}
          strokeWidth="1"
        />
      );
    }
    return nodes;
  };

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 600 344"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="344" fill={PAPER} />

        {/* Cabeçalho aberto das colunas (apenas filete inferior) */}
        <line
          x1="16"
          y1="10"
          x2={labelW + tableW}
          y2="10"
          stroke={INK}
          strokeWidth="1.2"
        />
        <line
          x1="16"
          y1="42"
          x2={labelW + tableW}
          y2="42"
          stroke={INK}
          strokeWidth="1.1"
        />
        <text
          x="24"
          y="30"
          fontFamily={SERIF}
          fontSize="11"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          Etapa
        </text>

        {ABACUS_COLS.map((col, c) => (
          <g key={col.sym}>
            <line
              x1={colLeft(c)}
              y1="42"
              x2={colLeft(c)}
              y2={startY + ABACUS_ROWS.length * rowH}
              stroke={RULE}
              strokeWidth="0.7"
              strokeDasharray="2 3"
            />
            <text
              x={colCenter(c)}
              y="26"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="11.5"
              fontWeight="600"
              fill={INK}
            >
              {col.sym}
            </text>
            <text
              x={colCenter(c)}
              y="37"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.5"
              fill={MUTED}
            >
              ({col.val})
            </text>
          </g>
        ))}

        {/* Linhas da tábua (sem borda externa pesada) */}
        {ABACUS_ROWS.map((row, rIdx) => {
          const yTop = startY + rIdx * rowH;
          const cy = yTop + rowH / 2 - 2;
          const isDividerStrong = rIdx === 2 || rIdx === 5;

          return (
            <g key={row.label}>
              {/* Fundo suave na linha de resultado */}
              {row.isResult && (
                <rect
                  x="16"
                  y={yTop}
                  width={labelW + tableW - 16}
                  height={rowH - 2}
                  fill={COBALT_WASH}
                />
              )}

              {/* Divisória horizontal */}
              {rIdx > 0 && (
                <line
                  x1="16"
                  y1={yTop - 1}
                  x2={labelW + tableW}
                  y2={yTop - 1}
                  stroke={isDividerStrong ? INK : RULE}
                  strokeWidth={isDividerStrong ? "1.1" : "0.75"}
                />
              )}

              {/* Rótulo da etapa */}
              <text
                x="24"
                y={row.sublabel ? cy + 1 : cy + 4}
                fontFamily={MONO}
                fontSize="9.8"
                fontWeight={row.isResult || row.group ? "600" : "500"}
                fill={row.isResult ? COBALT_DARK : INK}
              >
                {row.label}
              </text>
              {row.sublabel && (
                <text
                  x="24"
                  y={cy + 13}
                  fontFamily={MONO}
                  fontSize="8.5"
                  fill={MUTED}
                >
                  {row.sublabel}
                </text>
              )}

              {/* Seta ortogonal de 90° de vai-um (origem -> destino) */}
              {row.group && (() => {
                const x1 = colCenter(row.group.col);
                const x2 = colCenter(row.group.targetCol);
                const yStart = yTop + 4;
                const yRail = yTop - 4;
                const yEnd = yTop + 5;
                return (
                  <g>
                    <path
                      d={`M ${x1} ${yStart} L ${x1} ${yRail} L ${x2} ${yRail} L ${x2} ${yEnd}`}
                      fill="none"
                      stroke={COBALT}
                      strokeWidth="1.4"
                      markerEnd={`url(#${idPrefix}-arrow-red)`}
                    />
                  </g>
                );
              })()}

              {/* Fichas (calculi) */}
              {row.counts.map((cnt, cIdx) => {
                const isTarget = row.group?.targetCol === cIdx;
                return (
                  <g key={cIdx}>
                    {renderPebbles(colCenter(cIdx), cy, cnt, Boolean(isTarget))}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Filete e linha tipográfica aberta de resultado final */}
        <line
          x1="16"
          y1={startY + ABACUS_ROWS.length * rowH + 2}
          x2={labelW + tableW}
          y2={startY + ABACUS_ROWS.length * rowH + 2}
          stroke={INK}
          strokeWidth="1.2"
        />
        <text
          x={(16 + labelW + tableW) / 2}
          y="326"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="11"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          resultado: 1×L + 2×X + 1×I = LXXI (71)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

interface ColorChannel {
  key: string;
  name: string;
  nibbles: [string, string];
  hexDigits: [string, string];
  hex: string;
  dec: string;
  formula: string;
}

const COBALT_CHANNELS: ColorChannel[] = [
  {
    key: "R",
    name: "Vermelho",
    nibbles: ["0001", "1011"],
    hexDigits: ["1", "B"],
    hex: "0x1B",
    dec: "27",
    formula: "1·16 + 11",
  },
  {
    key: "G",
    name: "Verde",
    nibbles: ["0100", "1111"],
    hexDigits: ["4", "F"],
    hex: "0x4F",
    dec: "79",
    formula: "4·16 + 15",
  },
  {
    key: "B",
    name: "Azul",
    nibbles: ["1001", "1100"],
    hexDigits: ["9", "C"],
    hex: "0x9C",
    dec: "156",
    formula: "9·16 + 12",
  },
];

/**
 * 2.4 — Anatomia hexadecimal da cor azul-cobalto #1B4F9C (3 bytes / 6 nibbles).
 */
export function HexColorAnatomyDiagram({
  caption = "Decomposição de #1B4F9C em três canais de 8 bits (R, G, B): cada par de dígitos hexadecimais corresponde diretamente a dois nibbles de 4 bits.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("hex-color");

  const laneYs = [52, 108, 164];

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 600 250"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="250" fill={PAPER} />

        {/* Amostra real #1B4F9C à esquerda */}
        <rect
          x="18"
          y="30"
          width="106"
          height="156"
          fill="#1B4F9C"
          stroke={INK}
          strokeWidth="1.3"
        />
        <text
          x="71"
          y="102"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          fontWeight="600"
          fill="#ffffff"
        >
          #1B4F9C
        </text>
        <text
          x="71"
          y="120"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill="#e8effa"
        >
          azul-cobalto
        </text>
        <text
          x="71"
          y="174"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fill="#e8effa"
        >
          24 bits · 3 bytes
        </text>

        {/* Cabeçalhos das colunas */}
        <text
          x="294"
          y="22"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          NIBBLES (4 + 4 BITS)
        </text>
        <text
          x="420"
          y="22"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          HEX
        </text>
        <text
          x="524"
          y="22"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          DECIMAL
        </text>

        {/* Barramento vertical ligando a amostra aos 3 canais */}
        <line x1="124" y1="108" x2="144" y2="108" stroke={INK} strokeWidth="1.2" />
        <line x1="144" y1="52" x2="144" y2="164" stroke={INK} strokeWidth="1.2" />

        {/* As 3 pistas R, G, B */}
        {COBALT_CHANNELS.map((ch, idx) => {
          const cy = laneYs[idx];
          const boxH = 30;
          const boxY = cy - boxH / 2;

          return (
            <g key={ch.key}>
              {/* Conector da amostra para o canal */}
              <line
                x1="144"
                y1={cy}
                x2="158"
                y2={cy}
                stroke={INK}
                strokeWidth="1.2"
                markerEnd={`url(#${idPrefix}-arrow)`}
              />

              {/* Crachá do canal */}
              <rect
                x="160"
                y={boxY}
                width="70"
                height={boxH}
                fill={idx === 2 ? COBALT_WASH : PAPER}
                stroke={idx === 2 ? COBALT : INK}
                strokeWidth="1.1"
              />
              <text
                x="172"
                y={cy + 4.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12"
                fontWeight="700"
                fill={idx === 2 ? COBALT_DARK : INK}
              >
                {ch.key}
              </text>
              <text
                x="204"
                y={cy + 3.5}
                textAnchor="middle"
                fontFamily={SERIF}
                fontSize="9"
                fontStyle="italic"
                fill={MUTED}
              >
                {ch.name}
              </text>

              {/* Dois nibbles de 4 bits */}
              <rect
                x="236"
                y={boxY}
                width="54"
                height={boxH}
                fill={PAPER}
                stroke={INK}
                strokeWidth="1.1"
              />
              <text
                x="263"
                y={cy + 4}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12"
                fontWeight="500"
                letterSpacing="0.06em"
                fill={INK}
              >
                {ch.nibbles[0]}
              </text>
              <text
                x="263"
                y={boxY + boxH + 11}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9"
                fontWeight="600"
                fill={COBALT_DARK}
              >
                {ch.hexDigits[0]}
              </text>

              <rect
                x="298"
                y={boxY}
                width="54"
                height={boxH}
                fill={COBALT_WASH}
                stroke={COBALT}
                strokeWidth="1.1"
              />
              <text
                x="325"
                y={cy + 4}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12"
                fontWeight="500"
                letterSpacing="0.06em"
                fill={COBALT_DARK}
              >
                {ch.nibbles[1]}
              </text>
              <text
                x="325"
                y={boxY + boxH + 11}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9"
                fontWeight="600"
                fill={COBALT_DARK}
              >
                {ch.hexDigits[1]}
              </text>

              {/* Seta nibbles → hex */}
              <line
                x1="354"
                y1={cy}
                x2="386"
                y2={cy}
                stroke={MUTED}
                strokeWidth="1.1"
                markerEnd={`url(#${idPrefix}-arrow)`}
              />

              {/* Caixa hex */}
              <rect
                x="388"
                y={boxY}
                width="64"
                height={boxH}
                fill={idx === 2 ? COBALT_WASH : PAPER}
                stroke={idx === 2 ? COBALT : INK}
                strokeWidth="1.2"
              />
              <text
                x="420"
                y={cy + 4.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12.5"
                fontWeight="600"
                fill={idx === 2 ? COBALT_DARK : INK}
              >
                {ch.hex}
              </text>

              {/* Seta hex → decimal */}
              <line
                x1="454"
                y1={cy}
                x2="482"
                y2={cy}
                stroke={MUTED}
                strokeWidth="1.1"
                markerEnd={`url(#${idPrefix}-arrow)`}
              />

              {/* Caixa decimal */}
              <rect
                x="484"
                y={boxY}
                width="98"
                height={boxH}
                fill={PAPER}
                stroke={INK}
                strokeWidth="1.1"
              />
              <text
                x="514"
                y={cy + 4.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="13"
                fontWeight="600"
                fill={INK}
              >
                {ch.dec}
              </text>
              <text
                x="556"
                y={cy + 4}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9"
                fill={MUTED}
              >
                / 255
              </text>
              <text
                x="533"
                y={boxY + boxH + 11}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8.5"
                fill={MUTED}
              >
                {ch.formula}
              </text>
            </g>
          );
        })}

        {/* Faixa inferior: sequência bruta de 24 bits */}
        <line x1="18" y1="206" x2="582" y2="206" stroke={RULE} strokeWidth="0.9" />
        <text
          x="18"
          y="228"
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={MUTED}
        >
          24 BITS BRUTOS:
        </text>
        <text
          x="116"
          y="229"
          fontFamily={MONO}
          fontSize="11.5"
          fontWeight="500"
          letterSpacing="0.06em"
          fill={INK}
        >
          00011011
        </text>
        <text
          x="206"
          y="229"
          fontFamily={MONO}
          fontSize="11.5"
          fontWeight="500"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          01001111
        </text>
        <text
          x="296"
          y="229"
          fontFamily={MONO}
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={COBALT_DARK}
        >
          10011100₂
        </text>
        <text
          x="582"
          y="228"
          textAnchor="end"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
        >
          cada byte = 2 dígitos hex
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 2.5 — Estouro de 8 bits (overflow): 255 + 1 em largura fixa.
 */
export function OverflowOdometerDiagram({
  caption = "Estouro de 8 bits (255 + 1): o vai-um se propaga da direita para a esquerda por todas as células; o 9º bit cai fora do registrador e é descartado, retornando o valor para 00000000₂ (0).",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("overflow");

  const startX = 148;
  const cellW = 42;
  const cellH = 34;
  const regW = 8 * cellW; // 336

  const yRowA = 90;
  const yRowB = 128;
  const yResult = 180;

  const cellX = (idx: number) => startX + idx * cellW; // idx 0 = b7 (MSB), idx 7 = b0 (LSB)
  const cellCx = (idx: number) => cellX(idx) + cellW / 2;

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 600 264"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="264" fill={PAPER} />

        {/* Rótulo da faixa de vai-um (à direita, sem sobrepor o arco de estouro) */}
        <text
          x={startX + regW + 12}
          y="46"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          vai-um
        </text>

        {/* Índices de bit b7..b0 */}
        {Array.from({ length: 8 }, (_, idx) => {
          const bitNum = 7 - idx;
          return (
            <text
              key={idx}
              x={cellCx(idx)}
              y={yRowA - 10}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.8"
              fill={MUTED}
            >
              b{bitNum}
            </text>
          );
        })}

        {/* Setas ortogonais de 90° de transporte em cascata da direita para a esquerda */}
        {Array.from({ length: 8 }, (_, idx) => {
          const fromX = cellCx(idx) - 5;
          const toX = idx === 0 ? 75 : cellCx(idx - 1) + 5;
          const midX = (fromX + toX) / 2;
          return (
            <g key={`carry-${idx}`}>
              <path
                d={`M ${fromX} 62 L ${fromX} 38 L ${toX} 38 L ${toX} 57`}
                fill="none"
                stroke={COBALT}
                strokeWidth="1.3"
              />
              <polygon
                points={`${toX},62 ${toX - 2.6},57 ${toX + 2.6},57`}
                fill={COBALT}
              />
              <rect
                x={midX - 6}
                y="31"
                width="12"
                height="13"
                fill={PAPER}
              />
              <text
                x={midX}
                y="41"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="9.5"
                fontWeight="700"
                fill={COBALT_DARK}
              >
                1
              </text>
            </g>
          );
        })}

        {/* Sinal de + */}
        <text
          x={startX - 18}
          y={yRowB + cellH / 2 + 6}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="16"
          fontWeight="600"
          fill={INK}
        >
          +
        </text>

        {/* Linha A: 11111111 (255) */}
        {Array.from({ length: 8 }, (_, idx) => (
          <g key={`a-${idx}`}>
            <rect
              x={cellX(idx)}
              y={yRowA}
              width={cellW}
              height={cellH}
              fill={PAPER}
              stroke={INK}
              strokeWidth="1"
            />
            <text
              x={cellCx(idx)}
              y={yRowA + cellH / 2 + 5}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="15"
              fontWeight="600"
              fill={INK}
            >
              1
            </text>
          </g>
        ))}
        <text
          x={startX + regW + 12}
          y={yRowA + cellH / 2 + 4}
          fontFamily={MONO}
          fontSize="10"
          fill={MUTED}
        >
          255 (0xFF)
        </text>

        {/* Linha B: 00000001 (1) */}
        {Array.from({ length: 8 }, (_, idx) => {
          const bit = idx === 7 ? 1 : 0;
          return (
            <g key={`b-${idx}`}>
              <rect
                x={cellX(idx)}
                y={yRowB}
                width={cellW}
                height={cellH}
                fill={bit === 1 ? COBALT_WASH : PAPER}
                stroke={INK}
                strokeWidth="1"
              />
              <text
                x={cellCx(idx)}
                y={yRowB + cellH / 2 + 5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="15"
                fontWeight={bit === 1 ? "700" : "400"}
                fill={bit === 1 ? COBALT_DARK : MUTED}
              >
                {bit}
              </text>
            </g>
          );
        })}
        <text
          x={startX + regW + 12}
          y={yRowB + cellH / 2 + 4}
          fontFamily={MONO}
          fontSize="10"
          fill={MUTED}
        >
          1 (0x01)
        </text>

        {/* Traço horizontal da soma */}
        <line
          x1={startX - 4}
          y1="171"
          x2={startX + regW + 4}
          y2="171"
          stroke={INK}
          strokeWidth="1.6"
        />

        {/* Seta do 9º bit caindo para a caixa DESCARTADO */}
        <line
          x1="75"
          y1="64"
          x2="75"
          y2={yResult - 5}
          stroke={COBALT}
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />
        <polygon
          points={`75,${yResult - 1} 71.8,${yResult - 6} 78.2,${yResult - 6}`}
          fill={COBALT}
        />

        {/* Caixa DESCARTADO (9º bit) */}
        <rect
          x="22"
          y={yResult}
          width="106"
          height={cellH}
          fill={`url(#${idPrefix}-red-hatch)`}
          stroke={COBALT}
          strokeWidth="1.5"
        />
        <rect
          x="61"
          y={yResult + 6}
          width="28"
          height={cellH - 12}
          fill={PAPER}
          stroke={COBALT}
          strokeWidth="1"
        />
        <text
          x="75"
          y={yResult + cellH / 2 + 5}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="15"
          fontWeight="700"
          fill={COBALT_DARK}
        >
          1
        </text>
        <text
          x="75"
          y={yResult + cellH + 15}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={COBALT_DARK}
        >
          DESCARTADO
        </text>
        <text
          x="75"
          y={yResult + cellH + 27}
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10"
          fontStyle="italic"
          fill={MUTED}
        >
          fora dos 8 bits
        </text>

        {/* Resultado: 00000000 (0) */}
        {Array.from({ length: 8 }, (_, idx) => (
          <g key={`res-${idx}`}>
            <rect
              x={cellX(idx)}
              y={yResult}
              width={cellW}
              height={cellH}
              fill={COBALT_WASH}
              stroke={INK}
              strokeWidth="1.2"
            />
            <text
              x={cellCx(idx)}
              y={yResult + cellH / 2 + 5}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="15"
              fontWeight="600"
              fill={INK}
            >
              0
            </text>
          </g>
        ))}
        <text
          x={startX + regW + 12}
          y={yResult + cellH / 2 + 4}
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          0 (0x00)
        </text>

        {/* Chave inferior indicando os 8 bits guardados */}
        <polyline
          points={`${startX},${yResult + cellH + 6} ${startX},${yResult + cellH + 12} ${startX + regW},${yResult + cellH + 12} ${startX + regW},${yResult + cellH + 6}`}
          fill="none"
          stroke={INK}
          strokeWidth="1"
        />
        <text
          x={startX + regW / 2}
          y={yResult + cellH + 27}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fill={INK}
        >
          8 bits guardados: 00000000₂ (retorno ao zero)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}
