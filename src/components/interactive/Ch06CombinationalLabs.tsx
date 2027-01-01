import { useState } from "react";
import {
  ACCENT,
  ACCENT_DEEP,
  ACCENT_WASH,
  DiagramFigure,
  INK,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
} from "../diagrams/diagramTheme";
import {
  AndGate,
  Junction,
  OrGate,
  SignalDot,
  Wire,
  XorGate,
} from "../diagrams/LogicGates";

/* ==========================================================================
   Laboratórios interativos do Capítulo 06 (Lógica Combinacional):
   - FIGURA 6.5:  FullAdderCircuitLab

   Regras: apenas variáveis CSS do tema (claro/escuro), sem timers,
   sem hex fixo, sem travessão longo, fiação ortogonal em 90°,
   controles responsivos com quebra de linha e aria-pressed nos toggles.
   ========================================================================== */

const MONO = "var(--font-mono)";

type Bit = 0 | 1;

function toBin4(n: number): string {
  return (n & 0xf).toString(2).padStart(4, "0");
}

function toHex1(n: number): string {
  return `0x${(n & 0xf).toString(16).toUpperCase()}`;
}

function toSigned4(n: number): number {
  const v = n & 0xf;
  return v >= 8 ? v - 16 : v;
}

function toggleBit(val: number, bitIdx: number): number {
  return (val ^ (1 << bitIdx)) & 0xf;
}

function formatSigned4(n: number): string {
  const s = toSigned4(n);
  if (s > 0) return `+${s}`;
  if (s < 0) return `−${Math.abs(s)}`;
  return "0";
}

function GateAnd({
  x,
  y,
  w = 42,
  h = 34,
  active,
  label,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  active: boolean;
  label?: string;
}) {
  return <AndGate x={x} y={y} w={w} h={h} anchor="center" active={active} label={label} strokeWidth={active ? 2 : 1.5} />;
}

function GateOr({
  x,
  y,
  w = 46,
  h = 34,
  active,
  label,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  active: boolean;
  label?: string;
}) {
  return <OrGate x={x} y={y} w={w} h={h} anchor="center" active={active} label={label} strokeWidth={active ? 2 : 1.5} />;
}

function GateXor({
  x,
  y,
  w = 46,
  h = 34,
  active,
  label,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  active: boolean;
  label?: string;
}) {
  return <XorGate x={x - 3} y={y} w={w + 6} h={h} anchor="center" active={active} label={label} strokeWidth={active ? 2 : 1.5} />;
}

function ClickPin({
  x,
  y,
  value,
  label,
  labelOffset = 16,
  align = "end",
  ariaLabel,
  onClick,
}: {
  x: number;
  y: number;
  value: Bit;
  label?: string;
  labelOffset?: number;
  align?: "start" | "middle" | "end";
  ariaLabel: string;
  onClick: () => void;
}) {
  const active = value === 1;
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
        r={14.5}
        fill="none"
        stroke={active ? ACCENT_DEEP : RULE_STRONG}
        strokeDasharray="2.5 2"
        strokeWidth={1}
        opacity={0.75}
      />
      <SignalDot x={x} y={y} value={value} label={label} align={align} labelOffset={labelOffset} />
    </g>
  );
}

function BitCell({
  x,
  y,
  bit,
  ariaLabel,
  onClick,
}: {
  x: number;
  y: number;
  bit: Bit;
  ariaLabel: string;
  onClick: () => void;
}) {
  const active = bit === 1;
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
        cx={x + 14}
        cy={y + 13}
        r="13.2"
        fill="none"
        stroke={active ? ACCENT_DEEP : RULE_STRONG}
        strokeDasharray="2.5 2"
        strokeWidth="1"
        opacity="0.75"
      />
      <circle
        cx={x + 14}
        cy={y + 13}
        r="10.5"
        fill={active ? ACCENT : PAPER}
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth="1.5"
      />
      <text
        x={x + 14}
        y={y + 16.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="10.2"
        fontWeight="700"
        fill={active ? PAPER : INK}
        style={{ pointerEvents: "none" }}
      >
        {bit}
      </text>
    </g>
  );
}

function SvgChoice({
  x,
  y,
  w,
  h,
  label,
  active,
  ariaLabel,
  onClick,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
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
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={active ? ACCENT : PAPER}
        stroke={active ? ACCENT_DEEP : RULE_STRONG}
        strokeWidth={active ? 1.4 : 0.9}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 3}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.4"
        fontWeight="700"
        letterSpacing="0.02em"
        fill={active ? PAPER : INK}
      >
        {label}
      </text>
    </g>
  );
}

/* ==========================================================================
   FIGURA 6.5 · Full-Adder Interativo
   ========================================================================== */

export function FullAdderCircuitLab() {
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(1);
  const [cin, setCin] = useState<Bit>(0);

  const s1 = (a ^ b) as Bit; // Soma parcial de HA 1 (A XOR B)
  const c1 = (a & b) as Bit; // Vai-um de HA 1 (A AND B)
  const c2 = (s1 & cin) as Bit; // Vai-um de HA 2 (S1 AND Cin)
  const sum = (s1 ^ cin) as Bit; // S
  const cout = (c1 | c2) as Bit; // Cout
  const total = a + b + cin;

  return (
    <DiagramFigure
      viewBox="0 0 680 264"
      caption="Figura 6.5: Full-adder com dois half-adders e uma porta OR."
    >

          {/* Rótulos dos estágios */}
          <rect
            x="148"
            y="22"
            width="126"
            height="218"
            fill="none"
            stroke={RULE}
            strokeDasharray="4 3"
          />
          <text x="211" y="36" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={MUTED}>
            HALF-ADDER 1
          </text>

          <rect
            x="324"
            y="22"
            width="126"
            height="168"
            fill="none"
            stroke={RULE}
            strokeDasharray="4 3"
          />
          <text x="387" y="36" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={MUTED}>
            HALF-ADDER 2
          </text>

          {/* Fios de entrada A e B até XOR1 e AND1 */}
          <Wire d="M 64 52 L 82 52 L 82 66 L 185 66" active={a === 1} />
          <Wire d="M 108 66 L 108 186 L 190 186" active={a === 1} />
          <Junction x={108} y={66} active={a === 1} />

          <Wire d="M 64 104 L 90 104 L 90 90 L 185 90" active={b === 1} />
          <Wire d="M 134 90 L 134 206 L 190 206" active={b === 1} />
          <Junction x={134} y={90} active={b === 1} />

          {/* Entrada C_in */}
          <Wire d="M 64 148 L 304 148 L 304 94 L 362.5 94" active={cin === 1} />
          <Wire d="M 304 148 L 366 148" active={cin === 1} />
          <Junction x={304} y={148} active={cin === 1} />

          {/* Saída S₁ = A XOR B */}
          <Wire d="M 234 78 L 362.5 78" active={s1 === 1} />
          <Wire d="M 286 78 L 286 128 L 366 128" active={s1 === 1} />
          <Junction x={286} y={78} active={s1 === 1} />

          {/* Saída C₁ = A AND B */}
          <Wire d="M 232 196 L 512 196 L 512 182 L 522 182" active={c1 === 1} />

          {/* Saída C₂ = S₁ AND Cin */}
          <Wire d="M 408 138 L 494 138 L 494 162 L 522 162" active={c2 === 1} />

          {/* Saída S */}
          <Wire d="M 410 86 L 602 86" active={sum === 1} />

          {/* Saída Cout */}
          <Wire d="M 564 172 L 602 172" active={cout === 1} />

          {/* Portas */}
          <GateXor x={212} y={78} active={s1 === 1} label="XOR1" />
          <GateAnd x={212} y={196} active={c1 === 1} label="AND1" />
          <GateXor x={388} y={86} active={sum === 1} label="XOR2" />
          <GateAnd x={388} y={138} active={c2 === 1} label="AND2" />
          <GateOr x={542} y={172} active={cout === 1} label="OR" />

          {/* Rótulos intermediários */}
          <text x="298" y="69" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={s1 === 1 ? ACCENT_DEEP : MUTED}>
            {`S₁=${s1}`}
          </text>
          <text x="304" y="212" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={c1 === 1 ? ACCENT_DEEP : MUTED}>
            {`C₁=${c1}`}
          </text>
          <text x="474" y="130" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={c2 === 1 ? ACCENT_DEEP : MUTED}>
            {`C₂=${c2}`}
          </text>

          {/* Nós de entrada */}
          <ClickPin x={54} y={52} value={a} label="A" align="end" labelOffset={26} ariaLabel={`Alternar A (atual ${a})`} onClick={() => setA(a === 1 ? 0 : 1)} />
          <ClickPin x={54} y={104} value={b} label="B" align="end" labelOffset={26} ariaLabel={`Alternar B (atual ${b})`} onClick={() => setB(b === 1 ? 0 : 1)} />
          <ClickPin x={54} y={148} value={cin} label="C_in" align="end" labelOffset={26} ariaLabel={`Alternar C_in (atual ${cin})`} onClick={() => setCin(cin === 1 ? 0 : 1)} />

          {/* Nós de saída */}
          <SignalDot x={612} y={86} value={sum} label="S" align="start" labelOffset={16} />
          <SignalDot x={612} y={172} value={cout} label="C_out" align="start" labelOffset={16} />

          <text x="340" y="250" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fill={cout === 1 ? ACCENT_DEEP : MUTED}>
            {`${a} + ${b} + ${cin} = ${total}  (${cout}${sum}₂)`}
          </text>
    </DiagramFigure>
  );
}

/* ==========================================================================
   FIGURA 6.18 · ALU de 4 bits Interativa
   ========================================================================== */

type AluOp = "ADD" | "SUB" | "AND" | "OR" | "XOR" | "NOT" | "SHL" | "SHR" | "SAR";

const ALU_OPS: AluOp[] = ["ADD", "SUB", "AND", "OR", "XOR", "NOT", "SHL", "SHR", "SAR"];

const ALU_CODES: Record<AluOp, string> = {
  ADD: "0000",
  SUB: "0001",
  AND: "0010",
  OR: "0011",
  XOR: "0100",
  NOT: "0101",
  SHL: "0110",
  SHR: "0111",
  SAR: "1000",
};

export function AluArchitectureInteractive({
  caption = "Figura 6.17: ALU combinacional de 4 bits: somador/subtrator, unidade lógica e shifter selecionados por ALUOp[3:0], com flags N, Z, C e V.",
}: { caption?: string }) {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [op, setOp] = useState<AluOp>("ADD");

  const isSub = op === "SUB";
  const isArith = op === "ADD" || op === "SUB";
  const isLogic = op === "AND" || op === "OR" || op === "XOR" || op === "NOT";
  const isShift = op === "SHL" || op === "SHR" || op === "SAR";

  const addRes = (a + b) & 0xf;
  const subRes = (a - b) & 0xf;
  const arithFull = isSub ? a + ((~b) & 0xf) + 1 : a + b;
  const arithRes = isSub ? subRes : addRes;
  const arithC = ((arithFull >> 4) & 1) as Bit;
  const aSign = (a >> 3) & 1;
  const bEffSign = isSub ? ((~b) >> 3) & 1 : (b >> 3) & 1;
  const rSign = (arithRes >> 3) & 1;
  const arithV = (aSign === bEffSign && rSign !== aSign ? 1 : 0) as Bit;

  const logicRes =
    op === "OR"
      ? a | b
      : op === "XOR"
        ? a ^ b
        : op === "NOT"
          ? (~a) & 0xf
          : a & b;

  const sarSign = a & 0x8 ? 0x8 : 0;
  const shiftRes =
    op === "SHL" ? (a << 1) & 0xf : op === "SAR" ? ((a >> 1) | sarSign) & 0xf : (a >> 1) & 0xf;
  const shiftC = (op === "SHL" ? (a >> 3) & 1 : a & 1) as Bit;

  const result = isArith ? arithRes : isLogic ? logicRes : shiftRes;
  const flagN = ((result >> 3) & 1) as Bit;
  const flagZ = (result === 0 ? 1 : 0) as Bit;
  const flagC = (isArith ? arithC : isShift ? shiftC : 0) as Bit;
  const flagV = (isArith ? arithV : 0) as Bit;

  const activeUnitY = isArith ? 74 : isLogic ? 140 : 206;

  return (
    <DiagramFigure viewBox="0 0 680 420" caption={caption}>
      <rect x="0" y="0" width="680" height="420" fill={PAPER} />

      {/* Entradas A e B clicáveis dentro do SVG */}
      <text x="20" y="26" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
        A
      </text>
      {[3, 2, 1, 0].map((idx, i) => {
        const bit = ((a >> idx) & 1) as Bit;
        return (
          <BitCell
            key={`a-${idx}`}
            x={58 + i * 34}
            y={10}
            bit={bit}
            ariaLabel={`Alternar A${idx} (atual ${bit})`}
            onClick={() => setA(toggleBit(a, idx))}
          />
        );
      })}
      <text x="204" y="26" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
        {`${a} (${formatSigned4(a)})`}
      </text>

      <text x="20" y="58" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
        B
      </text>
      {[3, 2, 1, 0].map((idx, i) => {
        const bit = ((b >> idx) & 1) as Bit;
        return (
          <BitCell
            key={`b-${idx}`}
            x={58 + i * 34}
            y={42}
            bit={bit}
            ariaLabel={`Alternar B${idx} (atual ${bit})`}
            onClick={() => setB(toggleBit(b, idx))}
          />
        );
      })}
      <text x="204" y="58" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
        {`${b} (${formatSigned4(b)})`}
      </text>

      <text x="20" y="111" fontFamily={MONO} fontSize="8" fontWeight="700" fill={MUTED}>
        ALUOp
      </text>
      {ALU_OPS.map((item, i) => (
        <SvgChoice
          key={item}
          x={58 + i * 64}
          y={96}
          w={54}
          h={24}
          label={item}
          active={op === item}
          ariaLabel={`Selecionar operação ${item}`}
          onClick={() => setOp(item)}
        />
      ))}

      <g transform="translate(0, 128)">

          {/* Entradas A e B */}
          <rect x="20" y="66" width="76" height="36" fill={PAPER_SUBTLE} stroke={INK} strokeWidth={1.4} />
          <text x="58" y="81" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={MUTED}>
            A[3:0]
          </text>
          <text x="58" y="95" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
            {toBin4(a)}
          </text>

          <rect x="20" y="156" width="76" height="36" fill={PAPER_SUBTLE} stroke={INK} strokeWidth={1.4} />
          <text x="58" y="171" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={MUTED}>
            B[3:0]
          </text>
          <text x="58" y="185" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
            {toBin4(b)}
          </text>

          {/* Barramentos A e B para as 3 unidades (halo PAPER separa cruzamento em (148, 132)) */}
          <Wire d="M 96 84 L 128 84 L 128 66 L 176 66" active={isArith} />
          <Wire d="M 128 84 L 128 132 L 176 132" active={isLogic} />
          <Wire d="M 128 132 L 128 206 L 176 206" active={isShift} />
          <Junction x={128} y={84} active={isArith || isLogic || isShift} />
          <Junction x={128} y={132} active={isLogic || isShift} />

          <path d="M 96 174 L 148 174 L 148 82 L 176 82" fill="none" stroke={PAPER} strokeWidth={5} />
          <Wire d="M 96 174 L 148 174 L 148 82 L 176 82" active={isArith} />
          <Wire d="M 148 148 L 176 148" active={isLogic && op !== "NOT"} />
          <Junction x={148} y={148} active={isLogic && op !== "NOT"} />

          {/* Unidade 1: Somador/Subtrator */}
          <rect
            x="176"
            y="48"
            width="150"
            height="52"
            fill={isArith ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={isArith ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isArith ? 1.8 : 1.2}
          />
          <text x="251" y="69" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={isArith ? ACCENT_DEEP : INK}>
            {isArith ? `SOM/SUB (${op})` : "SOM / SUB"}
          </text>
          <text x="251" y="86" textAnchor="middle" fontFamily={MONO} fontSize="9" fill={isArith ? INK : MUTED}>
            {toBin4(arithRes)} ({toHex1(arithRes)})
          </text>

          {/* Unidade 2: Lógica bit a bit */}
          <rect
            x="176"
            y="114"
            width="150"
            height="52"
            fill={isLogic ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={isLogic ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isLogic ? 1.8 : 1.2}
          />
          <text x="251" y="135" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={isLogic ? ACCENT_DEEP : INK}>
            {isLogic ? `LÓGICA (${op})` : "LÓGICA BIT A BIT"}
          </text>
          <text x="251" y="152" textAnchor="middle" fontFamily={MONO} fontSize="9" fill={isLogic ? INK : MUTED}>
            {toBin4(logicRes)} ({toHex1(logicRes)})
          </text>

          {/* Unidade 3: Deslocador */}
          <rect
            x="176"
            y="180"
            width="150"
            height="52"
            fill={isShift ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={isShift ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isShift ? 1.8 : 1.2}
          />
          <text x="251" y="201" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={isShift ? ACCENT_DEEP : INK}>
            {isShift ? `SHIFTER (${op})` : "SHIFTER"}
          </text>
          <text x="251" y="218" textAnchor="middle" fontFamily={MONO} fontSize="9" fill={isShift ? INK : MUTED}>
            {toBin4(shiftRes)} ({toHex1(shiftRes)})
          </text>

          {/* Fios das 3 unidades até o MUX */}
          <Wire d="M 326 74 L 390 74" active={isArith} />
          <Wire d="M 326 140 L 390 140" active={isLogic} />
          <Wire d="M 326 206 L 390 206" active={isShift} />

          {/* MUX 3:1 de saída (trapézio limpo, sem linha interna) */}
          <polygon
            points="390,54 454,84 454,196 390,226"
            fill={PAPER_SUBTLE}
            stroke={INK}
            strokeWidth={1.55}
          />
          <text x="400" y="77" fontFamily={MONO} fontSize="8" fontWeight="700" fill={isArith ? ACCENT_DEEP : MUTED}>
            0
          </text>
          <text x="400" y="143" fontFamily={MONO} fontSize="8" fontWeight="700" fill={isLogic ? ACCENT_DEEP : MUTED}>
            1
          </text>
          <text x="400" y="209" fontFamily={MONO} fontSize="8" fontWeight="700" fill={isShift ? ACCENT_DEEP : MUTED}>
            2
          </text>
          <circle cx="390" cy={activeUnitY} r="3.2" fill={ACCENT_DEEP} style={{ transition: "cy 0.16s ease" }} />
          <text x="425" y="138" textAnchor="middle" fontFamily="var(--font-serif)" fontSize="14" fill={INK}>
            MUX
          </text>
          <text x="425" y="152" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            3:1
          </text>

          {/* Controle ALUOp em pílula entrando pela base do MUX */}
          <Wire d="M 423 246 L 423 211" active={true} />
          <ellipse cx="423" cy="259" rx="64" ry="12.5" fill={ACCENT_WASH} stroke={ACCENT_DEEP} strokeWidth={1.3} />
          <text x="423" y="262.5" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={ACCENT_DEEP}>
            {`ALUOp = ${ALU_CODES[op]} (${op})`}
          </text>

          {/* Saída R[3:0] centralizada em x=563 sobre a fileira das flags */}
          <Wire d="M 454 140 L 508 140" active={true} />
          <rect x="508" y="104" width="110" height="68" fill={ACCENT_WASH} stroke={ACCENT_DEEP} strokeWidth={1.7} />
          <text x="563" y="122" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={ACCENT_DEEP}>
            R[3:0]
          </text>
          <text x="563" y="142" textAnchor="middle" fontFamily={MONO} fontSize="14" fontWeight="700" fill={INK}>
            {toBin4(result)}
          </text>
          <text x="563" y="160" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            {`${toHex1(result)} · ${result} (${formatSigned4(result)})`}
          </text>

          {/* Barramento de distribuição para as 4 flags N, Z, C, V (centro x=563) */}
          <Wire d="M 563 172 L 563 190" active={true} />
          <Wire d="M 503 190 L 623 190" active={true} width={1.35} />
          {[
            { name: "N", val: flagN, x: 486 },
            { name: "Z", val: flagZ, x: 526 },
            { name: "C", val: flagC, x: 566 },
            { name: "V", val: flagV, x: 606 },
          ].map((fl) => (
            <g key={fl.name}>
              <Wire d={`M ${fl.x + 17} 190 L ${fl.x + 17} 202`} active={fl.val === 1} />
              <rect
                x={fl.x}
                y="202"
                width="34"
                height="44"
                fill={fl.val === 1 ? ACCENT : PAPER_SUBTLE}
                stroke={fl.val === 1 ? ACCENT_DEEP : RULE_STRONG}
                strokeWidth={1.4}
              />
              <text
                x={fl.x + 17}
                y="218"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8.2"
                fontWeight="700"
                fill={fl.val === 1 ? PAPER : MUTED}
              >
                {fl.name}
              </text>
              <text
                x={fl.x + 17}
                y="236"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12"
                fontWeight="700"
                fill={fl.val === 1 ? PAPER : INK}
              >
                {fl.val}
              </text>
            </g>
          ))}
              </g>
    </DiagramFigure>
  );
}
