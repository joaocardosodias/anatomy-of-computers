import { useState } from "react";
import { renderRichText } from "../RichText";

/* ==========================================================================
   Laboratórios interativos do Capítulo 06 (Lógica Combinacional):
   - FIGURA 6.4:  FullAdderCircuitLab
   - FIGURA 6.6:  RippleAdderSubtractorLab
   - FIGURA 6.10: DecoderInteractiveLab
   - FIGURA 6.12: MuxInteractiveLab
   - FIGURA 6.14: AluInteractiveLab

   Regras: apenas variáveis CSS do tema (claro/escuro), sem timers,
   sem hex fixo, sem travessão longo, fiação ortogonal em 90°,
   controles responsivos com quebra de linha e aria-pressed nos toggles.
   ========================================================================== */

const PAPER = "var(--paper)";
const PAPER_SUBTLE = "var(--paper-subtle)";
const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";
const RULE_STRONG = "var(--rule-strong)";
const ACCENT = "var(--accent)";
const ACCENT_DEEP = "var(--accent-deep)";
const ACCENT_WASH = "var(--accent-wash)";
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

/* ==========================================================================
   Primitivas SVG compartilhadas (fiação ortogonal + portas IEEE)
   ========================================================================== */

function Wire({
  d,
  active,
  selected = false,
  width,
}: {
  d: string;
  active: boolean;
  selected?: boolean;
  width?: number;
}) {
  const stroke = active ? ACCENT : selected ? ACCENT_DEEP : RULE_STRONG;
  const strokeWidth = width ?? (active ? 2.4 : selected ? 1.9 : 1.35);
  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={selected && !active ? "5 3" : undefined}
      strokeLinejoin="miter"
      strokeLinecap="square"
      style={{ transition: "stroke 0.16s ease, stroke-width 0.16s ease" }}
    />
  );
}

function Junction({
  x,
  y,
  active,
  r = 3,
}: {
  x: number;
  y: number;
  active: boolean;
  r?: number;
}) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={active ? ACCENT : RULE_STRONG}
      style={{ transition: "fill 0.16s ease" }}
    />
  );
}

function SignalDot({
  x,
  y,
  value,
  label,
  labelOffset = 14,
  align = "middle",
}: {
  x: number;
  y: number;
  value: Bit;
  label?: string;
  labelOffset?: number;
  align?: "start" | "middle" | "end";
}) {
  const active = value === 1;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={10}
        fill={active ? ACCENT : PAPER}
        stroke={active ? ACCENT_DEEP : RULE_STRONG}
        strokeWidth={1.6}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      <text
        x={x}
        y={y + 3.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9.5"
        fontWeight="700"
        fill={active ? PAPER : INK}
      >
        {value}
      </text>
      {label && (
        <text
          x={align === "start" ? x + labelOffset : align === "end" ? x - labelOffset : x}
          y={align === "middle" ? y - labelOffset : y + 3.5}
          textAnchor={align}
          fontFamily={MONO}
          fontSize="9"
          fontWeight="700"
          fill={INK}
        >
          {label}
        </text>
      )}
    </g>
  );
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
  const left = x - w / 2;
  const top = y - h / 2;
  const r = h / 2;
  const straightW = w - r;
  const d = `M ${left} ${top} L ${left + straightW} ${top} A ${r} ${r} 0 0 1 ${left + straightW} ${top + h} L ${left} ${top + h} Z`;
  return (
    <g>
      <path
        d={d}
        fill={active ? ACCENT_WASH : PAPER}
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth={active ? 2 : 1.5}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      {label && (
        <text
          x={x - 2}
          y={y + 3.2}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.4"
          fontWeight="700"
          fill={active ? ACCENT_DEEP : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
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
  const left = x - w / 2;
  const right = x + w / 2;
  const top = y - h / 2;
  const bot = y + h / 2;
  const d = `M ${left} ${top} Q ${left + 12} ${y} ${left} ${bot} Q ${left + w * 0.56} ${bot} ${right} ${y} Q ${left + w * 0.56} ${top} ${left} ${top} Z`;
  return (
    <g>
      <path
        d={d}
        fill={active ? ACCENT_WASH : PAPER}
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth={active ? 2 : 1.5}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      {label && (
        <text
          x={x + 1}
          y={y + 3.2}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.4"
          fontWeight="700"
          fill={active ? ACCENT_DEEP : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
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
  const left = x - w / 2;
  const top = y - h / 2;
  const bot = y + h / 2;
  const bar = `M ${left - 6} ${top} Q ${left + 6} ${y} ${left - 6} ${bot}`;
  return (
    <g>
      <path
        d={bar}
        fill="none"
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth={active ? 1.9 : 1.4}
        style={{ transition: "stroke 0.16s ease" }}
      />
      <GateOr x={x} y={y} w={w} h={h} active={active} label={label} />
    </g>
  );
}

function GateNotSmall({
  x,
  y,
  active,
}: {
  x: number;
  y: number;
  active: boolean;
}) {
  return (
    <g>
      <polygon
        points={`${x - 8},${y - 7} ${x - 8},${y + 7} ${x + 5},${y}`}
        fill={active ? ACCENT_WASH : PAPER}
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth={1.4}
      />
      <circle
        cx={x + 8.5}
        cy={y}
        r={3.2}
        fill={PAPER}
        stroke={active ? ACCENT_DEEP : INK}
        strokeWidth={1.4}
      />
    </g>
  );
}

function BitToggleRow({
  prefix,
  value,
  onChange,
  showDec = false,
}: {
  prefix: string;
  value: number;
  onChange: (next: number) => void;
  showDec?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.35rem",
      }}
    >
      <span
        style={{
          fontFamily: MONO,
          fontSize: "0.68rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: MUTED,
          fontWeight: 600,
          marginRight: "0.2rem",
        }}
      >
        {prefix}:
      </span>
      {[3, 2, 1, 0].map((idx) => {
        const bit = ((value >> idx) & 1) as Bit;
        return (
          <button
            key={idx}
            type="button"
            className={bit === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={bit === 1}
            onClick={() => onChange(toggleBit(value, idx))}
            style={{ padding: "0.3rem 0.56rem", minWidth: "2.35rem" }}
            title={`${prefix}${idx} = ${bit}`}
          >
            {bit}
          </button>
        );
      })}
      {showDec && (
        <span
          style={{
            fontFamily: MONO,
            fontSize: "0.72rem",
            color: MUTED,
            marginLeft: "0.25rem",
          }}
        >
          ({value} / {toSigned4(value) >= 0 ? `+${toSigned4(value)}` : toSigned4(value)})
        </span>
      )}
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.4 · Somador Completo Interativo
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
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.4 · SOMADOR COMPLETO INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Circuito interno dos blocos HA 1 e HA 2: as cinco portas
          </h3>
        </div>
        <span className="interactive-lab-hint">
          {renderRichText(
            "Alterne A, B e C_in e acompanhe os sinais S₁, C₁ e C₂ até S e C_out."
          )}
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <button
            type="button"
            className={a === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={a === 1}
            onClick={() => setA(a === 1 ? 0 : 1)}
          >
            A = {a}
          </button>
          <button
            type="button"
            className={b === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={b === 1}
            onClick={() => setB(b === 1 ? 0 : 1)}
          >
            B = {b}
          </button>
          <button
            type="button"
            className={cin === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={cin === 1}
            onClick={() => setCin(cin === 1 ? 0 : 1)}
          >
            {renderRichText(`C_in = ${cin}`)}
          </button>
          <span
            style={{
              fontFamily: MONO,
              fontSize: "0.76rem",
              color: MUTED,
              marginLeft: "0.4rem",
            }}
          >
            {`${a} + ${b} + ${cin} = ${total} (binário ${cout}${sum})`}
          </span>
        </div>

        <svg
          viewBox="0 0 680 264"
          role="img"
          aria-label={`Somador completo com A=${a}, B=${b}, C de entrada=${cin}. Saídas S=${sum} e C de saída=${cout}.`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="264" fill={PAPER} />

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
            MEIO-SOMADOR 1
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
            MEIO-SOMADOR 2
          </text>

          {/* Fios de entrada A e B até XOR1 e AND1 */}
          <Wire d="M 64 66 L 188 66" active={a === 1} />
          <Wire d="M 108 66 L 108 186 L 190 186" active={a === 1} />
          <Junction x={108} y={66} active={a === 1} />

          <Wire d="M 64 90 L 188 90" active={b === 1} />
          <Wire d="M 134 90 L 134 206 L 190 206" active={b === 1} />
          <Junction x={134} y={90} active={b === 1} />

          {/* Entrada C_in */}
          <Wire d="M 64 148 L 304 148 L 304 94 L 364 94" active={cin === 1} />
          <Wire d="M 304 148 L 366 148" active={cin === 1} />
          <Junction x={304} y={148} active={cin === 1} />

          {/* Saída S₁ = A XOR B */}
          <Wire d="M 234 78 L 364 78" active={s1 === 1} />
          <Wire d="M 286 78 L 286 128 L 366 128" active={s1 === 1} />
          <Junction x={286} y={78} active={s1 === 1} />

          {/* Saída C₁ = A AND B */}
          <Wire d="M 232 196 L 512 196 L 512 182 L 520 182" active={c1 === 1} />

          {/* Saída C₂ = S₁ AND Cin */}
          <Wire d="M 408 138 L 494 138 L 494 162 L 520 162" active={c2 === 1} />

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
          <SignalDot x={54} y={66} value={a} label="A" align="end" labelOffset={15} />
          <SignalDot x={54} y={90} value={b} label="B" align="end" labelOffset={15} />
          <SignalDot x={54} y={148} value={cin} label="Cin" align="end" labelOffset={15} />

          {/* Nós de saída */}
          <SignalDot x={612} y={86} value={sum} label="S" align="start" labelOffset={16} />
          <SignalDot x={612} y={172} value={cout} label="Cout" align="start" labelOffset={16} />
        </svg>

        <div className={cout === 1 ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">{`${cout}${sum}₂ = ${total}₁₀`}</span>
          HA 1 soma <code>A + B</code> dando <strong>S₁ = {s1}</strong> e <strong>C₁ = {c1}</strong>; HA 2 soma <code>{renderRichText("S₁ + C_in")}</code> dando <strong>S = {sum}</strong> e <strong>C₂ = {c2}</strong>; a porta OR entrega <strong>{renderRichText(`C_out = C₁ + C₂ = ${cout}`)}</strong>.
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.6 · Somador e Subtrator de 4 bits em cascata
   ========================================================================== */

export function RippleAdderSubtractorLab() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [sub, setSub] = useState<Bit>(0);

  const bXor: Bit[] = [0, 1, 2, 3].map((i) => (((b >> i) & 1) ^ sub) as Bit);
  const carries: Bit[] = [sub, 0, 0, 0, 0];
  const sums: Bit[] = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const ai = (a >> i) & 1;
    const bi = bXor[i];
    const ci = carries[i];
    sums[i] = (ai ^ bi ^ ci) as Bit;
    carries[i + 1] = ((ai & bi) | (ci & (ai ^ bi))) as Bit;
  }
  const result = (sums[3] << 3) | (sums[2] << 2) | (sums[1] << 1) | sums[0];
  const cFlag = carries[4];
  const vFlag = (carries[3] ^ carries[4]) as Bit;

  // Posições X dos 4 somadores (MSB à esquerda, LSB à direita)
  const faX = [176, 294, 412, 530]; // índices 0->bit3, 1->bit2, 2->bit1, 3->bit0

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.6 · SOMADOR E SUBTRATOR DE 4 BITS
          </div>
          <h3 className="interactive-lab-title">
            Inversão condicional por XOR, cascata de carry e distinção C vs. V
          </h3>
        </div>
        <span className="interactive-lab-hint">
          {renderRichText(
            "Alterne ADD/SUB e veja o vai-um C_0→C_4 e o flag V = C_3 ⊕ C_4."
          )}
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            gap: "0.8rem",
          }}
        >
          <BitToggleRow prefix="A[3:0]" value={a} onChange={setA} showDec />
          <BitToggleRow prefix="B[3:0]" value={b} onChange={setB} showDec />
          <button
            type="button"
            className={sub === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={sub === 1}
            onClick={() => setSub(sub === 1 ? 0 : 1)}
          >
            {sub === 1 ? "SUB (Sub = 1)" : "ADD (Sub = 0)"}
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => {
              setA(7);
              setB(2);
              setSub(0);
            }}
          >
            7 + 2 (V=1)
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => {
              setA(5);
              setB(8);
              setSub(1);
            }}
          >
            5 - 8
          </button>
        </div>

        <svg
          viewBox="0 0 680 286"
          role="img"
          aria-label={`Somador/subtrator de 4 bits: A=${a}, B=${b}, modo ${sub ? "SUB" : "ADD"}, resultado binário ${toBin4(result)}, C=${cFlag}, V=${vFlag}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="286" fill={PAPER} />

          {/* Barramento horizontal compartilhado Sub (entra em todos os XOR e em C0) */}
          <Wire d="M 60 56 L 606 56 L 606 168 L 564 168" active={sub === 1} />
          <SignalDot x={50} y={56} value={sub} label="Sub" align="end" labelOffset={14} />

          {[3, 2, 1, 0].map((bit, col) => {
            const cx = faX[col];
            const ai = ((a >> bit) & 1) as Bit;
            const bi = ((b >> bit) & 1) as Bit;
            const bxi = bXor[bit];
            const si = sums[bit];
            const xorX = cx + 18;
            const xorY = 98;
            return (
              <g key={bit}>
                {/* A_i descendo direto no FA */}
                <Wire d={`M ${cx - 18} 34 L ${cx - 18} 142`} active={ai === 1} />
                <text x={cx - 18} y="24" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={ai === 1 ? ACCENT_DEEP : INK}>
                  {`A${bit}=${ai}`}
                </text>

                {/* B_i entrando no XOR */}
                <Wire d={`M ${xorX + 8} 34 L ${xorX + 8} 82`} active={bi === 1} />
                <text x={xorX + 10} y="24" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={bi === 1 ? ACCENT_DEEP : INK}>
                  {`B${bit}=${bi}`}
                </text>

                {/* Derivação da linha Sub até o XOR */}
                <Wire d={`M ${xorX - 8} 56 L ${xorX - 8} 82`} active={sub === 1} />
                <Junction x={xorX - 8} y={56} active={sub === 1} />

                {/* Símbolo compacto XOR */}
                <rect
                  x={xorX - 18}
                  y={xorY - 14}
                  width={36}
                  height={24}
                  rx={4}
                  fill={bxi === 1 ? ACCENT_WASH : PAPER}
                  stroke={bxi === 1 ? ACCENT_DEEP : INK}
                  strokeWidth={sub === 1 ? 1.8 : 1.3}
                />
                <text x={xorX} y={xorY + 1} textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={bxi === 1 ? ACCENT_DEEP : MUTED}>
                  XOR
                </text>

                {/* Saída do XOR para o FA */}
                <Wire d={`M ${xorX} ${xorY + 10} L ${xorX} 142`} active={bxi === 1} />

                {/* Bloco Somador Completo FA_i */}
                <rect
                  x={cx - 34}
                  y={142}
                  width={68}
                  height={54}
                  fill={si === 1 ? ACCENT_WASH : PAPER_SUBTLE}
                  stroke={si === 1 ? ACCENT_DEEP : INK}
                  strokeWidth={1.6}
                />
                <text x={cx} y={166} textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
                  {`FA${bit}`}
                </text>
                <text x={cx} y={182} textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={MUTED}>
                  {`${ai}+${bxi}+${carries[bit]}`}
                </text>

                {/* Saída S_i */}
                <Wire d={`M ${cx} 196 L ${cx} 226`} active={si === 1} />
                <SignalDot x={cx} y={236} value={si} />
                <text x={cx} y={260} textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
                  {`S${bit}`}
                </text>
              </g>
            );
          })}

          {/* Cadeia de Carry C0 -> C1 -> C2 -> C3 -> C4 */}
          <text x="588" y="160" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={carries[0] === 1 ? ACCENT_DEEP : MUTED}>
            {`C0=${carries[0]}`}
          </text>
          {[0, 1, 2].map((col) => {
            const cIdx = 3 - col;
            const cVal = carries[cIdx];
            const xRight = faX[col + 1] - 34;
            const xLeft = faX[col] + 34;
            return (
              <g key={`c-${cIdx}`}>
                <Wire d={`M ${xRight} 168 L ${xLeft} 168`} active={cVal === 1} />
                <text
                  x={(xLeft + xRight) / 2}
                  y="159"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.8"
                  fontWeight="700"
                  fill={cVal === 1 ? ACCENT_DEEP : MUTED}
                >
                  {`C${cIdx}=${cVal}`}
                </text>
              </g>
            );
          })}

          {/* Saída C4 (Carry/Borrow) */}
          <Wire d="M 142 168 L 76 168" active={cFlag === 1} />
          <SignalDot x={66} y={168} value={cFlag} label="C4" align="end" labelOffset={14} />

          {/* Detector de overflow com sinal: V = C3 XOR C4 */}
          <Wire d="M 235 168 L 235 212 L 116 212 L 116 226" active={carries[3] === 1} />
          <Junction x={235} y={168} active={carries[3] === 1} />
          <Wire d="M 96 168 L 96 226" active={cFlag === 1} />
          <Junction x={96} y={168} active={cFlag === 1} />
          <rect
            x="76"
            y="226"
            width="60"
            height="24"
            rx={4}
            fill={vFlag === 1 ? ACCENT_WASH : PAPER}
            stroke={vFlag === 1 ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={vFlag === 1 ? 2 : 1.3}
          />
          <text x="106" y="241" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={vFlag === 1 ? ACCENT_DEEP : INK}>
            {`V = ${vFlag}`}
          </text>
          <text x="106" y="264" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
            C3 ⊕ C4
          </text>
        </svg>

        <div className={vFlag === 1 ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">
            {`${toBin4(result)}₂ · C=${cFlag} · V=${vFlag}`}
          </span>
          Sem sinal (módulo 16): <strong>{a} {sub ? "-" : "+"} {b} → {result}</strong> (C4 = {cFlag}{sub ? (cFlag === 1 ? " — sem empréstimo: A ≥ B" : " — com empréstimo: A < B") : ""}). Com sinal (complemento de 2): <strong>{toSigned4(a)} {sub ? "-" : "+"} {toSigned4(b)} → {toSigned4(result)}</strong>{vFlag === 1 ? " (OVERFLOW: o resultado real não cabe em -8..+7)." : " (sem overflow)."}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.10 · Decodificador 2→4 Interativo
   ========================================================================== */

export function DecoderInteractiveLab() {
  const [en, setEn] = useState<Bit>(1);
  const [a1, setA1] = useState<Bit>(1);
  const [a0, setA0] = useState<Bit>(0);

  const code = (a1 << 1) | a0;
  const outputs: Bit[] = [0, 1, 2, 3].map((k) => (en === 1 && code === k ? 1 : 0));

  const railX = [150, 198, 250, 298, 342]; // A1, A1', A0, A0', EN
  const rowY = [78, 126, 174, 222];
  const mintermLabels = ["¬A1·¬A0", "¬A1·A0", "A1·¬A0", "A1·A0"];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.10 · DECODIFICADOR 2→4 INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Ativação one-hot com Enable e trilhos complementares
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Desligue Enable para zerar todas as saídas ou mude (A1, A0) para mover o único 1.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <button
            type="button"
            className={en === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={en === 1}
            onClick={() => setEn(en === 1 ? 0 : 1)}
          >
            Enable = {en}
          </button>
          <button
            type="button"
            className={a1 === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={a1 === 1}
            onClick={() => setA1(a1 === 1 ? 0 : 1)}
          >
            A1 = {a1}
          </button>
          <button
            type="button"
            className={a0 === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={a0 === 1}
            onClick={() => setA0(a0 === 1 ? 0 : 1)}
          >
            A0 = {a0}
          </button>
        </div>

        <svg
          viewBox="0 0 680 264"
          role="img"
          aria-label={`Decodificador 2 para 4 com Enable=${en}, A1=${a1}, A0=${a0}. Saídas Y=[${outputs.join(",")}]`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="264" fill={PAPER} />

          {/* Trilhos verticais */}
          <Wire d={`M ${railX[0]} 36 L ${railX[0]} 236`} active={a1 === 1} />
          <Wire d={`M ${railX[1]} 46 L ${railX[1]} 236`} active={a1 === 0} />
          <Wire d={`M ${railX[2]} 36 L ${railX[2]} 236`} active={a0 === 1} />
          <Wire d={`M ${railX[3]} 46 L ${railX[3]} 236`} active={a0 === 0} />
          <Wire d={`M ${railX[4]} 36 L ${railX[4]} 236`} active={en === 1} />

          {/* Conexões horizontais e inversores no topo */}
          <Wire d={`M ${railX[0]} 46 L ${railX[1] - 8} 46`} active={a1 === 1} />
          <GateNotSmall x={railX[1] - 12} y={46} active={a1 === 0} />
          <Wire d={`M ${railX[2]} 46 L ${railX[3] - 8} 46`} active={a0 === 1} />
          <GateNotSmall x={railX[3] - 12} y={46} active={a0 === 0} />

          {/* Rótulos dos trilhos */}
          {[
            { x: railX[0], lbl: "A1", v: a1 },
            { x: railX[1], lbl: "¬A1", v: (1 - a1) as Bit },
            { x: railX[2], lbl: "A0", v: a0 },
            { x: railX[3], lbl: "¬A0", v: (1 - a0) as Bit },
            { x: railX[4], lbl: "EN", v: en },
          ].map((r) => (
            <text
              key={r.lbl}
              x={r.x}
              y="26"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="9"
              fontWeight="700"
              fill={r.v === 1 ? ACCENT_DEEP : MUTED}
            >
              {`${r.lbl}=${r.v}`}
            </text>
          ))}

          {/* 4 portas AND + fios até Y0..Y3 */}
          {[0, 1, 2, 3].map((k) => {
            const y = rowY[k];
            const needA1 = (k >> 1) & 1;
            const needA0 = k & 1;
            const xA1 = needA1 ? railX[0] : railX[1];
            const xA0 = needA0 ? railX[2] : railX[3];
            const activeA1 = needA1 ? a1 === 1 : a1 === 0;
            const activeA0 = needA0 ? a0 === 1 : a0 === 0;
            const out = outputs[k];
            return (
              <g key={k}>
                <Wire d={`M ${xA1} ${y - 10} L 424 ${y - 10}`} active={activeA1} />
                <Junction x={xA1} y={y - 10} active={activeA1} />

                <Wire d={`M ${xA0} ${y} L 424 ${y}`} active={activeA0} />
                <Junction x={xA0} y={y} active={activeA0} />

                <Wire d={`M ${railX[4]} ${y + 10} L 424 ${y + 10}`} active={en === 1} />
                <Junction x={railX[4]} y={y + 10} active={en === 1} />

                <GateAnd x={446} y={y} active={out === 1} label="AND" />
                <Wire d={`M 468 ${y} L 548 ${y}`} active={out === 1} />
                <SignalDot x={558} y={y} value={out} label={`Y${k}`} align="start" labelOffset={16} />
                <text x="610" y={y + 3.5} fontFamily={MONO} fontSize="8" fill={out === 1 ? ACCENT_DEEP : MUTED}>
                  {mintermLabels[k]}
                </text>
              </g>
            );
          })}

          {/* Texto lateral esquerdo */}
          <text x="28" y="138" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={MUTED}>
            ENDEREÇO
          </text>
          <text x="28" y="156" fontFamily={MONO} fontSize="14" fontWeight="700" fill={en === 1 ? ACCENT_DEEP : INK}>
            {`${a1}${a0}₂ = ${code}`}
          </text>
          <text x="28" y="174" fontFamily={MONO} fontSize="7.6" fill={MUTED}>
            {en === 1 ? `Y${code} ativo` : "todas em 0"}
          </text>
        </svg>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">
            {en === 1 ? `ONE-HOT: Y${code} = 1` : "DESABILITADO"}
          </span>
          {en === 1
            ? `Com Enable = 1 e entrada ${a1}${a0}₂ (${code}), somente a porta AND de ${mintermLabels[code]} recebe três níveis 1 e acende Y${code}.`
            : "Com Enable = 0, a terceira entrada de todas as portas AND cai para 0, mantendo Y0..Y3 apagadas independentemente de A1 e A0."}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.12 · Multiplexador 4:1 Interativo
   ========================================================================== */

export function MuxInteractiveLab() {
  const [sel, setSel] = useState(2); // 0..3
  const [data, setData] = useState<Bit[]>([0, 1, 1, 0]);

  const s1 = ((sel >> 1) & 1) as Bit;
  const s0 = (sel & 1) as Bit;
  const yOut = data[sel];

  const inY = [64, 108, 152, 196];
  const outY = 130;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.12 · MULTIPLEXADOR 4:1 INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Seleção de canal e rota ortogonal interna até Y
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Escolha o canal com S1/S0 e altere D0..D3 para ver o caminho selecionado.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            gap: "0.65rem",
          }}
        >
          <button
            type="button"
            className={s1 === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={s1 === 1}
            onClick={() => setSel(sel ^ 2)}
          >
            S1 = {s1}
          </button>
          <button
            type="button"
            className={s0 === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={s0 === 1}
            onClick={() => setSel(sel ^ 1)}
          >
            S0 = {s0}
          </button>
          <span style={{ color: MUTED, fontFamily: MONO, fontSize: "0.7rem", marginLeft: "0.2rem" }}>
            Dados:
          </span>
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              className={data[idx] === 1 ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={data[idx] === 1}
              onClick={() =>
                setData((prev) => {
                  const next = [...prev];
                  next[idx] = next[idx] === 1 ? 0 : 1;
                  return next;
                })
              }
            >
              D{idx}={data[idx]}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 680 272"
          role="img"
          aria-label={`Multiplexador 4 para 1 selecionando D${sel}=${yOut}. Saída Y=${yOut}.`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="272" fill={PAPER} />

          {/* Corpo trapezoidal do MUX */}
          <polygon
            points="250,36 420,76 420,184 250,224"
            fill={PAPER_SUBTLE}
            stroke={INK}
            strokeWidth={1.8}
          />
          <text x="378" y="106" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={MUTED}>
            MUX 4:1
          </text>

          {/* 4 caminhos internos ortogonais */}
          {[0, 1, 2, 3].map((idx) => {
            const isSel = idx === sel;
            const dVal = data[idx];
            const y = inY[idx];
            const midX = 335;
            return (
              <g key={idx}>
                <Wire d={`M 134 ${y} L 250 ${y}`} active={dVal === 1 && isSel} selected={isSel} />
                <SignalDot
                  x={124}
                  y={y}
                  value={dVal}
                  label={`D${idx}`}
                  align="end"
                  labelOffset={16}
                />
                {/* Etiqueta da porta dentro do trapézio */}
                <text
                  x="262"
                  y={y + 3.5}
                  fontFamily={MONO}
                  fontSize="8.2"
                  fontWeight={isSel ? "700" : "500"}
                  fill={isSel ? ACCENT_DEEP : MUTED}
                >
                  {idx.toString(2).padStart(2, "0")}
                </text>
                {/* Fio interno ortogonal até a saída */}
                <Wire
                  d={`M 282 ${y} L ${midX} ${y} L ${midX} ${outY} L 420 ${outY}`}
                  active={isSel && dVal === 1}
                  selected={isSel}
                  width={isSel ? 2.6 : 1.05}
                />
              </g>
            );
          })}

          {/* Linhas de seleção S1 e S0 */}
          <Wire d="M 314 246 L 314 209" active={s1 === 1} />
          <Wire d="M 356 246 L 356 199" active={s0 === 1} />
          <SignalDot x={314} y={248} value={s1} label="S1" align="end" labelOffset={16} />
          <SignalDot x={356} y={248} value={s0} label="S0" align="start" labelOffset={16} />

          {/* Saída Y */}
          <Wire d={`M 420 ${outY} L 538 ${outY}`} active={yOut === 1} />
          <SignalDot x={548} y={outY} value={yOut} label="Y" align="start" labelOffset={16} />
          <text x="585" y={outY + 3.5} fontFamily={MONO} fontSize="9" fontWeight="700" fill={ACCENT_DEEP}>
            {`(= D${sel})`}
          </text>
        </svg>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">{`S=${s1}${s0}₂ → Y = D${sel} = ${yOut}`}</span>
          O seletor <strong>{s1}{s0}₂</strong> acopla a entrada <strong>D{sel}</strong> diretamente à saída <strong>Y</strong> e ignora os outros três canais (mesmo quando valem 1).
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.14 · ALU de 4 bits Interativa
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

export function AluInteractiveLab() {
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
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.14 · ALU DE 4 BITS INTERATIVA
          </div>
          <h3 className="interactive-lab-title">
            Unidades em paralelo, MUX de saída e flags N, Z, C, V
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Escolha A, B e ALUOp; apenas a unidade selecionada chega ao resultado R.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            gap: "0.85rem",
          }}
        >
          <BitToggleRow prefix="A" value={a} onChange={setA} showDec />
          <BitToggleRow prefix="B" value={b} onChange={setB} showDec />
        </div>

        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: "0.65rem",
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            gap: "0.4rem",
          }}
        >
          <span style={{ fontFamily: MONO, fontSize: "0.68rem", color: MUTED, fontWeight: 600 }}>
            ALUOp:
          </span>
          {ALU_OPS.map((item) => (
            <button
              key={item}
              type="button"
              className={op === item ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={op === item}
              onClick={() => setOp(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 680 278"
          role="img"
          aria-label={`ALU de 4 bits executando ${op} com A=${toBin4(a)}, B=${toBin4(b)}. Resultado R=${toBin4(result)}, flags N=${flagN}, Z=${flagZ}, C=${flagC}, V=${flagV}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="278" fill={PAPER} />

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

          {/* Barramentos A e B para as 3 unidades */}
          <Wire d="M 96 84 L 128 84 L 128 66 L 176 66" active={isArith} />
          <Wire d="M 128 84 L 128 132 L 176 132" active={isLogic} />
          <Wire d="M 128 132 L 128 206 L 176 206" active={isShift} />
          <Junction x={128} y={84} active={isArith || isLogic || isShift} />

          <Wire d="M 96 174 L 148 174 L 148 82 L 176 82" active={isArith} />
          <Wire d="M 148 148 L 176 148" active={isLogic} />
          <Junction x={148} y={148} active={isLogic} />

          {/* Unidade 1: Somador/Subtrator */}
          <rect
            x="176"
            y="48"
            width="150"
            height="52"
            fill={isArith ? ACCENT_WASH : PAPER}
            stroke={isArith ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isArith ? 2 : 1.2}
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
            fill={isLogic ? ACCENT_WASH : PAPER}
            stroke={isLogic ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isLogic ? 2 : 1.2}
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
            fill={isShift ? ACCENT_WASH : PAPER}
            stroke={isShift ? ACCENT_DEEP : RULE_STRONG}
            strokeWidth={isShift ? 2 : 1.2}
          />
          <text x="251" y="201" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={isShift ? ACCENT_DEEP : INK}>
            {isShift ? `SHIFTER (${op})` : "SHIFTER"}
          </text>
          <text x="251" y="218" textAnchor="middle" fontFamily={MONO} fontSize="9" fill={isShift ? INK : MUTED}>
            {toBin4(shiftRes)} ({toHex1(shiftRes)})
          </text>

          {/* Fios das 3 unidades até o MUX */}
          <Wire d="M 326 74 L 392 74" active={isArith} />
          <Wire d="M 326 140 L 392 140" active={isLogic} />
          <Wire d="M 326 206 L 392 206" active={isShift} />

          {/* MUX de saída */}
          <polygon
            points="392,50 456,82 456,198 392,230"
            fill={PAPER_SUBTLE}
            stroke={INK}
            strokeWidth={1.7}
          />
          <Wire d={`M 392 ${activeUnitY} L 424 ${activeUnitY} L 424 140 L 456 140`} active={true} width={2.5} />
          <rect x="408" y="132" width="32" height="16" rx={2} fill={PAPER_SUBTLE} />
          <text x="424" y="143" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
            MUX
          </text>

          {/* Controle ALUOp entrando no MUX */}
          <Wire d="M 424 252 L 424 214" active={true} />
          <text x="424" y="266" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={ACCENT_DEEP}>
            {`ALUOp = ${ALU_CODES[op]} (${op})`}
          </text>

          {/* Saída R[3:0] */}
          <Wire d="M 456 140 L 502 140" active={true} />
          <rect x="502" y="106" width="102" height="68" fill={ACCENT_WASH} stroke={ACCENT_DEEP} strokeWidth={1.8} />
          <text x="553" y="124" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={ACCENT_DEEP}>
            R[3:0]
          </text>
          <text x="553" y="143" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={INK}>
            {toBin4(result)}
          </text>
          <text x="553" y="160" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
            {`${toHex1(result)} · ${result} / ${toSigned4(result)}`}
          </text>

          {/* Bloco de Flags N, Z, C, V */}
          <Wire d="M 553 174 L 553 200" active={flagN === 1 || flagZ === 1 || flagC === 1 || flagV === 1} />
          {[
            { name: "N", val: flagN, x: 486 },
            { name: "Z", val: flagZ, x: 526 },
            { name: "C", val: flagC, x: 566 },
            { name: "V", val: flagV, x: 606 },
          ].map((fl) => (
            <g key={fl.name}>
              <rect
                x={fl.x}
                y="200"
                width="34"
                height="44"
                fill={fl.val === 1 ? ACCENT : PAPER}
                stroke={fl.val === 1 ? ACCENT_DEEP : RULE_STRONG}
                strokeWidth={1.4}
              />
              <text
                x={fl.x + 17}
                y="216"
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
                y="234"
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
        </svg>

        <div className={flagV === 1 || flagZ === 1 ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">
            {`${op}: ${toBin4(result)}₂ · N=${flagN} Z=${flagZ} C=${flagC} V=${flagV}`}
          </span>
          <strong>N</strong> indica MSB = 1 (negativo em complemento de 2); <strong>Z</strong> acende quando R = 0000; <strong>C</strong> em ADD é o vai-um final (1 = overflow sem sinal), em SUB é 1 quando não há empréstimo (A ≥ B sem sinal) e nos deslocamentos é o bit descartado; <strong>V</strong> sinaliza overflow com sinal apenas em ADD/SUB (0 nas operações lógicas e nos deslocamentos).
        </div>
      </div>
    </div>
  );
}
