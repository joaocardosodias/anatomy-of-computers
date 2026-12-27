import React from "react";

/**
 * Renderiza notação matemática com subscritos tipográficos.
 * Tokens como C_in, A_0, P_linha e V_OH viram C<sub>in</sub>, A<sub>0</sub>,
 * P<sub>linha</sub> e V<sub>OH</sub>. Identificadores literais de código C
 * (int32_t, time_t, INT_MIN etc.) são preservados intactos.
 */

const PROTECTED_RE = /\b(?:u?int(?:8|16|32|64)_t|time_t|INT_MIN|INT_MAX)\b/g;
const TOKEN_RE = /\b[A-Za-zΔ][A-Za-z0-9]*_[A-Za-z0-9]+\b/g;

interface Segment {
  text: string;
  sub: boolean;
}

function parseSegments(input: string): Segment[] {
  const protectedRanges: Array<[number, number]> = [];
  let match: RegExpExecArray | null;
  PROTECTED_RE.lastIndex = 0;
  while ((match = PROTECTED_RE.exec(input))) {
    protectedRanges.push([match.index, match.index + match[0].length]);
  }
  const isProtected = (index: number) =>
    protectedRanges.some(([start, end]) => index >= start && index < end);

  const segments: Segment[] = [];
  let cursor = 0;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(input))) {
    if (isProtected(match.index)) continue;
    const token = match[0];
    const underscore = token.indexOf("_");
    if (underscore <= 0) continue;
    if (match.index > cursor) {
      segments.push({ text: input.slice(cursor, match.index), sub: false });
    }
    segments.push({ text: token.slice(0, underscore), sub: false });
    segments.push({ text: token.slice(underscore + 1), sub: true });
    cursor = match.index + token.length;
  }
  if (cursor < input.length) {
    segments.push({ text: input.slice(cursor), sub: false });
  }
  return segments;
}

export function renderRichText(text: string): React.ReactNode {
  const segments = parseSegments(text);
  if (!segments.some((segment) => segment.sub)) return text;
  return segments.map((segment, index) =>
    segment.sub ? (
      <sub key={index}>{segment.text}</sub>
    ) : (
      <React.Fragment key={index}>{segment.text}</React.Fragment>
    )
  );
}

/**
 * Versão para elementos SVG <text>. Usa <tspan> com deslocamento vertical
 * (dy) e tamanho menor, retornando à linha de base depois de cada subscrito.
 */
export function renderSvgText(
  text: string,
  subOffset = 2.4
): React.ReactNode {
  const segments = parseSegments(text);
  if (!segments.some((segment) => segment.sub)) return text;
  let currentOffset = 0;
  return segments.map((segment, index) => {
    const targetOffset = segment.sub ? subOffset : 0;
    const dy = targetOffset - currentOffset;
    currentOffset = targetOffset;
    return (
      <tspan
        key={index}
        dy={dy}
        fontSize={segment.sub ? "0.72em" : undefined}
      >
        {segment.text}
      </tspan>
    );
  });
}

/** Renderiza strings com subscritos, mantendo nós React já existentes. */
export function renderMaybeRich(node: React.ReactNode): React.ReactNode {
  return typeof node === "string" ? renderRichText(node) : node;
}

function transformChildren(children: React.ReactNode): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (typeof child === "string") return renderRichText(child);
    if (typeof child === "number") return renderRichText(String(child));
    return child;
  });
}

/** Componente `code` usado pelo MDXProvider: aplica subscritos automáticos. */
export function Code({
  children,
  ...props
}: React.ComponentPropsWithoutRef<"code">) {
  return <code {...props}>{transformChildren(children)}</code>;
}
