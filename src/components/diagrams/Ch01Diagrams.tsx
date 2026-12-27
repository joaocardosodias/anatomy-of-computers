import React from "react";
import { RedHatchDefs } from "../EditorialPrimitives";
import { renderSvgText } from "../RichText";

const PAPER = "var(--paper)";
const INK = "var(--ink)";
const COBALT = "var(--accent)";
const COBALT_DARK = "var(--accent-deep)";
const COBALT_WASH = "var(--accent-wash)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";

const SERIF = "Newsreader, Georgia, serif";
const MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

interface DiagramProps {
  caption?: string;
}

function useSvgPrefix(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

/**
 * 1.2 — Fluxo físico do sinal no telégrafo: Estação A → Estação B.
 */
export function TelegraphCircuitDiagram({
  caption = "Esquema elétrico simplificado da linha telegráfica de 1844: a chave fecha o circuito na Estação A e energiza o eletroímã na Estação B, usando o solo úmido como retorno.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("tel");

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 600 232"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="232" fill={PAPER} />

        {/* Divisórias sutis entre transmissor, linha e receptor (sem caixas fechadas) */}
        <line x1="220" y1="24" x2="220" y2="162" stroke={RULE} strokeWidth="0.9" />
        <line x1="364" y1="24" x2="364" y2="162" stroke={RULE} strokeWidth="0.9" />

        <text
          x="24"
          y="20"
          fontFamily={SERIF}
          fontSize="12"
          fontWeight="600"
          fill={INK}
        >
          Estação A · Transmissor
        </text>
        <text
          x="292"
          y="20"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11.5"
          fontStyle="italic"
          fill={MUTED}
        >
          Linha aérea
        </text>
        <text
          x="378"
          y="20"
          fontFamily={SERIF}
          fontSize="12"
          fontWeight="600"
          fill={INK}
        >
          Estação B · Receptor
        </text>

        {/* Fio aéreo de cobre (topo) */}
        <line x1="184" y1="62" x2="412" y2="62" stroke={INK} strokeWidth="1.6" />
        {/* Seta de corrente em cobalto */}
        <line
          x1="244"
          y1="50"
          x2="340"
          y2="50"
          stroke={COBALT}
          strokeWidth="1.5"
          markerEnd={`url(#${idPrefix}-arrow-red)`}
        />
        <text
          x="292"
          y="42"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fontWeight="500"
          fill={COBALT_DARK}
          paintOrder="stroke"
          stroke={PAPER}
          strokeWidth="3.5"
        >
          corrente elétrica (i)
        </text>
        <text
          x="292"
          y="78"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
          paintOrder="stroke"
          stroke={PAPER}
          strokeWidth="3.5"
        >
          fio de cobre
        </text>

        {/* Pulsos no fio (inline, sem caixa fechada) */}
        <g transform="translate(292, 118)">
          <line x1="-54" y1="0" x2="54" y2="0" stroke={RULE} strokeWidth="0.9" />
          <circle cx="-38" cy="0" r="3.4" fill={COBALT} />
          <text
            x="-30"
            y="15"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fill={MUTED}
            paintOrder="stroke"
            stroke={PAPER}
            strokeWidth="3"
          >
            curto
          </text>
          <rect x="6" y="-2.8" width="18" height="5.6" fill={COBALT} />
          <text
            x="15"
            y="15"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fill={MUTED}
            paintOrder="stroke"
            stroke={PAPER}
            strokeWidth="3"
          >
            longo
          </text>
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fontFamily={SERIF}
            fontSize="10.2"
            fontStyle="italic"
            fill={COBALT_DARK}
            paintOrder="stroke"
            stroke={PAPER}
            strokeWidth="3"
          >
            pulsos no fio
          </text>
        </g>

        {/* ===== ESTAÇÃO A: Bateria + Chave ===== */}
        {/* Fio da bateria até a chave */}
        <polyline
          points="66,94 66,62 112,62"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
        />
        {/* Bateria galvânica (duas células) */}
        <line x1="50" y1="94" x2="82" y2="94" stroke={INK} strokeWidth="1.6" />
        <line x1="58" y1="102" x2="74" y2="102" stroke={INK} strokeWidth="3.2" />
        <line x1="50" y1="112" x2="82" y2="112" stroke={INK} strokeWidth="1.6" />
        <line x1="58" y1="120" x2="74" y2="120" stroke={INK} strokeWidth="3.2" />
        <text
          x="44"
          y="97"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={COBALT}
        >
          +
        </text>
        <text
          x="44"
          y="124"
          textAnchor="end"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={MUTED}
        >
          −
        </text>
        <text
          x="76"
          y="142"
          textAnchor="start"
          fontFamily={SERIF}
          fontSize="11.5"
          fill={INK}
        >
          Bateria
        </text>
        {/* Terminal inferior da bateria até o terra */}
        <line x1="66" y1="120" x2="66" y2="174" stroke={INK} strokeWidth="1.4" />

        {/* Chave manipuladora */}
        <circle cx="116" cy="62" r="3.2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cx="180" cy="62" r="3.2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        {/* Alavanca inclinada (pronta para pressionar) */}
        <line x1="116" y1="62" x2="176" y2="47" stroke={COBALT} strokeWidth="2.2" />
        {/* Botão de toque */}
        <rect x="166" y="38" width="16" height="5" fill={INK} />
        {/* Mola sob a alavanca */}
        <polyline
          points="146,56 142,60 150,64 142,68 150,72 146,75"
          fill="none"
          stroke={MUTED}
          strokeWidth="1.1"
        />
        <line x1="138" y1="75" x2="154" y2="75" stroke={MUTED} strokeWidth="1" />
        <text
          x="148"
          y="96"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11.5"
          fill={INK}
        >
          Chave
        </text>
        <text
          x="148"
          y="110"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10.5"
          fontStyle="italic"
          fill={MUTED}
        >
          manipuladora
        </text>
        <text
          x="148"
          y="124"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fill={COBALT_DARK}
        >
          (abre / fecha)
        </text>

        {/* ===== ESTAÇÃO B: Eletroímã + Armadura + Mola ===== */}
        {/* Fio superior até a bobina */}
        <line x1="412" y1="62" x2="412" y2="86" stroke={INK} strokeWidth="1.4" />
        {/* Núcleo de ferro do eletroímã */}
        <rect
          x="404"
          y="88"
          width="16"
          height="50"
          fill={COBALT_WASH}
          stroke={INK}
          strokeWidth="1.3"
        />
        {/* Espiras da bobina */}
        {[94, 106, 118, 130].map((cy) => (
          <path
            key={cy}
            d={`M 398 ${cy} Q 412 ${cy + 5} 426 ${cy}`}
            fill="none"
            stroke={COBALT}
            strokeWidth="1.6"
          />
        ))}
        {/* Fio de saída da bobina até o terra */}
        <polyline
          points="412,138 412,174"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
        />
        <text
          x="422"
          y="156"
          textAnchor="start"
          fontFamily={SERIF}
          fontSize="11"
          fill={INK}
        >
          Eletroímã
        </text>

        {/* Armadura articulada acima do núcleo */}
        {/* Suporte/pivô à direita */}
        <line x1="518" y1="74" x2="518" y2="112" stroke={INK} strokeWidth="1.4" />
        <line x1="506" y1="112" x2="530" y2="112" stroke={INK} strokeWidth="1.6" />
        <line x1="400" y1="74" x2="554" y2="74" stroke={INK} strokeWidth="2.6" />
        <circle cx="518" cy="74" r="4" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        {/* Batente de estalo */}
        <rect x="405" y="81" width="14" height="3" fill={INK} />
        {/* Seta de atração magnética */}
        <line
          x1="442"
          y1="92"
          x2="442"
          y2="110"
          stroke={COBALT}
          strokeWidth="1.3"
          markerEnd={`url(#${idPrefix}-arrow-red)`}
        />
        <text
          x="450"
          y="104"
          fontFamily={MONO}
          fontSize="8.5"
          fill={COBALT_DARK}
        >
          atrai
        </text>

        <text
          x="488"
          y="63"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11.5"
          fill={INK}
        >
          Armadura
        </text>
        <text
          x="522"
          y="128"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10"
          fontStyle="italic"
          fill={MUTED}
        >
          pivô
        </text>

        {/* Mola de retorno à direita do pivô */}
        <polyline
          points="548,74 544,81 552,87 544,93 552,99 544,105 548,112"
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
        />
        <line x1="538" y1="112" x2="558" y2="112" stroke={INK} strokeWidth="1.4" />
        <text
          x="548"
          y="128"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="10"
          fill={INK}
        >
          Mola
        </text>
        <text
          x="548"
          y="140"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="9.5"
          fontStyle="italic"
          fill={MUTED}
        >
          retorno
        </text>

        {/* ===== Símbolos de Terra (Ground) ===== */}
        {/* Estação A */}
        <line x1="52" y1="174" x2="80" y2="174" stroke={INK} strokeWidth="1.6" />
        <line x1="57" y1="179" x2="75" y2="179" stroke={INK} strokeWidth="1.4" />
        <line x1="62" y1="184" x2="70" y2="184" stroke={INK} strokeWidth="1.2" />

        {/* Estação B */}
        <line x1="398" y1="174" x2="426" y2="174" stroke={INK} strokeWidth="1.6" />
        <line x1="403" y1="179" x2="421" y2="179" stroke={INK} strokeWidth="1.4" />
        <line x1="408" y1="184" x2="416" y2="184" stroke={INK} strokeWidth="1.2" />

        {/* Linha de retorno pela terra */}
        <line
          x1="80"
          y1="179"
          x2="398"
          y2="179"
          stroke={MUTED}
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        <line
          x1="286"
          y1="179"
          x2="210"
          y2="179"
          stroke={MUTED}
          strokeWidth="1.2"
          markerEnd={`url(#${idPrefix}-arrow)`}
        />
        <rect x="168" y="185" width="144" height="14" fill={PAPER} />
        <text
          x="240"
          y="195"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
        >
          retorno pela terra (solo úmido)
        </text>

        {/* Faixa resumo inferior */}
        <line x1="18" y1="208" x2="582" y2="208" stroke={RULE} strokeWidth="0.9" />
        <text
          x="300"
          y="224"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fill={INK}
        >
          fechada → atrai armadura (estalo baixo)   ·   aberta → mola puxa (estalo alto)
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

interface PartitionRow {
  group?: string;
  blocks: number[][];
  letters: string;
  highlight?: boolean;
}

const MORSE_PARTITIONS: PartitionRow[] = [
  { group: "1 bloco", blocks: [[0, 1, 2, 3]], letters: "L", highlight: true },
  { group: "2 blocos", blocks: [[0, 1, 2], [3]], letters: "R E" },
  { blocks: [[0, 1], [2, 3]], letters: "A I" },
  { blocks: [[0], [1, 2, 3]], letters: "E D" },
  { group: "3 blocos", blocks: [[0, 1], [2], [3]], letters: "A E E" },
  { blocks: [[0], [1, 2], [3]], letters: "E N E" },
  { blocks: [[0], [1], [2, 3]], letters: "E T I" },
  { group: "4 blocos", blocks: [[0], [1], [2], [3]], letters: "E T E E" },
];

// Sequência contínua: · — · · (0 = ponto, 1 = traço, 2 = ponto, 3 = ponto)
const PULSE_IS_DASH = [false, true, false, false];
const PULSE_XS = [148, 212, 276, 338];

function MorseGlyph({
  cx,
  cy,
  isDash,
  color = INK,
}: {
  cx: number;
  cy: number;
  isDash: boolean;
  color?: string;
}) {
  if (isDash) {
    return <rect x={cx - 12} y={cy - 2.8} width="24" height="5.6" fill={color} />;
  }
  return <circle cx={cx} cy={cy} r="4.2" fill={color} />;
}

/**
 * 1.3 — Todas as 8 partições válidas de · — · · sem pausas entre letras.
 */
export function MorsePartitionsDiagram({
  caption = "As 8 leituras válidas da sequência contínua · — · · quando as pausas de três unidades entre letras desaparecem.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("morse-part");

  // Posição Y de cada linha, deixando pequeno respiro entre grupos
  const rowYs = [90, 126, 156, 186, 222, 252, 282, 318];
  const groupDividers = [108, 204, 300];

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 560 342"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="560" height="342" fill={PAPER} />

        {/* Faixa superior: fluxo contínuo sem pausas */}
        <rect
          x="18"
          y="14"
          width="524"
          height="46"
          fill={COBALT_WASH}
          stroke={INK}
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="33"
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={COBALT_DARK}
        >
          FLUXO BRUTO
        </text>
        <text
          x="32"
          y="48"
          fontFamily={SERIF}
          fontSize="11.5"
          fontStyle="italic"
          fill={MUTED}
        >
          sem pausas
        </text>

        {PULSE_XS.map((px, i) => (
          <MorseGlyph key={i} cx={px} cy={37} isDash={PULSE_IS_DASH[i]} color={INK} />
        ))}

        <text
          x="466"
          y="41"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          8 leituras
        </text>

        {/* Linhas divisórias sutis entre grupos */}
        {groupDividers.map((dy) => (
          <line
            key={dy}
            x1="18"
            y1={dy}
            x2="542"
            y2={dy}
            stroke={RULE}
            strokeWidth="0.8"
          />
        ))}

        {/* Cabeçalho da coluna de decodificação */}
        <text
          x="466"
          y="72"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={MUTED}
        >
          DECODIFICAÇÃO
        </text>

        {/* As 8 partições */}
        {MORSE_PARTITIONS.map((row, rIdx) => {
          const cy = rowYs[rIdx];
          const boxH = 22;
          const boxY = cy - boxH / 2;

          return (
            <g key={rIdx}>
              {/* Rótulo do grupo */}
              {row.group && (
                <text
                  x="22"
                  y={cy + 3.5}
                  fontFamily={MONO}
                  fontSize="9.5"
                  fontWeight="600"
                  fill={row.highlight ? COBALT_DARK : MUTED}
                >
                  {row.group}
                </text>
              )}

              {/* Caixas dos blocos alternando tinta e cobalto */}
              {row.blocks.map((block, bIdx) => {
                const firstX = PULSE_XS[block[0]];
                const lastX = PULSE_XS[block[block.length - 1]];
                const pad = 21;
                const bx = firstX - pad;
                const bw = lastX - firstX + pad * 2;
                const isCobalt = bIdx % 2 === 1 || Boolean(row.highlight);

                return (
                  <rect
                    key={bIdx}
                    x={bx}
                    y={boxY}
                    width={bw}
                    height={boxH}
                    fill={isCobalt ? COBALT_WASH : PAPER}
                    stroke={isCobalt ? COBALT : INK}
                    strokeWidth={row.highlight ? "1.4" : "1.1"}
                  />
                );
              })}

              {/* Pulsos alinhados verticalmente em todas as linhas */}
              {PULSE_XS.map((px, pIdx) => (
                <MorseGlyph
                  key={pIdx}
                  cx={px}
                  cy={cy}
                  isDash={PULSE_IS_DASH[pIdx]}
                  color={row.highlight ? COBALT_DARK : INK}
                />
              ))}

              {/* Seta horizontal até as letras decodificadas */}
              <line
                x1="370"
                y1={cy}
                x2="418"
                y2={cy}
                stroke={row.highlight ? COBALT : MUTED}
                strokeWidth="1.1"
                markerEnd={`url(#${idPrefix}-${row.highlight ? "arrow-red" : "arrow"})`}
              />

              {/* Letras decodificadas */}
              <text
                x="466"
                y={cy + 4}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12"
                fontWeight="600"
                letterSpacing="0.12em"
                fill={row.highlight ? COBALT_DARK : INK}
              >
                {row.letters}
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
 * 1.5 — Comparação de margem de ruído em um barramento de 0 a 5 V.
 */
export function NoiseMarginDiagram({
  caption = "Em 0–5 V, um ruído de +0,6 V permanece dentro da faixa lógica 0 no esquema binário, mas empurra o dígito 3 para dentro do 4 no esquema decimal de dez níveis.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("noise");

  // Escala vertical: 0 V em y=286, 5 V em y=46 (48 px por volt)
  const vy = (v: number) => 286 - v * 48;

  const binX = 72;
  const binW = 104;
  const decX = 358;
  const decW = 94;

  const decTicks = [0, 1, 2, 3, 4, 5];
  const binTicks = [0, 0.8, 2, 5];

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 600 344"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="600" height="344" fill={PAPER} />

        {/* Títulos das duas colunas */}
        <text
          x={binX + binW / 2}
          y="22"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={COBALT_DARK}
        >
          BINÁRIO (2 NÍVEIS · TTL)
        </text>
        <text
          x={binX + binW / 2}
          y="36"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
        >
          vão de segurança de 1,2 V
        </text>

        <text
          x={decX + decW / 2}
          y="22"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
          fill={INK}
        >
          DECIMAL (10 NÍVEIS)
        </text>
        <text
          x={decX + decW / 2}
          y="36"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={MUTED}
        >
          fatias estreitas de 0,5 V
        </text>

        {/* ===== ESCALA BINÁRIA (ESQUERDA) ===== */}
        {/* Faixa 1 lógico: 2,0–5,0 V */}
        <rect
          x={binX}
          y={vy(5)}
          width={binW}
          height={vy(2) - vy(5)}
          fill={COBALT_WASH}
          stroke={INK}
          strokeWidth="1.2"
        />
        <text
          x={binX + binW / 2}
          y={vy(3.55)}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="24"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          1
        </text>
        <text
          x={binX + binW / 2}
          y={vy(3.0)}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fill={COBALT_DARK}
        >
          2,0–5,0 V
        </text>

        {/* Faixa proibida hachurada: 0,8–2,0 V */}
        <rect
          x={binX}
          y={vy(2)}
          width={binW}
          height={vy(0.8) - vy(2)}
          fill={`url(#${idPrefix}-red-hatch)`}
          stroke={COBALT}
          strokeWidth="1.2"
        />
        <rect
          x={binX + 10}
          y={vy(1.4) - 9}
          width={binW - 20}
          height={18}
          fill={PAPER}
          stroke={COBALT}
          strokeWidth="0.7"
        />
        <text
          x={binX + binW / 2}
          y={vy(1.4) + 3}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          PROIBIDO
        </text>

        {/* Faixa 0 lógico: 0,0–0,8 V */}
        <rect
          x={binX}
          y={vy(0.8)}
          width={binW}
          height={vy(0) - vy(0.8)}
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.2"
        />
        <text
          x={binX + 26}
          y={vy(0.32)}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="20"
          fontWeight="600"
          fill={INK}
        >
          0
        </text>

        {/* Pico de ruído +0,6 V dentro da faixa 0 (0,1 V → 0,7 V) */}
        <line
          x1={binX + 54}
          y1={vy(0.1)}
          x2={binX + binW + 14}
          y2={vy(0.1)}
          stroke={COBALT}
          strokeWidth="0.8"
          strokeDasharray="2.5 2"
        />
        <line
          x1={binX + 54}
          y1={vy(0.7)}
          x2={binX + binW + 14}
          y2={vy(0.7)}
          stroke={COBALT}
          strokeWidth="0.8"
          strokeDasharray="2.5 2"
        />
        <circle cx={binX + binW + 12} cy={vy(0.1)} r="2.2" fill={INK} />
        <line
          x1={binX + binW + 12}
          y1={vy(0.1)}
          x2={binX + binW + 12}
          y2={vy(0.7) + 4.5}
          stroke={COBALT}
          strokeWidth="1.5"
        />
        <polygon
          points={`${binX + binW + 12},${vy(0.7) - 0.5} ${binX + binW + 8.6},${vy(0.7) + 5.2} ${binX + binW + 15.4},${vy(0.7) + 5.2}`}
          fill={COBALT}
        />
        <text
          x={binX + binW + 20}
          y={vy(0.56)}
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          pico +0,6 V
        </text>
        <text
          x={binX + binW + 20}
          y={vy(0.24)}
          fontFamily={SERIF}
          fontSize="10"
          fontStyle="italic"
          fill={INK}
        >
          0,1 → 0,7 V (ainda é 0)
        </text>

        {/* Marcações de tensão do lado esquerdo */}
        {binTicks.map((v) => (
          <g key={v}>
            <line
              x1={binX - 7}
              y1={vy(v)}
              x2={binX}
              y2={vy(v)}
              stroke={INK}
              strokeWidth="1"
            />
            <text
              x={binX - 11}
              y={vy(v) + 3.5}
              textAnchor="end"
              fontFamily={MONO}
              fontSize="9.5"
              fill={MUTED}
            >
              {v.toFixed(1).replace(".", ",")} V
            </text>
          </g>
        ))}

        {/* Linha divisória central entre os dois esquemas */}
        <line x1="306" y1="20" x2="306" y2="292" stroke={RULE} strokeWidth="0.9" strokeDasharray="3 3" />

        {/* ===== ESCALA DECIMAL (DIREITA) ===== */}
        {Array.from({ length: 10 }, (_, d) => {
          const v0 = d * 0.5;
          const v1 = v0 + 0.5;
          const yTop = vy(v1);
          const h = vy(v0) - yTop;
          const isThree = d === 3;
          const isFour = d === 4;

          return (
            <g key={d}>
              <rect
                x={decX}
                y={yTop}
                width={decW}
                height={h}
                fill={
                  isFour
                    ? `url(#${idPrefix}-red-hatch)`
                    : isThree
                      ? COBALT_WASH
                      : d % 2 === 0
                        ? PAPER
                        : "var(--paper-subtle)"
                }
                stroke={isFour || isThree ? COBALT : INK}
                strokeWidth={isFour || isThree ? "1.3" : "0.9"}
              />
              <text
                x={decX + 26}
                y={yTop + h / 2 + 4}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="11.5"
                fontWeight={isThree || isFour ? "600" : "400"}
                fill={isFour ? COBALT_DARK : INK}
              >
                {d}
              </text>
            </g>
          );
        })}

        {/* Pico de ruído +0,6 V cruzando a fronteira 3 → 4 (1,7 V → 2,3 V) */}
        <line
          x1={decX + 54}
          y1={vy(1.7)}
          x2={decX + decW + 14}
          y2={vy(1.7)}
          stroke={COBALT}
          strokeWidth="0.8"
          strokeDasharray="2.5 2"
        />
        <line
          x1={decX + decW}
          y1={vy(2.0)}
          x2={decX + decW + 18}
          y2={vy(2.0)}
          stroke={INK}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <line
          x1={decX + 54}
          y1={vy(2.3)}
          x2={decX + decW + 14}
          y2={vy(2.3)}
          stroke={COBALT}
          strokeWidth="0.8"
          strokeDasharray="2.5 2"
        />
        <circle cx={decX + decW + 12} cy={vy(1.7)} r="2.2" fill={INK} />
        <line
          x1={decX + decW + 12}
          y1={vy(1.7)}
          x2={decX + decW + 12}
          y2={vy(2.3) + 4.5}
          stroke={COBALT}
          strokeWidth="1.5"
        />
        <polygon
          points={`${decX + decW + 12},${vy(2.3) - 0.5} ${decX + decW + 8.6},${vy(2.3) + 5.2} ${decX + decW + 15.4},${vy(2.3) + 5.2}`}
          fill={COBALT}
        />

        {/* Anotação do erro à direita */}
        <text
          x={decX + decW + 24}
          y={vy(2.32)}
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          pico +0,6 V
        </text>
        <text
          x={decX + decW + 24}
          y={vy(2.0)}
          fontFamily={SERIF}
          fontSize="11"
          fontStyle="italic"
          fill={INK}
        >
          1,7 → 2,3 V
        </text>
        <text
          x={decX + decW + 24}
          y={vy(1.68)}
          fontFamily={MONO}
          fontSize="9"
          fontWeight="600"
          fill={COBALT}
        >
          cruza borda → 4!
        </text>

        {/* Marcações de tensão do lado esquerdo da escala decimal */}
        {decTicks.map((v) => (
          <g key={v}>
            <line
              x1={decX - 6}
              y1={vy(v)}
              x2={decX}
              y2={vy(v)}
              stroke={INK}
              strokeWidth="1"
            />
            <text
              x={decX - 10}
              y={vy(v) + 3.5}
              textAnchor="end"
              fontFamily={MONO}
              fontSize="9.5"
              fill={MUTED}
            >
              {v} V
            </text>
          </g>
        ))}

        {/* Faixa de síntese inferior */}
        <line x1="20" y1="306" x2="580" y2="306" stroke={RULE} strokeWidth="0.9" />
        <text
          x={binX + binW / 2 + 26}
          y="326"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fill={COBALT_DARK}
        >
          ampla folga → leitura confiável
        </text>
        <text
          x={decX + decW / 2 + 24}
          y="326"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.2"
          fill={INK}
        >
          borda próxima → dígito trocado
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

// Matriz exata da seção 2.6 (bloco recebido com inversão em L2, C3: 0 → 1)
const PARITY_DATA = [
  [1, 0, 1, 1], // L1: P_linha = 1 (4 uns: ok)
  [0, 1, 1, 0], // L2: P_linha = 1 (3 uns: ERRO! bit C3 era 0)
  [1, 1, 0, 1], // L3: P_linha = 1 (4 uns: ok)
  [0, 0, 1, 0], // L4: P_linha = 1 (2 uns: ok)
];
const ROW_PARITY = [1, 1, 1, 1];
const COL_PARITY = [0, 0, 0, 0];
const CORNER_PARITY = 0;

/**
 * 2.6 — Grade 4×4 com paridade par bidimensional (5×5) localizando o erro em L2 × C3.
 */
export function ParityGrid2DDiagram({
  caption = "Paridade par bidimensional sobre o bloco recebido: somente a linha L2 e a coluna C3 ficam ímpares, apontando a célula (L2, C3) para correção de 1 para 0.",
}: DiagramProps) {
  const idPrefix = useSvgPrefix("parity2d");

  const startX = 96;
  const startY = 48;
  const cellW = 58;
  const cellH = 38;
  const parityGap = 12;

  const colX = (c: number) => startX + c * cellW + (c === 4 ? parityGap : 0);
  const rowY = (r: number) => startY + r * cellH + (r === 4 ? parityGap : 0);

  const errRow = 1; // L2
  const errCol = 2; // C3

  return (
    <figure className="diagram-figure">
      <svg
        viewBox="0 0 560 328"
        role="img"
        aria-label={caption.replace(/_/g, " ")}
      >
        <RedHatchDefs prefix={idPrefix} />
        <rect x="0" y="0" width="560" height="328" fill={PAPER} />

        {/* Rótulos de coluna */}
        {["C1", "C2", "C3", "C4"].map((label, c) => (
          <text
            key={label}
            x={colX(c) + cellW / 2}
            y={startY - 12}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.5"
            fontWeight={c === errCol ? "600" : "500"}
            fill={c === errCol ? COBALT_DARK : MUTED}
          >
            {label}
          </text>
        ))}
        <text
          x={colX(4) + cellW / 2}
          y={startY - 12}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fontWeight="600"
          fill={MUTED}
        >
          {renderSvgText("P_linha")}
        </text>

        {/* Rótulos de linha */}
        {["L1", "L2", "L3", "L4"].map((label, r) => (
          <text
            key={label}
            x={startX - 14}
            y={rowY(r) + cellH / 2 + 4}
            textAnchor="end"
            fontFamily={MONO}
            fontSize="10.5"
            fontWeight={r === errRow ? "600" : "500"}
            fill={r === errRow ? COBALT_DARK : MUTED}
          >
            {label}
          </text>
        ))}
        <text
          x={startX - 14}
          y={rowY(4) + cellH / 2 + 4}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="9.5"
          fontWeight="600"
          fill={MUTED}
        >
          {renderSvgText("P_col")}
        </text>

        {/* Separadores entre dados e paridade */}
        <line
          x1={startX + 4 * cellW + parityGap / 2}
          y1={startY - 4}
          x2={startX + 4 * cellW + parityGap / 2}
          y2={rowY(4) + cellH + 4}
          stroke={INK}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <line
          x1={startX - 4}
          y1={startY + 4 * cellH + parityGap / 2}
          x2={colX(4) + cellW + 4}
          y2={startY + 4 * cellH + parityGap / 2}
          stroke={INK}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />

        {/* Células 4×4 de dados */}
        {PARITY_DATA.map((row, r) =>
          row.map((bit, c) => {
            const isErrCell = r === errRow && c === errCol;
            const inHighlight = r === errRow || c === errCol;
            const x = colX(c);
            const y = rowY(r);

            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={x}
                  y={y}
                  width={cellW}
                  height={cellH}
                  fill={
                    isErrCell
                      ? `url(#${idPrefix}-red-hatch)`
                      : inHighlight
                        ? COBALT_WASH
                        : PAPER
                  }
                  stroke={isErrCell ? COBALT : INK}
                  strokeWidth={isErrCell ? "2" : "1"}
                />
                {isErrCell ? (
                  <>
                    <rect
                      x={x + 12}
                      y={y + 6}
                      width={cellW - 24}
                      height={cellH - 12}
                      fill={PAPER}
                      stroke={COBALT}
                      strokeWidth="1.2"
                    />
                    <text
                      x={x + cellW / 2}
                      y={y + cellH / 2 + 5}
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="14.5"
                      fontWeight="700"
                      fill={COBALT_DARK}
                    >
                      {bit}
                    </text>
                  </>
                ) : (
                  <text
                    x={x + cellW / 2}
                    y={y + cellH / 2 + 5}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="14"
                    fontWeight={inHighlight ? "600" : "400"}
                    fill={inHighlight ? COBALT_DARK : INK}
                  >
                    {bit}
                  </text>
                )}
              </g>
            );
          })
        )}

        {/* Coluna P_linha */}
        {ROW_PARITY.map((p, r) => {
          const isErr = r === errRow;
          const x = colX(4);
          const y = rowY(r);
          return (
            <g key={`pr-${r}`}>
              <rect
                x={x}
                y={y}
                width={cellW}
                height={cellH}
                fill={isErr ? COBALT_WASH : "var(--paper-subtle)"}
                stroke={isErr ? COBALT : INK}
                strokeWidth={isErr ? "1.4" : "1"}
              />
              <text
                x={x + cellW / 2}
                y={y + cellH / 2 + 5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="13.5"
                fontWeight="600"
                fill={isErr ? COBALT_DARK : INK}
              >
                {p}
              </text>
            </g>
          );
        })}

        {/* Linha P_col */}
        {COL_PARITY.map((p, c) => {
          const isErr = c === errCol;
          const x = colX(c);
          const y = rowY(4);
          return (
            <g key={`pc-${c}`}>
              <rect
                x={x}
                y={y}
                width={cellW}
                height={cellH}
                fill={isErr ? COBALT_WASH : "var(--paper-subtle)"}
                stroke={isErr ? COBALT : INK}
                strokeWidth={isErr ? "1.4" : "1"}
              />
              <text
                x={x + cellW / 2}
                y={y + cellH / 2 + 5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="13.5"
                fontWeight="600"
                fill={isErr ? COBALT_DARK : INK}
              >
                {p}
              </text>
            </g>
          );
        })}

        {/* Célula de canto (paridade das paridades) */}
        <rect
          x={colX(4)}
          y={rowY(4)}
          width={cellW}
          height={cellH}
          fill="var(--paper-subtle)"
          stroke={INK}
          strokeWidth="1"
        />
        <text
          x={colX(4) + cellW / 2}
          y={rowY(4) + cellH / 2 + 5}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="13.5"
          fontWeight="600"
          fill={INK}
        >
          {CORNER_PARITY}
        </text>

        {/* Verificação de cada linha à direita */}
        {[
          { text: "ok · 4 uns (par)", err: false },
          { text: "ERRO · 3 uns (ímpar)", err: true },
          { text: "ok · 4 uns (par)", err: false },
          { text: "ok · 2 uns (par)", err: false },
        ].map((item, r) => (
          <text
            key={r}
            x={colX(4) + cellW + 14}
            y={rowY(r) + cellH / 2 + 4}
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight={item.err ? "600" : "400"}
            fill={item.err ? COBALT_DARK : MUTED}
          >
            {item.text}
          </text>
        ))}

        {/* Verificação de cada coluna abaixo */}
        {["ok", "ok", "ERRO!", "ok"].map((label, c) => (
          <text
            key={c}
            x={colX(c) + cellW / 2}
            y={rowY(4) + cellH + 17}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight={c === errCol ? "600" : "400"}
            fill={c === errCol ? COBALT_DARK : MUTED}
          >
            {label}
          </text>
        ))}
        <text
          x={colX(2) + cellW / 2}
          y={rowY(4) + cellH + 29}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.5"
          fill={COBALT}
        >
          3 uns (ímpar)
        </text>

        {/* Faixa final de diagnóstico */}
        <rect
          x="32"
          y="290"
          width="496"
          height="26"
          fill={COBALT_WASH}
          stroke={COBALT}
          strokeWidth="1"
        />
        <text
          x="280"
          y="307"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10"
          fontWeight="600"
          fill={COBALT_DARK}
        >
          interseção L2 × C3 → o bit recebido [1] deve voltar a ser 0
        </text>
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}
