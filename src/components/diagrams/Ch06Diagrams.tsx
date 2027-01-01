import React, { useState } from "react";
import { renderRichText, renderSvgText } from "../RichText";
import {
  ArrowHead,
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  DiagramProps,
  INK,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
  SERIF,
} from "./diagramTheme";
import { AndGate, Junction, MuxGate, NotGate, OrGate, Wire, XorGate } from "./LogicGates";
import { AluArchitectureInteractive } from "../interactive/Ch06CombinationalLabs";

function BitInputBall({
  x,
  y,
  label,
  value,
  onToggle,
  ariaLabel,
  labelX = x,
  labelY = y - 24,
  labelAnchor = "middle",
  r = 10,
}: {
  x: number;
  y: number;
  label: string;
  value: 0 | 1;
  onToggle: () => void;
  ariaLabel: string;
  labelX?: number;
  labelY?: number;
  labelAnchor?: "start" | "middle" | "end";
  r?: number;
}) {
  const active = value === 1;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label={ariaLabel}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      style={{ cursor: "pointer", outline: "none" }}
    >
      <text
        x={labelX}
        y={labelY}
        textAnchor={labelAnchor}
        fontFamily={MONO}
        fontSize="9.5"
        fontWeight="700"
        fill={active ? COBALT_DARK : INK}
      >
        {renderSvgText(label)}
      </text>
      <circle
        cx={x}
        cy={y}
        r={r + 3.2}
        fill="none"
        stroke={active ? COBALT : RULE_STRONG}
        strokeDasharray="2.5 2"
        strokeWidth="1"
        opacity="0.75"
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : INK}
        strokeWidth="1.6"
      />
      <text
        x={x}
        y={y + 3.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={r >= 10 ? "9.5" : "8.8"}
        fontWeight="700"
        fill={active ? PAPER : INK}
        style={{ pointerEvents: "none" }}
      >
        {value}
      </text>
    </g>
  );
}

/** Chave horizontal tipográfica estilo livro clássico (dir="up" aponta para cima; dir="down" aponta para baixo). */
function CurlyBrace({
  x1,
  x2,
  y,
  dir = "up",
  height = 10,
  color = INK,
}: {
  x1: number;
  x2: number;
  y: number;
  dir?: "up" | "down";
  height?: number;
  color?: string;
}) {
  const mid = (x1 + x2) / 2;
  const s = dir === "up" ? -1 : 1;
  const r = Math.min(height * 0.72, (x2 - x1) / 8);
  const yEnd = y + s * height;
  const d = [
    `M ${x1} ${y}`,
    `Q ${x1} ${y + s * r} ${x1 + r} ${y + s * r}`,
    `L ${mid - r} ${y + s * r}`,
    `Q ${mid} ${y + s * r} ${mid} ${yEnd}`,
    `Q ${mid} ${y + s * r} ${mid + r} ${y + s * r}`,
    `L ${x2 - r} ${y + s * r}`,
    `Q ${x2} ${y + s * r} ${x2} ${y}`,
  ].join(" ");
  return <path d={d} fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />;
}

/**
 * 6.1: Adição binária no papel (regras de 1 coluna + exemplo armado 0110 + 0111 = 1101).
 */
export function BinaryAdditionPaperDiagram({
  caption = "Figura 6.1: Soma binária armada (0110₂ + 0111₂ = 1101₂), com carry a partir da coluna 1.",
}: DiagramProps) {
  const rules = [
    { expr: "0 + 0", bin: "00₂", note: "fica 0, vai 0", hi: false },
    { expr: "0 + 1", bin: "01₂", note: "fica 1, vai 0", hi: false },
    { expr: "1 + 0", bin: "01₂", note: "fica 1, vai 0", hi: false },
    { expr: "1 + 1", bin: "10₂", note: "fica 0, vai 1", hi: true },
    { expr: "1 + 1 + 1", bin: "11₂", note: "fica 1, vai 1", hi: true },
  ];

  const cols = [
    { cx: 382, label: "Col. 3", weight: "8", carry: "1", carryHi: true, a: "0", b: "0", s: "1" },
    { cx: 454, label: "Col. 2", weight: "4", carry: "1", carryHi: true, a: "1", b: "1", s: "1" },
    { cx: 526, label: "Col. 1", weight: "2", carry: "0", carryHi: false, a: "1", b: "1", s: "0" },
    { cx: 598, label: "Col. 0", weight: "1", carry: "·", carryHi: false, a: "0", b: "1", s: "1" },
  ];

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 680 266"
        className="diagram-svg"
        role="img"
        aria-label={
          caption
            ? caption.replace(/_/g, " ")
            : "Soma binária armada: 0110₂ + 0111₂ = 1101₂, com carry a partir da coluna 1."
        }
      >
        <rect x="0" y="0" width="680" height="266" fill={PAPER} />

        {/* Divisor vertical discreto */}
        <line x1="252" y1="20" x2="252" y2="246" stroke={RULE} strokeWidth="1" />

        {/* Coluna esquerda: Regras de 1 coluna (aberta + destaque COBALT_WASH nos vai-uns) */}
        <text x="26" y="34" fontFamily={SERIF} fontSize="12.5" fontStyle="italic" fill={INK}>
          Regras de uma coluna
        </text>
        <line x1="26" y1="43" x2="226" y2="43" stroke={RULE} strokeWidth="0.9" />

        {rules.map((r, i) => {
          const ry = 74 + i * 36;
          return (
            <g key={r.expr}>
              {r.hi && (
                <rect x="20" y={ry - 17} width="212" height="25" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.85" />
              )}
              <text x="28" y={ry} fontFamily={MONO} fontSize="9.8" fontWeight={r.hi ? "700" : "500"} fill={r.hi ? COBALT_DARK : INK}>
                {r.expr}
              </text>
              <text x="103" y={ry} fontFamily={MONO} fontSize="9.5" fontWeight={r.hi ? "700" : "500"} fill={r.hi ? COBALT_DARK : MUTED}>
                {`= ${r.bin}`}
              </text>
              <text x="224" y={ry} textAnchor="end" fontFamily={SERIF} fontSize="11" fontStyle="italic" fill={r.hi ? COBALT_DARK : MUTED}>
                {r.note}
              </text>
            </g>
          );
        })}

        {/* Coluna direita: Exemplo armado 0110 + 0111 = 1101 */}
        <text x="280" y="34" fontFamily={SERIF} fontSize="12.5" fontStyle="italic" fill={INK}>
          Exemplo armado: 0110₂ + 0111₂ (6 + 7 = 13)
        </text>
        <line x1="280" y1="43" x2="646" y2="43" stroke={RULE} strokeWidth="0.9" />

        {/* Rótulos das linhas */}
        <text x="282" y="96" fontFamily={SERIF} fontSize="11" fontStyle="italic" fill={COBALT_DARK}>
          vai-um
        </text>
        <text x="282" y="132" fontFamily={MONO} fontSize="9.5" fill={INK}>
          A = 6
        </text>
        <text x="282" y="160" fontFamily={MONO} fontSize="9.5" fill={INK}>
          B = 7
        </text>
        <text x="342" y="160" fontFamily={MONO} fontSize="13.5" fill={MUTED}>
          +
        </text>
        <text x="282" y="192" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={COBALT_DARK}>
          S = 13
        </text>

        {/* Colunas alinhadas */}
        {cols.map((c) => (
          <g key={c.label}>
            <text x={c.cx} y="63" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={MUTED}>
              {c.label}
            </text>
            <text x={c.cx} y="74" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
              {`(${c.weight})`}
            </text>
            {c.carryHi && (
              <rect x={c.cx - 12} y="82" width="24" height="21" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.85" />
            )}
            <text x={c.cx} y="97" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={c.carryHi ? COBALT_DARK : MUTED}>
              {c.carry}
            </text>
            <text x={c.cx} y="133" textAnchor="middle" fontFamily={MONO} fontSize="14.5" fontWeight="600" fill={INK}>
              {c.a}
            </text>
            <text x={c.cx} y="161" textAnchor="middle" fontFamily={MONO} fontSize="14.5" fontWeight="600" fill={INK}>
              {c.b}
            </text>
            <text x={c.cx} y="194" textAnchor="middle" fontFamily={MONO} fontSize="15" fontWeight="700" fill={COBALT_DARK}>
              {c.s}
            </text>
          </g>
        ))}

        {/* Traço horizontal da soma */}
        <line x1="336" y1="171" x2="630" y2="171" stroke={INK} strokeWidth="1.35" />

        {/* Setas finas de vai-um: Col. 1 -> Col. 2 e Col. 2 -> Col. 3 */}
        <path d="M 512 146 L 492 146 L 492 93 L 468 93" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" />
        <ArrowHead x={466} y={93} dir="left" color={COBALT_DARK} size={3.2} />
        <path d="M 440 146 L 420 146 L 420 93 L 396 93" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" />
        <ArrowHead x={394} y={93} dir="left" color={COBALT_DARK} size={3.2} />

        {/* Chaves inferiores: estilo Petzold com destaque semântico */}
        <CurlyBrace x1={356} x2={552} y={206} dir="down" height={11} color={COBALT_DARK} />
        <text x="454" y="233" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("3 bits (A + B + C_in)")}
        </text>
        <text x="454" y="248" textAnchor="middle" fontFamily={SERIF} fontSize="10.8" fontStyle="italic" fill={COBALT_DARK}>
          Full-Adder
        </text>

        <CurlyBrace x1={572} x2={624} y={206} dir="down" height={11} color={INK} />
        <text x="598" y="233" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          2 bits
        </text>
        <text x="598" y="248" textAnchor="middle" fontFamily={SERIF} fontSize="10.8" fontStyle="italic" fill={MUTED}>
          Half-Adder
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.2: Circuito interno do half-adder (XOR + AND).
 */
export function HalfAdderDiagram({
  caption = "Figura 6.2: Half-adder com XOR para a soma S e AND para o carry C_out.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const sum = (a ^ b) as 0 | 1;
  const carry = (a & b) as 0 | 1;
  const toggleA = () => setA((v) => (v === 1 ? 0 : 1));
  const toggleB = () => setB((v) => (v === 1 ? 0 : 1));

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 212" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="212" fill={PAPER} />

        {/* Esquemático aberto centralizado */}
        <g transform="translate(115, 0)">
          {/* Bolas de entrada A e B */}
          {[
            { label: "A", y: 42, value: a, toggle: toggleA, aria: `Alternar A (atual ${a})` },
            { label: "B", y: 82, value: b, toggle: toggleB, aria: `Alternar B (atual ${b})` },
          ].map((pin) => {
            const active = pin.value === 1;
            return (
              <g
                key={pin.label}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={pin.aria}
                onClick={pin.toggle}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pin.toggle();
                  }
                }}
                style={{ cursor: "pointer", outline: "none" }}
              >
                <text
                  x="20"
                  y={pin.y + 3.5}
                  textAnchor="end"
                  fontFamily={MONO}
                  fontSize="11.5"
                  fontWeight="700"
                  fill={active ? COBALT_DARK : INK}
                >
                  {pin.label}
                </text>
                <circle
                  cx="44"
                  cy={pin.y}
                  r="13.2"
                  fill="none"
                  stroke={active ? COBALT : RULE_STRONG}
                  strokeDasharray="2.5 2"
                  strokeWidth="1"
                  opacity="0.75"
                />
                <circle
                  cx="44"
                  cy={pin.y}
                  r="10"
                  fill={active ? COBALT : PAPER}
                  stroke={active ? COBALT_DARK : INK}
                  strokeWidth="1.6"
                />
                <text
                  x="44"
                  y={pin.y + 3.5}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={active ? PAPER : INK}
                  style={{ pointerEvents: "none" }}
                >
                  {pin.value}
                </text>
              </g>
            );
          })}

          {/* Fios ortogonais A e B -> XOR (topo) e AND (base) */}
          <Wire d="M 54 42 L 70 42 L 70 52 L 184 52" active={a === 1} />
          <Wire d="M 96 52 L 96 142 L 185 142" active={a === 1} />
          <Junction x={96} y={52} active={a === 1} />

          <Wire d="M 54 82 L 132 82" active={b === 1} />
          <Wire d="M 132 82 L 132 72 L 184 72" active={b === 1} />
          <Wire d="M 132 82 L 132 162 L 185 162" active={b === 1} />
          <Junction x={132} y={82} active={b === 1} />

          {/* Porta XOR grande com saída S */}
          <XorGate x={176} y={62} w={62} h={40} active={sum === 1} strokeWidth={1.5} fontSize={9.2} label="XOR" />

          {/* Porta AND grande com saída C_out */}
          <AndGate x={185} y={152} w={53} h={40} active={carry === 1} strokeWidth={1.45} fontSize={9.2} label="AND" />

          {/* Saídas horizontais com setas finas */}
          <Wire d="M 238 62 L 306 62" active={sum === 1} width={1.4} />
          <ArrowHead x={308} y={62} dir="right" color={sum === 1 ? COBALT_DARK : INK} size={3.6} />
          <text x="318" y="66" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={sum === 1 ? COBALT_DARK : INK}>
            S = {sum}
          </text>
          <text x="318" y="81" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
            A ⊕ B · bit da soma
          </text>

          <Wire d="M 238 152 L 306 152" active={carry === 1} width={1.35} />
          <ArrowHead x={308} y={152} dir="right" color={carry === 1 ? COBALT_DARK : INK} size={3.6} />
          <text x="318" y="156" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={carry === 1 ? COBALT_DARK : INK}>
            {renderSvgText(`C_out = ${carry}`)}
          </text>
          <text x="318" y="171" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
            A · B · carry
          </text>
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.3: Bloco encapsulado Half Adder (HA) de 1 bit.
 */
export function HalfAdderBlockDiagram({
  caption = "Figura 6.3: Bloco HA do half-adder: entradas A e B; saídas S e C_out.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="92 20 516 140" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="184" fill={PAPER} />

        {/* Entradas A e B */}
        <text x="242" y="72" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>
          A
        </text>
        <line x1="250" y1="68" x2="286" y2="68" stroke={INK} strokeWidth="1.4" />
        <text x="242" y="120" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>
          B
        </text>
        <line x1="250" y1="116" x2="286" y2="116" stroke={INK} strokeWidth="1.4" />

        {/* Bloco HA central */}
        <rect x="286" y="38" width="108" height="108" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.5" />
        <text x="295" y="72" fontFamily={MONO} fontSize="9.4" fill={MUTED}>
          A
        </text>
        <text x="295" y="120" fontFamily={MONO} fontSize="9.4" fill={MUTED}>
          B
        </text>
        <text x="385" y="72" textAnchor="end" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="385" y="120" textAnchor="end" fontFamily={MONO} fontSize="9.2" fill={INK}>
          CO
        </text>
        <text x="340" y="84" textAnchor="middle" fontFamily={SERIF} fontSize="14.5" fill={INK}>
          Half
        </text>
        <text x="340" y="101" textAnchor="middle" fontFamily={SERIF} fontSize="14.5" fill={INK}>
          Adder
        </text>
        <text x="340" y="119" textAnchor="middle" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          1 bit
        </text>

        {/* Saídas S e C_out */}
        <line x1="394" y1="68" x2="424" y2="68" stroke={COBALT_DARK} strokeWidth="1.45" />
        <ArrowHead x={426} y={68} dir="right" color={COBALT_DARK} size={3.4} />
        <text x="434" y="72" fontFamily={MONO} fontSize="11" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <line x1="394" y1="116" x2="424" y2="116" stroke={INK} strokeWidth="1.4" />
        <ArrowHead x={426} y={116} dir="right" color={INK} size={3.4} />
        <text x="434" y="120" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
          {renderSvgText("C_out")}
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.4a: Circuito aberto do full-adder (2 × Half Adder + OR).
 */
export function FullAdderDiagram({
  caption = "Figura 6.4a: Full-adder aberto com dois half-adders e uma porta OR.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="110 24 460 180" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="218" fill={PAPER} />

        <g transform="translate(97, 0)">
        {/* Rótulos de entrada à esquerda */}
        <text x="56" y="70" textAnchor="end" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C_in")}
        </text>
        <text x="56" y="118" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="56" y="166" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
          B
        </text>

        {/* Fios retos horizontais de entrada (zero dobras) */}
        <line x1="64" y1="66" x2="206" y2="66" stroke={COBALT_DARK} strokeWidth="1.4" />
        <line x1="64" y1="114" x2="78" y2="114" stroke={INK} strokeWidth="1.35" />
        <line x1="64" y1="162" x2="78" y2="162" stroke={INK} strokeWidth="1.35" />

        {/* Bloco HA 1 (inferior esquerdo) */}
        <rect x="78" y="90" width="92" height="96" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="86" y="118" fontFamily={MONO} fontSize="9" fill={MUTED}>
          A
        </text>
        <text x="86" y="166" fontFamily={MONO} fontSize="9" fill={MUTED}>
          B
        </text>
        <text x="162" y="118" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
          S
        </text>
        <text x="162" y="166" textAnchor="end" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
          CO
        </text>
        <text x="124" y="135" textAnchor="middle" fontFamily={SERIF} fontSize="12.8" fill={INK}>
          Half
        </text>
        <text x="124" y="150" textAnchor="middle" fontFamily={SERIF} fontSize="12.8" fill={INK}>
          Adder
        </text>

        {/* Conexão reta S de HA 1 -> B de HA 2 */}
        <line x1="170" y1="114" x2="206" y2="114" stroke={INK} strokeWidth="1.35" />
        <text x="188" y="106" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
          S₁
        </text>

        {/* Bloco HA 2 (superior central) */}
        <rect x="206" y="42" width="92" height="96" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="214" y="70" fontFamily={MONO} fontSize="9" fill={COBALT_DARK}>
          A
        </text>
        <text x="214" y="118" fontFamily={MONO} fontSize="9" fill={MUTED}>
          B
        </text>
        <text x="290" y="70" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="290" y="118" textAnchor="end" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
          CO
        </text>
        <text x="252" y="87" textAnchor="middle" fontFamily={SERIF} fontSize="12.8" fill={INK}>
          Half
        </text>
        <text x="252" y="102" textAnchor="middle" fontFamily={SERIF} fontSize="12.8" fill={INK}>
          Adder
        </text>

        {/* Saída S reta no topo */}
        <line x1="298" y1="66" x2="420" y2="66" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={422} y={66} dir="right" color={COBALT_DARK} size={3.4} />
        <text x="430" y="70" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>

        {/* Fios retos C₂ (CO de HA 2) e C₁ (CO de HA 1) -> Porta OR */}
        <line x1="298" y1="114" x2="354" y2="114" stroke={INK} strokeWidth="1.35" />
        <text x="324" y="106" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
          C₂
        </text>
        <line x1="170" y1="162" x2="354" y2="162" stroke={INK} strokeWidth="1.35" />
        <text x="262" y="177" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
          C₁
        </text>

        {/* Porta OR grande com destaque COBALT (cy=138, y: 106..170) */}
        <g>
          <path
            d="M 346 106 Q 361 138 346 170 L 368 170 Q 392 167 404 138 Q 392 109 368 106 Z"
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.5"
          />
          <text x="373" y="141.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
            OR
          </text>
        </g>

        {/* Saída C_out reta */}
        <line x1="404" y1="138" x2="420" y2="138" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={422} y={138} dir="right" color={COBALT_DARK} size={3.4} />
        <text x="430" y="142" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C_out")}
        </text>
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.4b: Símbolo encapsulado do Full Adder (FA).
 */
export function FullAdderBlockDiagram({
  caption = "Figura 6.4b: Bloco FA do full-adder: entradas CI, A e B; saídas S e C_out.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="100 40 486 164" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="218" fill={PAPER} />

        <g transform="translate(-248, 0)">
        {/* Símbolo em bloco Full Adder à direita */}
        <text x="530" y="84" textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C_in")}
        </text>
        <line x1="534" y1="80" x2="546" y2="80" stroke={COBALT_DARK} strokeWidth="1.35" />
        <text x="530" y="117" textAnchor="end" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={INK}>
          A
        </text>
        <line x1="534" y1="113" x2="546" y2="113" stroke={INK} strokeWidth="1.3" />
        <text x="530" y="150" textAnchor="end" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={INK}>
          B
        </text>
        <line x1="534" y1="146" x2="546" y2="146" stroke={INK} strokeWidth="1.3" />

        <rect x="546" y="54" width="84" height="118" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="553" y="84" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          CI
        </text>
        <text x="553" y="117" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
          A
        </text>
        <text x="553" y="150" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
          B
        </text>
        <text x="623" y="99" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="623" y="139" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          CO
        </text>
        <text x="590" y="109" textAnchor="middle" fontFamily={SERIF} fontSize="12.5" fill={INK}>
          Full
        </text>
        <text x="590" y="124" textAnchor="middle" fontFamily={SERIF} fontSize="12.5" fill={INK}>
          Adder
        </text>
        <text x="590" y="139" textAnchor="middle" fontFamily={SERIF} fontSize="9.6" fontStyle="italic" fill={MUTED}>
          1 bit
        </text>

        <line x1="630" y1="95" x2="644" y2="95" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={646} y={95} dir="right" color={COBALT_DARK} size={3} />
        <text x="651" y="99" fontFamily={MONO} fontSize="10" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <line x1="630" y1="135" x2="644" y2="135" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={646} y={135} dir="right" color={COBALT_DARK} size={3} />
        <text x="651" y="139" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C_out")}
        </text>
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.6: Ripple-carry adder de 4 bits formado por 4 blocos FA (estilo Code).
 */
export function RippleCarry4BitDiagram({
  caption = "Figura 6.6: Ripple-carry adder de 4 bits: quatro blocos FA em cascata, com carry de C₀ a C₄.",
}: DiagramProps) {
  const [aBits, setABits] = useState<(0 | 1)[]>([0, 0, 0, 0]);
  const [bBits, setBBits] = useState<(0 | 1)[]>([0, 0, 0, 0]);
  const [c0, setC0] = useState<0 | 1>(0);

  const carries: (0 | 1)[] = [c0, 0, 0, 0, 0];
  const sums: (0 | 1)[] = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const total = aBits[i] + bBits[i] + carries[i];
    sums[i] = (total & 1) as 0 | 1;
    carries[i + 1] = ((total >> 1) & 1) as 0 | 1;
  }

  const boxes = [
    { x: 36, bit: 3 },
    { x: 190, bit: 2 },
    { x: 344, bit: 1 },
    { x: 498, bit: 0 },
  ];
  const boxW = 122;
  const boxH = 86;
  const boxY = 84;
  const carryPairs = [
    { leftBit: 1, rightBit: 0, label: "C₁" },
    { leftBit: 2, rightBit: 1, label: "C₂" },
    { leftBit: 3, rightBit: 2, label: "C₃" },
  ];

  const toggleBit = (
    setter: React.Dispatch<React.SetStateAction<(0 | 1)[]>>,
    bit: number
  ) => {
    setter((prev) => {
      const next = [...prev];
      next[bit] = next[bit] === 1 ? 0 : 1;
      return next;
    });
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 320" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="320" fill={PAPER} />

        {/* Curvas em S do vai-um (CO -> CI) entre blocos adjacentes */}
        {carryPairs.map(({ leftBit, rightBit, label }) => {
          const leftX = boxes.find((b) => b.bit === leftBit)!.x;
          const rightX = boxes.find((b) => b.bit === rightBit)!.x;
          const active = carries[rightBit + 1] === 1;
          const coX = rightX + 26;
          const ciX = leftX + 102;
          const midX = (leftX + boxW + rightX) / 2;
          const d = `M ${coX} 170 L ${coX} 188 Q ${coX} 198 ${coX - 10} 198 L ${midX + 10} 198 Q ${midX} 198 ${midX} 188 L ${midX} 66 Q ${midX} 56 ${midX - 10} 56 L ${ciX + 10} 56 Q ${ciX} 56 ${ciX} 66 L ${ciX} 82`;
          return (
            <g key={label}>
              <path d={d} fill="none" stroke={active ? COBALT : INK} strokeWidth={active ? 1.8 : 1.3} />
              <ArrowHead x={ciX} y={84} dir="down" color={active ? COBALT : INK} size={3.2} />
              <text
                x={(midX + ciX) / 2}
                y="49"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8.6"
                fontWeight="700"
                fill={active ? COBALT_DARK : MUTED}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Linhas de entrada A_i e B_i e bolas clicáveis */}
        {boxes.map(({ x, bit }) => (
          <g key={`inputs-${bit}`}>
            <Wire d={`M ${x + 26} 34 L ${x + 26} 82`} active={aBits[bit] === 1} width={1.35} />
            <ArrowHead x={x + 26} y={84} dir="down" color={aBits[bit] === 1 ? COBALT_DARK : INK} size={3.2} />
            <Wire d={`M ${x + 64} 34 L ${x + 64} 82`} active={bBits[bit] === 1} width={1.35} />
            <ArrowHead x={x + 64} y={84} dir="down" color={bBits[bit] === 1 ? COBALT_DARK : INK} size={3.2} />

            <BitInputBall x={x + 26} y={34} label={`A_${bit}`} value={aBits[bit] as 0 | 1} onToggle={() => toggleBit(setABits, bit)} ariaLabel={`Alternar A${bit} (atual ${aBits[bit]})`} labelY={14} r={9.5} />
            <BitInputBall x={x + 64} y={34} label={`B_${bit}`} value={bBits[bit] as 0 | 1} onToggle={() => toggleBit(setBBits, bit)} ariaLabel={`Alternar B${bit} (atual ${bBits[bit]})`} labelY={14} r={9.5} />
          </g>
        ))}

        {/* Quatro blocos FA (MSB à esquerda -> LSB à direita) */}
        {boxes.map(({ x, bit }) => (
          <g key={bit}>
            <rect x={x} y={boxY} width={boxW} height={boxH} fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
            <text x={x + 26} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
              A
            </text>
            <text x={x + 64} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
              B
            </text>
            <text x={x + 102} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              CI
            </text>
            <text x={x + 61} y="132" textAnchor="middle" fontFamily={SERIF} fontSize="16" fill={INK}>
              FA
            </text>
            <text x={x + 26} y="161" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              CO
            </text>
            <text x={x + 86} y="161" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
              S
            </text>

            {/* Saída de soma S_i */}
            <Wire d={`M ${x + 86} 170 L ${x + 86} 216`} active={sums[bit] === 1} width={1.35} />
            <ArrowHead x={x + 86} y={218} dir="down" color={sums[bit] === 1 ? COBALT_DARK : INK} size={3.2} />
            <text x={x + 94} y="207" textAnchor="start" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={sums[bit] === 1 ? COBALT_DARK : INK}>
              {renderSvgText(`S_${bit} = ${sums[bit]}`)}
            </text>
          </g>
        ))}

        {/* Entrada Carry In (C₀) no bloco FA 0 */}
        <Wire d="M 600 34 L 600 82" active={c0 === 1} width={1.4} />
        <ArrowHead x={600} y={84} dir="down" color={c0 === 1 ? COBALT_DARK : INK} size={3.2} />
        <BitInputBall x={600} y={34} label="C_0" value={c0} onToggle={() => setC0(c0 === 1 ? 0 : 1)} ariaLabel={`Alternar C0 (atual ${c0})`} labelY={14} r={9.5} />

        {/* Saída Carry Out (C₄) do bloco FA 3 */}
        <Wire d="M 62 170 L 62 248" active={carries[4] === 1} width={1.4} />
        <ArrowHead x={62} y={250} dir="down" color={carries[4] === 1 ? COBALT_DARK : INK} size={3.2} />
        <text x="62" y="266" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fill={COBALT_DARK}>
          Carry Out
        </text>
        <text x="62" y="280" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={carries[4] === 1 ? COBALT_DARK : INK}>
          {renderSvgText(`C_4 = ${carries[4]}`)}
        </text>

        {/* Chave inferior: Soma de 4 bits */}
        <CurlyBrace x1={100} x2={616} y={228} dir="down" height={12} color={INK} />
        <text x="358" y="266" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Soma de 4 bits
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.7: Bloco encapsulado Somador de 4 bits (expondo A₃..A₀, B₃..B₀, CI, S₃..S₀ e CO).
 */
export function RippleCarry4BitBlockDiagram({
  caption = "Figura 6.7: Bloco Somador de 4 bits: entradas A₃…A₀, B₃…B₀ e CI (C₀); saídas S₃…S₀ e CO (C₄).",
}: DiagramProps) {
  const aXs = [156, 200, 244, 288];
  const bXs = [392, 436, 480, 524];
  const sXs = [274, 318, 362, 406];
  const bitLabels = ["3", "2", "1", "0"];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 232" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="232" fill={PAPER} />

        {/* Chaves e rótulos superiores: Entrada A e Entrada B */}
        <text x="222" y="22" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Entrada A
        </text>
        <CurlyBrace x1={146} x2={298} y={40} dir="up" height={10} color={INK} />

        <text x="458" y="22" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Entrada B
        </text>
        <CurlyBrace x1={382} x2={534} y={40} dir="up" height={10} color={INK} />

        {/* 4 setas A₃..A₀ e 4 setas B₃..B₀ */}
        {aXs.map((x, i) => (
          <g key={`ba-${i}`}>
            <line x1={x} y1="46" x2={x} y2="82" stroke={INK} strokeWidth="1.3" />
            <ArrowHead x={x} y={84} dir="down" color={INK} size={3.2} />
          </g>
        ))}
        {bXs.map((x, i) => (
          <g key={`bb-${i}`}>
            <line x1={x} y1="46" x2={x} y2="82" stroke={INK} strokeWidth="1.3" />
            <ArrowHead x={x} y={84} dir="down" color={INK} size={3.2} />
          </g>
        ))}

        {/* Bloco encapsulado Somador de 4 bits */}
        <rect x="118" y="84" width="444" height="62" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.5" />
        {aXs.map((x, i) => (
          <text key={`la-${i}`} x={x} y="99" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
            {renderSvgText(`A_${bitLabels[i]}`)}
          </text>
        ))}
        {bXs.map((x, i) => (
          <text key={`lb-${i}`} x={x} y="99" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
            {renderSvgText(`B_${bitLabels[i]}`)}
          </text>
        ))}
        <text x="340" y="121" textAnchor="middle" fontFamily={SERIF} fontSize="14.5" fill={INK}>
          Somador de 4 bits
        </text>
        <text x="128" y="119" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          CO
        </text>
        <text x="552" y="119" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          CI
        </text>

        {/* Entrada CI (C₀) à direita */}
        <line x1="600" y1="115" x2="564" y2="115" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={562} y={115} dir="left" color={COBALT_DARK} size={3.4} />
        <text x="608" y="119" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          C₀
        </text>

        {/* Saída CO (C₄) à esquerda */}
        <line x1="118" y1="115" x2="82" y2="115" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={80} y={115} dir="left" color={COBALT_DARK} size={3.4} />
        <text x="72" y="119" textAnchor="end" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          C₄
        </text>

        {/* Saídas S₃..S₀ na base */}
        {sXs.map((x, i) => (
          <g key={`bs-${i}`}>
            <text x={x} y="139" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
              {renderSvgText(`S_${bitLabels[i]}`)}
            </text>
            <line x1={x} y1="146" x2={x} y2="180" stroke={COBALT_DARK} strokeWidth="1.35" />
            <ArrowHead x={x} y={182} dir="down" color={COBALT_DARK} size={3.2} />
          </g>
        ))}
        <CurlyBrace x1={264} x2={416} y={191} dir="down" height={10} color={COBALT_DARK} />
        <text x="340" y="219" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Saída da Soma
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.8a: Circuito aberto do Complemento de 1 com quatro portas XOR controladas por Sub.
 */
export function OnesComplementDiagram({
  caption = "Figura 6.8a: Circuito aberto do complemento de 1: quatro XOR controladas por Sub.",
}: DiagramProps) {
  const colXs = [262, 328, 394, 460];
  const bitLabels = ["3", "2", "1", "0"];

  return (
    <figure className="diagram-figure">
      <svg viewBox="110 10 460 212" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="226" fill={PAPER} />

        {/* Barramento de controle Sub */}
        <text x="202" y="70" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="210" y1="66" x2="452" y2="66" stroke={COBALT_DARK} strokeWidth="1.4" />

        {/* Quatro portas XOR verticais em paralelo */}
        {colXs.map((cx, i) => (
          <g key={`xor-${i}`}>
            <text x={cx + 8} y="22" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`In_${bitLabels[i]}`)}
            </text>
            {i < 3 && (
              <line x1={cx + 8} y1="58" x2={cx + 8} y2="74" stroke={PAPER} strokeWidth="6" />
            )}
            <line x1={cx + 8} y1="28" x2={cx + 8} y2="101" stroke={INK} strokeWidth="1.3" />

            <circle cx={cx - 8} cy="66" r="2.3" fill={COBALT_DARK} />
            <line x1={cx - 8} y1="66" x2={cx - 8} y2="101" stroke={COBALT_DARK} strokeWidth="1.35" />

            <XorGate x={cx} y={98} w={30} h={42} orientation="down" highlight strokeWidth={1.45} fontSize={7.2} label="XOR" />

            <line x1={cx} y1="140" x2={cx} y2="186" stroke={INK} strokeWidth="1.3" />
            <ArrowHead x={cx} y={188} dir="down" color={INK} size={3.2} />
            <text x={cx} y="205" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`Out_${bitLabels[i]}`)}
            </text>
          </g>
        ))}
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.8b: Bloco encapsulado do Complemento de 1 (4 × XOR).
 */
export function OnesComplementBlockDiagram({
  caption = "Figura 6.8b: Bloco Complemento de 1: entradas In₃…In₀, controle Sub e saídas Out₃…Out₀.",
}: DiagramProps) {
  const rx = [274, 318, 362, 406];
  const bitLabels = ["3", "2", "1", "0"];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 10 660 212" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="226" fill={PAPER} />

        {/* Entrada de controle Sub no bloco encapsulado */}
        <text x="219" y="94" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="204" y1="101" x2="238" y2="101" stroke={COBALT_DARK} strokeWidth="1.35" />
        <ArrowHead x={240} y={101} dir="right" color={COBALT_DARK} size={3.2} />

        {/* Bloco encapsulado Complemento de 1 */}
        <rect x="240" y="70" width="200" height="96" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="340" y="124" textAnchor="middle" fontFamily={SERIF} fontSize="13.2" fill={INK}>
          Complemento de 1
        </text>
        <text x="340" y="137" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          (4 × XOR)
        </text>

        {/* 4 entradas superiores e 4 saídas inferiores simétricas */}
        {rx.map((x, i) => (
          <g key={`blk-${i}`}>
            <line x1={x} y1="28" x2={x} y2="68" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={70} dir="down" color={INK} size={3.2} />
            <text x={x} y="85" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`In_${bitLabels[i]}`)}
            </text>

            <text x={x} y="157" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`Out_${bitLabels[i]}`)}
            </text>
            <line x1={x} y1="166" x2={x} y2="196" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={198} dir="down" color={INK} size={3.2} />
          </g>
        ))}
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.9: Somador / Subtrator de 4 bits com bloco Complemento de 1 (4 × XOR) e XOR CO ⊕ Sub (estilo Code).
 */
export function RippleAdderSubtractorDiagram({
  caption = "Figura 6.9: Somador/subtrator de 4 bits: Sub seleciona A + B (0) ou A − B (1); a XOR final gera o erro sem sinal (CO ⊕ Sub).",
}: DiagramProps) {
  const aXs = [140, 178, 216, 254];
  const bXs = [410, 448, 486, 524];
  const sXs = [278, 316, 354, 392];
  const bitLabels = ["3", "2", "1", "0"];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 398" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="398" fill={PAPER} />

        {/* Rótulos e chaves superiores: Entrada A e Entrada B */}
        <text x="197" y="24" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Entrada A
        </text>
        <CurlyBrace x1={132} x2={262} y={44} dir="up" height={11} color={INK} />

        <text x="467" y="24" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Entrada B
        </text>
        <CurlyBrace x1={402} x2={532} y={44} dir="up" height={11} color={INK} />

        {/* 4 setas de Entrada A descendo direto até o Somador de 4 bits */}
        {aXs.map((x, i) => (
          <g key={`a-${i}`}>
            <line x1={x} y1="50" x2={x} y2="184" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={186} dir="down" color={INK} size={3.4} />
          </g>
        ))}

        {/* 4 setas de Entrada B entrando no bloco Complemento de 1 */}
        {bXs.map((x, i) => (
          <g key={`b-in-${i}`}>
            <line x1={x} y1="48" x2={x} y2="64" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={66} dir="down" color={INK} size={3.2} />
          </g>
        ))}

        {/* Pílula oval (Sub) acionando o bloco Complemento de 1 (topo-esquerdo) */}
        <ellipse cx="320" cy="95" rx="22" ry="11.5" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.35" />
        <text x="320" y="98.5" textAnchor="middle" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="342" y1="95" x2="365" y2="95" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={367} y={95} dir="right" color={COBALT_DARK} size={3.2} />

        {/* Bloco Complemento de 1 simétrico em torno de x=467 (margem 43px em ambos os lados) */}
        <rect x="367" y="66" width="200" height="94" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="467" y="118" textAnchor="middle" fontFamily={SERIF} fontSize="13.2" fill={INK}>
          Complemento de 1
        </text>
        <text x="467" y="131" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          (4 × XOR)
        </text>
        {bXs.map((x, i) => (
          <g key={`c1-labels-${i}`}>
            <text x={x} y="81" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`In_${bitLabels[i]}`)}
            </text>
            <text x={x} y="152" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`Out_${bitLabels[i]}`)}
            </text>
          </g>
        ))}

        {/* 4 setas saindo do Complemento de 1 -> B₃..B₀ */}
        {bXs.map((x, i) => (
          <g key={`b-out-${i}`}>
            <line x1={x} y1="160" x2={x} y2="184" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={186} dir="down" color={INK} size={3.4} />
          </g>
        ))}

        {/* Bloco horizontal central: Somador de 4 bits (ancora visual em COBALT_WASH) */}
        <rect x="112" y="186" width="446" height="62" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.5" />
        {aXs.map((x, i) => (
          <text key={`al-${i}`} x={x} y="201" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
            {renderSvgText(`A_${bitLabels[i]}`)}
          </text>
        ))}
        {bXs.map((x, i) => (
          <text key={`bl-${i}`} x={x} y="201" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
            {renderSvgText(`B_${bitLabels[i]}`)}
          </text>
        ))}
        <text x="335" y="219" textAnchor="middle" fontFamily={SERIF} fontSize="14.2" fill={INK}>
          Somador de 4 bits
        </text>
        <text x="120" y="220" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          CO
        </text>
        <text x="550" y="220" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          CI
        </text>

        {/* Pílula oval (Sub) conectada a CI */}
        <ellipse cx="614" cy="217" rx="22" ry="11.5" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.35" />
        <text x="614" y="220.5" textAnchor="middle" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="592" y1="217" x2="560" y2="217" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={558} y={217} dir="left" color={COBALT_DARK} size={3.4} />

        {/* 4 setas de Saída da Soma S₃..S₀ */}
        {sXs.map((x, i) => (
          <g key={`s-${i}`}>
            <text x={x} y="241" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
              {renderSvgText(`S_${bitLabels[i]}`)}
            </text>
            <line x1={x} y1="248" x2={x} y2="334" stroke={COBALT_DARK} strokeWidth="1.3" />
            <ArrowHead x={x} y={336} dir="down" color={COBALT_DARK} size={3.4} />
          </g>
        ))}
        <CurlyBrace x1={270} x2={400} y={345} dir="down" height={11} color={COBALT_DARK} />
        <text x="335" y="376" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Saída da Soma
        </text>

        {/* Saída CO -> derivação C = C₄ e entrada esquerda da porta XOR vertical */}
        <path d="M 112 217 L 103 217 Q 93 217 93 227 L 93 280 Q 93 288 101 288 L 117 288 Q 125 288 125 295" fill="none" stroke={COBALT_DARK} strokeWidth="1.3" />
        <circle cx="93" cy="256" r="2.4" fill={COBALT_DARK} />
        <line x1="93" y1="256" x2="56" y2="256" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={54} y={256} dir="left" color={COBALT_DARK} size={3.2} />
        <text x="48" y="253" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C = C_4")}
        </text>
        <text x="48" y="266" textAnchor="end" fontFamily={SERIF} fontSize="9.5" fontStyle="italic" fill={MUTED}>
          carry
        </text>

        {/* Pílula (Sub) -> entrada direita da porta XOR vertical */}
        <ellipse cx="149" cy="268" rx="20" ry="10.5" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.35" />
        <text x="149" y="271.5" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="149" y1="278.5" x2="149" y2="295" stroke={COBALT_DARK} strokeWidth="1.3" />

        {/* Porta XOR vertical voltada para baixo (fios param no arco externo em y=295) */}
        <XorGate x={137} y={292} w={40} h={49} orientation="down" highlight strokeWidth={1.5} fontSize={8.4} label="XOR" />

        {/* Saída CO ⊕ Sub */}
        <line x1="137" y1="341" x2="137" y2="358" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={137} y={360} dir="down" color={COBALT_DARK} size={3.2} />
        <text x="137" y="376" textAnchor="middle" fontFamily={MONO} fontSize="9.6" fontWeight="700" fill={COBALT_DARK}>
          CO ⊕ Sub
        </text>
        <text x="137" y="390" textAnchor="middle" fontFamily={SERIF} fontSize="9.6" fontStyle="italic" fill={MUTED}>
          erro sem sinal (overflow / empréstimo)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.5: Somador Carry-Lookahead (CLA) de 4 bits contrastando profundidade crítica com ripple-carry.
 */
export function CarryLookaheadDiagram({
  caption = "Figura 6.14a: Carry-lookahead (CLA) de 4 bits: P_i e G_i calculam C_1 a C_4 em paralelo em dois níveis lógicos.",
}: DiagramProps) {
  const ys = [92, 128, 164, 200];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 44 680 220" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="370" fill={PAPER} />

        {/* C_0 com haste vertical longa (y=62..90) e derivação clara em y=72 para P_0 ⊕ C_0 */}
        <text x="328" y="58" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_0")}</text>
        <line x1="328" y1="62" x2="328" y2="89" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={328} y={90} dir="down" color={COBALT_DARK} size={3} />
        <circle cx="328" cy="72" r="2.4" fill={COBALT_DARK} />
        <path d="M 328 72 L 476 72 L 476 106 L 512 106" fill="none" stroke={COBALT_DARK} strokeWidth="1.25" />

        <g transform="translate(0, 14)">
        {/* Coluna 1: Geradores P_i, G_i */}
        {ys.map((y, i) => (
          <g key={i}>
            <text x="34" y={y + 3} fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
              {renderSvgText(`A_${i},B_${i}`)}
            </text>
            <line x1="68" y1={y} x2="82" y2={y} stroke={INK} strokeWidth="1.2" />
            <rect x="82" y={y - 13} width="84" height="26" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.15" />
            <text x="124" y={y + 3} textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
              {renderSvgText(`P_${i} · G_${i}`)}
            </text>

            {/* Linhas P_i, G_i -> CLA */}
            <line x1="166" y1={y - 5} x2="218" y2={y - 5} stroke={COBALT} strokeWidth="1.2" />
            <line x1="166" y1={y + 5} x2="218" y2={y + 5} stroke={INK} strokeWidth="1.2" />
            <text x="192" y={y - 8} textAnchor="middle" fontFamily={MONO} fontSize="6.8" fill={COBALT_DARK}>
              {renderSvgText(`P_${i}`)}
            </text>
            <text x="192" y={y + 13} textAnchor="middle" fontFamily={MONO} fontSize="6.8" fill={MUTED}>
              {renderSvgText(`G_${i}`)}
            </text>
          </g>
        ))}

        {/* Coluna 2: Bloco CLA central */}
        <rect x="218" y="76" width="220" height="142" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.4" />
        <text x="328" y="95" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
          LÓGICA CLA PARALELA (AND–OR: 2Δ)
        </text>
        <line x1="230" y1="103" x2="426" y2="103" stroke={COBALT} strokeWidth="0.7" opacity="0.6" />
        <text x="232" y="122" fontFamily={MONO} fontSize="7.8" fill={INK}>{renderSvgText("C_1 = G_0 + P_0·C_0")}</text>
        <text x="232" y="144" fontFamily={MONO} fontSize="7.8" fill={INK}>{renderSvgText("C_2 = G_1 + P_1·G_0 + P_1·P_0·C_0")}</text>
        <text x="232" y="166" fontFamily={MONO} fontSize="7.8" fill={INK}>{renderSvgText("C_3 = G_2 + P_2·G_1 + P_2·P_1·G_0 + ...")}</text>
        <text x="232" y="188" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_4 = G_3 + P_3·G_2 + P_3·P_2·G_1 + ...")}</text>
        <text x="328" y="208" textAnchor="middle" fontFamily={SERIF} fontSize="9" fontStyle="italic" fill={MUTED}>{renderSvgText("Todas as equações dependem apenas de P_i, G_i e C_0")}</text>

        {/* Coluna 3: Saídas C_1..C_4 -> XOR para S_i */}
        {[
          { y: 92, c: "C_0", s: "S_0", p: "P_0" },
          { y: 128, c: "C_1", s: "S_1", p: "P_1" },
          { y: 164, c: "C_2", s: "S_2", p: "P_2" },
          { y: 200, c: "C_3", s: "S_3", p: "P_3" },
        ].map((row, i) => (
          <g key={row.s}>
            {i > 0 && (
              <line x1="438" y1={row.y} x2="512" y2={row.y} stroke={COBALT_DARK} strokeWidth="1.25" />
            )}
            <ArrowHead x={514} y={row.y} dir="right" color={COBALT_DARK} size={3} />
            <text x={i === 0 ? 494 : 488} y={i === 0 ? 87 : row.y - 4} textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>
              {renderSvgText(row.c)}
            </text>
            <rect x="514" y={row.y - 12} width="80" height="24" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1.15" />
            <text x="554" y={row.y + 3} textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
              {renderSvgText(`${row.p} ⊕ ${row.c}`)}
            </text>
            <line x1="594" y1={row.y} x2="618" y2={row.y} stroke={COBALT_DARK} strokeWidth="1.3" />
            <ArrowHead x={618} y={row.y} dir="right" color={COBALT_DARK} size={3.2} />
            <text x="625" y={row.y + 3} fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
              {renderSvgText(row.s)}
            </text>
          </g>
        ))}

        {/* Saída C_4 direta */}
        <path d="M 438 214 L 462 214 L 462 228 L 618 228" fill="none" stroke={INK} strokeWidth="1.25" />
        <ArrowHead x={618} y={228} dir="right" color={INK} size={3.2} />
        <text x="625" y="231" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>{renderSvgText("C_4")}</text>

        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.14: Array multiplier 4×4 (produtos parciais PP₀..PP₃ com células pᵢⱼ = Aᵢ · Bⱼ).
 */
export function ArrayMultiplierDiagram({
  caption = "Figura 6.15: Array multiplier de 4×4 bits: produtos parciais AND deslocados e somados em três fileiras HA/FA, gerando P₇…P₀.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 280" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="280" fill={PAPER} />

        {/* Título discreto */}
        <text x="34" y="30" fontFamily={SERIF} fontSize="12.5" fontStyle="italic" fill={INK}>
          Matriz de produtos parciais (4 × 4 bits)
        </text>
        <text x="646" y="30" textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          16 portas AND · 3 fileiras de HA/FA
        </text>
        <line x1="34" y1="39" x2="646" y2="39" stroke={RULE} strokeWidth="0.9" />

        {/* Operandos A e B */}
        <text x="562" y="64" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK} letterSpacing="8">
          {renderSvgText("A_3 A_2 A_1 A_0")}
        </text>
        <text x="314" y="88" fontFamily={MONO} fontSize="12" fontWeight="700" fill={COBALT_DARK}>
          ×
        </text>
        <text x="562" y="88" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK} letterSpacing="8">
          {renderSvgText("B_3 B_2 B_1 B_0")}
        </text>
        <line x1="120" y1="98" x2="578" y2="98" stroke={INK} strokeWidth="1.25" />

        {/* 4 linhas deslocadas PP₀..PP₃ com células pᵢⱼ = Aᵢ · Bⱼ */}
        {[0, 1, 2, 3].map((j) => {
          const y = 122 + j * 27;
          const isEdge = j === 0 || j === 3;
          return (
            <g key={j}>
              <text x="120" y={y + 4} fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={isEdge ? COBALT_DARK : MUTED}>
                {renderSvgText(`PP_${j}:`)}
              </text>
              {[3, 2, 1, 0].map((i) => {
                const bx = 540 - (j + i) * 56;
                return (
                  <g key={i}>
                    <rect
                      x={bx - 24}
                      y={y - 10}
                      width="48"
                      height="20"
                      fill={isEdge ? COBALT_WASH : PAPER_SUBTLE}
                      stroke={isEdge ? COBALT : RULE_STRONG}
                      strokeWidth="0.95"
                    />
                    <text x={bx} y={y + 3.5} textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={isEdge ? COBALT_DARK : INK}>
                      {renderSvgText(`p_${i}${j}`)}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Produto final P₇..P₀ */}
        <line x1="120" y1="224" x2="578" y2="224" stroke={INK} strokeWidth="1.35" />
        <text x="120" y="246" fontFamily={MONO} fontSize="9.6" fontWeight="700" fill={COBALT_DARK}>
          P:
        </text>
        {[7, 6, 5, 4, 3, 2, 1, 0].map((bit) => (
          <text
            key={bit}
            x={540 - bit * 56}
            y="246"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={COBALT_DARK}
          >
            {renderSvgText(`P_${bit}`)}
          </text>
        ))}

        {/* Nota compacta inferior */}
        <text x="340" y="268" textAnchor="middle" fontFamily={SERIF} fontSize="10.6" fontStyle="italic" fill={MUTED}>
          {renderSvgText("Cada célula p_ij = A_i · B_j é uma porta AND; o produto de n × n bits ocupa até 2n bits (P[7:0]).")}
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.13: Barrel Shifter lógico esquerdo de 4 bits com dois estágios de MUX 2:1 (2⁰ e 2¹).
 */
export function BarrelShifterDiagram({
  caption = "Figura 6.16: Barrel shifter lógico esquerdo de 4 bits: dois estágios de MUX 2:1 controlados por s₀ e s₁ (k = 0 a 3).",
}: DiagramProps) {
  const laneYs = [104, 170, 236, 302]; // índices 0->bit3, 1->bit2, 2->bit1, 3->bit0
  const s0Tracks = [178, 152, 126]; // d2->MUX3, d1->MUX2, d0->MUX1
  const s1Tracks = [416, 384]; // m1->MUX3, m0->MUX2

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 44 680 376" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="430" fill={PAPER} />

        {/* Títulos dos estágios */}
        <text x="250" y="68" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={INK}>
          Estágio 0 · passo 2⁰ = 1
        </text>
        <text x="492" y="68" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={COBALT_DARK}>
          Estágio 1 · passo 2¹ = 2
        </text>

        {/* Barramentos verticais compartilhados s₀ e s₁ (atrás dos trapézios MUX) */}
        <line x1="250" y1="104" x2="250" y2="358" stroke={COBALT_DARK} strokeWidth="1.4" />
        <line x1="492" y1="104" x2="492" y2="358" stroke={COBALT_DARK} strokeWidth="1.4" />

        {/* Fios retos horizontais d_i -> pino 0 (estágio 0) e m_i -> pino 0 (estágio 1) */}
        {laneYs.map((y, idx) => (
          <g key={`base-wire-${idx}`}>
            <line x1="68" y1={y - 8} x2="218" y2={y - 8} stroke={INK} strokeWidth="1.3" />
            <line x1="282" y1={y} x2="310" y2={y} stroke={INK} strokeWidth="1.3" />
            <path d={`M 310 ${y} L 310 ${y - 8} L 460 ${y - 8}`} fill="none" stroke={INK} strokeWidth="1.3" />
          </g>
        ))}

        {/* Derivações de deslocamento Estágio 0 (+1 para cima) com pistas verticais escalonadas */}
        {[0, 1, 2].map((destIdx) => {
          const srcIdx = destIdx + 1;
          const tx = s0Tracks[destIdx];
          const srcY = laneYs[srcIdx] - 8;
          const dstY = laneYs[destIdx] + 8;
          return (
            <g key={`s0-shift-${destIdx}`}>
              <path d={`M ${tx} ${srcY} L ${tx} ${dstY} L 218 ${dstY}`} fill="none" stroke={PAPER} strokeWidth="4.2" />
              <path d={`M ${tx} ${srcY} L ${tx} ${dstY} L 218 ${dstY}`} fill="none" stroke={COBALT} strokeWidth="1.3" />
              <circle cx={tx} cy={srcY} r="2.3" fill={COBALT_DARK} />
            </g>
          );
        })}
        {/* Constante 0 no pino 1 de MUX₀ (estágio 0) */}
        <text x="184" y={laneYs[3] + 11.5} textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
          0
        </text>
        <line x1="190" y1={laneYs[3] + 8} x2="218" y2={laneYs[3] + 8} stroke={MUTED} strokeWidth="1.25" />

        {/* Derivações de deslocamento Estágio 1 (+2 para cima) com pistas verticais escalonadas */}
        {[0, 1].map((destIdx) => {
          const srcIdx = destIdx + 2;
          const tx = s1Tracks[destIdx];
          const srcY = laneYs[srcIdx] - 8;
          const dstY = laneYs[destIdx] + 8;
          return (
            <g key={`s1-shift-${destIdx}`}>
              <path d={`M ${tx} ${srcY} L ${tx} ${dstY} L 460 ${dstY}`} fill="none" stroke={PAPER} strokeWidth="4.2" />
              <path d={`M ${tx} ${srcY} L ${tx} ${dstY} L 460 ${dstY}`} fill="none" stroke={COBALT} strokeWidth="1.3" />
              <circle cx={tx} cy={srcY} r="2.3" fill={COBALT_DARK} />
            </g>
          );
        })}
        {/* Constantes 0 nos pinos 1 de MUX₁ e MUX₀ (estágio 1) */}
        {[2, 3].map((idx) => (
          <g key={`s1-zero-${idx}`}>
            <text x="428" y={laneYs[idx] + 11.5} textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
              0
            </text>
            <line x1="434" y1={laneYs[idx] + 8} x2="460" y2={laneYs[idx] + 8} stroke={MUTED} strokeWidth="1.25" />
          </g>
        ))}

        {/* Entradas d₃..d₀, trapézios MUX 2:1 (estágios 0 e 1) e saídas y₃..y₀ */}
        {laneYs.map((y, idx) => {
          const bit = 3 - idx;
          return (
            <g key={bit}>
              {/* Entrada d_i */}
              <text x="58" y={y - 4.5} textAnchor="end" fontFamily={MONO} fontSize="10.4" fontWeight="700" fill={INK}>
                {renderSvgText(`d_${bit}`)}
              </text>

              {/* MUX 2:1 estágio 0 (trapézio) */}
              <MuxGate x={218} y={y - 24} w={64} h={48} taper={14} label="MUX" pins={["0", "1"]} strokeWidth={1.35} />

              {/* MUX 2:1 estágio 1 (trapézio) */}
              <MuxGate x={460} y={y - 24} w={64} h={48} taper={14} highlight label="MUX" pins={["0", "1"]} strokeWidth={1.35} />

              {/* Saída y_i */}
              <line x1="524" y1={y} x2="604" y2={y} stroke={COBALT_DARK} strokeWidth="1.4" />
              <ArrowHead x={606} y={y} dir="right" color={COBALT_DARK} size={3.4} />
              <text x="616" y={y + 3.5} fontFamily={MONO} fontSize="10.4" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`y_${bit}`)}
              </text>
            </g>
          );
        })}

        {/* Pílulas de controle s₀ e s₁ */}
        <ellipse cx="250" cy="370" rx="54" ry="12" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.25" />
        <text x="250" y="373.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          {renderSvgText("s_0 (+0 ou +1)")}
        </text>

        <ellipse cx="492" cy="370" rx="54" ry="12" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="492" y="373.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("s_1 (+0 ou +2)")}
        </text>

        {/* Legenda compacta */}
        <text x="340" y="400" textAnchor="middle" fontFamily={SERIF} fontSize="10.2" fontStyle="italic" fill={MUTED}>
          s = 0 mantém a posição (pino 0) · s = 1 desloca à esquerda (pino 1)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.10a: Decodificador 2→4 interativo com Enable, trilhos complementares e saídas one-hot.
 */
export function Decoder2To4Diagram({
  caption = "Figura 6.10a: Decodificador 2 → 4 com Enable ativo-alto: dois inversores e quatro portas AND de três entradas.",
}: DiagramProps) {
  const [en, setEn] = useState<0 | 1>(1);
  const [a1, setA1] = useState<0 | 1>(0);
  const [a0, setA0] = useState<0 | 1>(0);

  const railX = {
    en: 72,
    a1: 138,
    a1n: 206,
    a0: 276,
    a0n: 344,
  };
  const terms = [
    { y: 156, taps: [railX.en, railX.a1n, railX.a0n], label: "Y_0 = EN·¬A_1·¬A_0" },
    { y: 206, taps: [railX.en, railX.a1n, railX.a0], label: "Y_1 = EN·¬A_1·A_0" },
    { y: 256, taps: [railX.en, railX.a1, railX.a0n], label: "Y_2 = EN·A_1·¬A_0" },
    { y: 306, taps: [railX.en, railX.a1, railX.a0], label: "Y_3 = EN·A_1·A_0" },
  ];

  const railActive = (rx: number) => {
    if (rx === railX.en) return en === 1;
    if (rx === railX.a1) return a1 === 1;
    if (rx === railX.a1n) return a1 === 0;
    if (rx === railX.a0) return a0 === 1;
    return a0 === 0;
  };

  const code = (a1 << 1) | a0;
  const gateX = 420;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 396" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="396" fill={PAPER} />

        <text x="28" y="28" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={INK}>
          DECODIFICADOR 2 → 4 (PORTAS)
        </text>
        <text x="652" y="28" textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          one-hot
        </text>

        {/* Balls de entrada EN, A1 e A0 */}
        <BitInputBall x={railX.en} y={66} label="EN" value={en} onToggle={() => setEn(en === 1 ? 0 : 1)} ariaLabel={`Alternar Enable (atual ${en})`} labelY={42} />
        <BitInputBall x={railX.a1} y={66} label="A_1" value={a1} onToggle={() => setA1(a1 === 1 ? 0 : 1)} ariaLabel={`Alternar A1 (atual ${a1})`} labelY={42} />
        <BitInputBall x={railX.a0} y={66} label="A_0" value={a0} onToggle={() => setA0(a0 === 1 ? 0 : 1)} ariaLabel={`Alternar A0 (atual ${a0})`} labelY={42} />

        <text x={railX.a1n} y="86" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={a1 === 0 ? COBALT_DARK : MUTED}>
          {renderSvgText("¬A_1")}
        </text>
        <text x={railX.a0n} y="86" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={a0 === 0 ? COBALT_DARK : MUTED}>
          {renderSvgText("¬A_0")}
        </text>

        {/* Trilhos verticais */}
        <Wire d={`M ${railX.en} 66 L ${railX.en} 322`} active={en === 1} width={1.5} />
        <Wire d={`M ${railX.a1} 66 L ${railX.a1} 322`} active={a1 === 1} width={1.5} />
        <Wire d={`M ${railX.a0} 66 L ${railX.a0} 322`} active={a0 === 1} width={1.5} />

        {/* Inversores A1 e A0 */}
        <Wire d={`M ${railX.a1} 110 L 148 110`} active={a1 === 1} />
        <Junction x={railX.a1} y={110} active={a1 === 1} r={2.6} />
        <NotGate x={148} y={110} w={36} h={24} bubbleR={3.4} active={a1 === 0} />
        <Wire d={`M 184 110 L ${railX.a1n} 110`} active={a1 === 0} />
        <Wire d={`M ${railX.a1n} 110 L ${railX.a1n} 322`} active={a1 === 0} width={1.5} />

        <Wire d={`M ${railX.a0} 110 L 286 110`} active={a0 === 1} />
        <Junction x={railX.a0} y={110} active={a0 === 1} r={2.6} />
        <NotGate x={286} y={110} w={36} h={24} bubbleR={3.4} active={a0 === 0} />
        <Wire d={`M 322 110 L ${railX.a0n} 110`} active={a0 === 0} />
        <Wire d={`M ${railX.a0n} 110 L ${railX.a0n} 322`} active={a0 === 0} width={1.5} />

        {/* Quatro termos AND e saídas Y0..Y3 */}
        {terms.map((term, idx) => {
          const active = term.taps.every((rx) => railActive(rx));
          return (
            <g key={idx}>
              {[-9, 0, 9].map((dy, ti) => {
                const rx = term.taps[ti];
                const tapActive = railActive(rx);
                return (
                  <g key={ti}>
                    <Junction x={rx} y={term.y + dy} active={tapActive} r={2.4} />
                    <Wire d={`M ${rx} ${term.y + dy} L ${gateX} ${term.y + dy}`} active={tapActive} width={1.35} />
                  </g>
                );
              })}
              <AndGate x={gateX} y={term.y} w={58} h={42} active={active} label="AND" strokeWidth={1.45} fontSize={9.2} />
              <Wire d={`M ${gateX + 58} ${term.y} L 496 ${term.y}`} active={active} width={1.35} />
              <circle cx="506" cy={term.y} r="8.5" fill={active ? COBALT : PAPER_SUBTLE} stroke={active ? COBALT_DARK : INK} strokeWidth="1.5" />
              <text x="506" y={term.y + 3.4} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={active ? PAPER : INK}>
                {active ? "1" : "0"}
              </text>
              <text x="520" y={term.y + 3.2} fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={active ? COBALT_DARK : INK}>
                {renderSvgText(term.label)}
              </text>
            </g>
          );
        })}

        <rect x="28" y="346" width="624" height="30" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
        <text x="340" y="365.5" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText(
            en === 0
              ? "EN = 0 · todas as saídas Y_0..Y_3 permanecem em 0"
              : `EN = 1 · A_1A_0 = ${a1}${a0}₂ · Y_${code} = 1`
          )}
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.10b: Expansão hierárquica 3→8 com dois decodificadores 2→4 e Enable pelo bit A_2.
 */
export function DecoderExpansionDiagram({
  caption = "Figura 6.10b: Expansão 3 → 8 com dois blocos 2 → 4: A_2 habilita um dos blocos via inversor e define a metade ativa.",
}: DiagramProps) {
  const outYs = [118, 162, 206, 250];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 480" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="480" fill={PAPER} />

        <g transform="translate(-434, 0) scale(1.5)">
          <text x="380" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            EXPANSÃO 3 → 8
          </text>
          <text x="652" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            2 × (2→4)
          </text>

          <text x="382" y="114" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_1")}</text>
          <text x="382" y="132" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_0")}</text>
          <line x1="404" y1="111" x2="486" y2="111" stroke={INK} strokeWidth="1.15" />
          <line x1="404" y1="129" x2="486" y2="129" stroke={INK} strokeWidth="1.15" />
          <circle cx="426" cy="111" r="2.1" fill={INK} />
          <path d="M 426 111 L 426 219 L 486 219" fill="none" stroke={INK} strokeWidth="1.15" />
          <circle cx="440" cy="129" r="2.1" fill={INK} />
          <path d="M 440 129 L 440 237 L 486 237" fill="none" stroke={INK} strokeWidth="1.15" />

          <text x="382" y="168" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("A_2")}</text>
          <line x1="404" y1="165" x2="452" y2="165" stroke={COBALT_DARK} strokeWidth="1.25" />
          <circle cx="416" cy="165" r="2.2" fill={COBALT_DARK} />
          <path d="M 416 165 L 416 150 L 452 150" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
          <NotGate x={452} y={150} highlight />
          <line x1="474" y1="150" x2="486" y2="150" stroke={COBALT_DARK} strokeWidth="1.2" />
          <path d="M 452 165 L 452 258 L 486 258" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />

          <rect x="486" y="88" width="98" height="76" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
          <text x="535" y="118" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
            DEC 2 → 4
          </text>
          <text x="535" y="133" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
            (metade baixa)
          </text>
          <text x="492" y="153" fontFamily={MONO} fontSize="7.2" fontWeight="700" fill={COBALT_DARK}>
            EN
          </text>
          {outYs.map((_, i) => (
            <g key={`lo-${i}`}>
              <line x1="584" y1={98 + i * 18} x2="610" y2={98 + i * 18} stroke={INK} strokeWidth="1.15" />
              <text x="615" y={101 + i * 18} fontFamily={MONO} fontSize="8" fontWeight="600" fill={INK}>
                {renderSvgText(`Y_${i}`)}
              </text>
            </g>
          ))}

          <rect x="486" y="196" width="98" height="76" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.25" />
          <text x="535" y="226" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
            DEC 2 → 4
          </text>
          <text x="535" y="241" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
            (metade alta)
          </text>
          <text x="492" y="261" fontFamily={MONO} fontSize="7.2" fontWeight="700" fill={COBALT_DARK}>
            EN
          </text>
          {outYs.map((_, i) => (
            <g key={`hi-${i}`}>
              <line x1="584" y1={206 + i * 18} x2="610" y2={206 + i * 18} stroke={COBALT_DARK} strokeWidth="1.15" />
              <text x="615" y={209 + i * 18} fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`Y_${i + 4}`)}
              </text>
            </g>
          ))}

          <rect x="380" y="282" width="272" height="28" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
          <text x="516" y="299.5" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("A_2 = 0 ativa Y_0..Y_3 · A_2 = 1 ativa Y_4..Y_7")}</text>
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.12a: Multiplexador 2:1 interativo em portas NOT, AND e OR.
 */
export function Mux2To1Diagram({
  caption = "Figura 6.12a: MUX 2:1 com portas NOT, AND e OR: Y = ¬S·D_0 + S·D_1.",
}: DiagramProps) {
  const [d0, setD0] = useState<0 | 1>(0);
  const [d1, setD1] = useState<0 | 1>(1);
  const [s, setS] = useState<0 | 1>(0);
  const nS = (s === 0 ? 1 : 0) as 0 | 1;
  const p0 = (d0 === 1 && nS === 1 ? 1 : 0) as 0 | 1;
  const p1 = (d1 === 1 && s === 1 ? 1 : 0) as 0 | 1;
  const y = (p0 | p1) as 0 | 1;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 340" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="340" fill={PAPER} />

        <g transform="translate(72, -8) scale(1.55)">
          <text x="28" y="38" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            MUX 2:1 (PORTAS LÓGICAS)
          </text>
          <text x="326" y="38" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            1 seletor
          </text>

          <BitInputBall x={42} y={100} label="D_0" value={d0} onToggle={() => setD0(d0 === 1 ? 0 : 1)} ariaLabel={`Alternar D0 (atual ${d0})`} labelX={16} labelY={103.5} labelAnchor="end" r={9.5} />
          <BitInputBall x={42} y={160} label="D_1" value={d1} onToggle={() => setD1(d1 === 1 ? 0 : 1)} ariaLabel={`Alternar D1 (atual ${d1})`} labelX={16} labelY={163.5} labelAnchor="end" r={9.5} />
          <BitInputBall x={42} y={203} label="S" value={s} onToggle={() => setS(s === 1 ? 0 : 1)} ariaLabel={`Alternar S (atual ${s})`} labelX={16} labelY={206.5} labelAnchor="end" r={9.5} />

          <Wire d="M 52 100 L 150 100" active={d0 === 1} width={1.2} />
          <Wire d="M 52 160 L 150 160" active={d1 === 1} width={1.2} />

          <Wire d="M 52 203 L 82 203 L 82 110 L 96 110" active={s === 1} width={1.2} />
          <NotGate x={96} y={110} w={22} h={18} bubbleR={3} active={nS === 1} />
          <Wire d="M 118 110 L 150 110" active={nS === 1} width={1.2} />

          <Wire d="M 82 203 L 132 203 L 132 170 L 150 170" active={s === 1} width={1.2} />
          <Junction x={82} y={203} active={s === 1} r={2.2} />

          <AndGate x={150} y={105} active={p0 === 1} label="AND" />
          <AndGate x={150} y={165} active={p1 === 1} label="AND" />

          <Wire d="M 178 105 L 204 105 L 204 130 L 222 130" active={p0 === 1} width={1.2} />
          <Wire d="M 178 165 L 204 165 L 204 140 L 222 140" active={p1 === 1} width={1.2} />
          <OrGate x={219} y={135} active={y === 1} label="OR" />
          <Wire d="M 247 135 L 306 135" active={y === 1} width={1.35} />
          <ArrowHead x={308} y={135} dir="right" color={y === 1 ? COBALT_DARK : INK} />
          <text x="314" y="138" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={y === 1 ? COBALT_DARK : INK}>
            {`Y = ${y}`}
          </text>

        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.12b: Árvore MUX 4:1 interativa com três MUX 2:1 em dois níveis.
 */
export function Mux4To1TreeDiagram({
  caption = "Figura 6.12b: Árvore de três MUX 2:1 formando um MUX 4:1, com S_0 no primeiro nível e S_1 no segundo.",
}: DiagramProps) {
  const [d0, setD0] = useState<0 | 1>(1);
  const [d1, setD1] = useState<0 | 1>(0);
  const [d2, setD2] = useState<0 | 1>(1);
  const [d3, setD3] = useState<0 | 1>(0);
  const [s0, setS0] = useState<0 | 1>(0);
  const [s1, setS1] = useState<0 | 1>(0);

  const mux0Out = (s0 === 0 ? d0 : d1) as 0 | 1;
  const mux1Out = (s0 === 0 ? d2 : d3) as 0 | 1;
  const yOut = (s1 === 0 ? mux0Out : mux1Out) as 0 | 1;
  const selected = (s1 << 1) | s0;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 480" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="480" fill={PAPER} />

        <text x="28" y="32" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={INK}>
          ÁRVORE MUX 4:1
        </text>
        <text x="652" y="32" textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          3 × MUX 2:1
        </text>

        {/* Entradas D0..D3 */}
        <BitInputBall x={72} y={118} label="D_0" value={d0} onToggle={() => setD0(d0 === 1 ? 0 : 1)} ariaLabel={`Alternar D0 (atual ${d0})`} labelX={48} labelY={121.5} labelAnchor="end" />
        <BitInputBall x={72} y={152} label="D_1" value={d1} onToggle={() => setD1(d1 === 1 ? 0 : 1)} ariaLabel={`Alternar D1 (atual ${d1})`} labelX={48} labelY={155.5} labelAnchor="end" />
        <BitInputBall x={72} y={276} label="D_2" value={d2} onToggle={() => setD2(d2 === 1 ? 0 : 1)} ariaLabel={`Alternar D2 (atual ${d2})`} labelX={48} labelY={279.5} labelAnchor="end" />
        <BitInputBall x={72} y={310} label="D_3" value={d3} onToggle={() => setD3(d3 === 1 ? 0 : 1)} ariaLabel={`Alternar D3 (atual ${d3})`} labelX={48} labelY={313.5} labelAnchor="end" />

        <Wire d="M 82 118 L 230 118" active={d0 === 1} width={1.5} />
        <Wire d="M 82 152 L 230 152" active={d1 === 1} width={1.5} />
        <Wire d="M 82 276 L 230 276" active={d2 === 1} width={1.5} />
        <Wire d="M 82 310 L 230 310" active={d3 === 1} width={1.5} />

        {/* Primeiro nível: dois MUX 2:1 controlados por S0 */}
        <MuxGate x={230} y={84} w={88} h={102} taper={14} label="MUX" sublabel="2:1" pins={["0", "1"]} active={mux0Out === 1} strokeWidth={1.35} />
        <MuxGate x={230} y={242} w={88} h={102} taper={14} label="MUX" sublabel="2:1" pins={["0", "1"]} active={mux1Out === 1} strokeWidth={1.35} />

        {/* Ligações do primeiro para o segundo nível */}
        <Wire d="M 318 135 L 374 135 L 374 204 L 430 204" active={mux0Out === 1} width={1.45} />
        <Wire d="M 318 293 L 374 293 L 374 240 L 430 240" active={mux1Out === 1} width={1.45} />

        {/* MUX final controlado por S1 */}
        <MuxGate x={430} y={168} w={96} h={108} taper={14} label="MUX" sublabel="2:1" pins={["0", "1"]} active={yOut === 1} strokeWidth={1.45} />

        <Wire d="M 526 222 L 604 222" active={yOut === 1} width={1.5} />
        <ArrowHead x={606} y={222} dir="right" color={yOut === 1 ? COBALT_DARK : INK} size={3.6} />
        <text x="614" y="226" fontFamily={MONO} fontSize="11" fontWeight="700" fill={yOut === 1 ? COBALT_DARK : INK}>
          {`Y = ${yOut}`}
        </text>

        {/* Seletor S0 entre os dois níveis e seletor S1 na base */}
        <Wire d="M 274 214 L 274 179" active={s0 === 1} width={1.35} />
        <Wire d="M 274 214 L 274 249" active={s0 === 1} width={1.35} />
        <BitInputBall x={274} y={214} label="S_0 (LSB)" value={s0} onToggle={() => setS0(s0 === 1 ? 0 : 1)} ariaLabel={`Alternar S0 (atual ${s0})`} labelX={248} labelY={217.5} labelAnchor="end" />

        <Wire d="M 480 402 L 480 269" active={s1 === 1} width={1.35} />
        <BitInputBall x={480} y={402} label="S_1 (MSB)" value={s1} onToggle={() => setS1(s1 === 1 ? 0 : 1)} ariaLabel={`Alternar S1 (atual ${s1})`} labelX={504} labelY={405.5} labelAnchor="start" />

        {/* Rodapé com leitura atual */}
        <rect x="28" y="430" width="624" height="36" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
        <text x="340" y="447" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText(`S_1 S_0 = ${s1}${s0}₂ → Y = D_${selected} = ${yOut}`)}
        </text>
        <text x="340" y="460" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          Generalização: MUX 2ᵏ:1 exige 2ᵏ − 1 blocos 2:1
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.17: ALU combinacional interativa com seleção por ALUOp e flags N, Z, C e V.
 */
export function AluArchitectureDiagram({
  caption = "Figura 6.17: ALU combinacional de n bits: somador/subtrator, unidade lógica e shifter selecionados por ALUOp[3:0], com flags N, Z, C e V.",
}: DiagramProps) {
  return <AluArchitectureInteractive caption={caption} />;
}
