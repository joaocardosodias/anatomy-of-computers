import { useState } from "react";
import { renderRichText } from "../RichText";
import {
  ACCENT,
  ACCENT_DEEP,
  ACCENT_WASH,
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
  NotGate,
  OrGate,
  SignalDot,
  Wire,
  XorGate,
} from "../diagrams/LogicGates";

/* ==========================================================================
   Laboratórios interativos do Capítulo 06 (Lógica Combinacional):
   - FIGURA 6.5:  FullAdderCircuitLab
   - FIGURA 6.11: DecoderInteractiveLab
   - FIGURA 6.13: MuxInteractiveLab
   - FIGURA 6.18: AluInteractiveLab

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

function GateNotSmall({
  x,
  y,
  active,
}: {
  x: number;
  y: number;
  active: boolean;
}) {
  return <NotGate x={x - 8} y={y} w={19} h={14} bubbleR={3.2} active={active} strokeWidth={1.4} />;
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
          ({value} / {formatSigned4(value)})
        </span>
      )}
    </div>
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
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.5 · FULL-ADDER INTERATIVO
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
          aria-label={`Full-adder com A=${a}, B=${b}, C de entrada=${cin}. Saídas S=${sum} e C de saída=${cout}.`}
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
          <Wire d="M 64 66 L 185 66" active={a === 1} />
          <Wire d="M 108 66 L 108 186 L 190 186" active={a === 1} />
          <Junction x={108} y={66} active={a === 1} />

          <Wire d="M 64 90 L 185 90" active={b === 1} />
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
   FIGURA 6.10 · Ripple-Carry Adder e Subtrator de 4 bits
   ========================================================================== */

export function RippleAdderSubtractorLab() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(2);
  const [sub, setSub] = useState<Bit>(0);

  const SUB = ["₀", "₁", "₂", "₃", "₄"];
  const SERIF = "var(--font-serif)";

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
  const faX = [184, 300, 416, 532]; // índices 0->bit3, 1->bit2, 2->bit1, 3->bit0

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.10 · RIPPLE-CARRY ADDER E SUBTRATOR DE 4 BITS
          </div>
          <h3 className="interactive-lab-title">
            Inversão condicional por XOR, cadeia de carry e distinção C vs. V
          </h3>
        </div>
        <span className="interactive-lab-hint">
          {renderRichText(
            "Alterne ADD/SUB e acompanhe C = C₄ (sem inversão) e V = C₃ ⊕ C₄."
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
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "0.65rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.1rem" }}>
            <BitToggleRow prefix="A[3:0]" value={a} onChange={setA} showDec />
            <BitToggleRow prefix="B[3:0]" value={b} onChange={setB} showDec />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem" }}>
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
              5 − 8
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 680 310"
          role="img"
          aria-label={`Ripple-carry adder e subtrator de 4 bits interativo: A=${a}, B=${b}, modo ${sub ? "SUB" : "ADD"}, resultado binário ${toBin4(result)}, C=${cFlag}, V=${vFlag}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="310" fill={PAPER} />

          {/* Barramento horizontal compartilhado Sub (entra nos 4 XOR e em C₀) */}
          <Wire d="M 82 54 L 614 54 L 614 179 L 569 179" active={sub === 1} />
          <g>
            <ellipse
              cx="54"
              cy="54"
              rx="28"
              ry="12"
              fill={sub === 1 ? ACCENT_WASH : PAPER_SUBTLE}
              stroke={sub === 1 ? ACCENT_DEEP : INK}
              strokeWidth={sub === 1 ? 1.6 : 1.3}
            />
            <text
              x="54"
              y="57.5"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.6"
              fontWeight="700"
              fill={sub === 1 ? ACCENT_DEEP : INK}
            >
              {`Sub=${sub}`}
            </text>
          </g>

          {[3, 2, 1, 0].map((bit, col) => {
            const cx = faX[col];
            const ai = ((a >> bit) & 1) as Bit;
            const bi = ((b >> bit) & 1) as Bit;
            const bxi = bXor[bit];
            const si = sums[bit];
            const xorX = cx + 19;
            return (
              <g key={bit}>
                {/* A_i descendo direto no FA (halo PAPER separa do barramento Sub em y=54) */}
                <path d={`M ${cx - 19} 32 L ${cx - 19} 148`} fill="none" stroke={PAPER} strokeWidth={5.5} />
                <Wire d={`M ${cx - 19} 32 L ${cx - 19} 148`} active={ai === 1} />
                <text
                  x={cx - 19}
                  y="23"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.8"
                  fontWeight="700"
                  fill={ai === 1 ? ACCENT_DEEP : INK}
                >
                  {`A${SUB[bit]}=${ai}`}
                </text>

                {/* B_i entrando no XOR (halo PAPER separa do barramento Sub em y=54) */}
                <path d={`M ${xorX + 7} 32 L ${xorX + 7} 84.5`} fill="none" stroke={PAPER} strokeWidth={5.5} />
                <Wire d={`M ${xorX + 7} 32 L ${xorX + 7} 84.5`} active={bi === 1} />
                <text
                  x={xorX + 8}
                  y="23"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.8"
                  fontWeight="700"
                  fill={bi === 1 ? ACCENT_DEEP : INK}
                >
                  {`B${SUB[bit]}=${bi}`}
                </text>

                {/* Derivação da linha Sub até o XOR (para no arco externo em y=84.5) */}
                <Wire d={`M ${xorX - 7} 54 L ${xorX - 7} 84.5`} active={sub === 1} />
                <Junction x={xorX - 7} y={54} active={sub === 1} />

                {/* Porta XOR vertical real (B_i ⊕ Sub) */}
                <g>
                  <path
                    d={`M ${xorX - 15} 82 Q ${xorX} 91 ${xorX + 15} 82`}
                    fill="none"
                    stroke={bxi === 1 ? ACCENT_DEEP : INK}
                    strokeWidth={sub === 1 || bxi === 1 ? 1.55 : 1.3}
                  />
                  <path
                    d={`M ${xorX - 15} 87 Q ${xorX} 96 ${xorX + 15} 87 L ${xorX + 15} 99 Q ${xorX + 13} 115 ${xorX} 123 Q ${xorX - 13} 115 ${xorX - 15} 99 Z`}
                    fill={bxi === 1 ? ACCENT_WASH : PAPER_SUBTLE}
                    stroke={bxi === 1 ? ACCENT_DEEP : INK}
                    strokeWidth={sub === 1 || bxi === 1 ? 1.55 : 1.3}
                  />
                  <text
                    x={xorX}
                    y="107"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="6.8"
                    fontWeight="700"
                    fill={bxi === 1 ? ACCENT_DEEP : MUTED}
                  >
                    XOR
                  </text>
                </g>

                {/* Saída do XOR para o FA */}
                <Wire d={`M ${xorX} 123 L ${xorX} 148`} active={bxi === 1} />

                {/* Bloco Full-Adder FA_i (cantos retos 0px) */}
                <rect
                  x={cx - 37}
                  y={148}
                  width={74}
                  height={62}
                  fill={si === 1 ? ACCENT_WASH : PAPER_SUBTLE}
                  stroke={si === 1 ? ACCENT_DEEP : INK}
                  strokeWidth={1.5}
                />
                <text
                  x={cx}
                  y={175}
                  textAnchor="middle"
                  fontFamily={SERIF}
                  fontSize="14.5"
                  fill={INK}
                >
                  {`FA${SUB[bit]}`}
                </text>
                <text
                  x={cx}
                  y={194}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.8"
                  fill={MUTED}
                >
                  {`${ai} + ${bxi} + ${carries[bit]}`}
                </text>

                {/* Saída S_i */}
                <Wire d={`M ${cx} 210 L ${cx} 244`} active={si === 1} />
                <SignalDot x={cx} y={254} value={si} />
                <text
                  x={cx}
                  y={278}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.8"
                  fontWeight="700"
                  fill={INK}
                >
                  {`S${SUB[bit]}`}
                </text>
              </g>
            );
          })}

          {/* Cadeia de Carry C₀ -> C₁ -> C₂ -> C₃ -> C₄ */}
          <text
            x="592"
            y="170"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="7.9"
            fontWeight="700"
            fill={carries[0] === 1 ? ACCENT_DEEP : MUTED}
          >
            {`C₀=${carries[0]}`}
          </text>
          {[0, 1, 2].map((col) => {
            const cIdx = 3 - col;
            const cVal = carries[cIdx];
            const xRight = faX[col + 1] - 37;
            const xLeft = faX[col] + 37;
            return (
              <g key={`c-${cIdx}`}>
                <Wire d={`M ${xRight} 179 L ${xLeft} 179`} active={cVal === 1} />
                <text
                  x={(xLeft + xRight) / 2}
                  y="170"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.9"
                  fontWeight="700"
                  fill={cVal === 1 ? ACCENT_DEEP : MUTED}
                >
                  {`C${SUB[cIdx]}=${cVal}`}
                </text>
              </g>
            );
          })}

          {/* Saída C = C₄ (Carry/Borrow bruto) */}
          <Wire d="M 147 179 L 68 179" active={cFlag === 1} />
          <SignalDot x={58} y={179} value={cFlag} label="C = C₄" align="end" labelOffset={14} />

          {/* Detector de overflow com sinal: porta XOR vertical V = C₃ ⊕ C₄ (fios param no arco externo em y=234) */}
          <line x1={176} y1={222} x2={192} y2={222} stroke={PAPER} strokeWidth={7} />
          <Wire d="M 242 179 L 242 222 L 114 222 L 114 234" active={carries[3] === 1} />
          <Junction x={242} y={179} active={carries[3] === 1} />
          <Wire d="M 94 179 L 94 234" active={cFlag === 1} />
          <Junction x={94} y={179} active={cFlag === 1} />
          <g>
            <path
              d="M 85 231 Q 104 242 123 231"
              fill="none"
              stroke={vFlag === 1 ? ACCENT_DEEP : INK}
              strokeWidth={vFlag === 1 ? 1.8 : 1.4}
            />
            <path
              d="M 85 237 Q 104 248 123 237 L 123 251 Q 121 267 104 275 Q 87 267 85 251 Z"
              fill={vFlag === 1 ? ACCENT_WASH : PAPER_SUBTLE}
              stroke={vFlag === 1 ? ACCENT_DEEP : INK}
              strokeWidth={vFlag === 1 ? 1.8 : 1.4}
            />
            <text
              x="104"
              y="258"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="7.8"
              fontWeight="700"
              fill={vFlag === 1 ? ACCENT_DEEP : INK}
            >
              XOR
            </text>
          </g>
          <Wire d="M 104 275 L 104 286" active={vFlag === 1} />
          <text
            x="104"
            y="299"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.2"
            fontWeight="700"
            fill={vFlag === 1 ? ACCENT_DEEP : INK}
          >
            {`V = ${vFlag} (C₃ ⊕ C₄)`}
          </text>
        </svg>

        <div className={vFlag === 1 ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">
            {`${toBin4(result)}₂ · C=${cFlag} · V=${vFlag}`}
          </span>
          {(() => {
            const fmtSigned = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));
            const sA = fmtSigned(toSigned4(a));
            const sbVal = toSigned4(b);
            const sB = sub === 1 && sbVal < 0 ? `(${fmtSigned(sbVal)})` : fmtSigned(sbVal);
            const sR = fmtSigned(toSigned4(result));
            return (
              <>
                Sem sinal (módulo 16): <strong>{a} {sub ? "−" : "+"} {b} → {result}</strong> (C = C₄ = {cFlag}{sub ? (cFlag === 1 ? ": sem empréstimo, A ≥ B" : ": com empréstimo, A < B") : ""}; erro sem sinal = C₄ ⊕ Sub = {cFlag ^ sub}). Com sinal (complemento de 2): <strong>{sA} {sub ? "−" : "+"} {sB} → {sR}</strong>{vFlag === 1 ? " (OVERFLOW: o resultado real não cabe em −8..+7)." : " (sem overflow)."}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 6.11 · Decodificador 2→4 Interativo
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
            FIGURA 6.11 · DECODIFICADOR 2→4 INTERATIVO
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
   FIGURA 6.13 · Multiplexador 4:1 Interativo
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
            FIGURA 6.13 · MULTIPLEXADOR 4:1 INTERATIVO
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

          {/* 4 caminhos internos ortogonais (inativos primeiro; selecionado por último para z-order limpo) */}
          {[0, 1, 2, 3]
            .filter((idx) => idx !== sel)
            .concat([sel])
            .map((idx) => {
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
            FIGURA 6.18 · ALU DE 4 BITS INTERATIVA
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
          viewBox="0 0 680 286"
          role="img"
          aria-label={`ALU de 4 bits executando ${op} com A=${toBin4(a)}, B=${toBin4(b)}. Resultado R=${toBin4(result)}, flags N=${flagN}, Z=${flagZ}, C=${flagC}, V=${flagV}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.65rem" }}
        >
          <rect x="0" y="0" width="680" height="286" fill={PAPER} />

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
        </svg>

        <div className={flagV === 1 ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">
            {`${op}: ${toBin4(result)}₂ · N=${flagN} Z=${flagZ} C=${flagC} V=${flagV}`}
          </span>
          {(() => {
            const sR = toSigned4(result);
            const sRText = sR >= 0 ? `+${sR}` : `−${Math.abs(sR)}`;
            const cMeaning =
              op === "ADD"
                ? flagC === 1 ? "overflow sem sinal" : "sem overflow sem sinal"
                : op === "SUB"
                  ? flagC === 1 ? "sem empréstimo (A ≥ B)" : "com empréstimo (A < B)"
                  : isShift
                    ? `bit descartado = ${flagC}`
                    : "forçada em 0";
            return (
              <>
                Resultado: <strong>{result}</strong> (sem sinal) ou <strong>{sRText}</strong> (compl. 2).{" "}
                <strong>N={flagN}</strong> ({flagN === 1 ? "negativo" : "não negativo"}),{" "}
                <strong>Z={flagZ}</strong> ({flagZ === 1 ? "zero" : "diferente de zero"}),{" "}
                <strong>C={flagC}</strong> ({cMeaning}),{" "}
                <strong>V={flagV}</strong> ({isArith ? (flagV === 1 ? "overflow com sinal" : "sem overflow com sinal") : "forçada em 0"}).
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
