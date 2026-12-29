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
import { AndGate, Junction, MuxGate, NotGate, OrGate, XorGate } from "./LogicGates";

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
 * 6.2: Circuito interno do half-adder (XOR + AND).
 */
export function HalfAdderDiagram({
  caption = "Figura 6.2: Half-adder com XOR para a soma S e AND para o carry C_out.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 212" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="212" fill={PAPER} />

        {/* Esquemático aberto centralizado */}
        <g transform="translate(115, 0)">
          <text x="48" y="56" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={INK}>
            A
          </text>
          <text x="48" y="86" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={INK}>
            B
          </text>

          {/* Fios ortogonais A e B -> XOR (topo) e AND (base) */}
          <line x1="56" y1="52" x2="184" y2="52" stroke={INK} strokeWidth="1.35" />
          <path d="M 96 52 L 96 142 L 185 142" fill="none" stroke={INK} strokeWidth="1.35" />
          <circle cx="96" cy="52" r="2.6" fill={INK} />

          <line x1="56" y1="82" x2="132" y2="82" stroke={INK} strokeWidth="1.35" />
          <path d="M 132 82 L 132 72 L 184 72" fill="none" stroke={INK} strokeWidth="1.35" />
          <path d="M 132 82 L 132 162 L 185 162" fill="none" stroke={INK} strokeWidth="1.35" />
          <circle cx="132" cy="82" r="2.6" fill={INK} />

          {/* Porta XOR grande com destaque COBALT (cy=62, altura 40) */}
          <XorGate x={176} y={62} w={62} h={40} highlight strokeWidth={1.5} fontSize={9.2} label="XOR" />

          {/* Porta AND grande com preenchimento sutil PAPER_SUBTLE (cy=152, altura 40) */}
          <AndGate x={185} y={152} w={53} h={40} fill={PAPER_SUBTLE} strokeWidth={1.45} fontSize={9.2} label="AND" />

          {/* Saídas horizontais com setas finas */}
          <line x1="238" y1="62" x2="306" y2="62" stroke={COBALT_DARK} strokeWidth="1.4" />
          <ArrowHead x={308} y={62} dir="right" color={COBALT_DARK} size={3.6} />
          <text x="318" y="66" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={COBALT_DARK}>
            S = A ⊕ B
          </text>
          <text x="318" y="81" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
            (bit da soma)
          </text>

          <line x1="238" y1="152" x2="306" y2="152" stroke={INK} strokeWidth="1.35" />
          <ArrowHead x={308} y={152} dir="right" color={INK} size={3.6} />
          <text x="318" y="156" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={INK}>
            {renderSvgText("C_out = A · B")}
          </text>
          <text x="318" y="171" fontFamily={SERIF} fontSize="10.5" fontStyle="italic" fill={MUTED}>
            (carry)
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
      <svg viewBox="0 0 680 184" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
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
 * 6.4: Full-adder (2 × Half Adder + OR, zero dobras/cruzamentos) e símbolo em bloco Full Adder (estilo Code).
 */
export function FullAdderBlockDiagram({
  caption = "Figura 6.4: Full-adder com dois half-adders e uma porta OR; à direita, o bloco FA.",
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
 * 6.6: Ripple-carry adder de 4 bits formado por 4 blocos FA (estilo Code).
 */
export function RippleCarry4BitDiagram({
  caption = "Figura 6.6: Ripple-carry adder de 4 bits: quatro blocos FA em cascata, com carry de C₀ a C₄.",
}: DiagramProps) {
  const boxes = [
    { x: 68, bit: "3" },
    { x: 218, bit: "2" },
    { x: 368, bit: "1" },
    { x: 518, bit: "0" },
  ];
  const carries = [
    { leftX: 368, rightX: 518, label: "C₁" },
    { leftX: 218, rightX: 368, label: "C₂" },
    { leftX: 68, rightX: 218, label: "C₃" },
  ];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 288" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="288" fill={PAPER} />

        {/* Curvas em S do vai-um (CO -> CI) entre blocos adjacentes */}
        {carries.map(({ leftX, rightX, label }) => {
          const midX = (leftX + 96 + rightX) / 2;
          const coX = rightX + 22;
          const ciX = leftX + 78;
          const d = `M ${coX} 170 L ${coX} 188 Q ${coX} 198 ${coX - 10} 198 L ${midX + 10} 198 Q ${midX} 198 ${midX} 188 L ${midX} 66 Q ${midX} 56 ${midX - 10} 56 L ${ciX + 10} 56 Q ${ciX} 56 ${ciX} 66 L ${ciX} 82`;
          return (
            <g key={label}>
              <path d={d} fill="none" stroke={COBALT_DARK} strokeWidth="1.4" />
              <ArrowHead x={ciX} y={84} dir="down" color={COBALT_DARK} size={3.2} />
              <text
                x={(midX + ciX) / 2}
                y="49"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8.6"
                fontWeight="700"
                fill={COBALT_DARK}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Quatro blocos FA (MSB à esquerda -> LSB à direita) */}
        {boxes.map(({ x, bit }) => (
          <g key={bit}>
            {/* Entradas A_i e B_i no topo */}
            <text x={x + 22} y="24" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`A_${bit}`)}
            </text>
            <line x1={x + 22} y1="32" x2={x + 22} y2="82" stroke={INK} strokeWidth="1.35" />
            <ArrowHead x={x + 22} y={84} dir="down" color={INK} size={3.2} />

            <text x={x + 48} y="24" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`B_${bit}`)}
            </text>
            <line x1={x + 48} y1="32" x2={x + 48} y2="82" stroke={INK} strokeWidth="1.35" />
            <ArrowHead x={x + 48} y={84} dir="down" color={INK} size={3.2} />

            {/* Corpo do bloco FA */}
            <rect x={x} y="84" width="96" height="86" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
            <text x={x + 22} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
              A
            </text>
            <text x={x + 48} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
              B
            </text>
            <text x={x + 78} y="98" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              CI
            </text>
            <text x={x + 48} y="132" textAnchor="middle" fontFamily={SERIF} fontSize="16" fill={INK}>
              FA
            </text>
            <text x={x + 22} y="161" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              CO
            </text>
            <text x={x + 68} y="161" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
              S
            </text>

            {/* Saída de soma S_i na base */}
            <line x1={x + 68} y1="170" x2={x + 68} y2="216" stroke={INK} strokeWidth="1.35" />
            <ArrowHead x={x + 68} y={218} dir="down" color={INK} size={3.2} />
            <text x={x + 76} y="207" textAnchor="start" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
              {renderSvgText(`S_${bit}`)}
            </text>
          </g>
        ))}

        {/* Entrada Carry In (C₀) no bloco FA 0 */}
        <text x="602" y="34" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fill={COBALT_DARK}>
          Carry In
        </text>
        <text x="602" y="47" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          C₀
        </text>
        <line x1="596" y1="54" x2="596" y2="82" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={596} y={84} dir="down" color={COBALT_DARK} size={3.2} />

        {/* Saída Carry Out (C₄) do bloco FA 3 */}
        <line x1="90" y1="170" x2="90" y2="248" stroke={COBALT_DARK} strokeWidth="1.4" />
        <ArrowHead x={90} y={250} dir="down" color={COBALT_DARK} size={3.2} />
        <text x="90" y="266" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fill={COBALT_DARK}>
          Carry Out
        </text>
        <text x="90" y="279" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          C₄
        </text>

        {/* Chave inferior: Soma de 4 bits */}
        <CurlyBrace x1={132} x2={592} y={228} dir="down" height={12} color={INK} />
        <text x="362" y="262" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fill={INK}>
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
 * 6.8: Bloco Complemento de 1 (4 portas XOR em paralelo ≡ símbolo em bloco).
 */
export function OnesComplementBlockDiagram({
  caption = "Figura 6.8: Complemento de 1: quatro XOR controladas por Sub e seu símbolo em bloco.",
}: DiagramProps) {
  const colXs = [132, 198, 264, 330];
  const rx = [490, 534, 578, 622];
  const bitLabels = ["3", "2", "1", "0"];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 226" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="226" fill={PAPER} />

        {/* Barramento de controle Sub à esquerda */}
        <text x="72" y="70" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="80" y1="66" x2="322" y2="66" stroke={COBALT_DARK} strokeWidth="1.4" />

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

        {/* Símbolo de equivalência */}
        <text x="388" y="120" textAnchor="middle" fontFamily={MONO} fontSize="17" fill={MUTED}>
          ≡
        </text>

        {/* Entrada de controle Sub no bloco encapsulado (topo-esquerdo) */}
        <text x="435" y="94" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          Sub
        </text>
        <line x1="420" y1="101" x2="454" y2="101" stroke={COBALT_DARK} strokeWidth="1.35" />
        <ArrowHead x={456} y={101} dir="right" color={COBALT_DARK} size={3.2} />

        {/* Bloco encapsulado Complemento de 1 (simétrico em torno de x=556) */}
        <rect x="456" y="70" width="200" height="96" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.45" />
        <text x="556" y="124" textAnchor="middle" fontFamily={SERIF} fontSize="13.2" fill={INK}>
          Complemento de 1
        </text>
        <text x="556" y="137" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
          (4 × XOR)
        </text>

        {/* 4 entradas superiores e 4 saídas inferiores simétricas (34px de margem em ambos os lados) */}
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
  caption = "Figura 6.14: Carry-lookahead (CLA) de 4 bits: P_i e G_i calculam C_1 a C_4 em paralelo; abaixo, 9Δ no RCA contra 4Δ no CLA.",
}: DiagramProps) {
  const ys = [92, 128, 164, 200];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 370" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="370" fill={PAPER} />
        <rect x="16" y="16" width="648" height="338" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          CARRY-LOOKAHEAD (CLA) · 4 BITS
        </text>
        <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          Gerar (G) · Propagar (P)
        </text>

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
  const laneYs = [104, 152, 200, 248]; // índices 0->bit3, 1->bit2, 2->bit1, 3->bit0
  const s0Tracks = [178, 152, 126]; // d2->MUX3, d1->MUX2, d0->MUX1
  const s1Tracks = [416, 384]; // m1->MUX3, m0->MUX2

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 356" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="356" fill={PAPER} />
        <rect x="16" y="16" width="648" height="324" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          BARREL SHIFTER LÓGICO ESQUERDO · 4 BITS
        </text>
        <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("k = 2·s_1 + s_0 (0 a 3)")}
        </text>

        {/* Títulos dos estágios */}
        <text x="250" y="68" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={INK}>
          Estágio 0 · passo 2⁰ = 1
        </text>
        <text x="492" y="68" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={COBALT_DARK}>
          Estágio 1 · passo 2¹ = 2
        </text>

        {/* Barramentos verticais compartilhados s₀ e s₁ (atrás dos trapézios MUX) */}
        <line x1="250" y1="104" x2="250" y2="284" stroke={COBALT_DARK} strokeWidth="1.4" />
        <line x1="492" y1="104" x2="492" y2="284" stroke={COBALT_DARK} strokeWidth="1.4" />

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
              <MuxGate x={218} y={y - 16} w={64} h={32} taper={5} label="MUX" pins={["0", "1"]} strokeWidth={1.3} />

              {/* MUX 2:1 estágio 1 (trapézio) */}
              <MuxGate x={460} y={y - 16} w={64} h={32} taper={5} highlight label="MUX" pins={["0", "1"]} strokeWidth={1.3} />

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
        <ellipse cx="250" cy="296" rx="54" ry="12" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.25" />
        <text x="250" y="299.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          {renderSvgText("s_0 (+0 ou +1)")}
        </text>

        <ellipse cx="492" cy="296" rx="54" ry="12" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="492" y="299.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("s_1 (+0 ou +2)")}
        </text>

        {/* Legenda compacta */}
        <text x="340" y="326" textAnchor="middle" fontFamily={SERIF} fontSize="10.2" fontStyle="italic" fill={MUTED}>
          s = 0 mantém a posição (pino 0) · s = 1 desloca à esquerda (pino 1)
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
  caption = "Figura 6.10: Decodificador 2 → 4 com Enable e saídas one-hot; à direita, dois blocos 2 → 4 formam um 3 → 8.",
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

        {/* Inversores padrão (triângulo + bolha) para ¬A_1 e ¬A_0 */}
        <line x1={railX.a1} y1="79" x2={railX.a1 + 4} y2="79" stroke={INK} strokeWidth="1" />
        <Junction x={railX.a1} y={79} r={2} />
        <NotGate x={railX.a1 + 4} y={79} w={20} h={12} bubbleR={2.5} />
        <path d={`M ${railX.a1 + 24} 79 L ${railX.a1n} 79 L ${railX.a1n} 90`} fill="none" stroke={MUTED} strokeWidth="1.1" />

        <line x1={railX.a0} y1="79" x2={railX.a0 + 4} y2="79" stroke={INK} strokeWidth="1" />
        <Junction x={railX.a0} y={79} r={2} />
        <NotGate x={railX.a0 + 4} y={79} w={20} h={12} bubbleR={2.5} />
        <path d={`M ${railX.a0 + 24} 79 L ${railX.a0n} 79 L ${railX.a0n} 90`} fill="none" stroke={MUTED} strokeWidth="1.1" />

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
            <AndGate x={190} y={t.y} highlight={idx === 2} label="AND" />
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
        <NotGate x={452} y={150} highlight />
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
  caption = "Figura 6.12: MUX 2:1 com portas NOT, AND e OR; à direita, árvore de três MUX 2:1 formando um MUX 4:1.",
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
        <NotGate x={96} y={110} highlight />
        <line x1="118" y1="110" x2="150" y2="110" stroke={COBALT_DARK} strokeWidth="1.2" />

        <path d="M 82 203 L 132 203 L 132 170 L 150 170" fill="none" stroke={COBALT_DARK} strokeWidth="1.2" />
        <circle cx="82" cy="203" r="2.2" fill={COBALT_DARK} />

        {/* Portas AND e OR */}
        <AndGate x={150} y={105} label="AND" />
        <AndGate x={150} y={165} label="AND" />

        <path d="M 178 105 L 204 105 L 204 130 L 222 130" fill="none" stroke={INK} strokeWidth="1.2" />
        <path d="M 178 165 L 204 165 L 204 140 L 222 140" fill="none" stroke={INK} strokeWidth="1.2" />
        <OrGate x={219} y={135} highlight label="OR" />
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

        {/* MUX 2:1 superior (D_0, D_1) */}
        <MuxGate x={416} y={78} w={52} h={56} taper={12} label="MUX" sublabel="2:1" strokeWidth={1.2} />

        {/* MUX 2:1 inferior (D_2, D_3) */}
        <MuxGate x={416} y={162} w={52} h={56} taper={12} label="MUX" sublabel="2:1" strokeWidth={1.2} />

        {/* Ligações intermediárias -> MUX final */}
        <path d="M 468 106 L 494 106 L 494 134 L 518 134" fill="none" stroke={INK} strokeWidth="1.25" />
        <path d="M 468 190 L 494 190 L 494 162 L 518 162" fill="none" stroke={INK} strokeWidth="1.25" />

        {/* MUX 2:1 final */}
        <MuxGate x={518} y={120} w={52} h={56} taper={12} highlight label="MUX" sublabel="2:1" strokeWidth={1.35} />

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
          Generalização: MUX 2ᵏ:1 exige 2ᵏ − 1 blocos 2:1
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
  caption = "Figura 6.17: ALU combinacional de n bits: somador/subtrator, unidade lógica e shifter selecionados por ALUOp[3:0], com flags N, Z, C e V.",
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
          SHL · SHR · SAR (estágios 2ᵏ)
        </text>

        {/* Saídas das 3 unidades para o MUX */}
        <path d="M 352 108 L 386 108 L 386 132 L 414 132" fill="none" stroke={COBALT_DARK} strokeWidth="1.6" />
        <line x1="352" y1="189" x2="414" y2="189" stroke={INK} strokeWidth="1.6" />
        <path d="M 352 269 L 386 269 L 386 246 L 414 246" fill="none" stroke={INK} strokeWidth="1.6" />

        {/* MUX de Saída */}
        <MuxGate x={414} y={104} w={58} h={170} taper={20} fill={PAPER} highlight label="MUX" sublabel="Saída" strokeWidth={1.5} />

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
