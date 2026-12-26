import React from "react";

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

function useSvgPrefix(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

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
 * Símbolo compacto de MOSFET vertical (apenas linhas ortogonais e bolha circular para pMOS).
 * Canal em x = cx, altura de dreno/fonte de yTop a yTop + 26. Gate entra pela esquerda em x = cx - 22.
 */
function MosSymbol({
  cx,
  yTop,
  kind,
  gateLabel,
  closed = false,
}: {
  cx: number;
  yTop: number;
  kind: "nmos" | "pmos";
  gateLabel: string;
  closed?: boolean;
}) {
  const stroke = closed ? COBALT_DARK : INK;
  const cy = yTop + 13;
  const plateX = cx - 7;
  const chanX = cx - 2;

  return (
    <g>
      {/* Conexão superior e inferior do canal */}
      <line x1={cx} y1={yTop} x2={cx} y2={yTop + 6} stroke={stroke} strokeWidth="1.2" />
      <line x1={chanX} y1={yTop + 6} x2={cx} y2={yTop + 6} stroke={stroke} strokeWidth="1.2" />
      <line x1={chanX} y1={yTop + 5} x2={chanX} y2={yTop + 21} stroke={stroke} strokeWidth="1.4" />
      <line x1={chanX} y1={yTop + 20} x2={cx} y2={yTop + 20} stroke={stroke} strokeWidth="1.2" />
      <line x1={cx} y1={yTop + 20} x2={cx} y2={yTop + 26} stroke={stroke} strokeWidth="1.2" />

      {/* Placa do Gate */}
      <line x1={plateX} y1={yTop + 5} x2={plateX} y2={yTop + 21} stroke={stroke} strokeWidth="1.3" />

      {/* Fio do Gate (+ bolha para pMOS) */}
      {kind === "pmos" ? (
        <>
          <circle
            cx={plateX - 3.5}
            cy={cy}
            r="3"
            fill={PAPER}
            stroke={stroke}
            strokeWidth="1.15"
          />
          <line x1={cx - 24} y1={cy} x2={plateX - 6.5} y2={cy} stroke={stroke} strokeWidth="1.15" />
        </>
      ) : (
        <line x1={cx - 24} y1={cy} x2={plateX} y2={cy} stroke={stroke} strokeWidth="1.15" />
      )}

      <text
        x={cx - 27}
        y={cy + 3}
        textAnchor="end"
        fontFamily={MONO}
        fontSize="8.5"
        fontWeight="700"
        fill={closed ? COBALT_DARK : INK}
      >
        {gateLabel}
      </text>
    </g>
  );
}

/**
 * Símbolo geométrico de porta NAND (apenas linhas e arco circular, sem Q/C).
 * Largura total: 30px (corpo 24px + bolha 6px). Entradas em (x, cy±5), saída em (x+30, cy).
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
  const stroke = highlight ? COBALT_DARK : INK;
  const fill = highlight ? COBALT_WASH : PAPER;
  return (
    <g>
      <path
        d={`M ${x} ${cy - 12} L ${x + 12} ${cy - 12} A 12 12 0 0 1 ${x + 12} ${cy + 12} L ${x} ${cy + 12} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <circle
        cx={x + 27}
        cy={cy}
        r="3"
        fill={PAPER}
        stroke={stroke}
        strokeWidth="1.2"
      />
      {label && (
        <text
          x={x + 11}
          y={cy + 2.6}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="6.8"
          fontWeight="600"
          fill={highlight ? COBALT_DARK : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * 5.1: Malha elétrica fechada (VDD, resistor R, corrente I, GND) e escala de níveis lógicos com margens de ruído.
 */
export function OhmsLawCircuitDiagram({
  caption = "À esquerda, uma malha elétrica fechada obedece à Lei de Ohm (V = I · R), com corrente contínua de VDD até GND. À direita, os limiares elétricos definem as faixas de 0 lógico, faixa proibida e 1 lógico, garantindo as margens de ruído NM_L e NM_H entre saída e entrada.",
}: DiagramProps) {
  const prefix = useSvgPrefix("ch05-ohm");

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 310" className="diagram-svg" role="img" aria-label={caption}>
        <ArrowDefs prefix={prefix} />
        <rect x="0" y="0" width="680" height="310" fill={PAPER} />

        {/* Cartão esquerdo: Malha elétrica fechada */}
        <rect x="16" y="16" width="308" height="278" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="16" x2="324" y2="16" stroke={INK} strokeWidth="1.4" />
        <line x1="16" y1="46" x2="324" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="28" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          MALHA ELÉTRICA FECHADA
        </text>
        <text x="312" y="35" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="600" fill={COBALT_DARK}>
          V = I · R
        </text>

        {/* Fio superior esquerdo até o resistor */}
        <path d="M 96 132 L 96 82 L 146 82" fill="none" stroke={INK} strokeWidth="1.35" />

        {/* Resistor R em zigue-zague ortogonal */}
        <path
          d="M 146 82 L 152 73 L 160 91 L 168 73 L 176 91 L 184 73 L 192 91 L 198 82"
          fill="none"
          stroke={INK}
          strokeWidth="1.35"
        />
        <text x="172" y="65" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          R
        </text>

        {/* Fio superior direito e ramo direito até base */}
        <path d="M 198 82 L 254 82 L 254 206 L 96 206 L 96 156" fill="none" stroke={INK} strokeWidth="1.35" />

        {/* Seta de corrente I no ramo superior direito */}
        <line
          x1="208"
          y1="72"
          x2="244"
          y2="72"
          stroke={COBALT}
          strokeWidth="1.3"
          markerEnd={`url(#${prefix}-arrow-cobalt)`}
        />
        <text x="226" y="65" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={COBALT_DARK}>
          I
        </text>

        {/* Seta de corrente descendo no ramo direito */}
        <line
          x1="266"
          y1="118"
          x2="266"
          y2="170"
          stroke={COBALT}
          strokeWidth="1.3"
          markerEnd={`url(#${prefix}-arrow-cobalt)`}
        />
        <text x="244" y="147" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill={COBALT_DARK}>
          I = VDD / R
        </text>

        {/* Fonte VDD à esquerda (bateria padrão de 2 células: 4 placas alternadas) */}
        <line x1="80" y1="132" x2="112" y2="132" stroke={INK} strokeWidth="1.4" />
        <line x1="87" y1="140" x2="105" y2="140" stroke={INK} strokeWidth="2.4" />
        <line x1="80" y1="148" x2="112" y2="148" stroke={INK} strokeWidth="1.4" />
        <line x1="87" y1="156" x2="105" y2="156" stroke={INK} strokeWidth="2.4" />
        <text x="72" y="135" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          +
        </text>
        <text x="72" y="158" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill={MUTED}>
          −
        </text>
        <text x="58" y="147" textAnchor="end" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          VDD
        </text>

        {/* Símbolo GND na malha inferior */}
        <circle cx="172" cy="206" r="2.5" fill={INK} />
        <line x1="172" y1="206" x2="172" y2="218" stroke={INK} strokeWidth="1.3" />
        <line x1="158" y1="218" x2="186" y2="218" stroke={INK} strokeWidth="1.5" />
        <line x1="163" y1="223" x2="181" y2="223" stroke={INK} strokeWidth="1.3" />
        <line x1="168" y1="228" x2="176" y2="228" stroke={INK} strokeWidth="1.2" />
        <text x="172" y="242" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={MUTED}>
          GND (0 V)
        </text>

        {/* Caixa de resumo da Lei de Ohm */}
        <rect x="30" y="252" width="280" height="30" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="170" y="270" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill={INK}>
          I = VDD / R   ·   Potência: P = V · I = I² · R
        </text>

        {/* Cartão direito: Escala de níveis lógicos */}
        <rect x="340" y="16" width="324" height="278" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="340" y1="16" x2="664" y2="16" stroke={COBALT} strokeWidth="1.4" />
        <line x1="340" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
        <text x="352" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          NÍVEIS LÓGICOS E MARGENS DE RUÍDO
        </text>

        {/* Cabeçalhos das colunas Saída / Entrada */}
        <text x="415" y="64" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          SAÍDA (Output)
        </text>
        <text x="585" y="64" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          ENTRADA (Input)
        </text>

        {/* Barra de Saída: x=387..443 */}
        <rect x="387" y="74" width="56" height="38" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.1" />
        <text x="415" y="96" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          1 lógico
        </text>
        <rect x="387" y="112" width="56" height="100" fill={PAPER} stroke={RULE} strokeWidth="0.9" strokeDasharray="3 2" />
        <rect x="387" y="212" width="56" height="38" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.1" />
        <text x="415" y="234" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          0 lógico
        </text>

        {/* Barra de Entrada: x=557..613 */}
        <rect x="557" y="74" width="56" height="60" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.1" />
        <text x="585" y="107" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          1 lógico
        </text>
        <rect x="557" y="134" width="56" height="54" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" strokeDasharray="3 2" />
        <text x="585" y="158" textAnchor="middle" fontFamily={SERIF} fontSize="9.5" fontStyle="italic" fill={MUTED}>
          Faixa
        </text>
        <text x="585" y="170" textAnchor="middle" fontFamily={SERIF} fontSize="9.5" fontStyle="italic" fill={MUTED}>
          proibida
        </text>
        <rect x="557" y="188" width="56" height="62" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.1" />
        <text x="585" y="222" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          0 lógico
        </text>

        {/* Rótulos de tensão à esquerda da barra de saída */}
        <text x="381" y="78" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          VDD
        </text>
        <text x="381" y="115" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          V_OH
        </text>
        <text x="381" y="215" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          V_OL
        </text>
        <text x="381" y="253" textAnchor="end" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          GND
        </text>

        {/* Rótulos de tensão à direita da barra de entrada */}
        <text x="619" y="78" textAnchor="start" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          VDD
        </text>
        <text x="619" y="137" textAnchor="start" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          V_IH
        </text>
        <text x="619" y="191" textAnchor="start" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          V_IL
        </text>
        <text x="619" y="253" textAnchor="start" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          GND
        </text>

        {/* Chaves ortogonais de 90° para NM_H e NM_L */}
        <line x1="443" y1="112" x2="504" y2="112" stroke={COBALT} strokeWidth="1" strokeDasharray="2.5 2" />
        <line x1="496" y1="134" x2="557" y2="134" stroke={COBALT} strokeWidth="1" strokeDasharray="2.5 2" />
        <path d="M 492 112 L 500 112 L 500 134 L 492 134" fill="none" stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="506" y="126" textAnchor="start" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          NM_H
        </text>

        <line x1="496" y1="188" x2="557" y2="188" stroke={INK} strokeWidth="1" strokeDasharray="2.5 2" />
        <line x1="443" y1="212" x2="504" y2="212" stroke={INK} strokeWidth="1" strokeDasharray="2.5 2" />
        <path d="M 492 188 L 500 188 L 500 212 L 492 212" fill="none" stroke={INK} strokeWidth="1.25" />
        <text x="506" y="203" textAnchor="start" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          NM_L
        </text>

        {/* Caixa de fórmulas das margens de ruído */}
        <rect x="354" y="260" width="296" height="24" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
        <text x="502" y="275.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill={INK}>
          NM_H = V_OH − V_IH   ·   NM_L = V_IL − V_OL
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 5.3: Contraste entre nMOS (fecha com Gate = 1, strong 0 / weak 1), pMOS (fecha com Gate = 0, strong 1 / weak 0) e inversor com resistor pull-up.
 */
export function MosfetSwitchDiagram({
  caption = "O transistor nMOS conduz com Gate = 1 e entrega 0 forte (GND exato), mas 1 fraco (perda de Vth). O pMOS conduz com Gate = 0 e entrega 1 forte (VDD exato), mas 0 fraco. Usar resistor pull-up com nMOS funciona, mas dissipa corrente contínua quando a saída está em 0.",
}: DiagramProps) {
  const prefix = useSvgPrefix("ch05-mos");

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 315" className="diagram-svg" role="img" aria-label={caption}>
        <ArrowDefs prefix={prefix} />
        <rect x="0" y="0" width="680" height="315" fill={PAPER} />

        {/* Cartão 1: nMOS */}
        <g>
          <rect x="16" y="16" width="206" height="283" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="16" y1="16" x2="222" y2="16" stroke={INK} strokeWidth="1.4" />
          <line x1="16" y1="46" x2="222" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="28" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
            TRANSISTOR nMOS
          </text>
          <text x="210" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="600" fill={COBALT_DARK}>
            Gate = 1
          </text>

          <text x="128" y="70" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            Dreno (D)
          </text>
          <line x1="128" y1="76" x2="128" y2="90" stroke={INK} strokeWidth="1.2" />
          <MosSymbol cx={128} yTop={90} kind="nmos" gateLabel="G = 1" closed />
          <line x1="128" y1="116" x2="128" y2="132" stroke={INK} strokeWidth="1.2" />
          <text x="128" y="144" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            Fonte (S)
          </text>

          {/* Quadros Strong 0 / Weak 1 */}
          <rect x="28" y="164" width="182" height="54" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1" />
          <text x="38" y="182" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
            STRONG 0 (puxa para GND)
          </text>
          <text x="38" y="198" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            Conduz até 0 V exatos na saída.
          </text>
          <text x="38" y="211" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            Ideal para ligar a saída ao GND
          </text>

          <rect x="28" y="228" width="182" height="56" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
          <text x="38" y="246" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
            WEAK 1 (puxa para VDD)
          </text>
          <text x="38" y="262" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            Degrada para VDD − Vth.
          </text>
          <text x="38" y="275" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            Perde margem de ruído em nível alto
          </text>
        </g>

        {/* Cartão 2: pMOS */}
        <g>
          <rect x="237" y="16" width="206" height="283" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="237" y1="16" x2="443" y2="16" stroke={COBALT} strokeWidth="1.4" />
          <line x1="237" y1="46" x2="443" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="249" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
            TRANSISTOR pMOS
          </text>
          <text x="431" y="35" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="600" fill={COBALT_DARK}>
            Gate = 0
          </text>

          <text x="349" y="70" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            Fonte (S)
          </text>
          <line x1="349" y1="76" x2="349" y2="90" stroke={INK} strokeWidth="1.2" />
          <MosSymbol cx={349} yTop={90} kind="pmos" gateLabel="G = 0" closed />
          <line x1="349" y1="116" x2="349" y2="132" stroke={INK} strokeWidth="1.2" />
          <text x="349" y="144" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            Dreno (D)
          </text>

          {/* Quadros Strong 1 / Weak 0 */}
          <rect x="249" y="164" width="182" height="54" fill={COBALT_WASH} stroke={COBALT} strokeWidth="1" />
          <text x="259" y="182" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
            STRONG 1 (puxa para VDD)
          </text>
          <text x="259" y="198" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            Conduz até VDD exato na saída.
          </text>
          <text x="259" y="211" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            Ideal para ligar a saída ao VDD
          </text>

          <rect x="249" y="228" width="182" height="56" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
          <text x="259" y="246" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={MUTED}>
            WEAK 0 (puxa para GND)
          </text>
          <text x="259" y="262" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            Não zera: estaciona em |Vth|.
          </text>
          <text x="259" y="275" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            Perde margem de ruído em nível baixo
          </text>
        </g>

        {/* Cartão 3: Inversor com resistor pull-up */}
        <g>
          <rect x="458" y="16" width="206" height="283" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="458" y1="16" x2="664" y2="16" stroke={INK} strokeWidth="1.4" />
          <line x1="458" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="470" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            INVERSOR + PULL-UP
          </text>

          {/* VDD -> Resistor -> Y -> nMOS -> GND */}
          <text x="556" y="65" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            VDD
          </text>
          <line x1="538" y1="70" x2="574" y2="70" stroke={COBALT_DARK} strokeWidth="1.6" />
          <line x1="556" y1="70" x2="556" y2="80" stroke={INK} strokeWidth="1.2" />
          <path
            d="M 556 80 L 548 84 L 564 90 L 548 96 L 564 102 L 548 108 L 564 114 L 556 118"
            fill="none"
            stroke={INK}
            strokeWidth="1.25"
          />
          <text x="536" y="102" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
            R
          </text>

          {/* Nó Y */}
          <line x1="556" y1="118" x2="556" y2="142" stroke={INK} strokeWidth="1.2" />
          <circle cx="556" cy="132" r="2.6" fill={INK} />
          <line x1="556" y1="132" x2="606" y2="132" stroke={INK} strokeWidth="1.2" />
          <text x="612" y="135" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
            Y = 0
          </text>

          {/* nMOS fechado */}
          <MosSymbol cx={556} yTop={142} kind="nmos" gateLabel="A = 1" closed />
          <line x1="556" y1="168" x2="556" y2="184" stroke={INK} strokeWidth="1.2" />
          <line x1="544" y1="184" x2="568" y2="184" stroke={INK} strokeWidth="1.4" />
          <line x1="549" y1="189" x2="563" y2="189" stroke={INK} strokeWidth="1.2" />
          <text x="556" y="201" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            GND
          </text>

          {/* Seta de corrente contínua desperdiçada */}
          <line
            x1="582"
            y1="78"
            x2="582"
            y2="176"
            stroke={COBALT}
            strokeWidth="1.35"
            markerEnd={`url(#${prefix}-arrow-cobalt)`}
          />
          <text x="590" y="114" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            I ≠ 0
          </text>

          {/* Caixa de conclusão */}
          <rect x="470" y="216" width="182" height="68" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
          <text x="480" y="234" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            DISSIPAÇÃO ESTÁTICA
          </text>
          <text x="480" y="250" fontFamily={SERIF} fontSize="10.2" fill={INK}>
            Quando A = 1, há caminho
          </text>
          <text x="480" y="264" fontFamily={SERIF} fontSize="10.2" fill={INK}>
            direto VDD → R → nMOS → GND,
          </text>
          <text x="480" y="277" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            aquecendo o chip mesmo em repouso.
          </text>
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 5.4.1: Inversor CMOS NOT (2T) nos dois estados estáveis (A = 0 e A = 1),
 * destacando o caminho ativo entre VDD/GND e o transistor aberto que isola o outro trilho.
 */
export function CmosNotDiagram({
  caption = "Inversor NOT CMOS (2T) nos dois estados estáveis: com A = 0, o pMOS (PUN) fecha e leva Y a VDD enquanto o nMOS abre; com A = 1, o nMOS (PDN) fecha e puxa Y para GND enquanto o pMOS abre. Nunca há caminho direto entre VDD e GND.",
}: DiagramProps) {
  const panels = [
    {
      px: 16,
      cx: 160,
      inputA: 0 as const,
      title: "NOT CMOS · A = 0",
      badge: "Y = 1 (VDD)",
      pmosClosed: true,
      nmosClosed: false,
      outLabel: "Y = 1 (VDD)",
      footer: "pMOS liga Y a VDD · nMOS isola GND → Y = 1",
    },
    {
      px: 348,
      cx: 492,
      inputA: 1 as const,
      title: "NOT CMOS · A = 1",
      badge: "Y = 0 (GND)",
      pmosClosed: false,
      nmosClosed: true,
      outLabel: "Y = 0 (GND)",
      footer: "pMOS isola VDD · nMOS puxa Y para GND → Y = 0",
    },
  ];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 318" className="diagram-svg" role="img" aria-label={caption}>
        <rect x="0" y="0" width="680" height="318" fill={PAPER} />

        {panels.map((p) => {
          const busX = p.cx - 24;
          const outX = p.cx + 70;
          const topColor = p.pmosClosed ? COBALT_DARK : MUTED;
          const botColor = p.nmosClosed ? COBALT_DARK : MUTED;

          return (
            <g key={p.inputA}>
              {/* Moldura do painel */}
              <rect x={p.px} y="16" width="316" height="286" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
              <line
                x1={p.px}
                y1="16"
                x2={p.px + 316}
                y2="16"
                stroke={p.pmosClosed ? COBALT : INK}
                strokeWidth="1.6"
              />
              <line x1={p.px} y1="46" x2={p.px + 316} y2="46" stroke={RULE} strokeWidth="0.9" />
              <text x={p.px + 14} y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
                {p.title}
              </text>
              <text
                x={p.px + 302}
                y="35"
                textAnchor="end"
                fontFamily={MONO}
                fontSize="8.5"
                fontWeight="700"
                fill={p.pmosClosed ? COBALT_DARK : INK}
              >
                {p.badge}
              </text>

              {/* Trilho VDD */}
              <text x={p.cx} y="62" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={topColor}>
                VDD
              </text>
              <line x1={p.cx - 26} y1="68" x2={p.cx + 26} y2="68" stroke={topColor} strokeWidth="1.6" />
              <line
                x1={p.cx}
                y1="68"
                x2={p.cx}
                y2="88"
                stroke={topColor}
                strokeWidth={p.pmosClosed ? "1.9" : "1.2"}
                strokeDasharray={p.pmosClosed ? undefined : "3 2.5"}
              />

              {/* Entrada A compartilhada ligando os dois Gates */}
              <line x1={busX - 44} y1="154" x2={busX} y2="154" stroke={p.inputA === 1 ? COBALT_DARK : INK} strokeWidth="1.4" />
              <line x1={busX} y1="101" x2={busX} y2="205" stroke={p.inputA === 1 ? COBALT_DARK : INK} strokeWidth="1.3" />
              <circle cx={busX} cy="154" r="2.2" fill={p.inputA === 1 ? COBALT_DARK : INK} />
              <text
                x={busX - 50}
                y="157"
                textAnchor="end"
                fontFamily={MONO}
                fontSize="8.8"
                fontWeight="700"
                fill={p.inputA === 1 ? COBALT_DARK : INK}
              >
                {`A = ${p.inputA}`}
              </text>

              {/* pMOS (PUN) */}
              <g opacity={p.pmosClosed ? 1 : 0.55}>
                <MosSymbol cx={p.cx} yTop={88} kind="pmos" gateLabel="" closed={p.pmosClosed} />
              </g>
              <line
                x1={p.cx}
                y1="114"
                x2={p.cx}
                y2="154"
                stroke={topColor}
                strokeWidth={p.pmosClosed ? "1.9" : "1.2"}
                strokeDasharray={p.pmosClosed ? undefined : "3 2.5"}
              />
              <text x={p.cx + 18} y="100" fontFamily={MONO} fontSize="8" fontWeight="700" fill={topColor}>
                pMOS (PUN)
              </text>
              <text x={p.cx + 18} y="112" fontFamily={MONO} fontSize="7.4" fill={topColor}>
                {p.pmosClosed ? "FECHADO" : "ABERTO (isola VDD)"}
              </text>

              {/* Nó de saída Y */}
              <circle cx={p.cx} cy="154" r="3.2" fill={COBALT_DARK} />
              <line x1={p.cx} y1="154" x2={outX} y2="154" stroke={COBALT_DARK} strokeWidth="1.8" />
              <text x={outX + 6} y="157" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={COBALT_DARK}>
                {p.outLabel}
              </text>

              {/* nMOS (PDN) */}
              <line
                x1={p.cx}
                y1="154"
                x2={p.cx}
                y2="192"
                stroke={botColor}
                strokeWidth={p.nmosClosed ? "1.9" : "1.2"}
                strokeDasharray={p.nmosClosed ? undefined : "3 2.5"}
              />
              <g opacity={p.nmosClosed ? 1 : 0.55}>
                <MosSymbol cx={p.cx} yTop={192} kind="nmos" gateLabel="" closed={p.nmosClosed} />
              </g>
              <line
                x1={p.cx}
                y1="218"
                x2={p.cx}
                y2="244"
                stroke={botColor}
                strokeWidth={p.nmosClosed ? "1.9" : "1.2"}
                strokeDasharray={p.nmosClosed ? undefined : "3 2.5"}
              />
              <text x={p.cx + 18} y="204" fontFamily={MONO} fontSize="8" fontWeight="700" fill={botColor}>
                nMOS (PDN)
              </text>
              <text x={p.cx + 18} y="216" fontFamily={MONO} fontSize="7.4" fill={botColor}>
                {p.nmosClosed ? "FECHADO" : "ABERTO (isola GND)"}
              </text>

              {/* GND */}
              <line x1={p.cx - 14} y1="244" x2={p.cx + 14} y2="244" stroke={botColor} strokeWidth="1.5" />
              <line x1={p.cx - 9} y1="249" x2={p.cx + 9} y2="249" stroke={botColor} strokeWidth="1.2" />
              <text x={p.cx} y="260" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={botColor}>
                GND
              </text>

              {/* Faixa resumo */}
              <rect
                x={p.px + 12}
                y="266"
                width="292"
                height="26"
                fill={p.pmosClosed ? COBALT_WASH : PAPER_SUBTLE}
                stroke={p.pmosClosed ? COBALT : RULE_STRONG}
                strokeWidth="0.9"
              />
              <text
                x={p.px + 158}
                y="282"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="7.8"
                fontWeight="700"
                fill={p.pmosClosed ? COBALT_DARK : INK}
              >
                {p.footer}
              </text>
            </g>
          );
        })}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 5.4.2: Esquemas completos em CMOS para NAND (4T) e NOR (4T) com VDD no topo, GND na base e tabelas fechadas.
 */
export function CmosGatesDiagram({
  caption = "Por dualidade estrutural, NAND (4T) e NOR (4T) espelham suas redes: na NAND, os dois pMOS ficam em paralelo e os dois nMOS em série; na NOR, os dois pMOS ficam em série e os dois nMOS em paralelo. Em repouso, nunca há caminho direto de VDD a GND.",
}: DiagramProps) {
  const renderTable = (
    x: number,
    y: number,
    w: number,
    headers: string[],
    rows: string[][],
    accentLast = false
  ) => {
    const rowH = 21;
    const h = 21 + rows.length * rowH;
    const colW = w / headers.length;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <rect x={x} y={y} width={w} height="21" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
        {headers.map((head, ci) => (
          <text
            key={head}
            x={x + colW * ci + colW / 2}
            y={y + 14}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.5"
            fontWeight="700"
            fill={INK}
          >
            {head}
          </text>
        ))}
        {headers.slice(1).map((_, ci) => (
          <line
            key={ci}
            x1={x + colW * (ci + 1)}
            y1={y}
            x2={x + colW * (ci + 1)}
            y2={y + h}
            stroke={RULE}
            strokeWidth="0.8"
          />
        ))}
        {rows.map((r, ri) => {
          const yTop = y + 21 + ri * rowH;
          const isHi = accentLast && ri === rows.length - 1;
          return (
            <g key={ri}>
              {isHi && <rect x={x + 1} y={yTop} width={w - 2} height={rowH - 1} fill={COBALT_WASH} />}
              <line x1={x} y1={yTop + rowH} x2={x + w} y2={yTop + rowH} stroke={RULE} strokeWidth="0.8" />
              {r.map((cell, ci) => (
                <text
                  key={ci}
                  x={x + colW * ci + colW / 2}
                  y={yTop + 14}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9"
                  fontWeight={ci === r.length - 1 ? "700" : "400"}
                  fill={isHi ? COBALT_DARK : ci === r.length - 1 && cell === "1" ? COBALT_DARK : MUTED}
                >
                  {cell}
                </text>
              ))}
            </g>
          );
        })}
        <rect x={x} y={y} width={w} height={h} fill="none" stroke={RULE_STRONG} strokeWidth="1" />
      </g>
    );
  };

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 390" className="diagram-svg" role="img" aria-label={caption}>
        <rect x="0" y="0" width="680" height="390" fill={PAPER} />

        {/* Painel 1: CMOS NAND (4T) */}
        <g>
          <rect x="16" y="16" width="316" height="358" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="16" y1="16" x2="332" y2="16" stroke={COBALT} strokeWidth="1.5" />
          <line x1="16" y1="46" x2="332" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="30" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
            NAND CMOS (pMOS // · nMOS série)
          </text>
          <text x="318" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            4T
          </text>

          {/* VDD */}
          <text x="174" y="63" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            VDD
          </text>
          <line x1="116" y1="68" x2="232" y2="68" stroke={COBALT_DARK} strokeWidth="1.6" />
          <line x1="130" y1="68" x2="130" y2="86" stroke={INK} strokeWidth="1.2" />
          <line x1="218" y1="68" x2="218" y2="86" stroke={INK} strokeWidth="1.2" />

          {/* 2 pMOS em paralelo */}
          <MosSymbol cx={130} yTop={86} kind="pmos" gateLabel="A" />
          <MosSymbol cx={218} yTop={86} kind="pmos" gateLabel="B" />
          <path d="M 130 112 L 130 128 L 218 128 L 218 112" fill="none" stroke={INK} strokeWidth="1.2" />
          <line x1="174" y1="128" x2="174" y2="160" stroke={INK} strokeWidth="1.2" />

          {/* Nó Y */}
          <circle cx="174" cy="144" r="2.8" fill={COBALT_DARK} />
          <line x1="174" y1="144" x2="234" y2="144" stroke={COBALT_DARK} strokeWidth="1.3" />
          <text x="240" y="147" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
            Y = ¬(A·B)
          </text>

          {/* 2 nMOS em série */}
          <MosSymbol cx={174} yTop={160} kind="nmos" gateLabel="A" />
          <line x1="174" y1="186" x2="174" y2="196" stroke={INK} strokeWidth="1.2" />
          <MosSymbol cx={174} yTop={196} kind="nmos" gateLabel="B" />
          <line x1="174" y1="222" x2="174" y2="238" stroke={INK} strokeWidth="1.2" />

          {/* GND */}
          <line x1="160" y1="238" x2="188" y2="238" stroke={INK} strokeWidth="1.4" />
          <line x1="165" y1="243" x2="183" y2="243" stroke={INK} strokeWidth="1.2" />
          <text x="174" y="255" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            GND
          </text>

          {renderTable(
            69,
            264,
            210,
            ["A", "B", "¬(A·B)"],
            [
              ["0", "0", "1"],
              ["0", "1", "1"],
              ["1", "0", "1"],
              ["1", "1", "0"],
            ],
            true
          )}
        </g>

        {/* Painel 2: CMOS NOR (4T) */}
        <g>
          <rect x="348" y="16" width="316" height="358" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="348" y1="16" x2="664" y2="16" stroke={INK} strokeWidth="1.5" />
          <line x1="348" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="362" y="35" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
            NOR CMOS (pMOS série · nMOS //)
          </text>
          <text x="650" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            4T
          </text>

          {/* VDD */}
          <text x="506" y="63" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            VDD
          </text>
          <line x1="478" y1="68" x2="534" y2="68" stroke={COBALT_DARK} strokeWidth="1.6" />
          <line x1="506" y1="68" x2="506" y2="76" stroke={INK} strokeWidth="1.2" />

          {/* 2 pMOS em série */}
          <MosSymbol cx={506} yTop={76} kind="pmos" gateLabel="A" />
          <line x1="506" y1="102" x2="506" y2="110" stroke={INK} strokeWidth="1.2" />
          <MosSymbol cx={506} yTop={110} kind="pmos" gateLabel="B" />
          <line x1="506" y1="136" x2="506" y2="162" stroke={INK} strokeWidth="1.2" />

          {/* Nó Y */}
          <circle cx="506" cy="148" r="2.8" fill={COBALT_DARK} />
          <line x1="506" y1="148" x2="566" y2="148" stroke={COBALT_DARK} strokeWidth="1.3" />
          <text x="572" y="151" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
            Y = ¬(A+B)
          </text>

          {/* 2 nMOS em paralelo */}
          <path d="M 462 174 L 462 162 L 550 162 L 550 174" fill="none" stroke={INK} strokeWidth="1.2" />
          <MosSymbol cx={462} yTop={174} kind="nmos" gateLabel="A" />
          <MosSymbol cx={550} yTop={174} kind="nmos" gateLabel="B" />
          <path d="M 462 200 L 462 220 L 550 220 L 550 200" fill="none" stroke={INK} strokeWidth="1.2" />
          <line x1="506" y1="220" x2="506" y2="238" stroke={INK} strokeWidth="1.2" />

          {/* GND */}
          <line x1="492" y1="238" x2="520" y2="238" stroke={INK} strokeWidth="1.4" />
          <line x1="497" y1="243" x2="515" y2="243" stroke={INK} strokeWidth="1.2" />
          <text x="506" y="255" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            GND
          </text>

          {renderTable(
            401,
            264,
            210,
            ["A", "B", "¬(A+B)"],
            [
              ["0", "0", "1"],
              ["0", "1", "0"],
              ["1", "0", "0"],
              ["1", "1", "0"],
            ]
          )}
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * 5.5: Comparação estrutural entre AND (6T = NAND + NOT), porta composta AOI ¬(A·B + C) em 1 estágio (6T) e XOR (16T vs. CMOS otimizado).
 */
export function CmosCompoundXorDiagram({
  caption = "Como portas CMOS são naturalmente inversoras, AND exige dois estágios (NAND + NOT = 6T). Portas compostas como AOI ¬(A·B + C) realizam funções complexas em 1 único estágio de 6T. Já o XOR custa 16T com 4 portas NAND, mas cai para 8T a 12T em topologias CMOS otimizadas.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 340" className="diagram-svg" role="img" aria-label={caption}>
        <rect x="0" y="0" width="680" height="340" fill={PAPER} />

        {/* Painel 1: AND = NAND + NOT (6T) */}
        <g>
          <rect x="16" y="16" width="206" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="16" y1="16" x2="222" y2="16" stroke={INK} strokeWidth="1.4" />
          <line x1="16" y1="46" x2="222" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="28" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            AND = NAND + NOT
          </text>
          <text x="210" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            6T
          </text>

          {/* Esquema NAND -> NOT */}
          <text x="32" y="101" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
            A
          </text>
          <text x="32" y="117" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
            B
          </text>
          <line x1="42" y1="98" x2="64" y2="98" stroke={INK} strokeWidth="1.2" />
          <line x1="42" y1="114" x2="64" y2="114" stroke={INK} strokeWidth="1.2" />
          <NandGate x={64} cy={106} label="4T" />
          <line x1="94" y1="106" x2="126" y2="106" stroke={INK} strokeWidth="1.2" />

          {/* NOT símbolo */}
          <polygon points="126,95 148,106 126,117" fill={PAPER} stroke={INK} strokeWidth="1.2" />
          <circle cx="151" cy="106" r="3" fill={PAPER} stroke={INK} strokeWidth="1.2" />
          <text x="135" y="108.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="600" fill={MUTED}>
            2T
          </text>
          <line x1="154" y1="106" x2="180" y2="106" stroke={COBALT_DARK} strokeWidth="1.25" />
          <text x="184" y="109" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            A·B
          </text>

          {/* Cartão explicativo */}
          <rect x="28" y="156" width="182" height="148" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
          <text x="38" y="176" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
            POR QUE 2 ESTÁGIOS?
          </text>
          <text x="38" y="196" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            Em CMOS, cada estágio
          </text>
          <text x="38" y="210" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            inverte o sinal naturalmente
          </text>
          <text x="38" y="224" fontFamily={SERIF} fontSize="10.5" fill={INK}>
            (NAND e NOR usam 4T).
          </text>
          <line x1="38" y1="238" x2="198" y2="238" stroke={RULE} strokeWidth="0.8" />
          <text x="38" y="256" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
            NAND (4T) + NOT (2T) = 6T
          </text>
          <text x="38" y="274" fontFamily={MONO} fontSize="8" fill={MUTED}>
            Custo: +2 transistores
          </text>
          <text x="38" y="289" fontFamily={MONO} fontSize="8" fill={MUTED}>
            e 2 atrasos de propagação.
          </text>
        </g>

        {/* Painel 2: Porta composta AOI ¬(A·B + C) em 1 estágio (6T) */}
        <g>
          <rect x="237" y="16" width="206" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="237" y1="16" x2="443" y2="16" stroke={COBALT} strokeWidth="1.4" />
          <line x1="237" y1="46" x2="443" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="249" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            AOI ¬(A·B + C)
          </text>
          <text x="431" y="35" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            1 estágio · 6T
          </text>

          {/* VDD */}
          <text x="334" y="61" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            VDD
          </text>
          <line x1="294" y1="65" x2="374" y2="65" stroke={COBALT_DARK} strokeWidth="1.5" />
          <line x1="306" y1="65" x2="306" y2="75" stroke={INK} strokeWidth="1.15" />
          <line x1="362" y1="65" x2="362" y2="75" stroke={INK} strokeWidth="1.15" />

          {/* PUN: (A || B) em série com C */}
          <MosSymbol cx={306} yTop={75} kind="pmos" gateLabel="A" />
          <MosSymbol cx={362} yTop={75} kind="pmos" gateLabel="B" />
          <path d="M 306 101 L 306 109 L 362 109 L 362 101" fill="none" stroke={INK} strokeWidth="1.15" />
          <line x1="334" y1="109" x2="334" y2="117" stroke={INK} strokeWidth="1.15" />
          <MosSymbol cx={334} yTop={117} kind="pmos" gateLabel="C" />
          <line x1="334" y1="143" x2="334" y2="162" stroke={INK} strokeWidth="1.15" />

          {/* Nó Y */}
          <circle cx="334" cy="153" r="2.5" fill={COBALT_DARK} />
          <line x1="334" y1="153" x2="388" y2="153" stroke={COBALT_DARK} strokeWidth="1.2" />
          <text x="392" y="156" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
            Y
          </text>

          {/* PDN: (A · B) em paralelo com C */}
          <path d="M 304 170 L 304 162 L 364 162 L 364 170" fill="none" stroke={INK} strokeWidth="1.15" />
          <MosSymbol cx={304} yTop={170} kind="nmos" gateLabel="A" />
          <line x1="304" y1="196" x2="304" y2="204" stroke={INK} strokeWidth="1.15" />
          <MosSymbol cx={304} yTop={204} kind="nmos" gateLabel="B" />

          <line x1="364" y1="170" x2="364" y2="187" stroke={INK} strokeWidth="1.15" />
          <MosSymbol cx={364} yTop={187} kind="nmos" gateLabel="C" />
          <line x1="364" y1="213" x2="364" y2="230" stroke={INK} strokeWidth="1.15" />

          <path d="M 304 230 L 304 238 L 364 238 L 364 230" fill="none" stroke={INK} strokeWidth="1.15" />
          <line x1="334" y1="238" x2="334" y2="248" stroke={INK} strokeWidth="1.15" />
          <line x1="322" y1="248" x2="346" y2="248" stroke={INK} strokeWidth="1.4" />
          <text x="334" y="261" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
            GND
          </text>

          <rect x="249" y="270" width="182" height="42" fill={COBALT_WASH} stroke={COBALT} strokeWidth="0.9" />
          <text x="340" y="287" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            6T em 1 único estágio
          </text>
          <text x="340" y="302" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={INK}>
            (vs. AND + OR + NOT = 14T)
          </text>
        </g>

        {/* Painel 3: XOR (4x NAND = 16T vs CMOS otimizado) */}
        <g>
          <rect x="458" y="16" width="206" height="308" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <line x1="458" y1="16" x2="664" y2="16" stroke={INK} strokeWidth="1.4" />
          <line x1="458" y1="46" x2="664" y2="46" stroke={RULE} strokeWidth="0.9" />
          <text x="470" y="35" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
            XOR: 16T vs. OTIMIZADO
          </text>

          {/* Rede 4x NAND com fios 100% ortogonais */}
          <text x="470" y="84" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
            A
          </text>
          <text x="470" y="146" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
            B
          </text>

          {/* N1 central esquerda */}
          <NandGate x={502} cy={112} label="1" />
          {/* Fios de A e B para N1, N2 e N3 */}
          <path d="M 480 81 L 548 81" fill="none" stroke={INK} strokeWidth="1.1" />
          <path d="M 490 81 L 490 107 L 502 107" fill="none" stroke={INK} strokeWidth="1.1" />
          <circle cx="490" cy="81" r="2" fill={INK} />

          <path d="M 480 143 L 548 143" fill="none" stroke={INK} strokeWidth="1.1" />
          <path d="M 490 143 L 490 117 L 502 117" fill="none" stroke={INK} strokeWidth="1.1" />
          <circle cx="490" cy="143" r="2" fill={INK} />

          {/* Saída de N1 ramificando para N2 e N3 */}
          <path d="M 532 112 L 540 112 L 540 91 L 548 91" fill="none" stroke={INK} strokeWidth="1.1" />
          <path d="M 540 112 L 540 133 L 548 133" fill="none" stroke={INK} strokeWidth="1.1" />
          <circle cx="540" cy="112" r="2" fill={INK} />

          <NandGate x={548} cy={86} label="2" />
          <NandGate x={548} cy={138} label="3" />

          {/* Saídas de N2 e N3 para N4 */}
          <path d="M 578 86 L 590 86 L 590 107 L 598 107" fill="none" stroke={INK} strokeWidth="1.1" />
          <path d="M 578 138 L 590 138 L 590 117 L 598 117" fill="none" stroke={INK} strokeWidth="1.1" />
          <NandGate x={598} cy={112} label="4" highlight />
          <line x1="628" y1="112" x2="640" y2="112" stroke={COBALT_DARK} strokeWidth="1.2" />
          <text x="643" y="115" fontFamily={MONO} fontSize="8" fontWeight="700" fill={COBALT_DARK}>
            A⊕B
          </text>

          <text x="561" y="172" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
            4 × NAND = 16T · 3 estágios
          </text>

          {/* Tabela comparativa fechada */}
          <rect x="470" y="186" width="182" height="124" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
          <rect x="470" y="186" width="182" height="22" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
          <text x="480" y="200.5" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
            TOPOLOGIA XOR
          </text>
          <text x="642" y="200.5" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
            CUSTO
          </text>

          <line x1="470" y1="242" x2="652" y2="242" stroke={RULE} strokeWidth="0.8" />
          <text x="480" y="224" fontFamily={MONO} fontSize="8.2" fill={INK}>
            4 × NAND padrão
          </text>
          <text x="642" y="224" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={MUTED}>
            16T (3 est.)
          </text>
          <text x="480" y="236" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
            Modular, porém lento
          </text>

          <line x1="470" y1="276" x2="652" y2="276" stroke={RULE} strokeWidth="0.8" />
          <text x="480" y="258" fontFamily={MONO} fontSize="8.2" fill={INK}>
            CMOS complementar
          </text>
          <text x="642" y="258" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
            12T (c/ ¬A,¬B)
          </text>
          <text x="480" y="270" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
            2 estágios (inversores + AOI22)
          </text>

          <rect x="471" y="277" width="180" height="32" fill={COBALT_WASH} />
          <text x="480" y="292" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
            Transmission-gate
          </text>
          <text x="642" y="292" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
            8T a 12T
          </text>
          <text x="480" y="304" fontFamily={MONO} fontSize="7.4" fill={INK}>
            Chaves nMOS // pMOS
          </text>
          <rect x="470" y="186" width="182" height="124" fill="none" stroke={RULE_STRONG} strokeWidth="1" />
        </g>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}
