import React from "react";
import { renderRichText, renderSvgText } from "../RichText";

/**
 * Tokens visuais compartilhados do Design System para diagramas SVG
 * e laboratórios interativos (alinhados com src/styles/editorial.css).
 */
export const PAPER = "var(--paper)";
export const PAPER_SUBTLE = "var(--paper-subtle)";
export const INK = "var(--ink)";
export const INK_SECONDARY = "var(--ink-secondary)";
export const MUTED = "var(--ink-muted)";
export const RULE = "var(--rule)";
export const RULE_STRONG = "var(--rule-strong)";
export const COBALT = "var(--accent)";
export const COBALT_DARK = "var(--accent-deep)";
export const COBALT_WASH = "var(--accent-wash)";

export const ACCENT = COBALT;
export const ACCENT_DEEP = COBALT_DARK;
export const ACCENT_WASH = COBALT_WASH;

export const SERIF = "Newsreader, Georgia, serif";
export const MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

export const VIEWBOX_W = 680;
export const STROKE_FRAME = 1;
export const STROKE_WIRE = 1.25;
export const STROKE_WIRE_ACTIVE = 2.2;
export const STROKE_BUS = 1.6;
export const STROKE_GATE = 1.3;
export const STROKE_GATE_ACTIVE = 1.85;
export const BUBBLE_R = 3.2;
export const JUNCTION_R = 2.6;
export const ARROW_SIZE = 4;

export interface DiagramProps {
  caption?: string;
}

export function useSvgPrefix(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

export function ArrowHead({
  x,
  y,
  dir = "right",
  color = INK,
  size = ARROW_SIZE,
}: {
  x: number;
  y: number;
  dir?: "right" | "left" | "up" | "down";
  color?: string;
  size?: number;
}) {
  const pts =
    dir === "right"
      ? `${x},${y} ${x - size * 1.4},${y - size} ${x - size * 1.4},${y + size}`
      : dir === "left"
      ? `${x},${y} ${x + size * 1.4},${y - size} ${x + size * 1.4},${y + size}`
      : dir === "down"
      ? `${x},${y} ${x - size},${y - size * 1.4} ${x + size},${y - size * 1.4}`
      : `${x},${y} ${x - size},${y + size * 1.4} ${x + size},${y + size * 1.4}`;
  return <polygon points={pts} fill={color} />;
}

/**
 * Cabeçalho editorial: renderiza apenas alertas dinâmicos (sem título estático no topo;
 * a identificação da figura fica somente na legenda "Figura X.Y" abaixo do diagrama).
 */
export function OpenHeader({
  x = 28,
  y = 30,
  width = 624,
  alert,
  alertColor = COBALT_DARK,
}: {
  x?: number;
  y?: number;
  width?: number;
  title?: string;
  alert?: string;
  alertColor?: string;
}) {
  if (!alert) return null;
  return (
    <text
      x={x + width}
      y={y}
      textAnchor="end"
      fontFamily={MONO}
      fontSize="10.2"
      fontWeight="600"
      fill={alertColor}
    >
      {renderSvgText(alert)}
    </text>
  );
}

/**
 * Painel editorial padronizado com cabeçalho tipográfico e linha divisória.
 */
export function DiagramFrame({
  x = 16,
  y = 16,
  width = 648,
  height,
  title,
  subtitle,
  subtitleColor = COBALT_DARK,
  fill = PAPER,
}: {
  x?: number;
  y?: number;
  width?: number;
  height: number;
  title: string;
  subtitle?: string;
  subtitleColor?: string;
  fill?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        stroke={RULE_STRONG}
        strokeWidth={STROKE_FRAME}
      />
      <line
        x1={x}
        y1={y + 30}
        x2={x + width}
        y2={y + 30}
        stroke={RULE}
        strokeWidth={0.9}
      />
      <text
        x={x + 12}
        y={y + 19}
        fontFamily={MONO}
        fontSize="9.2"
        fontWeight="700"
        fill={INK}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + width - 12}
          y={y + 19}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="8"
          fontWeight="700"
          fill={subtitleColor}
        >
          {renderSvgText(subtitle)}
        </text>
      )}
    </g>
  );
}

/**
 * Invólucro padrão de figura SVG do livro (fundo PAPER, largura fluida e legenda formatada).
 */
export function DiagramFigure({
  viewBox,
  caption,
  neutralCaption = false,
  ariaLabel,
  children,
}: {
  viewBox: string;
  caption?: string;
  neutralCaption?: boolean;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const label = ariaLabel ?? caption?.replace(/_/g, " ");
  return (
    <figure className="diagram-figure">
      <svg
        viewBox={viewBox}
        className="diagram-svg"
        role="img"
        aria-label={label}
      >
        {children}
      </svg>
      {caption && (
        <figcaption
          className={
            neutralCaption
              ? "diagram-caption diagram-caption--neutral"
              : "diagram-caption"
          }
        >
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}
