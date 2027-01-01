import { useState } from "react";
import { renderRichText } from "../RichText";
import {
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  DiagramFigure,
  DiagramProps,
  INK,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
  SERIF,
  useSvgPrefix,
} from "./diagramTheme";
import {
  AndGate,
  NandGate as SharedNandGate,
  NorGate as SharedNorGate,
  NotGate,
  OrGate,
  XorGate,
} from "./LogicGates";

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
 * Símbolo geométrico de porta NAND (33×28) delegando à biblioteca compartilhada.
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
  return (
    <SharedNandGate
      x={x}
      y={cy}
      w={33}
      h={28}
      bubbleR={3.5}
      highlight={highlight}
      label={label}
    />
  );
}

function GatePin({
  x,
  y,
  label,
  active,
  ariaLabel,
  onClick,
}: {
  x: number;
  y: number;
  label: 0 | 1;
  active: boolean;
  ariaLabel: string;
  onClick: () => void;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      style={{ cursor: "pointer", outline: "none" }}
    >
      <circle
        cx={x}
        cy={y}
        r={14}
        fill="none"
        stroke={active ? COBALT : RULE_STRONG}
        strokeDasharray="2.5 2"
        strokeWidth={1}
        opacity={0.75}
      />
      <circle
        cx={x}
        cy={y}
        r={10.5}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : INK}
        strokeWidth={1.6}
      />
      <text
        x={x}
        y={y + 3.8}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="10.5"
        fontWeight="700"
        fill={active ? PAPER : INK}
        style={{ pointerEvents: "none" }}
      >
        {label}
      </text>
    </g>
  );
}

function GateOutputPin({
  x,
  y,
  value,
}: {
  x: number;
  y: number;
  value: 0 | 1;
}) {
  const active = value === 1;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={10.5}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : RULE_STRONG}
        strokeWidth={1.6}
      />
      <text
        x={x}
        y={y + 3.8}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="10.5"
        fontWeight="700"
        fill={active ? PAPER : INK}
      >
        {value}
      </text>
    </g>
  );
}

/**
 * 4.1 — Porta lógica NOT isolada com pino clicável.
 */
export function NotGateDiagram({
  caption = "Figura 4.2: Porta lógica NOT (inversor): símbolo triangular com bolha de inversão na saída.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(0);
  const out: 0 | 1 = a === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 54 680 120" caption={caption}>
      <rect x="0" y="54" width="680" height="120" fill={PAPER} />

      <text x="164" y="114" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="110" x2="298" y2="110" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={110}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <NotGate x={298} y={110} w={82} h={58} bubbleR={7.2} strokeWidth={2} active={out === 1} />

      <line x1="380" y1="110" x2="478" y2="110" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.4 : 1.8} />
      <GateOutputPin x={490} y={110} value={out} />
      <text x="514" y="114" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        ¬A
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.1 — Porta lógica AND isolada com pinos clicáveis.
 */
export function AndGateDiagram({
  caption = "Figura 4.3: Porta lógica AND: dorso reto e frente arredondada, com saída 1 somente quando A = 1 e B = 1.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(1);
  const out: 0 | 1 = a === 1 && b === 1 ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 56 680 132" caption={caption}>
      <rect x="0" y="56" width="680" height="132" fill={PAPER} />

      <text x="164" y="102" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="98" x2="300" y2="98" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={98}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <text x="164" y="142" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="202" y1="138" x2="300" y2="138" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={138}
        label={b}
        active={b === 1}
        ariaLabel={`Alternar entrada B (atual ${b})`}
        onClick={() => setB((v) => (v === 1 ? 0 : 1))}
      />

      <AndGate x={300} y={118} w={76} h={66} strokeWidth={2} active={out === 1} />

      <line x1="376" y1="118" x2="478" y2="118" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.4 : 1.8} />
      <GateOutputPin x={490} y={118} value={out} />
      <text x="514" y="122" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A · B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.1 — Porta lógica OR isolada com pinos clicáveis.
 */
export function OrGateDiagram({
  caption = "Figura 4.4: Porta lógica OR: dorso côncavo e frente em ponta, com saída 1 quando pelo menos uma entrada vale 1.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const out: 0 | 1 = a === 1 || b === 1 ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 56 680 132" caption={caption}>
      <rect x="0" y="56" width="680" height="132" fill={PAPER} />

      <text x="164" y="102" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="98" x2="310" y2="98" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={98}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <text x="164" y="142" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="202" y1="138" x2="310" y2="138" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={138}
        label={b}
        active={b === 1}
        ariaLabel={`Alternar entrada B (atual ${b})`}
        onClick={() => setB((v) => (v === 1 ? 0 : 1))}
      />

      <OrGate x={296} y={118} w={84} h={66} strokeWidth={2} active={out === 1} />

      <line x1="380" y1="118" x2="478" y2="118" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.4 : 1.8} />
      <GateOutputPin x={490} y={118} value={out} />
      <text x="514" y="122" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A + B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.1 — Porta lógica XOR isolada com pinos clicáveis.
 */
export function XorGateDiagram({
  caption = "Figura 4.5: Porta lógica XOR: dorso duplo, com saída 1 apenas quando A e B têm valores opostos.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const out: 0 | 1 = a !== b ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 56 680 132" caption={caption}>
      <rect x="0" y="56" width="680" height="132" fill={PAPER} />

      <text x="164" y="102" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="98" x2="300" y2="98" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={98}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <text x="164" y="142" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="202" y1="138" x2="300" y2="138" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.4 : 1.8} />
      <GatePin
        x={190}
        y={138}
        label={b}
        active={b === 1}
        ariaLabel={`Alternar entrada B (atual ${b})`}
        onClick={() => setB((v) => (v === 1 ? 0 : 1))}
      />

      <XorGate x={290} y={118} w={92} h={66} strokeWidth={2} active={out === 1} />

      <line x1="382" y1="118" x2="478" y2="118" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.4 : 1.8} />
      <GateOutputPin x={490} y={118} value={out} />
      <text x="514" y="122" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A ⊕ B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.2 — 1ª Lei de De Morgan isolada: NAND equivale a OR com entradas invertidas.
 */
export function DeMorganFirstLawDiagram({
  caption = "Figura 4.6: Primeira lei de De Morgan: ¬(A · B) equivale a ¬A + ¬B.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const out: 0 | 1 = !(a === 1 && b === 1) ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 58 680 150" caption={caption}>
      <rect x="0" y="58" width="680" height="150" fill={PAPER} />

      {/* Lado esquerdo: NAND */}
      <text x="64" y="106" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="100" y1="102" x2="148" y2="102" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <GatePin
        x={88}
        y={102}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <text x="64" y="146" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="100" y1="142" x2="148" y2="142" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <GatePin
        x={88}
        y={142}
        label={b}
        active={b === 1}
        ariaLabel={`Alternar entrada B (atual ${b})`}
        onClick={() => setB((v) => (v === 1 ? 0 : 1))}
      />

      <SharedNandGate x={148} y={122} w={74} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} />
      <line x1="222" y1="122" x2="262" y2="122" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={274} y={122} value={out} />
      <text x="182" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={MUTED}>
        NAND: ¬(A · B)
      </text>

      {/* Igualdade central */}
      <text x="340" y="130" textAnchor="middle" fontFamily={MONO} fontSize="22" fontWeight="700" fill={COBALT_DARK}>
        =
      </text>

      {/* Lado direito: OR com entradas invertidas */}
      <text x="394" y="106" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="404" y1="102" x2="444" y2="102" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="451" cy="102" r="6" fill={PAPER} stroke={wire(a === 0)} strokeWidth="1.8" />

      <text x="394" y="146" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="404" y1="142" x2="444" y2="142" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <circle cx="451" cy="142" r="6" fill={PAPER} stroke={wire(b === 0)} strokeWidth="1.8" />

      <OrGate x={448} y={122} w={76} h={58} strokeWidth={1.9} active={out === 1} />
      <line x1="524" y1="122" x2="574" y2="122" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={586} y={122} value={out} />
      <text x="488" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={COBALT_DARK}>
        OR c/ entradas inv.: ¬A + ¬B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.2 — 2ª Lei de De Morgan isolada: NOR equivale a AND com entradas invertidas.
 */
export function DeMorganSecondLawDiagram({
  caption = "Figura 4.7: Segunda lei de De Morgan: ¬(A + B) equivale a ¬A · ¬B.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(0);
  const [b, setB] = useState<0 | 1>(0);
  const out: 0 | 1 = !(a === 1 || b === 1) ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 58 680 150" caption={caption}>
      <rect x="0" y="58" width="680" height="150" fill={PAPER} />

      {/* Lado esquerdo: NOR */}
      <text x="64" y="106" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="100" y1="102" x2="156" y2="102" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <GatePin
        x={88}
        y={102}
        label={a}
        active={a === 1}
        ariaLabel={`Alternar entrada A (atual ${a})`}
        onClick={() => setA((v) => (v === 1 ? 0 : 1))}
      />

      <text x="64" y="146" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="100" y1="142" x2="156" y2="142" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <GatePin
        x={88}
        y={142}
        label={b}
        active={b === 1}
        ariaLabel={`Alternar entrada B (atual ${b})`}
        onClick={() => setB((v) => (v === 1 ? 0 : 1))}
      />

      <SharedNorGate x={144} y={122} w={80} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} />
      <line x1="224" y1="122" x2="262" y2="122" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={274} y={122} value={out} />
      <text x="182" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={MUTED}>
        NOR: ¬(A + B)
      </text>

      {/* Igualdade central */}
      <text x="340" y="130" textAnchor="middle" fontFamily={MONO} fontSize="22" fontWeight="700" fill={COBALT_DARK}>
        =
      </text>

      {/* Lado direito: AND com entradas invertidas */}
      <text x="394" y="106" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="404" y1="102" x2="444" y2="102" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="451" cy="102" r="6" fill={PAPER} stroke={wire(a === 0)} strokeWidth="1.8" />

      <text x="394" y="146" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="404" y1="142" x2="444" y2="142" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <circle cx="451" cy="142" r="6" fill={PAPER} stroke={wire(b === 0)} strokeWidth="1.8" />

      <AndGate x={458} y={122} w={68} h={58} strokeWidth={1.9} active={out === 1} />
      <line x1="526" y1="122" x2="574" y2="122" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={586} y={122} value={out} />
      <text x="488" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={COBALT_DARK}>
        AND c/ entradas inv.: ¬A · ¬B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — NOT com 1 porta NAND (clicável).
 */
export function NandNotDiagram({
  caption = "Figura 4.9: NOT construído com 1 porta NAND ligando as duas entradas ao mesmo sinal A.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(0);
  const out: 0 | 1 = a === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 128" caption={caption}>
      <rect x="0" y="0" width="680" height="128" fill={PAPER} />
      <text x="164" y="68" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="64" x2="256" y2="64" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <path d="M 256 46 L 298 46 M 256 82 L 298 82 M 256 46 L 256 82" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="256" cy="64" r="3.4" fill={wire(a === 1)} />
      <GatePin x={190} y={64} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />

      <SharedNandGate x={298} y={64} w={74} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N1" />

      <line x1="372" y1="64" x2="478" y2="64" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={490} y={64} value={out} />
      <text x="514" y="68" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        ¬A
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — AND com 2 portas NAND (clicável).
 */
export function NandAndDiagram({
  caption = "Figura 4.10: AND construído com 2 portas NAND: a segunda inverte a saída da primeira.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(1);
  const mid: 0 | 1 = a === 1 && b === 1 ? 0 : 1;
  const out: 0 | 1 = mid === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 136" caption={caption}>
      <rect x="0" y="0" width="680" height="136" fill={PAPER} />
      <text x="104" y="54" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="142" y1="50" x2="210" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <GatePin x={130} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />

      <text x="104" y="92" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="142" y1="88" x2="210" y2="88" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <GatePin x={130} y={88} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((v) => (v === 1 ? 0 : 1))} />

      <SharedNandGate x={210} y={69} w={74} h={58} bubbleR={6.5} strokeWidth={1.9} active={mid === 1} label="N1" />

      <line x1="284" y1="69" x2="366" y2="69" stroke={wire(mid === 1)} strokeWidth={mid === 1 ? 2.2 : 1.7} />
      <text x="325" y="56" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(mid === 1)}>
        ¬(A·B)
      </text>
      <path d="M 366 51 L 404 51 M 366 87 L 404 87 M 366 51 L 366 87" fill="none" stroke={wire(mid === 1)} strokeWidth={mid === 1 ? 2.2 : 1.7} />
      <circle cx="366" cy="69" r="3.4" fill={wire(mid === 1)} />

      <SharedNandGate x={404} y={69} w={74} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N2" />

      <line x1="478" y1="69" x2="538" y2="69" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={550} y={69} value={out} />
      <text x="572" y="73" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A · B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — OR com 3 portas NAND (clicável).
 */
export function NandOrDiagram({
  caption = "Figura 4.11: OR construído com 3 portas NAND: N1 e N2 invertem A e B antes de N3.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const na: 0 | 1 = a === 1 ? 0 : 1;
  const nb: 0 | 1 = b === 1 ? 0 : 1;
  const out: 0 | 1 = a === 1 || b === 1 ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 184" caption={caption}>
      <rect x="0" y="0" width="680" height="184" fill={PAPER} />
      {/* A -> N1 */}
      <text x="92" y="54" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="130" y1="50" x2="176" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <path d="M 176 35 L 210 35 M 176 65 L 210 65 M 176 35 L 176 65" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="176" cy="50" r="3.2" fill={wire(a === 1)} />
      <GatePin x={118} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />
      <SharedNandGate x={210} y={50} w={68} h={50} bubbleR={6} strokeWidth={1.9} active={na === 1} label="N1" />

      {/* B -> N2 */}
      <text x="92" y="138" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="130" y1="134" x2="176" y2="134" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <path d="M 176 119 L 210 119 M 176 149 L 210 149 M 176 119 L 176 149" fill="none" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <circle cx="176" cy="134" r="3.2" fill={wire(b === 1)} />
      <GatePin x={118} y={134} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((v) => (v === 1 ? 0 : 1))} />
      <SharedNandGate x={210} y={134} w={68} h={50} bubbleR={6} strokeWidth={1.9} active={nb === 1} label="N2" />

      {/* N1, N2 -> N3 */}
      <path d="M 278 50 L 344 50 L 344 76 L 392 76" fill="none" stroke={wire(na === 1)} strokeWidth={na === 1 ? 2.2 : 1.7} />
      <text x="312" y="40" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(na === 1)}>
        ¬A
      </text>
      <path d="M 278 134 L 344 134 L 344 108 L 392 108" fill="none" stroke={wire(nb === 1)} strokeWidth={nb === 1 ? 2.2 : 1.7} />
      <text x="312" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(nb === 1)}>
        ¬B
      </text>

      <SharedNandGate x={392} y={92} w={74} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N3" />

      <line x1="466" y1="92" x2="538" y2="92" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={550} y={92} value={out} />
      <text x="572" y="96" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A + B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — XOR com 4 portas NAND (clicável).
 */
export function NandXorDiagram({
  caption = "Figura 4.12: XOR construído com 4 portas NAND reaproveitando o nó intermediário T = A NAND B.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const t: 0 | 1 = a === 1 && b === 1 ? 0 : 1;
  const u: 0 | 1 = a === 1 && t === 1 ? 0 : 1;
  const v: 0 | 1 = b === 1 && t === 1 ? 0 : 1;
  const out: 0 | 1 = u === 1 && v === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 214" caption={caption}>
      <rect x="0" y="0" width="680" height="214" fill={PAPER} />
      {/* A */}
      <text x="58" y="54" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="94" y1="50" x2="326" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.1 : 1.65} />
      <path d="M 134 50 L 134 94 L 182 94" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.1 : 1.65} />
      <circle cx="134" cy="50" r="3.2" fill={wire(a === 1)} />
      <GatePin x={82} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((x) => (x === 1 ? 0 : 1))} />

      {/* B */}
      <text x="58" y="168" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="94" y1="164" x2="326" y2="164" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.1 : 1.65} />
      <path d="M 134 164 L 134 120 L 182 120" fill="none" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.1 : 1.65} />
      <circle cx="134" cy="164" r="3.2" fill={wire(b === 1)} />
      <GatePin x={82} y={164} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((x) => (x === 1 ? 0 : 1))} />

      {/* N1 -> T */}
      <SharedNandGate x={182} y={107} w={66} h={50} bubbleR={6} strokeWidth={1.85} active={t === 1} label="N1" />
      <line x1="248" y1="107" x2="286" y2="107" stroke={wire(t === 1)} strokeWidth={t === 1 ? 2.1 : 1.65} />
      <text x="267" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(t === 1)}>
        T
      </text>
      <path d="M 286 76 L 326 76 M 286 138 L 326 138 M 286 76 L 286 138" fill="none" stroke={wire(t === 1)} strokeWidth={t === 1 ? 2.1 : 1.65} />
      <circle cx="286" cy="107" r="3.2" fill={wire(t === 1)} />

      {/* N2 -> U, N3 -> V */}
      <SharedNandGate x={326} y={63} w={66} h={50} bubbleR={6} strokeWidth={1.85} active={u === 1} label="N2" />
      <SharedNandGate x={326} y={151} w={66} h={50} bubbleR={6} strokeWidth={1.85} active={v === 1} label="N3" />

      <path d="M 392 63 L 434 63 L 434 94 L 474 94" fill="none" stroke={wire(u === 1)} strokeWidth={u === 1 ? 2.1 : 1.65} />
      <text x="415" y="53" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(u === 1)}>
        U
      </text>
      <path d="M 392 151 L 434 151 L 434 120 L 474 120" fill="none" stroke={wire(v === 1)} strokeWidth={v === 1 ? 2.1 : 1.65} />
      <text x="415" y="168" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(v === 1)}>
        V
      </text>

      {/* N4 -> A⊕B */}
      <SharedNandGate x={474} y={107} w={68} h={52} bubbleR={6} strokeWidth={1.9} active={out === 1} label="N4" />
      <line x1="542" y1="107" x2="576" y2="107" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={588} y={107} value={out} />
      <text x="610" y="111" textAnchor="start" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(out === 1)}>
        A ⊕ B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — NOT com 1 porta NOR (clicável).
 */
export function NorNotDiagram({
  caption = "Figura 4.13: NOT construído com 1 porta NOR ligando as duas entradas ao mesmo sinal A.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(0);
  const out: 0 | 1 = a === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 128" caption={caption}>
      <rect x="0" y="0" width="680" height="128" fill={PAPER} />
      <text x="164" y="68" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="202" y1="64" x2="256" y2="64" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <path d="M 256 46 L 306 46 M 256 82 L 306 82 M 256 46 L 256 82" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="256" cy="64" r="3.4" fill={wire(a === 1)} />
      <GatePin x={190} y={64} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />

      <SharedNorGate x={294} y={64} w={80} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N1" />

      <line x1="374" y1="64" x2="478" y2="64" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={490} y={64} value={out} />
      <text x="514" y="68" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        ¬A
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — OR com 2 portas NOR (clicável).
 */
export function NorOrDiagram({
  caption = "Figura 4.14: OR construído com 2 portas NOR: a segunda inverte a saída da primeira.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const mid: 0 | 1 = a === 1 || b === 1 ? 0 : 1;
  const out: 0 | 1 = mid === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 136" caption={caption}>
      <rect x="0" y="0" width="680" height="136" fill={PAPER} />
      <text x="104" y="54" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="142" y1="50" x2="218" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <GatePin x={130} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />

      <text x="104" y="92" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="142" y1="88" x2="218" y2="88" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <GatePin x={130} y={88} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((v) => (v === 1 ? 0 : 1))} />

      <SharedNorGate x={206} y={69} w={80} h={58} bubbleR={6.5} strokeWidth={1.9} active={mid === 1} label="N1" />

      <line x1="286" y1="69" x2="366" y2="69" stroke={wire(mid === 1)} strokeWidth={mid === 1 ? 2.2 : 1.7} />
      <text x="326" y="56" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(mid === 1)}>
        ¬(A+B)
      </text>
      <path d="M 366 51 L 412 51 M 366 87 L 412 87 M 366 51 L 366 87" fill="none" stroke={wire(mid === 1)} strokeWidth={mid === 1 ? 2.2 : 1.7} />
      <circle cx="366" cy="69" r="3.4" fill={wire(mid === 1)} />

      <SharedNorGate x={400} y={69} w={80} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N2" />

      <line x1="480" y1="69" x2="538" y2="69" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={550} y={69} value={out} />
      <text x="572" y="73" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A + B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — AND com 3 portas NOR (clicável).
 */
export function NorAndDiagram({
  caption = "Figura 4.15: AND construído com 3 portas NOR: N1 e N2 invertem A e B antes de N3.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(1);
  const na: 0 | 1 = a === 1 ? 0 : 1;
  const nb: 0 | 1 = b === 1 ? 0 : 1;
  const out: 0 | 1 = a === 1 && b === 1 ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 184" caption={caption}>
      <rect x="0" y="0" width="680" height="184" fill={PAPER} />
      <text x="92" y="54" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="130" y1="50" x2="176" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <path d="M 176 35 L 218 35 M 176 65 L 218 65 M 176 35 L 176 65" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.2 : 1.7} />
      <circle cx="176" cy="50" r="3.2" fill={wire(a === 1)} />
      <GatePin x={118} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((v) => (v === 1 ? 0 : 1))} />
      <SharedNorGate x={206} y={50} w={74} h={50} bubbleR={6} strokeWidth={1.9} active={na === 1} label="N1" />

      <text x="92" y="138" textAnchor="end" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="130" y1="134" x2="176" y2="134" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <path d="M 176 119 L 218 119 M 176 149 L 218 149 M 176 119 L 176 149" fill="none" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.2 : 1.7} />
      <circle cx="176" cy="134" r="3.2" fill={wire(b === 1)} />
      <GatePin x={118} y={134} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((v) => (v === 1 ? 0 : 1))} />
      <SharedNorGate x={206} y={134} w={74} h={50} bubbleR={6} strokeWidth={1.9} active={nb === 1} label="N2" />

      <path d="M 280 50 L 344 50 L 344 76 L 400 76" fill="none" stroke={wire(na === 1)} strokeWidth={na === 1 ? 2.2 : 1.7} />
      <text x="312" y="40" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(na === 1)}>
        ¬A
      </text>
      <path d="M 280 134 L 344 134 L 344 108 L 400 108" fill="none" stroke={wire(nb === 1)} strokeWidth={nb === 1 ? 2.2 : 1.7} />
      <text x="312" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={wire(nb === 1)}>
        ¬B
      </text>

      <SharedNorGate x={388} y={92} w={80} h={58} bubbleR={6.5} strokeWidth={1.9} active={out === 1} label="N3" />

      <line x1="468" y1="92" x2="538" y2="92" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={550} y={92} value={out} />
      <text x="572" y="96" textAnchor="start" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(out === 1)}>
        A · B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.4 — XOR com 5 portas NOR (4 NOR geram XNOR + 1 inversor NOR).
 */
export function NorXorDiagram({
  caption = "Figura 4.16: XOR construído com 5 portas NOR: N1–N4 geram XNOR (W) e N5 inverte o resultado.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const t: 0 | 1 = a === 1 || b === 1 ? 0 : 1;
  const u: 0 | 1 = a === 1 || t === 1 ? 0 : 1;
  const v: 0 | 1 = b === 1 || t === 1 ? 0 : 1;
  const w: 0 | 1 = u === 1 || v === 1 ? 0 : 1;
  const out: 0 | 1 = w === 1 ? 0 : 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 214" caption={caption}>
      <rect x="0" y="0" width="680" height="214" fill={PAPER} />
      {/* A */}
      <text x="42" y="54" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(a === 1)}>
        A
      </text>
      <line x1="76" y1="50" x2="278" y2="50" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.1 : 1.6} />
      <path d="M 106 50 L 106 94 L 154 94" fill="none" stroke={wire(a === 1)} strokeWidth={a === 1 ? 2.1 : 1.6} />
      <circle cx="106" cy="50" r="3" fill={wire(a === 1)} />
      <GatePin x={64} y={50} label={a} active={a === 1} ariaLabel={`Alternar entrada A (atual ${a})`} onClick={() => setA((x) => (x === 1 ? 0 : 1))} />

      {/* B */}
      <text x="42" y="168" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(b === 1)}>
        B
      </text>
      <line x1="76" y1="164" x2="278" y2="164" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.1 : 1.6} />
      <path d="M 106 164 L 106 120 L 154 120" fill="none" stroke={wire(b === 1)} strokeWidth={b === 1 ? 2.1 : 1.6} />
      <circle cx="106" cy="164" r="3" fill={wire(b === 1)} />
      <GatePin x={64} y={164} label={b} active={b === 1} ariaLabel={`Alternar entrada B (atual ${b})`} onClick={() => setB((x) => (x === 1 ? 0 : 1))} />

      {/* N1 -> T' */}
      <SharedNorGate x={144} y={107} w={66} h={46} bubbleR={5.5} strokeWidth={1.8} active={t === 1} label="N1" />
      <line x1="210" y1="107" x2="240" y2="107" stroke={wire(t === 1)} strokeWidth={t === 1 ? 2.1 : 1.6} />
      <text x="225" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(t === 1)}>
        T&apos;
      </text>
      <path d="M 240 74 L 278 74 M 240 140 L 278 140 M 240 74 L 240 140" fill="none" stroke={wire(t === 1)} strokeWidth={t === 1 ? 2.1 : 1.6} />
      <circle cx="240" cy="107" r="3" fill={wire(t === 1)} />

      {/* N2 -> U', N3 -> V' */}
      <SharedNorGate x={268} y={62} w={66} h={46} bubbleR={5.5} strokeWidth={1.8} active={u === 1} label="N2" />
      <SharedNorGate x={268} y={152} w={66} h={46} bubbleR={5.5} strokeWidth={1.8} active={v === 1} label="N3" />

      <path d="M 334 62 L 364 62 L 364 95 L 398 95" fill="none" stroke={wire(u === 1)} strokeWidth={u === 1 ? 2.1 : 1.6} />
      <text x="350" y="52" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(u === 1)}>
        U&apos;
      </text>
      <path d="M 334 152 L 364 152 L 364 119 L 398 119" fill="none" stroke={wire(v === 1)} strokeWidth={v === 1 ? 2.1 : 1.6} />
      <text x="350" y="168" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(v === 1)}>
        V&apos;
      </text>

      {/* N4 -> W */}
      <SharedNorGate x={388} y={107} w={66} h={46} bubbleR={5.5} strokeWidth={1.8} active={w === 1} label="N4" />
      <line x1="454" y1="107" x2="484" y2="107" stroke={wire(w === 1)} strokeWidth={w === 1 ? 2.1 : 1.6} />
      <text x="469" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(w === 1)}>
        W
      </text>
      <path d="M 484 95 L 516 95 M 484 119 L 516 119 M 484 95 L 484 119" fill="none" stroke={wire(w === 1)} strokeWidth={w === 1 ? 2.1 : 1.6} />
      <circle cx="484" cy="107" r="3" fill={wire(w === 1)} />

      {/* N5 -> A⊕B */}
      <SharedNorGate x={506} y={107} w={66} h={46} bubbleR={5.5} strokeWidth={1.8} active={out === 1} label="N5" />
      <line x1="572" y1="107" x2="598" y2="107" stroke={wire(out === 1)} strokeWidth={out === 1 ? 2.3 : 1.7} />
      <GateOutputPin x={610} y={107} value={out} />
      <text x="630" y="111" textAnchor="start" fontFamily={MONO} fontSize="12" fontWeight="700" fill={wire(out === 1)}>
        A ⊕ B
      </text>
    </DiagramFigure>
  );
}

/**
 * 4.1: Operadores booleanos fundamentais: NOT, AND, OR e XOR, com destaque na divergência em (1, 1).
 */
export function BooleanOperatorsDiagram({
  caption = "Portas e tabelas-verdade de NOT, AND, OR e XOR; OR e XOR só diferem em (1, 1).",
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
          <NotGate x={gx} y={cy} w={33} h={26} bubbleR={3.5} />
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
          <AndGate x={gx} y={cy} w={28} h={28} />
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
    return (
      <g>
        <line
          x1={x + 26}
          y1={cy - 7}
          x2={isXor ? gx - 0.5 : gx + 4.7}
          y2={cy - 7}
          stroke={INK}
          strokeWidth="1.2"
        />
        <line
          x1={x + 26}
          y1={cy + 7}
          x2={isXor ? gx - 0.5 : gx + 4.7}
          y2={cy + 7}
          stroke={INK}
          strokeWidth="1.2"
        />
        {isXor ? (
          <XorGate x={gx - 5} y={cy} w={37} h={28} highlight />
        ) : (
          <OrGate x={gx} y={cy} w={32} h={28} />
        )}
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
          fill={isXor ? COBALT_DARK : INK}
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
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 4.2: Simetria dual das duas Leis de De Morgan alinhando as 4 linhas (0,0) a (1,1).
 */
export function DeMorganDualityDiagram({
  caption = "Simetria de De Morgan: NAND equivale a OR com entradas invertidas; NOR equivale a AND com entradas invertidas.",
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
          <SharedNorGate x={gxL} y={cy} w={36} h={28} bubbleR={3.5} />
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
          <OrGate x={gxR} y={cy} w={29} h={28} highlight inputBubbles />
        ) : (
          <AndGate x={gxR} y={cy} w={28} h={28} highlight inputBubbles />
        )}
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
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 4.3: Anatomia da Soma de Produtos (SOP) para a função maioria Maj(A, B, C).
 */
export function MintermsSopDiagram({
  caption = "Figura 4.8: Soma de produtos (SOP) de Maj(A, B, C): as quatro linhas com saída 1 geram mintermos somados por OR.",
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
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * Símbolo geométrico de porta NOR (33×28) delegando à biblioteca compartilhada.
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
  return (
    <SharedNorGate
      x={x}
      y={cy}
      w={33}
      h={28}
      bubbleR={3.5}
      highlight={highlight}
      label={label}
    />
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
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 4.4: Universalidade da porta NAND: NOT (1), AND (2), OR (3) e XOR (4).
 */
export function NandUniversalityDiagram({
  caption = "Universalidade da NAND: NOT com 1 porta, AND com 2, OR com 3 e XOR com 4.",
}: DiagramProps) {
  return <UniversalityDiagram family="NAND" caption={caption} />;
}

/**
 * 4.4: Universalidade da porta NOR: NOT (1), OR (2), AND (3) e XOR (5).
 */
export function NorUniversalityDiagram({
  caption = "Universalidade da NOR: NOT com 1 porta, OR com 2, AND com 3 e XOR com 5.",
}: DiagramProps) {
  return <UniversalityDiagram family="NOR" caption={caption} />;
}
