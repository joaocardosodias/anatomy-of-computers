import { renderRichText, renderSvgText } from "../RichText";

const PAPER = "var(--paper)";
const PAPER_SUBTLE = "var(--paper-subtle)";
const INK = "var(--ink)";
const COBALT = "var(--accent)";
const COBALT_DARK = "var(--accent-deep)";
const COBALT_WASH = "var(--accent-wash)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";
const RULE_STRONG = "var(--rule-strong)";

const SERIF = "Newsreader, Georgia, serif";
const MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

interface DiagramProps {
  caption?: string;
}

function ArrowHead({
  x,
  y,
  dir = "right",
  color = INK,
  size = 4,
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

/** Porta AND: largura 28, entradas em (x, cy±5), saída em (x+28, cy). */
function AndGate({
  x,
  cy,
  highlight = false,
  label,
}: {
  x: number;
  cy: number;
  highlight?: boolean;
  label?: string;
}) {
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <path
        d={`M ${x} ${cy - 11} L ${x + 17} ${cy - 11} A 11 11 0 0 1 ${x + 17} ${cy + 11} L ${x} ${cy + 11} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      {label && (
        <text
          x={x + 12}
          y={cy + 2.8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7"
          fontWeight="700"
          fill={highlight ? COBALT_DARK : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Porta OR: largura 28, entradas em (x+4, cy±5), saída em (x+28, cy). */
function OrGate({
  x,
  cy,
  highlight = false,
  label,
}: {
  x: number;
  cy: number;
  highlight?: boolean;
  label?: string;
}) {
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <path
        d={`M ${x} ${cy - 11} Q ${x + 6} ${cy} ${x} ${cy + 11} L ${x + 10} ${cy + 11} Q ${x + 22} ${cy + 10} ${x + 28} ${cy} Q ${x + 22} ${cy - 10} ${x + 10} ${cy - 11} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      {label && (
        <text
          x={x + 13}
          y={cy + 2.8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="6.8"
          fontWeight="700"
          fill={highlight ? COBALT_DARK : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Porta NOT: largura 22, entrada em (x, cy), saída em (x+22, cy). */
function NotGate({
  x,
  cy,
  highlight = false,
}: {
  x: number;
  cy: number;
  highlight?: boolean;
}) {
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <polygon
        points={`${x},${cy - 8} ${x + 16},${cy} ${x},${cy + 8}`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <circle
        cx={x + 19}
        cy={cy}
        r="3"
        fill={PAPER}
        stroke={stroke}
        strokeWidth="1.2"
      />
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
  caption = "Figura 6.1: Adição binária armada coluna por coluna (0110₂ + 0111₂ = 1101₂). A coluna 0 soma apenas dois bits; a partir da coluna 1, o vai-um trazido da direita exige somar três bits.",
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
      <svg viewBox="0 0 680 266" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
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
 * 6.2: Circuito interno do Meio-Somador (XOR + AND) e seu símbolo em bloco Half Adder (estilo Code).
 */
export function HalfAdderDiagram({
  caption = "Figura 6.2: Circuito interno do meio-somador (uma porta XOR para a soma S e uma porta AND para o vai-um C_out) e seu símbolo em bloco HA.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 220" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="220" fill={PAPER} />

        {/* Esquemático aberto à esquerda */}
        <text x="48" y="60" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="48" y="90" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={INK}>
          B
        </text>

        {/* Fios ortogonais A e B -> XOR (topo) e AND (base) */}
        <line x1="56" y1="56" x2="184" y2="56" stroke={INK} strokeWidth="1.35" />
        <path d="M 96 56 L 96 146 L 185 146" fill="none" stroke={INK} strokeWidth="1.35" />
        <circle cx="96" cy="56" r="2.6" fill={INK} />

        <line x1="56" y1="86" x2="132" y2="86" stroke={INK} strokeWidth="1.35" />
        <path d="M 132 86 L 132 76 L 184 76" fill="none" stroke={INK} strokeWidth="1.35" />
        <path d="M 132 86 L 132 166 L 185 166" fill="none" stroke={INK} strokeWidth="1.35" />
        <circle cx="132" cy="86" r="2.6" fill={INK} />

        {/* Porta XOR grande com destaque COBALT (cy=66, altura 40) */}
        <g>
          <path d="M 176 46 Q 187 66 176 86" fill="none" stroke={COBALT_DARK} strokeWidth="1.5" />
          <path
            d="M 183 46 Q 194 66 183 86 L 204 86 Q 226 84 238 66 Q 226 48 204 46 Z"
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.5"
          />
          <text x="208" y="69.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
            XOR
          </text>
        </g>

        {/* Porta AND grande com preenchimento sutil PAPER_SUBTLE (cy=156, altura 40) */}
        <g>
          <path
            d="M 185 136 L 218 136 A 20 20 0 0 1 218 176 L 185 176 Z"
            fill={PAPER_SUBTLE}
            stroke={INK}
            strokeWidth="1.45"
          />
          <text x="207" y="159.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={MUTED}>
            AND
          </text>
        </g>

        {/* Saídas horizontais com setas finas */}
        <line x1="238" y1="66" x2="306" y2="66" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={308} y={66} dir="right" color={COBALT_DARK} size={3.6} />
        <text x="318" y="70" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={COBALT_DARK}>
          S = A ⊕ B
        </text>
        <text x="318" y="85" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          (bit da soma)
        </text>

        <line x1="238" y1="156" x2="306" y2="156" stroke={INK} strokeWidth="1.35" />
        <ArrowHead x={308} y={156} dir="right" color={INK} size={3.6} />
        <text x="318" y="160" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={INK}>
          {renderSvgText("C_out = A · B")}
        </text>
        <text x="318" y="175" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          (vai-um)
        </text>

        {/* Símbolo de equivalência central */}
        <text x="442" y="116" textAnchor="middle" fontFamily={MONO} fontSize="17" fill={MUTED}>
          ≡
        </text>

        {/* Bloco Half Adder mesclado (geometria Petzold + superfície e pinos do site) */}
        <text x="502" y="92" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
          A
        </text>
        <line x1="508" y1="88" x2="532" y2="88" stroke={INK} strokeWidth="1.35" />
        <text x="502" y="140" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
          B
        </text>
        <line x1="508" y1="136" x2="532" y2="136" stroke={INK} strokeWidth="1.35" />

        <rect x="532" y="62" width="96" height="100" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="540" y="92" fontFamily={MONO} fontSize="9.2" fill={MUTED}>
          A
        </text>
        <text x="540" y="140" fontFamily={MONO} fontSize="9.2" fill={MUTED}>
          B
        </text>
        <text x="620" y="92" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="620" y="140" textAnchor="end" fontFamily={MONO} fontSize="9" fill={INK}>
          CO
        </text>
        <text x="580" y="106" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Half
        </text>
        <text x="580" y="122" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
          Adder
        </text>
        <text x="580" y="139" textAnchor="middle" fontFamily={SERIF} fontSize="10" fontStyle="italic" fill={MUTED}>
          1 bit
        </text>

        <line x1="628" y1="88" x2="646" y2="88" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={648} y={88} dir="right" color={COBALT_DARK} size={3.2} />
        <text x="653" y="92" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <line x1="628" y1="136" x2="646" y2="136" stroke={INK} strokeWidth="1.35" />
        <ArrowHead x={648} y={136} dir="right" color={INK} size={3.2} />
        <text x="653" y="140" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          {renderSvgText("C_out")}
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.3: Somador Completo (2 × Half Adder + OR, zero dobras/cruzamentos) e símbolo em bloco Full Adder (estilo Code).
 */
export function FullAdderBlockDiagram({
  caption = "Figura 6.3: Somador completo montado com dois meios-somadores e uma porta OR: HA 1 soma A + B (S₁ e C₁), HA 2 soma S₁ + C_in (S e C₂) e a porta OR combina os dois vai-uns em C_out. À direita, o bloco compacto FA.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 218" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="218" fill={PAPER} />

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

        {/* Conector de equivalência central */}
        <text x="488" y="118" textAnchor="middle" fontFamily={MONO} fontSize="17" fill={MUTED}>
          ≡
        </text>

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
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.5: Somador / Subtrator de 4 bits com bloco Complemento de 1 (4 × XOR) e XOR de overflow V = C₃ ⊕ C₄ (estilo Code).
 */
export function RippleAdderSubtractorDiagram({
  caption = "Figura 6.5: Somador e subtrator de 4 bits com bloco Complemento de 1 (4 portas XOR em paralelo). Quando Sub = 0, os bits de B passam inalterados e CI = 0 (A + B). Quando Sub = 1, o bloco inverte B e CI = 1 completa o complemento de 2 (A − B). O overflow com sinal é detectado pela porta XOR vertical (V = C₃ ⊕ C₄).",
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
            <text x={x} y="201" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`A_${bitLabels[i]}`)}
            </text>
          </g>
        ))}

        {/* 4 setas de Entrada B entrando no bloco Complemento de 1 */}
        {bXs.map((x, i) => (
          <g key={`b-in-${i}`}>
            <line x1={x} y1="50" x2={x} y2="72" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={74} dir="down" color={INK} size={3.2} />
          </g>
        ))}

        {/* Pílula oval (Sub) acionando o bloco Complemento de 1 */}
        <ellipse cx="318" cy="104" rx="22" ry="11.5" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.35" />
        <text x="318" y="107.5" textAnchor="middle" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="340" y1="104" x2="360" y2="104" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={362} y={104} dir="right" color={COBALT_DARK} size={3.2} />

        {/* Bloco Complemento de 1 (4 × XOR) */}
        <rect x="362" y="74" width="196" height="78" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="370" y="107.5" fontFamily={MONO} fontSize="7.9" fontWeight="700" fill={COBALT_DARK}>
          Inverter
        </text>
        <text x="484" y="114" textAnchor="middle" fontFamily={SERIF} fontSize="13" fill={INK}>
          Complemento de 1
        </text>
        <text x="484" y="128" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          (4 × XOR)
        </text>
        {bXs.map((x, i) => (
          <g key={`c1-labels-${i}`}>
            <text x={x} y="88" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`In_${bitLabels[i]}`)}
            </text>
            <text x={x} y="146" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {renderSvgText(`Out_${bitLabels[i]}`)}
            </text>
          </g>
        ))}

        {/* 4 setas saindo do Complemento de 1 -> B₃..B₀ */}
        {bXs.map((x, i) => (
          <g key={`b-out-${i}`}>
            <line x1={x} y1="152" x2={x} y2="184" stroke={INK} strokeWidth="1.25" />
            <ArrowHead x={x} y={186} dir="down" color={INK} size={3.4} />
            <text x={x} y="201" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`B_${bitLabels[i]}`)}
            </text>
          </g>
        ))}

        {/* Bloco horizontal central: Somador de 4 bits (ancora visual em COBALT_WASH) */}
        <rect x="112" y="186" width="446" height="62" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.5" />
        <text x="335" y="218" textAnchor="middle" fontFamily={SERIF} fontSize="14.2" fill={INK}>
          Somador de 4 bits
        </text>
        <text x="120" y="220" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          CO
        </text>
        <text x="129" y="241" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={MUTED}>
          C₃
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

        {/* Saída CO -> derivação C (C₄) e curva até porta XOR vertical de overflow */}
        <path d="M 112 217 L 100 217 Q 90 217 90 227 L 90 294" fill="none" stroke={COBALT_DARK} strokeWidth="1.3" />
        <circle cx="90" cy="256" r="2.4" fill={COBALT_DARK} />
        <line x1="90" y1="256" x2="56" y2="256" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={54} y={256} dir="left" color={COBALT_DARK} size={3.2} />
        <text x="48" y="253" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("C (C_4)")}
        </text>
        <text x="48" y="266" textAnchor="end" fontFamily={SERIF} fontSize="9.5" fontStyle="italic" fill={MUTED}>
          vai-um
        </text>

        {/* C₃ desce reto até entrada direita da porta XOR vertical */}
        <line x1="120" y1="248" x2="120" y2="294" stroke={INK} strokeWidth="1.25" />

        {/* Porta XOR vertical voltada para baixo com destaque COBALT */}
        <g>
          <path d="M 85 288 Q 105 299 125 288" fill="none" stroke={COBALT_DARK} strokeWidth="1.5" />
          <path
            d="M 85 294 Q 105 305 125 294 L 125 309 Q 123 328 105 338 Q 87 328 85 309 Z"
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.5"
          />
          <text x="105" y="317" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
            XOR
          </text>
        </g>

        {/* Saída V = C₃ ⊕ C₄ */}
        <line x1="105" y1="338" x2="105" y2="358" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={105} y={360} dir="down" color={COBALT_DARK} size={3.2} />
        <text x="105" y="376" textAnchor="middle" fontFamily={MONO} fontSize="9.6" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("V = C_3 ⊕ C_4")}
        </text>
        <text x="105" y="390" textAnchor="middle" fontFamily={SERIF} fontSize="10" fontStyle="italic" fill={MUTED}>
          Overflow com sinal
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
  caption = "Figura 6.11: Arquitetura carry-lookahead (CLA) de 4 bits. Geradores P_i e G_i alimentam um bloco paralelo que calcula C_1 a C_4 sem aguardar a propagação sequencial de cada estágio. No comparativo inferior, o ripple-carry de 4 bits soma 3Δ (primeiro FA) + 2Δ + 2Δ + 2Δ = 9Δ, enquanto o CLA gasta 1Δ (P/G) + 2Δ (lógica CLA AND–OR) + 1Δ (XOR final) = 4Δ; o atraso total em árvores hierárquicas cresce O(log n).",
}: DiagramProps) {
  const ys = [92, 128, 164, 200];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 356" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="356" fill={PAPER} />
        <rect x="16" y="16" width="648" height="324" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          CARRY-LOOKAHEAD (CLA) · 4 BITS
        </text>
        <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          Gerar (G) · Propagar (P)
        </text>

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

        {/* C_0 entrando pelo topo do bloco CLA */}
        <text x="328" y="64" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_0")}</text>
        <line x1="328" y1="68" x2="328" y2="76" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={328} y={76} dir="down" color={COBALT_DARK} size={3} />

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
            {i > 0 ? (
              <line x1="438" y1={row.y} x2="514" y2={row.y} stroke={COBALT_DARK} strokeWidth="1.25" />
            ) : (
              <path d="M 328 71 L 478 71 L 478 92 L 514 92" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" strokeDasharray="3 2" />
            )}
            <text x="488" y={row.y - 4} textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>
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

        {/* Comparação de caminho crítico */}
        <rect x="30" y="246" width="620" height="78" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.95" />
        <text x="44" y="264" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          COMPARAÇÃO DE CAMINHO CRÍTICO (4 BITS)
        </text>

        {/* Barra Ripple-Carry */}
        <text x="44" y="286" fontFamily={MONO} fontSize="8" fill={MUTED}>
          Ripple-Carry
        </text>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <rect x={144 + k * 96} y="274" width="90" height="17" fill={PAPER} stroke={INK} strokeWidth="1" />
            <text x={189 + k * 96} y="285.5" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill={INK}>
              {renderSvgText(`FA_${k} (${k === 0 ? "3Δ" : "2Δ"})`)}
            </text>
          </g>
        ))}
        <text x="538" y="286" fontFamily={MONO} fontSize="8" fontWeight="700" fill={MUTED}>
          total 9Δ · O(n)
        </text>

        {/* Barra CLA */}
        <text x="44" y="311" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          CLA paralelo
        </text>
        <rect x="144" y="299" width="76" height="17" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.15" />
        <text x="182" y="310.5" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={COBALT_DARK}>
          P / G (1Δ)
        </text>
        <rect x="226" y="299" width="98" height="17" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.15" />
        <text x="275" y="310.5" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={COBALT_DARK}>
          CLA (2Δ)
        </text>
        <rect x="330" y="299" width="70" height="17" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.15" />
        <text x="365" y="310.5" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={COBALT_DARK}>
          XOR (1Δ)
        </text>
        <text x="414" y="311" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          total 4Δ · O(log n) em árvore
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.12: Multiplicador matricial 4×4 (produtos parciais PP₀..PP₃ com células pᵢⱼ = Aᵢ · Bⱼ).
 */
export function ArrayMultiplierDiagram({
  caption = "Figura 6.12: Multiplicador matricial de 4×4 bits. Cada linha PP_j forma um produto parcial com portas AND (p_ij = A_i · B_j), deslocado j posições à esquerda. Três fileiras (n − 1) de somadores HA e FA reduzem as quatro linhas ao produto final P₇…P₀ de 8 bits.",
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
  caption = "Figura 6.13: Barrel shifter lógico esquerdo de 4 bits com dois estágios de multiplexadores 2:1 (2⁰ e 2¹). Os bits s₀ e s₁ formam o deslocamento k = 2·s₁ + s₀ (de 0 a 3 posições), conduzindo as entradas d₃…d₀ até as saídas y₃…y₀ em profundidade O(log n).",
}: DiagramProps) {
  const laneYs = [86, 132, 178, 224]; // índices 0->bit3, 1->bit2, 2->bit1, 3->bit0

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 318" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="318" fill={PAPER} />

        {/* Títulos dos estágios */}
        <text x="236" y="30" textAnchor="middle" fontFamily={SERIF} fontSize="12.5" fontStyle="italic" fill={INK}>
          Estágio 0 (passo 2⁰ = 1)
        </text>
        <text x="456" y="30" textAnchor="middle" fontFamily={SERIF} fontSize="12.5" fontStyle="italic" fill={COBALT_DARK}>
          Estágio 1 (passo 2¹ = 2)
        </text>
        <line x1="60" y1="40" x2="620" y2="40" stroke={RULE} strokeWidth="0.9" />

        {/* Fios de deslocamento no estágio 0 (shift 1 para cima = MSB) */}
        {[1, 2, 3].map((idx) => (
          <path
            key={`s0-${idx}`}
            d={`M 142 ${laneYs[idx]} L 166 ${laneYs[idx]} L 166 ${laneYs[idx - 1] + 7} L 200 ${laneYs[idx - 1] + 7}`}
            fill="none"
            stroke={COBALT}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        ))}
        {/* Entrada 0 para lane 0 no estágio 0 */}
        <text x="180" y={laneYs[3] + 19} textAnchor="end" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
          0
        </text>
        <path d={`M 184 ${laneYs[3] + 15} L 184 ${laneYs[3] + 7} L 200 ${laneYs[3] + 7}`} fill="none" stroke={MUTED} strokeWidth="1.15" />

        {/* Fios de deslocamento no estágio 1 (shift 2 para cima) */}
        {[2, 3].map((idx) => (
          <path
            key={`s1-${idx}`}
            d={`M 346 ${laneYs[idx]} L 376 ${laneYs[idx]} L 376 ${laneYs[idx - 2] + 7} L 420 ${laneYs[idx - 2] + 7}`}
            fill="none"
            stroke={COBALT}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        ))}
        {[2, 3].map((idx) => (
          <g key={`z1-${idx}`}>
            <text x="398" y={laneYs[idx] + 19} textAnchor="end" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
              0
            </text>
            <path d={`M 402 ${laneYs[idx] + 15} L 402 ${laneYs[idx] + 7} L 420 ${laneYs[idx] + 7}`} fill="none" stroke={MUTED} strokeWidth="1.15" />
          </g>
        ))}

        {/* 4 faixas de bits com MUX 2:1 */}
        {laneYs.map((y, idx) => {
          const bit = 3 - idx;
          return (
            <g key={bit}>
              {/* Entrada d_i */}
              <text x="98" y={y + 3.5} textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
                {renderSvgText(`d_${bit}`)}
              </text>
              <line x1="106" y1={y} x2="200" y2={y} stroke={INK} strokeWidth="1.3" />

              {/* MUX 2:1 estágio 0 */}
              <rect x="200" y={y - 14} width="72" height="28" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.25" />
              <text x="236" y={y + 3.5} textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
                MUX 2:1
              </text>

              {/* Ligação entre estágios */}
              <line x1="272" y1={y} x2="420" y2={y} stroke={INK} strokeWidth="1.3" />

              {/* MUX 2:1 estágio 1 */}
              <rect x="420" y={y - 14} width="72" height="28" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.3" />
              <text x="456" y={y + 3.5} textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
                MUX 2:1
              </text>

              {/* Saída y_i */}
              <line x1="492" y1={y} x2="564" y2={y} stroke={COBALT_DARK} strokeWidth="1.4" />
              <ArrowHead x={566} y={y} dir="right" color={COBALT_DARK} size={3.4} />
              <text x="576" y={y + 3.5} fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`y_${bit}`)}
              </text>
            </g>
          );
        })}

        {/* Linhas de controle s₀ e s₁ */}
        <line x1="236" y1="238" x2="236" y2="262" stroke={INK} strokeWidth="1.25" />
        <ellipse cx="236" cy="274" rx="54" ry="12" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
        <text x="236" y="277.5" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          {renderSvgText("s_0 (+0 ou +1)")}
        </text>

        <line x1="456" y1="238" x2="456" y2="262" stroke={COBALT_DARK} strokeWidth="1.25" />
        <ellipse cx="456" cy="274" rx="54" ry="12" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="456" y="277.5" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("s_1 (+0 ou +2)")}
        </text>

        {/* Nota inferior */}
        <text x="340" y="306" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("k = 2·s_1 + s_0 ∈ {0, 1, 2, 3}  ·  log₂(n) estágios de MUX 2:1")}
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.7: Decodificador 2→4 com Enable em portas NOT+AND e expansão hierárquica para 3→8.
 */
export function DecoderDiagram({
  caption = "Figura 6.7: Decodificador 2 → 4 com entrada Enable construído com inversores e portas AND (uma única saída ativa por vez, codificação one-hot). À direita, dois decodificadores 2 → 4 combinados com o bit mais significativo A_2 formam um decodificador 3 → 8.",
}: DiagramProps) {
  const railX = {
    en: 46,
    a1: 72,
    a1n: 102,
    a0: 132,
    a0n: 162,
  };
  const outYs = [118, 162, 206, 250];
  const terms = [
    { y: 118, taps: [railX.en, railX.a1n, railX.a0n], label: "Y_0 = EN·¬A_1·¬A_0" },
    { y: 162, taps: [railX.en, railX.a1n, railX.a0], label: "Y_1 = EN·¬A_1·A_0" },
    { y: 206, taps: [railX.en, railX.a1, railX.a0n], label: "Y_2 = EN·A_1·¬A_0" },
    { y: 250, taps: [railX.en, railX.a1, railX.a0], label: "Y_3 = EN·A_1·A_0" },
  ];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 340" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="340" fill={PAPER} />

        {/* Painel 1: 2->4 em portas */}
        <rect x="16" y="16" width="336" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="352" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          DECODIFICADOR 2 → 4 (PORTAS)
        </text>
        <text x="340" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          one-hot
        </text>

        {/* Rótulos dos trilhos verticais */}
        <text x={railX.en} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          EN
        </text>
        <text x={railX.a1} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_1")}</text>
        <text x={railX.a1n} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>{renderSvgText("¬A_1")}</text>
        <text x={railX.a0} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_0")}</text>
        <text x={railX.a0n} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>{renderSvgText("¬A_0")}</text>

        {/* Trilhos verticais */}
        <line x1={railX.en} y1="72" x2={railX.en} y2="268" stroke={COBALT_DARK} strokeWidth="1.2" />
        <line x1={railX.a1} y1="72" x2={railX.a1} y2="268" stroke={INK} strokeWidth="1.2" />
        <line x1={railX.a1n} y1="90" x2={railX.a1n} y2="268" stroke={MUTED} strokeWidth="1.1" />
        <line x1={railX.a0} y1="72" x2={railX.a0} y2="268" stroke={INK} strokeWidth="1.2" />
        <line x1={railX.a0n} y1="90" x2={railX.a0n} y2="268" stroke={MUTED} strokeWidth="1.1" />

        {/* Pequenos inversores de derivação para ¬A_1 e ¬A_0 */}
        <path d={`M ${railX.a1} 79 L ${railX.a1n} 79 L ${railX.a1n} 82`} fill="none" stroke={INK} strokeWidth="1" />
        <circle cx={railX.a1} cy="79" r="2" fill={INK} />
        <circle cx={railX.a1n} cy="86" r="3" fill={PAPER} stroke={MUTED} strokeWidth="1.1" />

        <path d={`M ${railX.a0} 79 L ${railX.a0n} 79 L ${railX.a0n} 82`} fill="none" stroke={INK} strokeWidth="1" />
        <circle cx={railX.a0} cy="79" r="2" fill={INK} />
        <circle cx={railX.a0n} cy="86" r="3" fill={PAPER} stroke={MUTED} strokeWidth="1.1" />

        {/* 4 portas AND com 3 entradas */}
        {terms.map((t, idx) => (
          <g key={idx}>
            {[-6, 0, 6].map((dy, ti) => {
              const rx = t.taps[ti];
              return (
                <g key={ti}>
                  <circle cx={rx} cy={t.y + dy} r="2.2" fill={ti === 0 ? COBALT_DARK : INK} />
                  <line x1={rx} y1={t.y + dy} x2="190" y2={t.y + dy} stroke={ti === 0 ? COBALT : INK} strokeWidth="1.05" />
                </g>
              );
            })}
            <AndGate x={190} cy={t.y} highlight={idx === 2} label="AND" />
            <line x1="218" y1={t.y} x2="234" y2={t.y} stroke={idx === 2 ? COBALT_DARK : INK} strokeWidth="1.25" />
            <text
              x="239"
              y={t.y + 3}
              fontFamily={MONO}
              fontSize="7.6"
              fontWeight={idx === 2 ? "700" : "600"}
              fill={idx === 2 ? COBALT_DARK : INK}
            >
              {renderSvgText(t.label)}
            </text>
          </g>
        ))}

        <rect x="28" y="282" width="312" height="28" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="184" y="299.5" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="600" fill={INK}>{renderSvgText("Se EN = 0, todas as saídas Y_0..Y_3 permanecem em 0")}</text>

        {/* Painel 2: Expansão 3->8 com dois 2->4 */}
        <rect x="368" y="16" width="296" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="368" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="380" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          EXPANSÃO 3 → 8
        </text>
        <text x="652" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          2 × (2→4)
        </text>

        {/* Barramento compartilhado A_1, A_0 */}
        <text x="382" y="114" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_1")}</text>
        <text x="382" y="132" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>{renderSvgText("A_0")}</text>
        <line x1="404" y1="111" x2="486" y2="111" stroke={INK} strokeWidth="1.15" />
        <line x1="404" y1="129" x2="486" y2="129" stroke={INK} strokeWidth="1.15" />
        <circle cx="426" cy="111" r="2.1" fill={INK} />
        <path d="M 426 111 L 426 219 L 486 219" fill="none" stroke={INK} strokeWidth="1.15" />
        <circle cx="440" cy="129" r="2.1" fill={INK} />
        <path d="M 440 129 L 440 237 L 486 237" fill="none" stroke={INK} strokeWidth="1.15" />

        {/* A_2 controlando Enable de cada bloco */}
        <text x="382" y="168" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("A_2")}</text>
        <line x1="404" y1="165" x2="452" y2="165" stroke={COBALT_DARK} strokeWidth="1.25" />
        <circle cx="416" cy="165" r="2.2" fill={COBALT_DARK} />
        {/* Para DEC superior (via NOT) */}
        <path d="M 416 165 L 416 150 L 452 150" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <NotGate x={452} cy={150} highlight />
        <line x1="474" y1="150" x2="486" y2="150" stroke={COBALT_DARK} strokeWidth="1.2" />
        {/* Para DEC inferior (direto) */}
        <path d="M 452 165 L 452 258 L 486 258" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />

        {/* DEC superior (Y_0..Y_3) */}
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

        {/* DEC inferior (Y_4..Y_7) */}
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
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.9: Multiplexador 2:1 em portas e árvore 4:1 construída com três MUX 2:1.
 */
export function MuxDiagram({
  caption = "Figura 6.9: À esquerda, implementação de um multiplexador 2:1 com portas NOT, AND e OR (Y = ¬S·D_0 + S·D_1). À direita, árvore de multiplexadores formando um MUX 4:1 a partir de três unidades 2:1 controladas por S_0 e S_1.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 340" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="340" fill={PAPER} />

        {/* Painel 1: MUX 2:1 em portas */}
        <rect x="16" y="16" width="322" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="338" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          MUX 2:1 (PORTAS LÓGICAS)
        </text>
        <text x="326" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          1 seletor
        </text>

        {/* Entradas D_0, D_1, S */}
        <text x="34" y="103" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>{renderSvgText("D_0")}</text>
        <text x="34" y="163" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>{renderSvgText("D_1")}</text>
        <text x="36" y="206" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>

        {/* D_0 e D_1 -> ANDs */}
        <line x1="58" y1="100" x2="150" y2="100" stroke={INK} strokeWidth="1.2" />
        <line x1="58" y1="160" x2="150" y2="160" stroke={INK} strokeWidth="1.2" />

        {/* S -> NOT -> AND superior e S direto -> AND inferior */}
        <path d="M 52 203 L 82 203 L 82 110 L 96 110" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <NotGate x={96} cy={110} highlight />
        <line x1="118" y1="110" x2="150" y2="110" stroke={COBALT_DARK} strokeWidth="1.2" />

        <path d="M 82 203 L 132 203 L 132 170 L 150 170" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <circle cx="82" cy="203" r="2.2" fill={COBALT_DARK} />

        {/* Portas AND e OR */}
        <AndGate x={150} cy={105} label="AND" />
        <AndGate x={150} cy={165} label="AND" />

        <path d="M 178 105 L 204 105 L 204 130 L 222 130" fill="none" stroke={INK} strokeWidth="1.2" />
        <path d="M 178 165 L 204 165 L 204 140 L 222 140" fill="none" stroke={INK} strokeWidth="1.2" />
        <OrGate x={219} cy={135} highlight label="OR" />
        <line x1="247" y1="135" x2="294" y2="135" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={294} y={135} dir="right" color={COBALT_DARK} />
        <text x="301" y="138" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          Y
        </text>

        {/* Equação e tabela resumo */}
        <rect x="30" y="232" width="294" height="76" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.95" />
        <text x="177" y="253" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("Y = ¬S · D_0 + S · D_1")}</text>
        <line x1="48" y1="264" x2="306" y2="264" stroke={RULE} strokeWidth="0.8" />
        <text x="108" y="282" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill={INK}>{renderSvgText("S = 0 → Y = D_0")}</text>
        <text x="246" y="282" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill={INK}>{renderSvgText("S = 1 → Y = D_1")}</text>
        <text x="177" y="298" textAnchor="middle" fontFamily={SERIF} fontSize="9.3" fontStyle="italic" fill={MUTED}>
          Atua como chave seletora controlada por S
        </text>

        {/* Painel 2: Árvore MUX 4:1 (3 x 2:1) */}
        <rect x="354" y="16" width="310" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="354" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="366" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          ÁRVORE MUX 4:1
        </text>
        <text x="652" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          3 × MUX 2:1
        </text>

        {/* Entradas D_0..D_3 */}
        {[
          { y: 92, label: "D_0" },
          { y: 120, label: "D_1" },
          { y: 176, label: "D_2" },
          { y: 204, label: "D_3" },
        ].map((inp) => (
          <g key={inp.label}>
            <text x="380" y={inp.y + 3} textAnchor="end" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
              {renderSvgText(inp.label)}
            </text>
            <line x1="386" y1={inp.y} x2="416" y2={inp.y} stroke={INK} strokeWidth="1.2" />
          </g>
        ))}

        {/* Linhas de seleção S_0 (por trás do MUX inferior para não cruzar o rótulo) */}
        <line x1="442" y1="128" x2="442" y2="168" stroke={INK} strokeWidth="1.15" />
        <line x1="442" y1="212" x2="442" y2="238" stroke={INK} strokeWidth="1.15" />
        <circle cx="442" cy="212" r="2.2" fill={INK} />

        {/* MUX 2:1 superior (D_0, D_1) */}
        <polygon points="416,78 468,90 468,122 416,134" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="441" y="103" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={INK}>
          MUX
        </text>
        <text x="441" y="114" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          2:1
        </text>

        {/* MUX 2:1 inferior (D_2, D_3) */}
        <polygon points="416,162 468,174 468,206 416,218" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="441" y="187" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={INK}>
          MUX
        </text>
        <text x="441" y="198" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          2:1
        </text>

        {/* Ligações intermediárias -> MUX final */}
        <path d="M 468 106 L 494 106 L 494 134 L 518 134" fill="none" stroke={INK} strokeWidth="1.25" />
        <path d="M 468 190 L 494 190 L 494 162 L 518 162" fill="none" stroke={INK} strokeWidth="1.25" />

        {/* MUX 2:1 final */}
        <polygon points="518,120 570,132 570,164 518,176" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.35" />
        <text x="543" y="145" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>
          MUX
        </text>
        <text x="543" y="156" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={COBALT_DARK}>
          2:1
        </text>

        {/* Saída Y */}
        <line x1="570" y1="148" x2="616" y2="148" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={616} y={148} dir="right" color={COBALT_DARK} />
        <text x="623" y="151" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          Y
        </text>

        {/* Rótulo S_0 e linha de seleção S_1 */}
        <text x="442" y="252" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>{renderSvgText("S_0 (LSB)")}</text>

        <line x1="544" y1="170" x2="544" y2="238" stroke={COBALT_DARK} strokeWidth="1.2" />
        <text x="544" y="252" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("S_1 (MSB)")}</text>

        <rect x="368" y="268" width="282" height="40" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
        <text x="509" y="285" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("S_1 S_0 seleciona D_0, D_1, D_2 ou D_3")}</text>
        <text x="509" y="299" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          Generalização: MUX 2^k:1 exige 2^k − 1 blocos 2:1
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.11: Arquitetura completa da ALU combinando Adder/Subtractor, Unidade Lógica, Shifter, MUX e flags NZCV.
 */
export function AluArchitectureDiagram({
  caption = "Figura 6.14: Arquitetura de uma ALU combinacional de n bits. Os operandos A e B alimentam em paralelo o somador/subtrator (ADD/SUB), a unidade lógica bit a bit (AND/OR/XOR/NOT) e o shifter (SHL/SHR/SAR). Um decodificador de controle traduz ALUOp[3:0] em Sub, seleção lógica, tipo de deslocamento e seleção do MUX de saída, que encaminha o resultado R; o circuito de estado extrai as flags N, Z, C e V.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 376" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="376" fill={PAPER} />
        <rect x="16" y="16" width="648" height="344" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          ARQUITETURA COMPLETA DA ALU (n BITS)
        </text>
        <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          A, B, ALUOp[3:0] → R, NZCV
        </text>

        {/* Barramentos de entrada A e B */}
        <text x="34" y="101" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          A[n−1:0]
        </text>
        <text x="34" y="127" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          B[n−1:0]
        </text>
        <line x1="88" y1="98" x2="156" y2="98" stroke={INK} strokeWidth="1.8" />
        <line x1="88" y1="124" x2="156" y2="124" stroke={INK} strokeWidth="1.8" />

        {/* Barramentos verticais para as outras unidades */}
        <circle cx="108" cy="98" r="2.5" fill={INK} />
        <path d="M 108 98 L 108 262 L 156 262" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="108" cy="178" r="2.4" fill={INK} />
        <line x1="108" y1="178" x2="156" y2="178" stroke={INK} strokeWidth="1.5" />

        <circle cx="128" cy="124" r="2.5" fill={INK} />
        <path d="M 128 124 L 128 282 L 156 282" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="128" cy="202" r="2.4" fill={INK} />
        <line x1="128" y1="202" x2="156" y2="202" stroke={INK} strokeWidth="1.5" />

        {/* Bloco 1: Somador / Subtrator */}
        <rect x="156" y="74" width="196" height="68" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.35" />
        <text x="254" y="102" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          Somador / Subtrator
        </text>
        <text x="254" y="118" textAnchor="middle" fontFamily={MONO} fontSize="7.7" fill={INK}>{renderSvgText("ADD (A+B) · SUB (A−B) · C_0 = Sub")}</text>

        {/* Bloco 2: Unidade Lógica bit a bit */}
        <rect x="156" y="156" width="196" height="66" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="254" y="184" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          Unidade Lógica (bit a bit)
        </text>
        <text x="254" y="200" textAnchor="middle" fontFamily={MONO} fontSize="7.7" fill={MUTED}>
          AND · OR · XOR · NOT
        </text>

        {/* Bloco 3: Deslocador (Barrel Shifter) */}
        <rect x="156" y="238" width="196" height="62" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="254" y="265" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          Shifter (Barrel)
        </text>
        <text x="254" y="281" textAnchor="middle" fontFamily={MONO} fontSize="7.7" fill={MUTED}>
          SHL · SHR · SAR (estágios 2^k)
        </text>

        {/* Saídas das 3 unidades para o MUX */}
        <path d="M 352 108 L 386 108 L 386 132 L 414 132" fill="none" stroke={COBALT_DARK} strokeWidth="1.6" />
        <line x1="352" y1="189" x2="414" y2="189" stroke={INK} strokeWidth="1.6" />
        <path d="M 352 269 L 386 269 L 386 246 L 414 246" fill="none" stroke={INK} strokeWidth="1.6" />

        {/* MUX de Saída */}
        <polygon points="414,104 472,124 472,254 414,274" fill={PAPER} stroke={COBALT} strokeWidth="1.5" />
        <text x="443" y="182" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={COBALT_DARK}>
          MUX
        </text>
        <text x="443" y="198" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill={MUTED}>
          Saída
        </text>

        {/* Controle ALUOp */}
        <text x="443" y="294" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          ALUOp[3:0]
        </text>
        <line x1="443" y1="282" x2="443" y2="264" stroke={COBALT_DARK} strokeWidth="1.3" />
        <ArrowHead x={443} y={264} dir="up" color={COBALT_DARK} size={3.2} />
        {/* Derivação sutil de Sub a partir de ALUOp */}
        <path d="M 412 291 L 398 291 L 398 62 L 254 62 L 254 74" fill="none" stroke={COBALT} strokeWidth="1" strokeDasharray="3 2" />
        <ArrowHead x={254} y={74} dir="down" color={COBALT} size={3} />
        <text x="326" y="59" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={COBALT_DARK}>
          Sub (decodificado)
        </text>

        {/* Saída de resultado R */}
        <line x1="472" y1="189" x2="578" y2="189" stroke={COBALT_DARK} strokeWidth="2.1" />
        <ArrowHead x={578} y={189} dir="right" color={COBALT_DARK} size={4.2} />
        <text x="584" y="192" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
          R[n−1:0]
        </text>

        {/* Derivações de R para N e Z */}
        <circle cx="526" cy="189" r="2.6" fill={COBALT_DARK} />
        <path d="M 526 189 L 526 226" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <text x="532" y="212" fontFamily={MONO} fontSize="7.1" fill={COBALT_DARK}>
          R[n−1], R==0
        </text>

        {/* Derivações de C_out e V do Somador/Subtrator para Flags */}
        <path d="M 352 88 L 496 88 L 496 270 L 508 270" fill="none" stroke={INK} strokeWidth="1.15" strokeDasharray="3 2" />
        <text x="406" y="81" textAnchor="start" fontFamily={MONO} fontSize="7.2" fill={INK}>{renderSvgText("C_n, V = Cₙ₋₁ ⊕ Cₙ")}</text>

        {/* Bloco Flags NZCV */}
        <rect x="508" y="226" width="136" height="82" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <rect x="508" y="226" width="136" height="20" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1" />
        <text x="576" y="239.5" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          FLAGS DE ESTADO
        </text>
        <text x="520" y="261" fontFamily={MONO} fontSize="7.7" fontWeight="700" fill={INK}>
          N = R[n−1]
        </text>
        <text x="520" y="275" fontFamily={MONO} fontSize="7.7" fontWeight="700" fill={INK}>
          Z = (R == 0)
        </text>
        <text x="520" y="289" fontFamily={MONO} fontSize="7.7" fontWeight="700" fill={INK}>{renderSvgText("C = C_n / bit deslocado")}</text>
        <text x="520" y="302" fontFamily={MONO} fontSize="7.7" fontWeight="700" fill={INK}>
          V = Cₙ₋₁ ⊕ Cₙ
        </text>

        {/* Barra de rodapé */}
        <rect x="30" y="324" width="620" height="24" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="340" y="339.5" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="600" fill={INK}>
          ALUOp[3:0] é decodificado em Sub, operação lógica, tipo de deslocamento e seleção do MUX; as unidades calculam em paralelo.
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}
