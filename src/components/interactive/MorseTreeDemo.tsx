import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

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
  0: { w: 80, h: 30, fontSize: 9.5 },
  1: { w: 44, h: 34, fontSize: 15 },
  2: { w: 42, h: 34, fontSize: 14.5 },
  3: { w: 38, h: 32, fontSize: 13.5 },
  4: { w: 34, h: 30, fontSize: 12.5 },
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
  { code: "", label: "INÍCIO", x: 460, y: 30, depth: 0 },

  { code: ".", label: "E", x: 260, y: 96, depth: 1, parent: "" },
  { code: "-", label: "T", x: 660, y: 96, depth: 1, parent: "" },

  { code: "..", label: "I", x: 160, y: 166, depth: 2, parent: "." },
  { code: ".-", label: "A", x: 360, y: 166, depth: 2, parent: "." },
  { code: "-.", label: "N", x: 560, y: 166, depth: 2, parent: "-" },
  { code: "--", label: "M", x: 760, y: 166, depth: 2, parent: "-" },

  { code: "...", label: "S", x: 110, y: 238, depth: 3, parent: ".." },
  { code: "..-", label: "U", x: 210, y: 238, depth: 3, parent: ".." },
  { code: ".-.", label: "R", x: 310, y: 238, depth: 3, parent: ".-" },
  { code: ".--", label: "W", x: 410, y: 238, depth: 3, parent: ".-" },
  { code: "-..", label: "D", x: 510, y: 238, depth: 3, parent: "-." },
  { code: "-.-", label: "K", x: 610, y: 238, depth: 3, parent: "-." },
  { code: "--.", label: "G", x: 710, y: 238, depth: 3, parent: "--" },
  { code: "---", label: "O", x: 810, y: 238, depth: 3, parent: "--" },

  ...DEPTH4_CODES.map((entry, idx) => ({
    code: entry.code,
    label: entry.unused ? "—" : MORSE_MAP[entry.code],
    x: 85 + idx * 50,
    y: 310,
    depth: 4,
    parent: entry.parent,
    unused: entry.unused,
  })),
];

const NODE_BY_CODE = new Map(TREE_NODES.map((n) => [n.code, n]));

function formatMorse(code: string): string {
  if (!code) return "(vazio)";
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

  const appendPulse = (p: Pulse) => {
    setSeq((prev) => (prev.length >= 4 ? prev : [...prev, p]));
  };

  const popPulse = () => {
    setSeq((prev) => prev.slice(0, -1));
  };

  const selectTreeNode = (nodeCode: string) => {
    setSeq(nodeCode ? (nodeCode.split("") as Pulse[]) : []);
  };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 1.1 · ÁRVORE BINÁRIA COMPLETA (4 NÍVEIS)
          </div>
          <h3 className="interactive-lab-title">
            Decodificador de Código Morse (ponto e traço)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique em qualquer uma das 26 letras ou envie pulsos abaixo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 860 416"
          role="img"
          aria-label="Árvore binária completa do código Morse com os 4 níveis, todas as 26 letras e as 4 posições livres de 4 pulsos"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Coluna dedicada à esquerda com rótulos de profundidade */}
          {[
            { y: 96, text: "2¹ = 2" },
            { y: 166, text: "2² = 4" },
            { y: 238, text: "2³ = 8" },
            { y: 310, text: "2⁴ = 16" },
          ].map((row) => (
            <text
              key={row.text}
              x="16"
              y={row.y + 3.5}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.8"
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
                  strokeWidth={isActive ? "1.9" : "1"}
                  strokeDasharray={node.unused && !isActive ? "2 2" : undefined}
                />
                <rect
                  x={labelX - (node.depth === 4 ? 5.5 : 7)}
                  y={midY - (node.depth === 4 ? 5.5 : 6.5)}
                  width={node.depth === 4 ? 11 : 14}
                  height={node.depth === 4 ? 10 : 12}
                  fill="var(--paper)"
                />
                <text
                  x={labelX}
                  y={midY + (node.depth === 4 ? 3 : 3.5)}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize={node.depth === 4 ? 9.5 : 10.5}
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
                  style={{ cursor: "pointer" }}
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
                    strokeWidth={isOnPath ? "1.5" : "1.15"}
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
                    y={node.y + 3.5}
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
                style={{ cursor: "pointer" }}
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
                  strokeWidth={isSelected ? "1.8" : isOnPath ? "1.4" : "1.05"}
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
                  y={node.y + 4.5}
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

          {/* Legenda discreta dos 4 espaços livres */}
          <text
            x="460"
            y="344"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="10.2"
            fill="var(--ink-muted)"
          >
            2 + 4 + 8 + 16 = 30 posições: 26 letras e 4 espaços livres tracejados (—)
          </text>

          {/* Faixa de saída inferior */}
          <rect
            x="16"
            y="362"
            width="828"
            height="34"
            fill={decoded ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={decoded ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth="1.2"
          />
          <rect x="22" y="367" width="816" height="24" fill="var(--paper)" />
          <text
            x="32"
            y="383"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fill="var(--ink-muted)"
          >
            SEQUÊNCIA:
          </text>
          <text
            x="108"
            y="383"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="12"
            fontWeight="500"
            fill="var(--accent-deep)"
          >
            {formatMorse(code)}
          </text>

          <text
            x="456"
            y="383"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fontStyle="italic"
            fill="var(--ink-muted)"
          >
            {depth === 0
              ? "Escolha · (ponto) ou — (traço) para descer na árvore."
              : `${depth} de 4 pulsos · ${combosAtDepth} combinações possíveis neste nível.`}
          </text>

          <text
            x="828"
            y="383"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11.5"
            fontWeight="500"
            fill={decoded ? "var(--accent)" : "var(--ink-muted)"}
          >
            {depth === 0
              ? "LETRA: —"
              : decoded
                ? `LETRA: ${decoded}`
                : "SEM LETRA"}
          </text>
        </svg>

        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn editorial-btn--active"
            onClick={() => appendPulse(".")}
            disabled={seq.length >= 4}
          >
            · Ponto (curto)
          </button>
          <button
            type="button"
            className="editorial-btn editorial-btn--active"
            onClick={() => appendPulse("-")}
            disabled={seq.length >= 4}
          >
            — Traço (longo)
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={popPulse}
            disabled={seq.length === 0}
          >
            ← Apagar
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => setSeq([])}
            disabled={seq.length === 0}
          >
            Limpar
          </button>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">
            {depth === 0 ? "RAIZ" : `${depth} PULSO${depth > 1 ? "S" : ""}`}
          </span>
          {depth === 0 ? (
            <>
              Nenhuma escolha feita ainda. Cada novo pulso divide o caminho ao
              meio: ponto (<code>·</code>) vai à esquerda e traço (
              <code>—</code>) vai à direita.
            </>
          ) : decoded ? (
            <>
              A sequência <code>{formatMorse(code)}</code> decodifica para{" "}
              <strong>{decoded}</strong>. Neste nível de{" "}
              <strong>{depth}</strong> pulso{depth > 1 ? "s" : ""} existem{" "}
              <code>
                2<sup>{depth}</sup> = {combosAtDepth}
              </code>{" "}
              combinações possíveis; letras mais frequentes no inglês (como{" "}
              <code>E</code> e <code>T</code>) ficam mais perto do topo para
              transmitir mais rápido.
            </>
          ) : (
            <>
              A sequência <code>{formatMorse(code)}</code> é uma das 4 posições
              livres de 4 pulsos no alfabeto Morse padrão (tracejadas na
              árvore). Escolha outra letra ou apague um pulso.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
