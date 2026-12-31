import React from "react";
import { renderMaybeRich, renderRichText } from "./RichText";

/**
 * SVG <defs> compartilhado com o motivo assinatura do site:
 * hachura diagonal azul cobalto a 45° e marcadores de seta nítidos.
 */
export function RedHatchDefs({ prefix = "ed" }: { prefix?: string }) {
  return (
    <defs>
      <pattern
        id={`${prefix}-red-hatch`}
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="7" height="7" fill="var(--paper)" />
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="7"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeOpacity="0.78"
        />
      </pattern>

      <pattern
        id={`${prefix}-red-hatch-dense`}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="5" height="5" fill="var(--accent-wash)" />
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="5"
          stroke="var(--accent)"
          strokeWidth="1.6"
        />
      </pattern>

      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 8 8"
        refX="7.5"
        refY="4"
        markerWidth="7"
        markerHeight="7"
        markerUnits="userSpaceOnUse"
        orient="auto-start-reverse"
      >
        <path d="M 0 0.8 L 7.5 4 L 0 7.2 z" fill="var(--ink)" />
      </marker>

      <marker
        id={`${prefix}-arrow-red`}
        viewBox="0 0 8 8"
        refX="7.5"
        refY="4"
        markerWidth="7"
        markerHeight="7"
        markerUnits="userSpaceOnUse"
        orient="auto-start-reverse"
      >
        <path d="M 0 0.8 L 7.5 4 L 0 7.2 z" fill="var(--accent)" />
      </marker>
    </defs>
  );
}

export type ArrowDir = "right" | "left" | "up" | "down";

/**
 * Seta direcional pequena centrada exatamente no meio de um fio (x, y),
 * mantendo todos os encaixes nas bordas das caixas limpos em 90°.
 */
export function MidArrow({
  x,
  y,
  dir,
  color = "var(--ink)",
}: {
  x: number;
  y: number;
  dir: ArrowDir;
  color?: string;
}) {
  let points: string;
  switch (dir) {
    case "right":
      points = `${x - 3.6},${y - 3.4} ${x + 3.6},${y} ${x - 3.6},${y + 3.4}`;
      break;
    case "left":
      points = `${x + 3.6},${y - 3.4} ${x - 3.6},${y} ${x + 3.6},${y + 3.4}`;
      break;
    case "down":
      points = `${x - 3.4},${y - 3.6} ${x},${y + 3.6} ${x + 3.4},${y - 3.6}`;
      break;
    case "up":
      points = `${x - 3.4},${y + 3.6} ${x},${y - 3.6} ${x + 3.4},${y + 3.6}`;
      break;
  }
  return <polygon points={points} fill={color} />;
}

export interface FlowSegment {
  path: string;
  dur: number;
  color?: string;
}

interface PreparedFlowSegment {
  motionPath: string;
  startPocket: string | null;
  endPocket: string | null;
}

/**
 * Estende ligeiramente o início e o fim de um caminho SVG (M ... L ...) e gera
 * dois "bolsões" de máscara alinhados às tangentes locais, para a seta surgir
 * de dentro da borda de saída e desaparecer entrando na borda de chegada.
 */
function prepareFlowSegment(
  path: string,
  ext = 6.5,
  inset = 0.6,
  pocketDepth = 16,
  pocketHalfW = 6
): PreparedFlowSegment {
  const cmds: { cmd: string; nums: number[] }[] = [];
  const regex = /([MLA])\s*([^MLA]*)/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(path)) !== null) {
    const cmd = match[1].toUpperCase();
    const nums = match[2]
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    if (nums.some((n) => Number.isNaN(n))) {
      return { motionPath: path, startPocket: null, endPocket: null };
    }
    cmds.push({ cmd, nums });
  }

  if (cmds.length < 2) {
    return { motionPath: path, startPocket: null, endPocket: null };
  }

  const first = cmds[0];
  const second = cmds[1];
  const prev = cmds[cmds.length - 2];
  const last = cmds[cmds.length - 1];

  if (
    first.cmd !== "M" ||
    first.nums.length < 2 ||
    second.cmd !== "L" ||
    second.nums.length < 2 ||
    last.cmd !== "L" ||
    last.nums.length < 2 ||
    prev.nums.length < 2
  ) {
    return { motionPath: path, startPocket: null, endPocket: null };
  }

  const p0x = first.nums[0];
  const p0y = first.nums[1];
  const p1x = second.nums[0];
  const p1y = second.nums[1];
  const d0x = p1x - p0x;
  const d0y = p1y - p0y;
  const len0 = Math.hypot(d0x, d0y);

  const pPrevX = prev.nums[prev.nums.length - 2];
  const pPrevY = prev.nums[prev.nums.length - 1];
  const pnx = last.nums[0];
  const pny = last.nums[1];
  const dnx = pnx - pPrevX;
  const dny = pny - pPrevY;
  const lenN = Math.hypot(dnx, dny);

  if (len0 === 0 || lenN === 0) {
    return { motionPath: path, startPocket: null, endPocket: null };
  }

  const u0x = d0x / len0;
  const u0y = d0y / len0;
  const n0x = -u0y;
  const n0y = u0x;

  const unx = dnx / lenN;
  const uny = dny / lenN;
  const nnx = -uny;
  const nny = unx;

  const r = (v: number) => Number(v.toFixed(2));
  const pt = (x: number, y: number) => `${r(x)},${r(y)}`;

  const motionPath = cmds
    .map((c, idx) => {
      if (idx === 0) {
        return `M ${r(p0x - u0x * ext)} ${r(p0y - u0y * ext)}`;
      }
      if (idx === cmds.length - 1) {
        return `L ${r(pnx + unx * ext)} ${r(pny + uny * ext)}`;
      }
      return `${c.cmd} ${c.nums.map(r).join(" ")}`;
    })
    .join(" ");

  // Bolsão de início: cobre de (p0 + inset*u0) para trás até (p0 - pocketDepth*u0)
  const sfX = p0x + inset * u0x;
  const sfY = p0y + inset * u0y;
  const sbX = p0x - pocketDepth * u0x;
  const sbY = p0y - pocketDepth * u0y;
  const startPocket = [
    pt(sfX + pocketHalfW * n0x, sfY + pocketHalfW * n0y),
    pt(sfX - pocketHalfW * n0x, sfY - pocketHalfW * n0y),
    pt(sbX - pocketHalfW * n0x, sbY - pocketHalfW * n0y),
    pt(sbX + pocketHalfW * n0x, sbY + pocketHalfW * n0y),
  ].join(" ");

  // Bolsão de fim: cobre de (pn - inset*un) para frente até (pn + pocketDepth*un)
  const efX = pnx - inset * unx;
  const efY = pny - inset * uny;
  const ebX = pnx + pocketDepth * unx;
  const ebY = pny + pocketDepth * uny;
  const endPocket = [
    pt(efX + pocketHalfW * nnx, efY + pocketHalfW * nny),
    pt(efX - pocketHalfW * nnx, efY - pocketHalfW * nny),
    pt(ebX - pocketHalfW * nnx, ebY - pocketHalfW * nny),
    pt(ebX + pocketHalfW * nnx, ebY + pocketHalfW * nny),
  ].join(" ");

  return { motionPath, startPocket, endPocket };
}

/**
 * Anima exatamente UMA seta por ciclo, percorrendo os segmentos em sequência
 * causal: cada seta surge de dentro da borda de saída, percorre o fio, entra
 * e desaparece na borda de chegada antes do próximo trecho iniciar.
 */
export function SequentialPathFlow({
  segments,
  defaultColor = "var(--accent)",
}: {
  segments: FlowSegment[];
  defaultColor?: string;
}) {
  const maskPrefix = `spf-${React.useId().replace(/:/g, "")}`;

  if (segments.length === 0) return null;

  const fmt = (n: number) => n.toFixed(4);
  const total = segments.reduce((sum, s) => sum + s.dur, 0);
  const prepared = segments.map((s) => prepareFlowSegment(s.path));

  if (segments.length === 1) {
    const seg = segments[0];
    const prep = prepared[0];
    const hasMask = Boolean(prep.startPocket && prep.endPocket);
    const maskId = `${maskPrefix}-0`;
    return (
      <g aria-hidden="true">
        {hasMask && (
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="-200"
              y="-200"
              width="2000"
              height="2000"
            >
              <rect
                x="-200"
                y="-200"
                width="2000"
                height="2000"
                fill="#ffffff"
              />
              <polygon points={prep.startPocket!} fill="#000000" />
              <polygon points={prep.endPocket!} fill="#000000" />
            </mask>
          </defs>
        )}
        <g mask={hasMask ? `url(#${maskId})` : undefined}>
          <polygon
            points="-3.8,-3.2 4.2,0 -3.8,3.2"
            fill={seg.color ?? defaultColor}
            opacity={0}
          >
            <animateMotion
              path={prep.motionPath}
              dur={`${total}s`}
              repeatCount="indefinite"
              rotate="auto"
              calcMode="linear"
              keyPoints="0;1"
              keyTimes="0;1"
            />
            <animate
              attributeName="opacity"
              dur={`${total}s`}
              repeatCount="indefinite"
              calcMode="linear"
              values="0;1;1;0"
              keyTimes="0;0.02;0.98;1"
            />
          </polygon>
        </g>
      </g>
    );
  }

  let acc = 0;
  return (
    <g aria-hidden="true">
      <defs>
        {prepared.map((prep, i) => {
          if (!prep.startPocket || !prep.endPocket) return null;
          return (
            <mask
              key={`${maskPrefix}-m-${i}`}
              id={`${maskPrefix}-${i}`}
              maskUnits="userSpaceOnUse"
              x="-200"
              y="-200"
              width="2000"
              height="2000"
            >
              <rect
                x="-200"
                y="-200"
                width="2000"
                height="2000"
                fill="#ffffff"
              />
              <polygon points={prep.startPocket} fill="#000000" />
              <polygon points={prep.endPocket} fill="#000000" />
            </mask>
          );
        })}
      </defs>
      {segments.map((seg, i) => {
        const prep = prepared[i];
        const hasMask = Boolean(prep.startPocket && prep.endPocket);
        const maskId = `${maskPrefix}-${i}`;
        const t0 = i === 0 ? 0 : acc / total;
        acc += seg.dur;
        const t1 = i === segments.length - 1 ? 1 : acc / total;
        const span = t1 - t0;

        // Micro-pausa e micro-rampa estritamente dentro dos bolsões mascarados
        const gap = Math.min(0.002, span * 0.01);
        const a0 = t0 + gap;
        const a1 = t1 - gap;
        const fade = Math.min(0.004, (a1 - a0) * 0.02);
        const color = seg.color ?? defaultColor;

        return (
          <g
            key={`${i}-${seg.path}`}
            mask={hasMask ? `url(#${maskId})` : undefined}
          >
            <polygon
              points="-3.8,-3.2 4.2,0 -3.8,3.2"
              fill={color}
              opacity={0}
            >
              <animateMotion
                path={prep.motionPath}
                dur={`${total}s`}
                repeatCount="indefinite"
                rotate="auto"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes={`0;${fmt(a0)};${fmt(a1)};1`}
              />
              <animate
                attributeName="opacity"
                dur={`${total}s`}
                repeatCount="indefinite"
                calcMode="linear"
                values="0;0;1;1;0;0"
                keyTimes={`0;${fmt(a0)};${fmt(a0 + fade)};${fmt(a1 - fade)};${fmt(a1)};1`}
              />
            </polygon>
          </g>
        );
      })}
    </g>
  );
}

/**
 * Seta direcional que percorre continuamente um caminho SVG (`path`),
 * girando automaticamente em dobras de 90° e arcos de pulo.
 */
export function PathFlowArrow({
  path,
  color = "var(--accent)",
  dur = "2.2s",
  count = 1,
}: {
  path: string;
  color?: string;
  dur?: string;
  count?: number;
}) {
  const durSec = Number.parseFloat(dur) || 2.2;
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <g aria-hidden="true">
      {items.map((i) => {
        const beginOffset =
          i === 0 ? "0s" : `-${((durSec / count) * i).toFixed(2)}s`;
        return (
          <polygon
            key={`${path}-${i}-${dur}-${count}`}
            points="-3.8,-3.2 4.2,0 -3.8,3.2"
            fill={color}
          >
            <animateMotion
              path={path}
              dur={dur}
              begin={beginOffset}
              repeatCount="indefinite"
              rotate="auto"
            />
          </polygon>
        );
      })}
    </g>
  );
}

export function BroadsheetColumns({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="broadsheet-columns">{children}</div>;
}

export function BroadsheetCol({ children }: { children: React.ReactNode }) {
  return <div className="broadsheet-col">{children}</div>;
}

export function BroadsheetSpan({
  strong = false,
  children,
}: {
  strong?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        strong ? "broadsheet-span broadsheet-span--strong" : "broadsheet-span"
      }
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-heading-num">{number}</span>
      <h2 className="section-heading-title">{title}</h2>
    </div>
  );
}

export function DropCapParagraph({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="drop-cap-paragraph">{children}</div>;
}

export function RuleBand({
  label = "REGRA",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="rule-band">
      <span className="rule-band-label">{label}</span>
      <div className="rule-band-text">{children}</div>
    </aside>
  );
}

export function FramedBox({
  label,
  variant = "note",
  children,
}: {
  label: string;
  variant?: "note" | "code";
  children: React.ReactNode;
}) {
  return (
    <aside
      className={
        variant === "code" ? "framed-box framed-box--code" : "framed-box"
      }
    >
      <span className="framed-box-label">{label}</span>
      <div className="framed-box-body">{children}</div>
    </aside>
  );
}

export interface ExerciseItem {
  question: React.ReactNode;
  answer: React.ReactNode;
}

export function ExerciseBox({
  label = "EXERCÍCIOS RÁPIDOS",
  items,
}: {
  label?: string;
  items: ExerciseItem[];
}) {
  const [openMap, setOpenMap] = React.useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setOpenMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <aside className="framed-box exercise-box">
      <span className="framed-box-label">{label}</span>
      <ol className="exercise-list">
        {items.map((item, idx) => {
          const isOpen = Boolean(openMap[idx]);
          return (
            <li key={idx} className="exercise-item">
              <div className="exercise-row">
                <div className="exercise-question">
                  <strong>{idx + 1}.</strong> {item.question}
                </div>
                <button
                  type="button"
                  className={
                    isOpen
                      ? "editorial-btn editorial-btn--active exercise-toggle-btn"
                      : "editorial-btn exercise-toggle-btn"
                  }
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? "Ocultar resposta" : "Mostrar resposta"}
                </button>
              </div>
              {isOpen && (
                <div className="exercise-answer">
                  <strong>Resposta:</strong> {item.answer}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

export function AcademicTable({
  headers,
  rows,
  caption,
  alignRightLast = false,
  centered = false,
}: {
  headers: string[];
  rows: React.ReactNode[][];
  caption?: string;
  alignRightLast?: boolean;
  centered?: boolean;
}) {
  const cls = [
    "academic-table",
    alignRightLast ? "academic-table--align-right" : "",
    centered ? "academic-table--centered" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="academic-table-wrap">
      <table className={cls}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{renderRichText(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx}>{renderMaybeRich(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <div className="academic-table-caption">{renderRichText(caption)}</div>
      )}
    </div>
  );
}

export interface TimelineStep {
  label: string;
  sublabel?: string;
  highlight?: boolean;
}

export function MilestoneTimeline({
  steps,
  caption,
}: {
  steps: TimelineStep[];
  caption?: string;
}) {
  const width = 680;
  const height = 84;
  const padX = 56;
  const axisY = 34;
  const count = steps.length;
  const span = count > 1 ? (width - padX * 2) / (count - 1) : 0;

  return (
    <figure className="diagram-figure">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={caption ?? "Linha do tempo de estudo"}
      >
        <line
          x1={padX}
          y1={axisY}
          x2={width - padX}
          y2={axisY}
          stroke="var(--ink)"
          strokeWidth="1.2"
        />
        {steps.map((step, i) => {
          const cx = padX + i * span;
          const isRed = Boolean(step.highlight);
          return (
            <g key={`${step.label}-${i}`}>
              <circle
                cx={cx}
                cy={axisY}
                r={isRed ? 6 : 4.8}
                fill={isRed ? "var(--accent)" : "var(--ink)"}
              />
              {isRed && (
                <circle
                  cx={cx}
                  cy={axisY}
                  r={9.5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1"
                />
              )}
              <text
                x={cx}
                y={axisY + 24}
                textAnchor="middle"
                fontFamily="Newsreader, Georgia, serif"
                fontSize="12.5"
                fontWeight={isRed ? 600 : 500}
                fill={isRed ? "var(--accent)" : "var(--ink)"}
              >
                {step.label}
              </text>
              {step.sublabel && (
                <text
                  x={cx}
                  y={axisY + 40}
                  textAnchor="middle"
                  fontFamily="Newsreader, Georgia, serif"
                  fontStyle="italic"
                  fontSize="11"
                  fill="var(--ink-muted)"
                >
                  {step.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

export interface ProcessNode {
  label: string;
  highlight?: boolean;
}

export function ProcessFlow({
  nodes,
  caption,
  returnLoop,
}: {
  nodes: ProcessNode[];
  caption?: string;
  returnLoop?: { from: number; to: number };
}) {
  const idPrefix = `pf-${React.useId().replace(/:/g, "")}`;
  const count = nodes.length;
  const boxW = count >= 5 ? 92 : count === 4 ? 102 : 112;
  const boxH = 38;
  const gap = count >= 5 ? 24 : 30;
  const padX = 16;
  const topY = 14;
  const width = padX * 2 + count * boxW + (count - 1) * gap;
  const height = returnLoop ? 92 : 66;

  const getCenterX = (idx: number) => padX + idx * (boxW + gap) + boxW / 2;

  const flowSegments: FlowSegment[] = [];
  for (let i = 0; i < count - 1; i++) {
    const x = padX + i * (boxW + gap);
    flowSegments.push({
      path: `M ${x + boxW} ${topY + boxH / 2} L ${x + boxW + gap} ${topY + boxH / 2}`,
      dur: 0.9,
      color: "var(--ink)",
    });
  }
  if (returnLoop) {
    flowSegments.push({
      path: `M ${getCenterX(returnLoop.from)} ${topY + boxH} L ${getCenterX(returnLoop.from)} ${topY + boxH + 20} L ${getCenterX(returnLoop.to)} ${topY + boxH + 20} L ${getCenterX(returnLoop.to)} ${topY + boxH}`,
      dur: 1.8,
      color: "var(--accent)",
    });
  }

  return (
    <figure className="diagram-figure">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={caption ?? "Diagrama de fluxo"}
      >
        <RedHatchDefs prefix={idPrefix} />

        {nodes.map((node, i) => {
          const x = padX + i * (boxW + gap);
          const isRed = Boolean(node.highlight);
          return (
            <g key={`${node.label}-${i}`}>
              <rect
                x={x}
                y={topY}
                width={boxW}
                height={boxH}
                fill={isRed ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                stroke={isRed ? "var(--accent)" : "var(--ink)"}
                strokeWidth={isRed ? "1.4" : "1.1"}
              />
              <text
                x={x + boxW / 2}
                y={topY + boxH / 2 + 4.5}
                textAnchor="middle"
                fontFamily="Newsreader, Georgia, serif"
                fontSize="12.5"
                fontStyle={isRed ? "italic" : "normal"}
                fontWeight={isRed ? 600 : 500}
                fill={isRed ? "var(--accent-deep)" : "var(--ink)"}
              >
                {node.label}
              </text>
              {i < count - 1 && (
                <line
                  x1={x + boxW}
                  y1={topY + boxH / 2}
                  x2={x + boxW + gap}
                  y2={topY + boxH / 2}
                  stroke="var(--ink)"
                  strokeWidth="1.2"
                />
              )}
            </g>
          );
        })}

        {returnLoop && (
          <path
            d={`M ${getCenterX(returnLoop.from)} ${topY + boxH} L ${getCenterX(returnLoop.from)} ${topY + boxH + 20} L ${getCenterX(returnLoop.to)} ${topY + boxH + 20} L ${getCenterX(returnLoop.to)} ${topY + boxH}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        )}

        <SequentialPathFlow segments={flowSegments} />
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

export function SourcesFooter({ items }: { items: React.ReactNode[] }) {
  return (
    <footer className="sources-block">
      <span className="sources-label">FONTES &amp; LEITURAS</span>
      <ol className="sources-list">
        {items.map((item, idx) => (
          <li key={idx}>{renderMaybeRich(item)}</li>
        ))}
      </ol>
    </footer>
  );
}

export interface EditorialPlateCallout {
  /** Coordenada X do ponto-alvo na prancha (viewBox 1600×900) */
  x: number;
  /** Coordenada Y do ponto-alvo na prancha (viewBox 1600×900) */
  y: number;
  /** Coordenada X da âncora do rótulo na margem aberta (0..1600) */
  labelX: number;
  /** Coordenada Y da linha de base do rótulo (0..900) */
  labelY: number;
  /** Rótulo principal curto (sentence case) */
  label: string;
  /** Subtítulo opcional curto */
  sublabel?: string;
  /** Alinhamento do texto em relação a labelX */
  align?: "left" | "right" | "center";
  /** Destacar ponto e linha-guia com var(--accent) */
  accent?: boolean;
}

export function EditorialPlate({
  src,
  figure,
  caption,
  alt,
  callouts,
  width = 1344,
  height = 756,
}: {
  src: string;
  title?: string;
  figure?: string;
  caption: string;
  alt?: string;
  callouts?: EditorialPlateCallout[];
  width?: number;
  height?: number;
}) {
  const imageUrl = `${import.meta.env.BASE_URL}images/${src}`;
  const normalizedFigure = figure?.replace(/^Prancha\b/i, "Figura");
  return (
    <figure className="editorial-plate">
      <div className="editorial-plate-frame">
        <div className="editorial-plate-stage">
          <img
            className="editorial-plate-img"
            src={imageUrl}
            alt={alt ?? caption}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
          {callouts && callouts.length > 0 && (
            <svg
              className="editorial-plate-overlay"
              viewBox="0 0 1600 900"
              aria-hidden="true"
            >
              {callouts.map((c, idx) => {
                const align = c.align ?? "left";
                const textAnchor =
                  align === "right"
                    ? "end"
                    : align === "center"
                      ? "middle"
                      : "start";
                const lineColor = c.accent
                  ? "var(--accent)"
                  : "var(--ink-muted)";
                const dotColor = c.accent ? "var(--accent)" : "var(--ink)";
                const targetLineY = c.labelY - 6;
                const points =
                  Math.abs(c.labelY - c.y) < 12 || Math.abs(c.labelX - c.x) < 12
                    ? `${c.x},${c.y} ${c.labelX},${targetLineY}`
                    : `${c.x},${c.y} ${c.x},${targetLineY} ${c.labelX},${targetLineY}`;

                return (
                  <g key={idx}>
                    <polyline
                      points={points}
                      fill="none"
                      stroke="var(--paper)"
                      strokeWidth="5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                    <polyline
                      points={points}
                      fill="none"
                      stroke={lineColor}
                      strokeWidth="2.2"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r="6.5"
                      fill="var(--paper)"
                      stroke="var(--paper)"
                      strokeWidth="2.5"
                    />
                    <circle cx={c.x} cy={c.y} r="4.5" fill={dotColor} />
                    <text
                      x={c.labelX}
                      y={c.labelY}
                      textAnchor={textAnchor}
                      fontFamily="var(--font-serif)"
                      fontSize="24"
                      fontWeight="600"
                      fill={c.accent ? "var(--accent)" : "var(--ink)"}
                      paintOrder="stroke"
                      stroke="var(--paper)"
                      strokeWidth="6"
                      strokeLinejoin="round"
                    >
                      {c.label}
                    </text>
                    {c.sublabel && (
                      <text
                        x={c.labelX}
                        y={c.labelY + 24}
                        textAnchor={textAnchor}
                        fontFamily="var(--font-mono)"
                        fontSize="16"
                        fill="var(--ink-muted)"
                        paintOrder="stroke"
                        stroke="var(--paper)"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      >
                        {c.sublabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>
      <figcaption className="editorial-plate-caption">
        {normalizedFigure && (
          <span className="editorial-plate-fig">{normalizedFigure}</span>
        )}
        <span className="editorial-plate-text">{renderRichText(caption)}</span>
      </figcaption>
    </figure>
  );
}

export interface ProofStep {
  note?: string;
  math: React.ReactNode;
}

export function ProofPlate({
  title,
  subtitle,
  steps,
  conclusion,
}: {
  title: string;
  subtitle?: string;
  steps: ProofStep[];
  conclusion?: React.ReactNode;
}) {
  return (
    <aside className="proof-plate">
      <div className="proof-plate-header">
        <span className="proof-plate-kicker">{renderRichText(title)}</span>
        {subtitle && (
          <p className="proof-plate-subtitle">{renderRichText(subtitle)}</p>
        )}
      </div>
      <ol className="proof-plate-steps">
        {steps.map((step, idx) => (
          <li key={idx} className="proof-plate-step">
            <span className="proof-plate-num">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div className="proof-plate-body">
              {step.note && (
                <div className="proof-plate-note">
                  {renderRichText(step.note)}
                </div>
              )}
              <div className="proof-plate-math">{step.math}</div>
            </div>
          </li>
        ))}
      </ol>
      {conclusion !== undefined && (
        <div className="proof-plate-conclusion">
          {renderMaybeRich(conclusion)}
        </div>
      )}
    </aside>
  );
}

export interface CalcRow {
  step?: string;
  expr: React.ReactNode;
  result?: React.ReactNode;
  highlight?: boolean;
}

export function WorkedCalculation({
  title,
  rows,
  summary,
}: {
  title: string;
  rows: CalcRow[];
  summary?: React.ReactNode;
}) {
  return (
    <aside className="worked-calc">
      <div className="worked-calc-kicker">{renderRichText(title)}</div>
      <div className="worked-calc-scroll">
        <table className="worked-calc-table">
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={
                  row.highlight
                    ? "worked-calc-row worked-calc-row--highlight"
                    : "worked-calc-row"
                }
              >
                <td className="worked-calc-step">
                  {renderMaybeRich(row.step ?? "")}
                </td>
                <td className="worked-calc-expr">{renderMaybeRich(row.expr)}</td>
                <td className="worked-calc-result">
                  {renderMaybeRich(row.result ?? "")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {summary !== undefined && (
        <div className="worked-calc-summary">{summary}</div>
      )}
    </aside>
  );
}
