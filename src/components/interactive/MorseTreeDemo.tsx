import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";
import {
  DiagramFigure,
  PAPER,
} from "../diagrams/diagramTheme";

type Pulse = "." | "-";

interface TreeNode {
  code: string;
  label: string;
  x: number;
  y: number;
  depth: number;
  parent?: string;
  unused?: boolean;
}

const NODE_SIZE: Record<number, { w: number; h: number; fontSize: number }> = {
  0: { w: 88, h: 34, fontSize: 10.5 },
  1: { w: 50, h: 38, fontSize: 17 },
  2: { w: 46, h: 36, fontSize: 16 },
  3: { w: 42, h: 34, fontSize: 15 },
  4: { w: 38, h: 34, fontSize: 14 },
};

const MORSE_MAP: Record<string, string> = {
  ".": "E",
  "-": "T",
  "..": "I",
  ".-": "A",
  "-.": "N",
  "--": "M",
  "...": "S",
  "..-": "U",
  ".-.": "R",
  ".--": "W",
  "-..": "D",
  "-.-": "K",
  "--.": "G",
  "---": "O",
  "....": "H",
  "...-": "V",
  "..-.": "F",
  ".-..": "L",
  ".--.": "P",
  ".---": "J",
  "-...": "B",
  "-..-": "X",
  "-.-.": "C",
  "-.--": "Y",
  "--..": "Z",
  "--.-": "Q",
};

const DEPTH4_CODES: { code: string; parent: string; unused?: boolean }[] = [
  { code: "....", parent: "..." },
  { code: "...-", parent: "..." },
  { code: "..-.", parent: "..-" },
  { code: "..--", parent: "..-", unused: true },
  { code: ".-..", parent: ".-." },
  { code: ".-.-", parent: ".-.", unused: true },
  { code: ".--.", parent: ".--" },
  { code: ".---", parent: ".--" },
  { code: "-...", parent: "-.." },
  { code: "-..-", parent: "-.." },
  { code: "-.-.", parent: "-.-" },
  { code: "-.--", parent: "-.-" },
  { code: "--..", parent: "--." },
  { code: "--.-", parent: "--." },
  { code: "---.", parent: "---", unused: true },
  { code: "----", parent: "---", unused: true },
];

const TREE_NODES: TreeNode[] = [
  { code: "", label: "INÍCIO", x: 460, y: 84, depth: 0 },

  { code: ".", label: "E", x: 260, y: 158, depth: 1, parent: "" },
  { code: "-", label: "T", x: 660, y: 158, depth: 1, parent: "" },

  { code: "..", label: "I", x: 160, y: 234, depth: 2, parent: "." },
  { code: ".-", label: "A", x: 360, y: 234, depth: 2, parent: "." },
  { code: "-.", label: "N", x: 560, y: 234, depth: 2, parent: "-" },
  { code: "--", label: "M", x: 760, y: 234, depth: 2, parent: "-" },

  { code: "...", label: "S", x: 110, y: 312, depth: 3, parent: ".." },
  { code: "..-", label: "U", x: 210, y: 312, depth: 3, parent: ".." },
  { code: ".-.", label: "R", x: 310, y: 312, depth: 3, parent: ".-" },
  { code: ".--", label: "W", x: 410, y: 312, depth: 3, parent: ".-" },
  { code: "-..", label: "D", x: 510, y: 312, depth: 3, parent: "-." },
  { code: "-.-", label: "K", x: 610, y: 312, depth: 3, parent: "-." },
  { code: "--.", label: "G", x: 710, y: 312, depth: 3, parent: "--" },
  { code: "---", label: "O", x: 810, y: 312, depth: 3, parent: "--" },

  ...DEPTH4_CODES.map((entry, idx) => ({
    code: entry.code,
    label: entry.unused ? "—" : MORSE_MAP[entry.code],
    x: 85 + idx * 50,
    y: 390,
    depth: 4,
    parent: entry.parent,
    unused: entry.unused,
  })),
];

const NODE_BY_CODE = new Map(TREE_NODES.map((n) => [n.code, n]));

function formatMorse(code: string): string {
  if (!code) return "(raiz)";
  return code
    .split("")
    .map((ch) => (ch === "." ? "·" : "—"))
    .join(" ");
}

function elbowPath(parent: TreeNode, child: TreeNode): string {
  const startY = parent.y + NODE_SIZE[parent.depth].h / 2;
  const endY = child.y - NODE_SIZE[child.depth].h / 2;
  const midY = Math.round((startY + endY) / 2);
  return `M ${parent.x} ${startY} L ${parent.x} ${midY} L ${child.x} ${midY} L ${child.x} ${endY}`;
}

export function MorseTreeDemo() {
  const idPrefix = `morse-${React.useId().replace(/:/g, "")}`;
  const [seq, setSeq] = useState<Pulse[]>([".", "-"]);

  const code = seq.join("");
  const decoded = code ? MORSE_MAP[code] ?? null : null;
  const depth = seq.length;
  const combosAtDepth = depth === 0 ? 1 : Math.pow(2, depth);

  const activeEdges: { from: TreeNode; to: TreeNode; pulse: Pulse }[] = [];
  for (let i = 0; i < code.length; i++) {
    const parentCode = code.slice(0, i);
    const childCode = code.slice(0, i + 1);
    const from = NODE_BY_CODE.get(parentCode);
    const to = NODE_BY_CODE.get(childCode);
    if (from && to) {
      activeEdges.push({ from, to, pulse: childCode[i] as Pulse });
    }
  }

  const activePathSet = new Set(
    activeEdges.map((e) => `${e.from.code}->${e.to.code}`)
  );

  const flowSegments: FlowSegment[] = activeEdges.map((edge) => ({
    path: elbowPath(edge.from, edge.to),
    dur: 0.85,
    color: "var(--accent)",
  }));

  const selectTreeNode = (nodeCode: string) => {
    setSeq(nodeCode ? (nodeCode.split("") as Pulse[]) : []);
  };

  return (
    <DiagramFigure
      viewBox="0 52 860 440"
      caption="Figura 1.4: Árvore binária completa do código Morse (4 níveis, 26 letras e 4 posições livres)."
    >
      <RedHatchDefs prefix={idPrefix} />
      <rect x="0" y="52" width="860" height="440" fill={PAPER} />

      {/* Coluna dedicada à esquerda com rótulos de profundidade */}
      {[
        { y: 158, text: "2¹ = 2" },
        { y: 234, text: "2² = 4" },
        { y: 312, text: "2³ = 8" },
        { y: 390, text: "2⁴ = 16" },
      ].map((row) => (
        <text
          key={row.text}
          x="14"
          y={row.y + 4}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="0.02em"
          fill="var(--ink-muted)"
        >
          {row.text}
        </text>
      ))}

      {/* Conexões ortogonais entre níveis */}
      {TREE_NODES.map((node) => {
        if (node.parent === undefined) return null;
        const parent = NODE_BY_CODE.get(node.parent);
        if (!parent) return null;
        const isActive = activePathSet.has(`${parent.code}->${node.code}`);
        const isDot = node.code.endsWith(".");
        const startY = parent.y + NODE_SIZE[parent.depth].h / 2;
        const endY = node.y - NODE_SIZE[node.depth].h / 2;
        const midY = Math.round((startY + endY) / 2);
        const labelX = (parent.x + node.x) / 2;

        return (
          <g key={`edge-${node.code}`}>
            <path
              d={elbowPath(parent, node)}
              fill="none"
              stroke={isActive ? "var(--accent)" : "var(--rule)"}
              strokeWidth={isActive ? "2.1" : "1.1"}
              strokeDasharray={node.unused && !isActive ? "2 2" : undefined}
            />
            <rect
              x={labelX - (node.depth === 4 ? 6 : 7.5)}
              y={midY - (node.depth === 4 ? 6 : 7)}
              width={node.depth === 4 ? 12 : 15}
              height={node.depth === 4 ? 11 : 13}
              fill="var(--paper)"
            />
            <text
              x={labelX}
              y={midY + (node.depth === 4 ? 3.2 : 3.8)}
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize={node.depth === 4 ? 10.5 : 11.5}
              fontWeight={isActive ? "600" : "400"}
              fill={isActive ? "var(--accent)" : "var(--ink-muted)"}
            >
              {isDot ? "·" : "—"}
            </text>
          </g>
        );
      })}

      {/* Seta sequencial percorrendo o caminho ativo */}
      {flowSegments.length > 0 && (
        <SequentialPathFlow key={`morse-${code}`} segments={flowSegments} />
      )}

      {/* Todos os 31 nós da árvore (raiz + 2 + 4 + 8 + 16) */}
      {TREE_NODES.map((node) => {
        const { w, h, fontSize } = NODE_SIZE[node.depth];
        const isRoot = node.depth === 0;
        const isSelected = node.code === code;
        const isOnPath =
          node.code === "" ? true : code.startsWith(node.code);

        if (isRoot) {
          return (
            <g
              key="root"
              onClick={() => selectTreeNode("")}
              style={{ cursor: "pointer", outline: "none" }}
              role="button"
              tabIndex={0}
              aria-pressed={code === ""}
              aria-label="Reiniciar na raiz"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectTreeNode("");
                }
              }}
            >
              <rect
                x={node.x - w / 2}
                y={node.y - h / 2}
                width={w}
                height={h}
                fill={code === "" ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                stroke={isOnPath ? "var(--accent)" : "var(--ink)"}
                strokeWidth={isOnPath ? "1.6" : "1.2"}
              />
              <rect
                x={node.x - w / 2 + 5}
                y={node.y - h / 2 + 5}
                width={w - 10}
                height={h - 10}
                fill="var(--paper)"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize={fontSize}
                fontWeight="500"
                letterSpacing="0.08em"
                fill={isOnPath ? "var(--accent-deep)" : "var(--ink)"}
              >
                INÍCIO
              </text>
            </g>
          );
        }

        const isUnused = Boolean(node.unused);

        return (
          <g
            key={node.code}
            onClick={() => selectTreeNode(node.code)}
            style={{ cursor: "pointer", outline: "none" }}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={
              isUnused
                ? `Posição livre ${formatMorse(node.code)}`
                : `Selecionar letra ${node.label} (${formatMorse(node.code)})`
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selectTreeNode(node.code);
              }
            }}
          >
            <rect
              x={node.x - w / 2}
              y={node.y - h / 2}
              width={w}
              height={h}
              fill={
                isSelected
                  ? isUnused
                    ? `url(#${idPrefix}-red-hatch)`
                    : "var(--accent)"
                  : isOnPath
                    ? `url(#${idPrefix}-red-hatch)`
                    : "var(--paper)"
              }
              stroke={
                isOnPath
                  ? "var(--accent)"
                  : isUnused
                    ? "var(--ink-muted)"
                    : "var(--ink)"
              }
              strokeWidth={isSelected ? "1.9" : isOnPath ? "1.5" : "1.15"}
              strokeDasharray={isUnused && !isSelected ? "3 2" : undefined}
            />
            {isOnPath && !(isSelected && !isUnused) && (
              <rect
                x={node.x - w / 2 + 4}
                y={node.y - h / 2 + 4}
                width={w - 8}
                height={h - 8}
                fill="var(--paper)"
              />
            )}
            <text
              x={node.x}
              y={node.y + 5.5}
              textAnchor="middle"
              fontFamily="Newsreader, Georgia, serif"
              fontSize={fontSize}
              fontWeight={isUnused ? 400 : 600}
              fill={
                isSelected && !isUnused
                  ? "var(--paper)"
                  : isOnPath
                    ? "var(--accent-deep)"
                    : isUnused
                      ? "var(--ink-muted)"
                      : "var(--ink)"
              }
            >
              {node.label}
            </text>
          </g>
        );
      })}

      {/* Leitura inline discreta no rodapé do SVG (sem botões HTML) */}
      <line x1="20" y1="436" x2="840" y2="436" stroke="var(--rule)" strokeWidth="0.9" />
      <text
        x="24"
        y="466"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="12"
        fontWeight="600"
        fill="var(--accent-deep)"
      >
        {formatMorse(code)}
      </text>
      <text
        x="430"
        y="466"
        textAnchor="middle"
        fontFamily="Newsreader, Georgia, serif"
        fontSize="13"
        fontStyle="italic"
        fill="var(--ink-muted)"
      >
        {depth === 0
          ? "raiz · 2 + 4 + 8 + 16 = 30 posições (26 letras e 4 livres)"
          : `${depth} ${depth === 1 ? "pulso" : "pulsos"} · 2${depth === 1 ? "¹" : depth === 2 ? "²" : depth === 3 ? "³" : "⁴"} = ${combosAtDepth} combinações neste nível`}
      </text>
      <text
        x="836"
        y="466"
        textAnchor="end"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="12.5"
        fontWeight="600"
        fill={decoded ? "var(--accent)" : "var(--ink-muted)"}
      >
        {depth === 0 ? "LETRA: —" : decoded ? `LETRA: ${decoded}` : "POSIÇÃO LIVRE"}
      </text>
    </DiagramFigure>
  );
}
