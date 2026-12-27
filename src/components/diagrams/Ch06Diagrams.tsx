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

/** Porta XOR: largura 30, entradas em (x-3, cy±5), saída em (x+28, cy). */
function XorGate({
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
        d={`M ${x - 4} ${cy - 11} Q ${x + 2} ${cy} ${x - 4} ${cy + 11}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.25"
      />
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
    { cx: 362, label: "Col. 3", weight: "(8)", carry: "1", carryHi: true, a: "0", b: "0", s: "1" },
    { cx: 436, label: "Col. 2", weight: "(4)", carry: "1", carryHi: true, a: "1", b: "1", s: "1" },
    { cx: 510, label: "Col. 1", weight: "(2)", carry: "0", carryHi: false, a: "1", b: "1", s: "0" },
    { cx: 584, label: "Col. 0", weight: "(1)", carry: "·", carryHi: false, a: "0", b: "1", s: "1", dashed: true },
  ];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 288" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="288" fill={PAPER} />

        {/* Painel esquerdo: Regras de 1 coluna */}
        <rect x="16" y="16" width="216" height="256" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="232" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          REGRAS DE 1 COLUNA
        </text>

        {rules.map((r, i) => {
          const ry = 60 + i * 39;
          return (
            <g key={r.expr}>
              <rect
                x="26"
                y={ry}
                width="196"
                height="32"
                fill={r.hi ? COBALT_WASH : PAPER_SUBTLE}
                stroke={r.hi ? COBALT : RULE}
                strokeWidth="0.9"
              />
              <text x="36" y={ry + 19.5} fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={r.hi ? COBALT_DARK : INK}>
                {r.expr}
              </text>
              <text x="108" y={ry + 19.5} fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={r.hi ? COBALT_DARK : MUTED}>
                {`= ${r.bin}`}
              </text>
              <text x="214" y={ry + 19.5} textAnchor="end" fontFamily={SERIF} fontSize="8.8" fontStyle="italic" fill={r.hi ? COBALT_DARK : MUTED}>
                {r.note}
              </text>
            </g>
          );
        })}

        {/* Painel direito: Exemplo armado coluna a coluna */}
        <rect x="246" y="16" width="418" height="256" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="246" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="260" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          EXEMPLO ARMADO: 0110₂ + 0111₂ (6 + 7 = 13)
        </text>

        {/* Rótulos laterais */}
        <text x="262" y="102" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          vai-um
        </text>
        <text x="262" y="140" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          A = 6
        </text>
        <text x="262" y="172" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          B = 7
        </text>
        <text x="320" y="172" fontFamily={MONO} fontSize="13" fontWeight="700" fill={MUTED}>
          +
        </text>
        <text x="262" y="205" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          S = 13
        </text>

        {/* Colunas alinhadas */}
        {cols.map((c) => (
          <g key={c.label}>
            <text x={c.cx} y="66" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={MUTED}>
              {renderSvgText(c.label)}
            </text>
            <text x={c.cx} y="77" textAnchor="middle" fontFamily={MONO} fontSize="7.1" fill={MUTED}>
              {c.weight}
            </text>

            {/* Caixa de vai-um */}
            <rect
              x={c.cx - 13}
              y="86"
              width="26"
              height="24"
              fill={c.carryHi ? COBALT_WASH : PAPER}
              stroke={c.carryHi ? COBALT : RULE}
              strokeWidth="1"
              strokeDasharray={c.dashed ? "3 2" : undefined}
            />
            <text
              x={c.cx}
              y="102"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="10.5"
              fontWeight="700"
              fill={c.carryHi ? COBALT_DARK : MUTED}
            >
              {c.carry}
            </text>

            {/* Dígitos A, B e S */}
            <text x={c.cx} y="142" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill={INK}>
              {c.a}
            </text>
            <text x={c.cx} y="174" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill={INK}>
              {c.b}
            </text>
            <text x={c.cx} y="208" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={COBALT_DARK}>
              {c.s}
            </text>
          </g>
        ))}

        {/* Linha horizontal da soma */}
        <line x1="316" y1="184" x2="618" y2="184" stroke={INK} strokeWidth="1.4" />

        {/* Setas ortogonais de vai-um: Col. 1 -> Col. 2 e Col. 2 -> Col. 3 */}
        <path d="M 494 156 L 474 156 L 474 98 L 451 98" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" />
        <ArrowHead x={450} y={98} dir="left" color={COBALT_DARK} size={3.6} />

        <path d="M 420 156 L 400 156 L 400 98 L 377 98" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" />
        <ArrowHead x={376} y={98} dir="left" color={COBALT_DARK} size={3.6} />

        {/* Chaves inferiores: Somador completo vs Meio-somador */}
        <path d="M 336 220 L 336 227 L 536 227 L 536 220" fill="none" stroke={COBALT_DARK} strokeWidth="1.15" />
        <line x1="436" y1="227" x2="436" y2="233" stroke={COBALT_DARK} strokeWidth="1.15" />
        <text x="436" y="245" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("3 bits (A + B + C_in)")}</text>
        <text x="436" y="257" textAnchor="middle" fontFamily={SERIF} fontSize="8.8" fontStyle="italic" fill={COBALT_DARK}>
          Somador completo
        </text>

        <path d="M 558 220 L 558 227 L 610 227 L 610 220" fill="none" stroke={INK} strokeWidth="1.15" />
        <line x1="584" y1="227" x2="584" y2="233" stroke={INK} strokeWidth="1.15" />
        <text x="584" y="245" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={INK}>
          2 bits
        </text>
        <text x="584" y="257" textAnchor="middle" fontFamily={SERIF} fontSize="8.8" fontStyle="italic" fill={INK}>
          Meio-somador
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.2: Circuito interno do Meio-Somador (XOR + AND) e seu símbolo em bloco HA.
 */
export function HalfAdderDiagram({
  caption = "Figura 6.2: Circuito interno do meio-somador (uma porta XOR para a soma S e uma porta AND para o vai-um C_out) e seu símbolo em bloco HA.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 264" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="264" fill={PAPER} />

        {/* Painel esquerdo: Circuito interno ampliado */}
        <rect x="16" y="16" width="430" height="232" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="446" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          CIRCUITO INTERNO DO MEIO-SOMADOR
        </text>

        {/* Entradas A e B */}
        <text x="44" y="96" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="44" y="138" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
          B
        </text>

        {/* Fios ortogonais A e B -> XOR e AND */}
        <line x1="60" y1="92" x2="166" y2="92" stroke={INK} strokeWidth="1.5" />
        <path d="M 96 92 L 96 186 L 168 186" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="96" cy="92" r="3" fill={INK} />

        <line x1="60" y1="134" x2="130" y2="134" stroke={INK} strokeWidth="1.5" />
        <path d="M 130 134 L 130 112 L 166 112" fill="none" stroke={INK} strokeWidth="1.5" />
        <path d="M 130 134 L 130 206 L 168 206" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="130" cy="134" r="3" fill={INK} />

        {/* Porta XOR ampliada */}
        <g>
          <path d="M 162 83 Q 172 102 162 121" fill="none" stroke={COBALT_DARK} strokeWidth="1.6" />
          <path
            d="M 168 83 Q 178 102 168 121 L 186 121 Q 207 119 218 102 Q 207 85 186 83 Z"
            fill={COBALT_WASH}
            stroke={COBALT_DARK}
            strokeWidth="1.6"
          />
          <text x="192" y="106" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={COBALT_DARK}>
            XOR
          </text>
        </g>

        {/* Porta AND ampliada */}
        <g>
          <path
            d="M 168 177 L 197 177 A 19 19 0 0 1 197 215 L 168 215 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.6"
          />
          <text x="190" y="200" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={MUTED}>
            AND
          </text>
        </g>

        {/* Saídas com ArrowHead */}
        <line x1="218" y1="102" x2="292" y2="102" stroke={COBALT_DARK} strokeWidth="1.6" />
        <ArrowHead x={294} y={102} dir="right" color={COBALT_DARK} size={4.6} />
        <text x="306" y="106" fontFamily={MONO} fontSize="12" fontWeight="700" fill={COBALT_DARK}>
          S = A ⊕ B
        </text>
        <text x="306" y="122" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          (bit da soma)
        </text>

        <line x1="216" y1="196" x2="292" y2="196" stroke={INK} strokeWidth="1.6" />
        <ArrowHead x={294} y={196} dir="right" color={INK} size={4.6} />
        <text x="306" y="200" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>{renderSvgText("C_out = A · B")}</text>
        <text x="306" y="216" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
          (vai-um)
        </text>

        {/* Conector central */}
        <text x="467" y="134" textAnchor="middle" fontFamily={MONO} fontSize="15" fontWeight="700" fill={MUTED}>
          ≡
        </text>
        <text x="467" y="150" textAnchor="middle" fontFamily={SERIF} fontSize="8.5" fontStyle="italic" fill={MUTED}>
          bloco
        </text>

        {/* Painel direito: Símbolo em bloco HA */}
        <rect x="488" y="16" width="176" height="232" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="488" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="500" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          SÍMBOLO EM BLOCO
        </text>

        <line x1="506" y1="114" x2="528" y2="114" stroke={INK} strokeWidth="1.25" />
        <text x="502" y="117" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
          A
        </text>
        <line x1="506" y1="158" x2="528" y2="158" stroke={INK} strokeWidth="1.25" />
        <text x="502" y="161" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
          B
        </text>

        <rect x="528" y="82" width="74" height="108" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.3" />
        <text x="565" y="134" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill={INK}>
          HA
        </text>
        <text x="565" y="150" textAnchor="middle" fontFamily={SERIF} fontSize="8.2" fontStyle="italic" fill={MUTED}>
          1 bit
        </text>
        <text x="536" y="117" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          A
        </text>
        <text x="536" y="161" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          B
        </text>
        <text x="594" y="117" textAnchor="end" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="594" y="161" textAnchor="end" fontFamily={MONO} fontSize="7.4" fill={INK}>
          C
        </text>

        <line x1="602" y1="114" x2="624" y2="114" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={626} y={114} dir="right" color={COBALT_DARK} size={3.6} />
        <text x="631" y="117" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>

        <line x1="602" y1="158" x2="624" y2="158" stroke={INK} strokeWidth="1.4" />
        <ArrowHead x={626} y={158} dir="right" color={INK} size={3.6} />
        <text x="631" y="161" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={INK}>{renderSvgText("C_out")}</text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.3: Somador Completo em blocos (2 × HA + OR) e seu símbolo em bloco FA.
 */
export function FullAdderBlockDiagram({
  caption = "Figura 6.3: Somador completo montado com dois meios-somadores e uma porta OR: HA 1 soma A + B (S₁ e C₁), HA 2 soma S₁ + C_in (S e C₂) e a porta OR combina os dois vai-uns em C_out. À direita, o bloco compacto FA.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 246" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="246" fill={PAPER} />

        {/* Painel esquerdo: 2 × HA + OR */}
        <rect x="16" y="16" width="462" height="214" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="478" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          SOMADOR COMPLETO (2 × HA + OR)
        </text>

        {/* Entradas A, B e C_in */}
        <text x="48" y="89" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="48" y="117" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          B
        </text>
        <text x="48" y="167" textAnchor="end" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_in")}</text>

        <line x1="54" y1="86" x2="80" y2="86" stroke={INK} strokeWidth="1.25" />
        <line x1="54" y1="114" x2="80" y2="114" stroke={INK} strokeWidth="1.25" />

        {/* Bloco HA 1 */}
        <rect x="80" y="68" width="72" height="64" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="116" y="96" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          HA 1
        </text>
        <text x="116" y="110" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fill={MUTED}>
          XOR + AND
        </text>
        <text x="147" y="89" textAnchor="end" fontFamily={MONO} fontSize="7.2" fontWeight="700" fill={INK}>
          S
        </text>
        <text x="147" y="121" textAnchor="end" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          C
        </text>

        {/* S₁ = A ⊕ B -> entrada superior de HA 2 */}
        <path d="M 152 86 L 194 86 L 194 106 L 218 106" fill="none" stroke={INK} strokeWidth="1.25" />
        <text x="184" y="79" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={INK}>
          S₁ = A⊕B
        </text>

        {/* C_in -> entrada inferior de HA 2 (rota separada de C₁) */}
        <path d="M 54 164 L 194 164 L 194 134 L 218 134" fill="none" stroke={COBALT_DARK} strokeWidth="1.25" />

        {/* C₁ = A · B -> entrada inferior da porta OR */}
        <path d="M 152 118 L 172 118 L 172 194 L 368 194" fill="none" stroke={INK} strokeWidth="1.25" />
        <text x="270" y="207" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={INK}>
          C₁ = A·B
        </text>

        {/* Bloco HA 2 */}
        <rect x="218" y="88" width="72" height="64" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="254" y="116" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          HA 2
        </text>
        <text x="254" y="130" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fill={MUTED}>
          XOR + AND
        </text>
        <text x="285" y="109" textAnchor="end" fontFamily={MONO} fontSize="7.2" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>
        <text x="285" y="141" textAnchor="end" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          C
        </text>

        {/* Saída S final */}
        <line x1="290" y1="106" x2="424" y2="106" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={426} y={106} dir="right" color={COBALT_DARK} size={3.8} />
        <text x="434" y="109" fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>

        {/* C₂ -> entrada superior da porta OR */}
        <path d="M 290 138 L 328 138 L 328 183 L 368 183" fill="none" stroke={INK} strokeWidth="1.25" />
        <text x="314" y="131" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={INK}>
          C₂
        </text>

        {/* Porta OR */}
        <OrGate x={366} cy={188} highlight label="OR" />
        <line x1="394" y1="188" x2="424" y2="188" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={426} y={188} dir="right" color={COBALT_DARK} size={3.8} />
        <text x="434" y="191" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_out")}</text>

        {/* Conector central */}
        <text x="496" y="128" textAnchor="middle" fontFamily={MONO} fontSize="15" fontWeight="700" fill={MUTED}>
          ≡
        </text>

        {/* Painel direito: Símbolo em bloco FA */}
        <rect x="514" y="16" width="150" height="214" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="514" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="526" y="35" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          SÍMBOLO EM BLOCO
        </text>

        <line x1="536" y1="96" x2="554" y2="96" stroke={INK} strokeWidth="1.25" />
        <text x="532" y="99" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          A
        </text>
        <line x1="536" y1="130" x2="554" y2="130" stroke={INK} strokeWidth="1.25" />
        <text x="532" y="133" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          B
        </text>
        <line x1="536" y1="164" x2="554" y2="164" stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="532" y="167" textAnchor="end" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={COBALT_DARK}>
          Cin
        </text>

        <rect x="554" y="74" width="66" height="112" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.3" />
        <text x="587" y="128" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill={INK}>
          FA
        </text>
        <text x="587" y="144" textAnchor="middle" fontFamily={SERIF} fontSize="8.2" fontStyle="italic" fill={MUTED}>
          1 bit
        </text>

        <line x1="620" y1="108" x2="640" y2="108" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={642} y={108} dir="right" color={COBALT_DARK} size={3.4} />
        <text x="646" y="111" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          S
        </text>

        <line x1="620" y1="154" x2="640" y2="154" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={642} y={154} dir="right" color={COBALT_DARK} size={3.4} />
        <text x="645" y="157" fontFamily={MONO} fontSize="7" fontWeight="700" fill={COBALT_DARK}>
          Cout
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.3: Somador / Subtrator de 4 bits (ripple-carry) com inversão condicional via XOR e flag V.
 */
export function RippleAdderSubtractorDiagram({
  caption = "Figura 6.5: Somador e subtrator de 4 bits em cascata (ripple-carry). Quando Sub = 0, os bits B_i passam inalterados e C_0 = 0 (A + B). Quando Sub = 1, as portas XOR invertem B_i e C_0 = 1 completa o complemento de dois (A − B). O overflow com sinal é V = C_3 ⊕ C_4.",
}: DiagramProps) {
  const bits = [3, 2, 1, 0];
  const xs = [138, 266, 394, 522];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 356" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="356" fill={PAPER} />
        <rect x="16" y="16" width="648" height="324" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          SOMADOR / SUBTRATOR DE 4 BITS · RIPPLE-CARRY
        </text>
        <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          Sub=0: A+B · Sub=1: A−B
        </text>

        {/* Barramento de controle Sub no topo, entrando nos XOR e em C_0 */}
        <text x="628" y="84" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="158" y1="81" x2="622" y2="81" stroke={COBALT_DARK} strokeWidth="1.35" />
        {/* Desce até C_0 no FA_0 */}
        <path d="M 606 81 L 606 196 L 560 196" fill="none" stroke={COBALT_DARK} strokeWidth="1.35" />
        <circle cx="606" cy="81" r="2.4" fill={COBALT_DARK} />
        <ArrowHead x={560} y={196} dir="left" color={COBALT_DARK} />
        <text x="584" y="189" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_0 = Sub")}</text>

        {/* 4 fatias de bit: FA_3 (esq) .. FA_0 (dir) */}
        {bits.map((b, idx) => {
          const cx = xs[idx];
          const xorX = cx + 20;
          const faX = cx - 36;
          return (
            <g key={b}>
              {/* Entrada B_i acima do bloco XOR */}
              <text x={xorX} y="66" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
                {renderSvgText(`B_${b}`)}
              </text>
              <line x1={xorX} y1="70" x2={xorX} y2="104" stroke={INK} strokeWidth="1.2" />

              {/* Derivação de Sub para o XOR */}
              <circle cx={xorX + 18} cy="81" r="2.2" fill={COBALT_DARK} />
              <path d={`M ${xorX + 18} 81 L ${xorX + 18} 118 L ${xorX + 13} 118`} fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />

              {/* Bloco compacto XOR de inversão condicional */}
              <rect x={xorX - 13} y="104" width="26" height="28" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.15" />
              <text x={xorX} y="122" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={COBALT_DARK}>
                ⊕
              </text>

              {/* B_i⊕Sub -> FA_i */}
              <line x1={xorX} y1="132" x2={xorX} y2="168" stroke={INK} strokeWidth="1.2" />
              <ArrowHead x={xorX} y={168} dir="down" color={INK} size={3.2} />

              {/* Entrada A_i direto no FA_i */}
              <text x={cx - 18} y="148" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
                {renderSvgText(`A_${b}`)}
              </text>
              <line x1={cx - 18} y1="152" x2={cx - 18} y2="168" stroke={INK} strokeWidth="1.2" />
              <ArrowHead x={cx - 18} y={168} dir="down" color={INK} size={3.2} />

              {/* Bloco FA_i */}
              <rect x={faX} y="168" width="72" height="56" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.3" />
              <text x={cx} y="194" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`FA_${b}`)}
              </text>
              <text x={cx} y="209" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>{renderSvgText("C_in→C_out")}</text>

              {/* Saída S_i */}
              <line x1={cx} y1="224" x2={cx} y2="254" stroke={COBALT_DARK} strokeWidth="1.35" />
              <ArrowHead x={cx} y={254} dir="down" color={COBALT_DARK} size={3.5} />
              <text x={cx} y="269" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`S_${b}`)}
              </text>
            </g>
          );
        })}

        {/* Cadeia de carries C_1, C_2, C_3 (direita -> esquerda) */}
        {[
          { x1: 486, x2: 430, label: "C_1" },
          { x1: 358, x2: 302, label: "C_2" },
          { x1: 230, x2: 174, label: "C_3" },
        ].map((c) => (
          <g key={c.label}>
            <line x1={c.x1} y1="196" x2={c.x2} y2="196" stroke={INK} strokeWidth="1.35" />
            <ArrowHead x={c.x2} y={196} dir="left" color={INK} />
            <text
              x={(c.x1 + c.x2) / 2}
              y="188"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.2"
              fontWeight="700"
              fill={INK}
            >
              {renderSvgText(c.label)}
            </text>
          </g>
        ))}

        {/* C_4 à esquerda + extração de Overflow V = C_3 ⊕ C_4 */}
        <line x1="102" y1="196" x2="60" y2="196" stroke={COBALT_DARK} strokeWidth="1.35" />
        <ArrowHead x={60} y={196} dir="left" color={COBALT_DARK} />
        <text x="54" y="199" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("C_4")}</text>

        {/* Derivações de C_4 e C_3 até XOR de overflow */}
        <circle cx="80" cy="196" r="2.3" fill={COBALT_DARK} />
        <path d="M 80 196 L 80 250 L 96 250" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <circle cx="202" cy="196" r="2.3" fill={INK} />
        <path d="M 202 196 L 202 278 L 88 278 L 88 260 L 96 260" fill="none" stroke={INK} strokeWidth="1.2" />

        <XorGate x={99} cy={255} highlight label="V" />
        <text x="140" y="258" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("V = C_3 ⊕ C_4")}</text>

        {/* Barra de rodapé */}
        <rect x="30" y="298" width="620" height="28" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="340" y="315.5" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="600" fill={INK}>{renderSvgText("Atraso em cascata: C_4 depende sequencialmente de FA_0 → FA_1 → FA_2 → FA_3 (caminho crítico proporcional a n)")}</text>
      </svg>
      {caption && <figcaption className="diagram-caption">{renderRichText(caption)}</figcaption>}
    </figure>
  );
}

/**
 * 6.5: Somador Carry-Lookahead (CLA) de 4 bits contrastando profundidade crítica com ripple-carry.
 */
export function CarryLookaheadDiagram({
  caption = "Figura 6.7: Arquitetura carry-lookahead (CLA) de 4 bits. Geradores P_i e G_i alimentam um bloco paralelo que calcula C_1 a C_4 sem aguardar a propagação sequencial de cada estágio. No comparativo inferior, o ripple-carry de 4 bits soma 3Δ (primeiro FA) + 2Δ + 2Δ + 2Δ = 9Δ, enquanto o CLA gasta 1Δ (P/G) + 2Δ (lógica CLA AND–OR) + 1Δ (XOR final) = 4Δ; o atraso total em árvores hierárquicas cresce O(log n).",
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
 * 6.6: Multiplicador matricial 4×4 (produtos parciais) e Barrel Shifter logarítmico (2 estágios).
 */
export function MultiplierShifterDiagram({
  caption = "Figura 6.8: À esquerda, os 16 produtos parciais (portas AND) de um multiplicador 4×4, reduzidos por 3 fileiras (n−1) de HA/FA até o produto de 8 bits. À direita, um barrel shifter lógico esquerdo de 4 bits com dois estágios (2⁰ e 2¹), construídos com seletores 2:1, que desloca 0 a 3 posições em profundidade logarítmica O(log n).",
}: DiagramProps) {
  const laneYs = [98, 140, 182, 224]; // índices 3, 2, 1, 0

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 354" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="354" fill={PAPER} />

        {/* Painel 1: Multiplicador 4x4 */}
        <rect x="16" y="16" width="320" height="322" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="336" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          MULTIPLICADOR MATRICIAL 4×4
        </text>
        <text x="324" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          16 AND
        </text>

        {/* Quadro fechado da matriz de produtos parciais */}
        <rect x="28" y="64" width="296" height="176" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
        <text x="304" y="88" textAnchor="end" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK} letterSpacing="5">
          a3 a2 a1 a0
        </text>
        <text x="150" y="108" fontFamily={MONO} fontSize="10" fontWeight="700" fill={COBALT_DARK}>
          ×
        </text>
        <text x="304" y="108" textAnchor="end" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK} letterSpacing="5">
          b3 b2 b1 b0
        </text>
        <line x1="44" y1="117" x2="310" y2="117" stroke={RULE_STRONG} strokeWidth="1.1" />

        {/* 4 linhas deslocadas de produtos parciais */}
        {[0, 1, 2, 3].map((row) => {
          const y = 136 + row * 20;
          return (
            <g key={row}>
              <text x="44" y={y} fontFamily={MONO} fontSize="7.6" fill={MUTED}>
                {`PP${row}:`}
              </text>
              {[3, 2, 1, 0].map((col, ci) => {
                const bx = 294 - (row + col) * 28;
                return (
                  <g key={ci}>
                    <rect
                      x={bx - 12}
                      y={y - 10}
                      width="24"
                      height="14"
                      fill={row === 0 || row === 3 ? COBALT_WASH : PAPER}
                      stroke={row === 0 || row === 3 ? COBALT : RULE}
                      strokeWidth="0.7"
                    />
                    <text x={bx} y={y} textAnchor="middle" fontFamily={MONO} fontSize="7.2" fontWeight="600" fill={INK}>
                      {`${col}${row}`}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        <line x1="44" y1="208" x2="310" y2="208" stroke={RULE_STRONG} strokeWidth="1.2" />
        <text x="44" y="226" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={COBALT_DARK}>
          P:
        </text>
        {[7, 6, 5, 4, 3, 2, 1, 0].map((bit) => (
          <text
            key={bit}
            x={294 - bit * 28}
            y="226"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="700"
            fill={COBALT_DARK}
          >
            {`p${bit}`}
          </text>
        ))}

        {/* Nota de hardware */}
        <rect x="28" y="252" width="296" height="72" fill={PAPER} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="40" y="272" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
          ESTRUTURA COMBINACIONAL
        </text>
        <text x="40" y="289" fontFamily={MONO} fontSize="7.7" fill={MUTED}>{renderSvgText("• Célula (j,i) = a_j · b_i (porta AND)")}</text>
        <text x="40" y="303" fontFamily={MONO} fontSize="7.7" fill={MUTED}>
          • Redução: n−1 fileiras de HA/FA (aqui, 3)
        </text>
        <text x="40" y="317" fontFamily={MONO} fontSize="7.7" fontWeight="700" fill={COBALT_DARK}>
          • Produto de n×n bits ocupa até 2n bits (P[7:0])
        </text>

        {/* Painel 2: Barrel Shifter 4 bits (SHL, 2 estágios) */}
        <rect x="352" y="16" width="312" height="322" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="352" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="364" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          BARREL SHIFTER (SHL 4 BITS)
        </text>
        <text x="652" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
          2 estágios
        </text>

        {/* Títulos dos estágios */}
        <text x="454" y="72" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={INK}>
          Estágio 0 (2^0 = 1)
        </text>
        <text x="564" y="72" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={COBALT_DARK}>
          Estágio 1 (2^1 = 2)
        </text>

        {/* Fios diagonais/ortogonais de deslocamento no estágio 0 (shift 1 para cima = MSB) */}
        {[1, 2, 3].map((idx) => (
          <path
            key={`s0-${idx}`}
            d={`M 404 ${laneYs[idx]} L 416 ${laneYs[idx]} L 416 ${laneYs[idx - 1] + 5} L 434 ${laneYs[idx - 1] + 5}`}
            fill="none"
            stroke={COBALT}
            strokeWidth="1.05"
            strokeDasharray="2.5 2"
          />
        ))}
        {/* Entrada 0 para lane 0 no estágio 0 */}
        <text x="424" y={laneYs[3] + 15} textAnchor="end" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          0
        </text>
        <path d={`M 426 ${laneYs[3] + 12} L 426 ${laneYs[3] + 5} L 434 ${laneYs[3] + 5}`} fill="none" stroke={MUTED} strokeWidth="1" />

        {/* Fios de deslocamento no estágio 1 (shift 2 para cima) */}
        {[2, 3].map((idx) => (
          <path
            key={`s1-${idx}`}
            d={`M 508 ${laneYs[idx]} L 522 ${laneYs[idx]} L 522 ${laneYs[idx - 2] + 5} L 544 ${laneYs[idx - 2] + 5}`}
            fill="none"
            stroke={COBALT}
            strokeWidth="1.05"
            strokeDasharray="2.5 2"
          />
        ))}
        <text x="534" y={laneYs[2] + 15} textAnchor="end" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          0
        </text>
        <path d={`M 536 ${laneYs[2] + 12} L 536 ${laneYs[2] + 5} L 544 ${laneYs[2] + 5}`} fill="none" stroke={MUTED} strokeWidth="1" />
        <text x="534" y={laneYs[3] + 15} textAnchor="end" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          0
        </text>
        <path d={`M 536 ${laneYs[3] + 12} L 536 ${laneYs[3] + 5} L 544 ${laneYs[3] + 5}`} fill="none" stroke={MUTED} strokeWidth="1" />

        {/* 4 faixas de bits com MUX 2:1 */}
        {laneYs.map((y, idx) => {
          const bit = 3 - idx;
          return (
            <g key={bit}>
              {/* Entrada d_i */}
              <text x="380" y={y + 3} textAnchor="end" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
                {renderSvgText(`d_${bit}`)}
              </text>
              <line x1="386" y1={y} x2="434" y2={y} stroke={INK} strokeWidth="1.2" />

              {/* MUX estágio 0 */}
              <rect x="434" y={y - 12} width="40" height="24" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.1" />
              <text x="454" y={y + 2.5} textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={INK}>
                2:1
              </text>

              {/* Ligação entre estágios */}
              <line x1="474" y1={y} x2="544" y2={y} stroke={INK} strokeWidth="1.2" />

              {/* MUX estágio 1 */}
              <rect x="544" y={y - 12} width="40" height="24" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.15" />
              <text x="564" y={y + 2.5} textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={COBALT_DARK}>
                2:1
              </text>

              {/* Saída y_i */}
              <line x1="584" y1={y} x2="614" y2={y} stroke={COBALT_DARK} strokeWidth="1.3" />
              <ArrowHead x={614} y={y} dir="right" color={COBALT_DARK} size={3} />
              <text x="622" y={y + 3} fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
                {renderSvgText(`y_${bit}`)}
              </text>
            </g>
          );
        })}

        {/* Linhas de controle s_0 e s_1 */}
        <line x1="454" y1="236" x2="454" y2="262" stroke={INK} strokeWidth="1.2" />
        <text x="454" y="274" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>{renderSvgText("s_0 (+0 ou +1)")}</text>
        <line x1="564" y1="236" x2="564" y2="262" stroke={COBALT_DARK} strokeWidth="1.2" />
        <text x="564" y="274" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("s_1 (+0 ou +2)")}</text>

        <rect x="364" y="288" width="288" height="36" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
        <text x="508" y="304" textAnchor="middle" fontFamily={MONO} fontSize="7.9" fontWeight="700" fill={COBALT_DARK}>{renderSvgText("Deslocamento total = 2·s_1 + s_0 ∈ {0, 1, 2, 3}")}</text>
        <text x="508" y="317" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          Apenas log₂(n) estágios de seletores 2:1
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
  caption = "Figura 6.9: Decodificador 2 → 4 com entrada Enable construído com inversores e portas AND (uma única saída ativa por vez, codificação one-hot). À direita, dois decodificadores 2 → 4 combinados com o bit mais significativo A_2 formam um decodificador 3 → 8.",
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
  caption = "Figura 6.11: À esquerda, implementação de um multiplexador 2:1 com portas NOT, AND e OR (Y = ¬S·D_0 + S·D_1). À direita, árvore de multiplexadores formando um MUX 4:1 a partir de três unidades 2:1 controladas por S_0 e S_1.",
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
  caption = "Figura 6.13: Arquitetura de uma ALU combinacional de n bits. Os operandos A e B alimentam em paralelo o somador/subtrator (ADD/SUB), a unidade lógica bit a bit (AND/OR/XOR/NOT) e o shifter (SHL/SHR/SAR). Um decodificador de controle traduz ALUOp[3:0] em Sub, seleção lógica, tipo de deslocamento e seleção do MUX de saída, que encaminha o resultado R; o circuito de estado extrai as flags N, Z, C e V.",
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
