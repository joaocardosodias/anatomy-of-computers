import { renderSvgText } from "../RichText";
import {
  ArrowHead,
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  DiagramFigure,
  DiagramFrame,
  DiagramProps,
  INK,
  INK_SECONDARY,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
  SERIF,
} from "./diagramTheme";
import {
  AndGate,
  Junction,
  MuxGate,
  NorGate,
  NotGate,
} from "./LogicGates";

/** Cores semânticas unificadas para sinais digitais do Capítulo 7. */
const SIG_CLK = INK;
const SIG_CLK_EDGE = COBALT;
const SIG_D = INK_SECONDARY;
const SIG_Q = COBALT_DARK;
const SIG_NQ = MUTED;

/**
 * 7.1a — Realimentação em laço par (elemento biestável estável).
 */
export function BistableLoopDiagram({
  caption = "Figura 7.1a: Dois inversores em anel mantêm um bit estável enquanto houver alimentação.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 320" caption={caption}>
      <rect x="0" y="0" width="680" height="320" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={288}
        title="LAÇO PAR · ELEMENTO BIESTÁVEL (2 NOT)"
        subtitle="estável"
      />

      {/* Fio superior: Q=1 -> NOT1 -> ¬Q=0 */}
      <text x="148" y="114" textAnchor="end" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_Q}>
        Q = 1
      </text>
      <line x1="160" y1="109" x2="298" y2="109" stroke={SIG_Q} strokeWidth="2.1" />
      <ArrowHead x={298} y={109} dir="right" color={SIG_Q} size={4.6} />
      <NotGate x={304} y={109} w={60} h={42} bubbleR={5.2} strokeWidth={1.9} highlight />

      <path
        d="M 364 109 L 486 109 L 486 202 L 372 202"
        fill="none"
        stroke={SIG_NQ}
        strokeWidth="2"
      />
      <ArrowHead x={370} y={202} dir="left" color={SIG_NQ} size={4.6} />

      {/* Inversor inferior apontando para a esquerda (¬Q=0 -> NOT2 -> Q=1) */}
      <g transform="rotate(180 334 202)">
        <NotGate x={304} y={202} w={60} h={42} bubbleR={5.2} strokeWidth={1.9} />
      </g>
      <path d="M 304 202 L 196 202 L 196 109" fill="none" stroke={SIG_Q} strokeWidth="2.1" />
      <Junction x={196} y={109} active r={3.8} />

      {/* Rótulos intermediários dos nós */}
      <text x="425" y="96" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_NQ}>
        ¬Q = 0
      </text>
      <text x="248" y="222" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        reforça Q = 1
      </text>

      {/* Derivação externa ¬Q */}
      <Junction x={486} y={155} color={SIG_NQ} r={3.8} />
      <line x1="486" y1="155" x2="548" y2="155" stroke={SIG_NQ} strokeWidth="2" />
      <ArrowHead x={552} y={155} dir="right" color={SIG_NQ} size={4.6} />
      <text x="562" y="160" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_NQ}>
        ¬Q = 0
      </text>

      <rect x="86" y="246" width="508" height="40" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
      <text x="340" y="270" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        Q = 1  ──►  ¬Q = 0  ──►  Q = 1   (dois estados estáveis: 0 ou 1)
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.1b — Realimentação em laço ímpar (anel oscilador com 3 inversores).
 */
export function RingOscillatorDiagram({
  caption = "Figura 7.1b: Três inversores em anel não possuem ponto de equilíbrio e oscilam continuamente.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 350" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={318}
        title="LAÇO ÍMPAR · ANEL OSCILADOR (3 NOT)"
        subtitle="instável"
        subtitleColor={MUTED}
      />

      {/* Cadeia ampla de 3 inversores */}
      <line x1="94" y1="104" x2="154" y2="104" stroke={SIG_D} strokeWidth="2" />
      <NotGate x={154} y={104} w={54} h={36} bubbleR={4.5} strokeWidth={1.85} />
      <line x1="208" y1="104" x2="292" y2="104" stroke={SIG_D} strokeWidth="2" />
      <NotGate x={292} y={104} w={54} h={36} bubbleR={4.5} strokeWidth={1.85} />
      <line x1="346" y1="104" x2="430" y2="104" stroke={SIG_D} strokeWidth="2" />
      <NotGate x={430} y={104} w={54} h={36} bubbleR={4.5} strokeWidth={1.85} highlight />

      {/* Realimentação e saída Y */}
      <path
        d="M 484 104 L 548 104 L 548 158 L 94 158 L 94 104"
        fill="none"
        stroke={SIG_Q}
        strokeWidth="2"
      />
      <Junction x={548} y={104} active r={3.6} />
      <line x1="548" y1="104" x2="598" y2="104" stroke={SIG_Q} strokeWidth="2" />
      <ArrowHead x={602} y={104} dir="right" color={SIG_Q} size={4.4} />
      <text x="612" y="109" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_Q}>
        Y
      </text>
      <text x="321" y="175" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="600" fill={SIG_Q}>
        realimentação ímpar (cada volta inverte o nível lógico)
      </text>

      {/* Forma de onda periódica ampla */}
      <rect x="48" y="194" width="584" height="122" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
      <text x="68" y="218" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        {renderSvgText("Y(t) · período T = 6 · t_NOT")}
      </text>

      <path
        d="M 68 282 L 122 282 L 122 232 L 204 232 L 204 282 L 286 282 L 286 232 L 368 232 L 368 282 L 450 282 L 450 232 L 532 232 L 532 282 L 608 282"
        fill="none"
        stroke={SIG_Q}
        strokeWidth="2.3"
      />
      <line x1="122" y1="232" x2="122" y2="306" stroke={RULE_STRONG} strokeDasharray="3 2.5" strokeWidth="1.1" />
      <line x1="286" y1="232" x2="286" y2="306" stroke={RULE_STRONG} strokeDasharray="3 2.5" strokeWidth="1.1" />
      <line x1="126" y1="300" x2="282" y2="300" stroke={SIG_Q} strokeWidth="1.6" />
      <ArrowHead x={124} y={300} dir="left" color={SIG_Q} size={3.6} />
      <ArrowHead x={284} y={300} dir="right" color={SIG_Q} size={3.6} />
      <rect x="160" y="290" width="88" height="19" fill={PAPER_SUBTLE} />
      <text x="204" y="303" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("T = 6 · t_NOT")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.2 — Parâmetros de onda do sinal de clock: período T, duty cycle, borda de subida e borda de descida.
 */
export function ClockWaveformDiagram({
  caption = "Figura 7.2: Forma de onda periódica do clock com período T, duty cycle de 50% e bordas de transição.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 330" caption={caption}>
      <rect x="0" y="0" width="680" height="330" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={298}
        title="SINAL DE CLOCK · PARÂMETROS TEMPORAIS"
        subtitle="f = 1 / T (Hz)"
      />

      {/* Linhas guia VDD e GND */}
      <line x1="104" y1="116" x2="634" y2="116" stroke={RULE} strokeDasharray="3.5 3.5" strokeWidth="1.1" />
      <line x1="104" y1="212" x2="634" y2="212" stroke={RULE_STRONG} strokeWidth="1.2" />
      <text x="92" y="121" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        1 (VDD)
      </text>
      <text x="92" y="217" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={MUTED}>
        0 (GND)
      </text>

      {/* Onda quadrada: ciclo T = 176px (88px alto, 88px baixo) */}
      <path
        d="M 104 212 L 148 212 L 148 116 L 236 116 L 236 212 L 324 212 L 324 116 L 412 116 L 412 212 L 500 212 L 500 116 L 588 116 L 588 212 L 634 212"
        fill="none"
        stroke={SIG_CLK}
        strokeWidth="2.4"
      />

      {/* Destaques das bordas no ciclo 1 */}
      <line x1="148" y1="212" x2="148" y2="116" stroke={SIG_CLK_EDGE} strokeWidth="3.2" />
      <ArrowHead x={148} y={156} dir="up" color={SIG_CLK_EDGE} size={5.2} />
      <text x="148" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        borda de subida ↑
      </text>

      <line x1="236" y1="116" x2="236" y2="212" stroke={MUTED} strokeWidth="2.8" />
      <ArrowHead x={236} y={168} dir="down" color={MUTED} size={5} />
      <text x="236" y="236" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={MUTED}>
        borda de descida ↓
      </text>

      {/* Marcação do período T = 176px entre duas bordas de subida */}
      <line x1="324" y1="212" x2="324" y2="288" stroke={RULE_STRONG} strokeDasharray="3.5 3" strokeWidth="1.2" />
      <line x1="500" y1="212" x2="500" y2="288" stroke={RULE_STRONG} strokeDasharray="3.5 3" strokeWidth="1.2" />
      <line x1="328" y1="274" x2="496" y2="274" stroke={SIG_Q} strokeWidth="1.9" />
      <ArrowHead x={326} y={274} dir="left" color={SIG_Q} size={4.4} />
      <ArrowHead x={498} y={274} dir="right" color={SIG_Q} size={4.4} />
      <rect x="372" y="262" width="80" height="24" fill={PAPER} />
      <text x="412" y="278" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill={SIG_Q}>
        Período T
      </text>

      {/* Marcação de tempo alto (duty cycle) no ciclo 2 */}
      <line x1="328" y1="98" x2="408" y2="98" stroke={SIG_CLK} strokeWidth="1.7" />
      <ArrowHead x={326} y={98} dir="left" color={SIG_CLK} size={3.8} />
      <ArrowHead x={410} y={98} dir="right" color={SIG_CLK} size={3.8} />
      <text x="368" y="86" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_CLK}>
        {renderSvgText("t_alto = 50% de T")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.3 — SR Latch construído com duas portas NOR cruzadas.
 */
export function SrLatchDiagram({
  caption = "Figura 7.3: SR latch construído com duas portas NOR em realimentação cruzada.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 340" caption={caption}>
      <rect x="0" y="0" width="680" height="340" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={308}
        title="SR LATCH · PORTAS NOR EM REALIMENTAÇÃO CRUZADA"
        subtitle="ativo-alto (NOR)"
      />

      {/* Entradas R (topo) e S (base) em largura total */}
      <text x="158" y="88" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        R (Reset)
      </text>
      <line x1="168" y1="84" x2="310" y2="84" stroke={SIG_D} strokeWidth="1.7" />

      <text x="158" y="212" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        S (Set)
      </text>
      <line x1="168" y1="208" x2="310" y2="208" stroke={SIG_D} strokeWidth="1.7" />

      {/* Fios de realimentação cruzada amplos com halo no cruzamento */}
      <path d="M 464 94 L 464 128 L 266 168 L 266 188 L 310 188" fill="none" stroke={SIG_Q} strokeWidth="1.6" />
      <path
        d="M 464 198 L 464 164 L 266 124 L 266 104 L 310 104"
        fill="none"
        stroke={PAPER}
        strokeWidth="6.4"
      />
      <path d="M 464 198 L 464 164 L 266 124 L 266 104 L 310 104" fill="none" stroke={SIG_NQ} strokeWidth="1.65" />

      {/* Duas portas NOR grandes (w=68, h=46, entradas em cy±10) */}
      <NorGate x={310} y={94} w={68} h={46} bubbleR={5} strokeWidth={1.7} fontSize={10} highlight label="NOR1" />
      <NorGate x={310} y={198} w={68} h={46} bubbleR={5} strokeWidth={1.7} fontSize={10} label="NOR2" />

      {/* Saídas Q (topo) e ¬Q (base) */}
      <line x1="378" y1="94" x2="532" y2="94" stroke={SIG_Q} strokeWidth="1.75" />
      <Junction x={464} y={94} active r={3.2} />
      <ArrowHead x={534} y={94} dir="right" color={SIG_Q} size={4.2} />
      <text x="546" y="99" fontFamily={MONO} fontSize="13" fontWeight="700" fill={SIG_Q}>
        Q
      </text>

      <line x1="378" y1="198" x2="532" y2="198" stroke={SIG_NQ} strokeWidth="1.7" />
      <Junction x={464} y={198} color={SIG_NQ} r={3.2} />
      <ArrowHead x={534} y={198} dir="right" color={SIG_NQ} size={4.2} />
      <text x="546" y="203" fontFamily={MONO} fontSize="13" fontWeight="700" fill={SIG_NQ}>
        ¬Q
      </text>

      {/* Faixa horizontal inferior com os 4 casos */}
      {[
        { s: "0", r: "0", q: "Q₀", desc: "Mantém estado", alert: false },
        { s: "0", r: "1", q: "0", desc: "Reset (zera)", alert: false },
        { s: "1", r: "0", q: "1", desc: "Set (grava 1)", alert: false },
        { s: "1", r: "1", q: "0*", desc: "Proibido (Q = ¬Q)", alert: true },
      ].map((row, idx) => {
        const cx = 34 + idx * 156;
        return (
          <g key={idx}>
            <rect
              x={cx}
              y={250}
              width={144}
              height={58}
              fill={row.alert ? COBALT_WASH : PAPER_SUBTLE}
              stroke={row.alert ? COBALT_DARK : RULE_STRONG}
              strokeWidth={row.alert ? 1.3 : 1}
            />
            <text
              x={cx + 72}
              y={273}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="10.2"
              fontWeight="700"
              fill={row.alert ? COBALT_DARK : INK}
            >
              {`S=${row.s}, R=${row.r} → Q=${row.q}`}
            </text>
            <text
              x={cx + 72}
              y={294}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="9.6"
              fontWeight={row.alert ? "700" : "400"}
              fill={row.alert ? COBALT_DARK : MUTED}
            >
              {row.desc}
            </text>
          </g>
        );
      })}
    </DiagramFigure>
  );
}

/**
 * 7.4 — D Latch habilitado por CLK e janela de transparência.
 */
export function DLatchDiagram({
  caption = "Figura 7.4: Circuito do D latch controlado por nível de CLK e sua janela de transparência.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 438" caption={caption}>
      <rect x="0" y="0" width="680" height="438" fill={PAPER} />

      {/* Painel superior: circuito D latch em largura total */}
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={228}
        title="D LATCH · ELIMINANDO S = R = 1"
        subtitle="transparente com CLK = 1"
      />

      {/* Entrada D (topo) -> AND_S e NOT -> AND_R */}
      <text x="72" y="84" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <line x1="82" y1="80" x2="242" y2="80" stroke={SIG_D} strokeWidth="1.75" />
      <Junction x={118} y={80} color={SIG_D} r={3.2} />
      <path d="M 118 80 L 118 206 L 146 206" fill="none" stroke={SIG_D} strokeWidth="1.65" />
      <NotGate x={146} y={206} w={38} h={26} bubbleR={4.2} strokeWidth={1.65} />
      <line x1="184" y1="206" x2="242" y2="206" stroke={SIG_D} strokeWidth="1.65" />

      {/* Entrada CLK (centro) -> ambos os ANDs */}
      <text x="72" y="148" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <line x1="82" y1="144" x2="210" y2="144" stroke={SIG_CLK} strokeWidth="1.75" />
      <Junction x={210} y={144} color={SIG_CLK} r={3.2} />
      <path d="M 210 144 L 210 100 L 242 100" fill="none" stroke={SIG_CLK} strokeWidth="1.65" />
      <path d="M 210 144 L 210 186 L 242 186" fill="none" stroke={SIG_CLK} strokeWidth="1.65" />

      {/* Portas AND grandes (w=56, h=40) */}
      <AndGate x={242} y={90} w={56} h={40} strokeWidth={1.7} fontSize={10} label="S" />
      <AndGate x={242} y={196} w={56} h={40} strokeWidth={1.7} fontSize={10} label="R" />

      {/* Ligações AND -> NOR */}
      <line x1="298" y1="90" x2="386" y2="90" stroke={SIG_D} strokeWidth="1.65" />
      <line x1="298" y1="196" x2="386" y2="196" stroke={SIG_D} strokeWidth="1.65" />

      {/* Cruzamento amplo de realimentação com halo */}
      <path d="M 526 99 L 526 130 L 348 160 L 348 178 L 386 178" fill="none" stroke={SIG_NQ} strokeWidth="1.6" />
      <path
        d="M 526 187 L 526 156 L 348 126 L 348 108 L 386 108"
        fill="none"
        stroke={PAPER}
        strokeWidth="6.2"
      />
      <path d="M 526 187 L 526 156 L 348 126 L 348 108 L 386 108" fill="none" stroke={SIG_Q} strokeWidth="1.7" />

      {/* Portas NOR grandes (w=60, h=42) */}
      <NorGate x={386} y={99} w={60} h={42} bubbleR={4.6} strokeWidth={1.7} fontSize={9.6} label="NOR1" />
      <NorGate x={386} y={187} w={60} h={42} bubbleR={4.6} strokeWidth={1.7} fontSize={9.6} highlight label="NOR2" />

      {/* Saídas ¬Q e Q */}
      <line x1="446" y1="99" x2="588" y2="99" stroke={SIG_NQ} strokeWidth="1.7" />
      <Junction x={526} y={99} color={SIG_NQ} r={3.2} />
      <ArrowHead x={590} y={99} dir="right" color={SIG_NQ} size={4.2} />
      <text x="602" y="104" fontFamily={MONO} fontSize="13" fontWeight="700" fill={SIG_NQ}>
        ¬Q
      </text>

      <line x1="446" y1="187" x2="588" y2="187" stroke={SIG_Q} strokeWidth="1.8" />
      <Junction x={526} y={187} active r={3.2} />
      <ArrowHead x={590} y={187} dir="right" color={SIG_Q} size={4.2} />
      <text x="602" y="192" fontFamily={MONO} fontSize="13" fontWeight="700" fill={SIG_Q}>
        Q
      </text>

      {/* Painel inferior: forma de onda em largura total */}
      <DiagramFrame
        x={16}
        y={258}
        width={648}
        height={164}
        title="FORMA DE ONDA · JANELA DE TRANSPARÊNCIA"
        subtitle="Q copia D enquanto CLK = 1"
      />
      <rect x="136" y="302" width="248" height="108" fill={COBALT_WASH} />
      <text x="260" y="295" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={SIG_Q}>
        janela transparente (CLK = 1)
      </text>
      <text x="510" y="295" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="600" fill={MUTED}>
        retido (CLK = 0)
      </text>

      <text x="78" y="325" textAnchor="end" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 88 332 L 136 332 L 136 306 L 384 306 L 384 332 L 636 332" fill="none" stroke={SIG_CLK} strokeWidth="2" />

      <text x="78" y="363" textAnchor="end" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <path d="M 88 370 L 180 370 L 180 344 L 252 344 L 252 370 L 324 370 L 324 344 L 468 344 L 468 370 L 548 370 L 548 344 L 636 344" fill="none" stroke={SIG_D} strokeWidth="2" />

      <text x="78" y="401" textAnchor="end" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_Q}>
        Q
      </text>
      <path d="M 88 408 L 180 408 L 180 382 L 252 382 L 252 408 L 324 408 L 324 382 L 636 382" fill="none" stroke={SIG_Q} strokeWidth="2.3" />
    </DiagramFigure>
  );
}

/**
 * 7.6 — D Flip-Flop Master-Slave, símbolo com triângulo de borda e forma de onda (empilhados em largura total).
 */
export function MasterSlaveFlipFlopDiagram({
  caption = "Figura 7.6: Estrutura Master-Slave do D flip-flop sensível à borda de subida do clock.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 470" caption={caption}>
      <rect x="0" y="0" width="680" height="470" fill={PAPER} />

      {/* Painel superior: circuito Master-Slave e símbolo compacto */}
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={244}
        title="D FLIP-FLOP MASTER-SLAVE · SENSÍVEL À BORDA DE SUBIDA"
        subtitle="Master (¬CLK) → Slave (CLK)"
      />

      <text x="58" y="108" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <line x1="66" y1="104" x2="108" y2="104" stroke={SIG_D} strokeWidth="1.9" />

      <rect x="108" y="72" width="136" height="80" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.6" />
      <text x="176" y="106" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={INK}>
        D LATCH
      </text>
      <text x="176" y="128" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={MUTED}>
        Master (¬CLK)
      </text>

      <line x1="244" y1="104" x2="308" y2="104" stroke={SIG_Q} strokeWidth="1.9" />
      <text x="276" y="92" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_m")}
      </text>

      <rect x="308" y="72" width="136" height="80" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="376" y="106" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        D LATCH
      </text>
      <text x="376" y="128" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={SIG_Q}>
        Slave (CLK)
      </text>

      <line x1="444" y1="104" x2="482" y2="104" stroke={SIG_Q} strokeWidth="2" />
      <ArrowHead x={484} y={104} dir="right" color={SIG_Q} size={4.2} />
      <text x="492" y="109" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        Q
      </text>

      {/* Distribuição de CLK e ¬CLK */}
      <text x="58" y="206" textAnchor="end" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <line x1="66" y1="202" x2="376" y2="202" stroke={SIG_CLK} strokeWidth="1.8" />
      <Junction x={96} y={202} color={SIG_CLK} r={3.2} />
      <path d="M 96 202 L 96 176 L 122 176" fill="none" stroke={SIG_CLK} strokeWidth="1.65" />
      <NotGate x={122} y={176} w={36} h={24} bubbleR={3.8} strokeWidth={1.6} />
      <path d="M 158 176 L 176 176 L 176 152" fill="none" stroke={SIG_NQ} strokeWidth="1.7" />
      <text x="196" y="172" textAnchor="start" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_NQ}>
        ¬CLK
      </text>
      <line x1="376" y1="202" x2="376" y2="152" stroke={SIG_CLK} strokeWidth="1.8" />
      <Junction x={376} y={202} color={SIG_CLK} r={3} />

      {/* Símbolo compacto em bloco */}
      <text x="518" y="128" textAnchor="middle" fontFamily={MONO} fontSize="16" fontWeight="700" fill={MUTED}>
        ≡
      </text>
      <rect x="540" y="72" width="100" height="94" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.8" />
      <line x1="522" y1="98" x2="540" y2="98" stroke={SIG_D} strokeWidth="1.8" />
      <text x="550" y="102" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <line x1="522" y1="144" x2="540" y2="144" stroke={SIG_CLK} strokeWidth="1.8" />
      <polygon points="540,135 554,144 540,153" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <text x="560" y="148" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <line x1="640" y1="98" x2="658" y2="98" stroke={SIG_Q} strokeWidth="1.9" />
      <text x="630" y="102" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        Q
      </text>
      <text x="590" y="186" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        símbolo D-FF
      </text>

      {/* Painel inferior: forma de onda espaçosa */}
      <DiagramFrame
        x={16}
        y={276}
        width={648}
        height={178}
        title="FORMA DE ONDA · AMOSTRAGEM NA BORDA DE SUBIDA"
        subtitle="Q só atualiza em CLK ↑"
      />

      <text x="92" y="338" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 106 344 L 154 344 L 154 316 L 236 316 L 236 344 L 318 344 L 318 316 L 400 316 L 400 344 L 482 344 L 482 316 L 564 316 L 564 344 L 636 344" fill="none" stroke={SIG_CLK} strokeWidth="2" />
      <line x1="154" y1="312" x2="154" y2="440" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.3" />
      <line x1="318" y1="312" x2="318" y2="440" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.3" />
      <line x1="482" y1="312" x2="482" y2="440" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.3" />

      <text x="92" y="384" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <path d="M 106 390 L 130 390 L 130 362 L 194 362 L 194 390 L 354 390 L 354 362 L 516 362 L 516 390 L 636 390" fill="none" stroke={SIG_D} strokeWidth="2" />

      <text x="92" y="430" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_FF")}
      </text>
      <path d="M 106 436 L 154 436 L 154 408 L 318 408 L 318 436 L 482 436 L 482 408 L 636 408" fill="none" stroke={SIG_Q} strokeWidth="2.4" />
    </DiagramFigure>
  );
}

/**
 * 7.7a — Registrador paralelo de 4 bits com Enable via MUX 2:1.
 */
export function Register4BitDiagram({
  caption = "Figura 7.7a: Registrador de 4 bits com habilitação de escrita controlada por MUX 2:1.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 320" caption={caption}>
      <rect x="0" y="0" width="680" height="320" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={288}
        title="REGISTRADOR PARALELO DE 4 BITS (COM ENABLE)"
        subtitle="4 × D flip-flop"
      />

      {/* Entrada D[3:0] -> pino 1 (inferior) do MUX */}
      <text x="132" y="185" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        D[3:0]
      </text>
      <line x1="142" y1="180" x2="220" y2="180" stroke={SIG_D} strokeWidth="2.2" />
      <text x="180" y="169" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        /4
      </text>

      {/* MUX 2:1 ampliado */}
      <MuxGate x={220} y={118} w={72} h={92} taper={16} label="MUX" pins={["0", "1"]} highlight />
      <text x="256" y="242" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        EN
      </text>
      <line x1="256" y1="224" x2="256" y2="202" stroke={SIG_Q} strokeWidth="1.9" />

      {/* Barramento do MUX para o registrador */}
      <line x1="292" y1="164" x2="366" y2="164" stroke={SIG_D} strokeWidth="2.2" />
      <text x="329" y="153" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        /4
      </text>

      {/* Bloco Registrador ampliado */}
      <rect x="366" y="114" width="144" height="104" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.8" />
      <text x="438" y="158" textAnchor="middle" fontFamily={MONO} fontSize="14" fontWeight="700" fill={INK}>
        REG
      </text>
      <text x="438" y="179" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={MUTED}>
        4 bits
      </text>
      <polygon points="366,192 380,200 366,208" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <line x1="316" y1="200" x2="366" y2="200" stroke={SIG_CLK} strokeWidth="1.9" />
      <text x="308" y="204" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>

      {/* Saída Q[3:0] e realimentação para entrada 0 (superior) do MUX */}
      <line x1="510" y1="164" x2="584" y2="164" stroke={SIG_Q} strokeWidth="2.3" />
      <ArrowHead x={588} y={164} dir="right" color={SIG_Q} size={4.6} />
      <Junction x={546} y={164} active r={3.6} />
      <text x="598" y="169" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        Q[3:0]
      </text>
      <path d="M 546 164 L 546 84 L 182 84 L 182 148 L 220 148" fill="none" stroke={SIG_Q} strokeWidth="1.85" />
      <text x="364" y="74" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_Q}>
        realimentação Q (EN = 0 mantém)
      </text>

      <rect x="68" y="258" width="544" height="32" fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="1" />
      <text x="340" y="278" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fill={INK}>
        EN = 0 preserva Q[3:0]  ·  EN = 1 carrega D[3:0] na próxima borda ↑ de CLK
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.7b — Contador binário síncrono de 4 bits.
 */
export function SyncCounter4BitDiagram({
  caption = "Figura 7.7b: Contador binário síncrono de 4 bits com incrementador combinacional em realimentação.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 320" caption={caption}>
      <rect x="0" y="0" width="680" height="320" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={288}
        title="CONTADOR BINÁRIO SÍNCRONO DE 4 BITS"
        subtitle="Q ← Q + 1"
      />

      <rect x="266" y="78" width="148" height="98" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.8" />
      <text x="340" y="120" textAnchor="middle" fontFamily={MONO} fontSize="14" fontWeight="700" fill={SIG_Q}>
        REG
      </text>
      <text x="340" y="141" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={SIG_Q}>
        4 bits
      </text>
      <polygon points="266,152 280,160 266,168" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <line x1="210" y1="160" x2="266" y2="160" stroke={SIG_CLK} strokeWidth="1.9" />
      <text x="200" y="164" textAnchor="end" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>

      {/* Saída Q[3:0] vai para incrementador +1 e saída externa */}
      <line x1="414" y1="126" x2="574" y2="126" stroke={SIG_Q} strokeWidth="2.3" />
      <ArrowHead x={578} y={126} dir="right" color={SIG_Q} size={4.6} />
      <text x="590" y="131" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        Q[3:0]
      </text>
      <text x="518" y="114" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        /4
      </text>

      <Junction x={470} y={126} active r={3.6} />
      <path d="M 470 126 L 470 232 L 408 232" fill="none" stroke={SIG_Q} strokeWidth="1.9" />

      {/* Bloco combinacional +1 ampliado */}
      <rect x="272" y="208" width="136" height="48" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.7" />
      <text x="340" y="237" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={INK}>
        + 1
      </text>
      <path d="M 272 232 L 128 232 L 128 112 L 266 112" fill="none" stroke={SIG_D} strokeWidth="1.9" />
      <ArrowHead x={264} y={112} dir="right" color={SIG_D} size={4.2} />
      <text x="196" y="100" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_D}>
        Q + 1  (/4)
      </text>

      <text x="340" y="284" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={MUTED}>
        Incrementador montado com 4 half-adders em cadeia (Seção 6.1)
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.9a — Restrição de setup (caminho crítico entre dois registradores).
 */
export function SetupTimingDiagram({
  caption = "Figura 7.9a: Restrição de setup entre R₁ e R₂ ao longo de um período de clock T_c.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 420" caption={caption}>
      <rect x="0" y="0" width="680" height="420" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={388}
        title="RESTRIÇÃO DE SETUP · CAMINHO CRÍTICO"
        subtitle="T_c ≥ t_pcq + t_pd + t_setup"
      />

      {/* Circuito superior R1 -> Comb -> R2 ampliado */}
      <rect x="76" y="68" width="76" height="58" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="114" y="100" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        R₁
      </text>
      <polygon points="76,106 87,113 76,120" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      <line x1="152" y1="97" x2="232" y2="97" stroke={SIG_Q} strokeWidth="1.9" />
      <text x="192" y="86" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_1 (t_pcq)")}
      </text>

      <rect x="232" y="68" width="216" height="58" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.6" />
      <text x="340" y="94" textAnchor="middle" fontFamily={SERIF} fontSize="13.5" fontWeight="600" fill={INK}>
        Lógica Combinacional
      </text>
      <text x="340" y="114" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={SIG_Q}>
        {renderSvgText("t_pd (caminho crítico)")}
      </text>

      <line x1="448" y1="97" x2="528" y2="97" stroke={SIG_D} strokeWidth="1.9" />
      <text x="488" y="86" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_D}>
        {renderSvgText("D_2")}
      </text>

      <rect x="528" y="68" width="76" height="58" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="566" y="100" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        R₂
      </text>
      <polygon points="528,106 539,113 528,120" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      {/* Linhas verticais das bordas de CLK */}
      <line x1="138" y1="158" x2="138" y2="378" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.35" />
      <line x1="518" y1="158" x2="518" y2="378" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.35" />

      {/* Janela de setup antes da borda de R₂ */}
      <rect x="458" y="158" width="60" height="154" fill={COBALT_WASH} opacity="0.92" />
      <line x1="458" y1="158" x2="458" y2="338" stroke={COBALT_DARK} strokeDasharray="2.5 2.5" strokeWidth="1.15" />

      {/* CLK */}
      <text x="86" y="190" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 96 196 L 138 196 L 138 166 L 328 166 L 328 196 L 518 196 L 518 166 L 634 166" fill="none" stroke={SIG_CLK} strokeWidth="2.1" />

      {/* Q₁ — transição ÚNICA e limpa após t_pcq */}
      <text x="86" y="240" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_1")}
      </text>
      <path d="M 96 248 L 182 248 L 198 220 L 634 220" fill="none" stroke={SIG_Q} strokeWidth="2.3" />
      <line x1="138" y1="258" x2="196" y2="258" stroke={SIG_Q} strokeWidth="1.4" />
      <text x="167" y="272" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("t_pcq")}
      </text>

      {/* D₂ — bandas altas de 30px */}
      <text x="86" y="302" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        {renderSvgText("D_2")}
      </text>
      <rect x="96" y="282" width="100" height="30" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1.1" />
      <text x="146" y="301" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
        dado antigo
      </text>
      <rect x="196" y="282" width="212" height="30" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeDasharray="3.5 2.5" strokeWidth="1.1" />
      <text x="302" y="301" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={INK}>
        {renderSvgText("propagando (t_pd)")}
      </text>
      <rect x="408" y="282" width="226" height="30" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.4" />
      <text x="521" y="301" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        dado novo estável
      </text>

      {/* Cotas inferiores */}
      <line x1="198" y1="330" x2="406" y2="330" stroke={SIG_D} strokeWidth="1.5" />
      <ArrowHead x={196} y={330} dir="left" color={SIG_D} size={3.6} />
      <ArrowHead x={408} y={330} dir="right" color={SIG_D} size={3.6} />
      <text x="302" y="346" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_D}>
        {renderSvgText("t_pd")}
      </text>

      <text x="488" y="338" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("t_setup")}
      </text>

      {/* Seta do período T_c */}
      <line x1="142" y1="376" x2="514" y2="376" stroke={SIG_Q} strokeWidth="1.9" />
      <ArrowHead x={140} y={376} dir="left" color={SIG_Q} size={4.4} />
      <ArrowHead x={516} y={376} dir="right" color={SIG_Q} size={4.4} />
      <rect x="246" y="364" width="164" height="24" fill={PAPER} />
      <text x="328" y="380" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Orçamento T_c = 1 / f")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.9b — Restrição de hold com clock skew entre R₁ e R₂.
 */
export function HoldTimingDiagram({
  caption = "Figura 7.9b: Restrição de hold considerando atraso de propagação mínimo e clock skew entre R₁ e R₂.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 380" caption={caption}>
      <rect x="0" y="0" width="680" height="380" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={348}
        title="RESTRIÇÃO DE HOLD · CAMINHO CURTO E CLOCK SKEW"
        subtitle="t_ccq + t_cd ≥ t_hold + t_skew"
      />

      {/* Linhas verticais das bordas CLK1 (x=152) e CLK2 (x=236, skew=84px) */}
      <line x1="152" y1="74" x2="152" y2="332" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.35" />
      <line x1="236" y1="74" x2="236" y2="332" stroke={SIG_Q} strokeDasharray="3.5 3" strokeWidth="1.35" />

      {/* Janela de hold após CLK₂ */}
      <rect x="236" y="74" width="90" height="220" fill={COBALT_WASH} opacity="0.88" />
      <line x1="326" y1="74" x2="326" y2="312" stroke={COBALT_DARK} strokeDasharray="2.5 2.5" strokeWidth="1.15" />

      {/* CLK₁ (em R₁) */}
      <text x="108" y="104" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_CLK}>
        {renderSvgText("CLK_1 (R_1)")}
      </text>
      <path d="M 118 112 L 152 112 L 152 80 L 420 80 L 420 112 L 634 112" fill="none" stroke={SIG_CLK} strokeWidth="2" />

      {/* CLK₂ (em R₂, atrasado por t_skew) */}
      <text x="108" y="164" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_CLK}>
        {renderSvgText("CLK_2 (R_2)")}
      </text>
      <path d="M 118 172 L 236 172 L 236 140 L 504 140 L 504 172 L 634 172" fill="none" stroke={SIG_CLK} strokeWidth="2" />

      {/* Cota t_skew entre CLK₁ e CLK₂ */}
      <line x1="156" y1="126" x2="232" y2="126" stroke={SIG_Q} strokeWidth="1.6" />
      <ArrowHead x={154} y={126} dir="left" color={SIG_Q} size={3.6} />
      <ArrowHead x={234} y={126} dir="right" color={SIG_Q} size={3.6} />
      <rect x="166" y="116" width="56" height="20" fill={PAPER} />
      <text x="194" y="130" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("t_skew")}
      </text>

      {/* Q₁ — transição ÚNICA e limpa após t_ccq */}
      <text x="108" y="220" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_1")}
      </text>
      <path d="M 118 228 L 194 228 L 210 200 L 634 200" fill="none" stroke={SIG_Q} strokeWidth="2.3" />
      <text x="180" y="244" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("t_ccq")}
      </text>

      {/* D₂ — bandas altas de 30px */}
      <text x="108" y="280" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_D}>
        {renderSvgText("D_2")}
      </text>
      <rect x="118" y="260" width="232" height="30" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.4" />
      <text x="234" y="279" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        dado antigo mantido
      </text>
      <rect x="350" y="260" width="110" height="30" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeDasharray="3.5 2.5" strokeWidth="1.1" />
      <text x="405" y="279" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
        transição
      </text>
      <rect x="460" y="260" width="174" height="30" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <text x="547" y="279" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>
        dado novo estável
      </text>

      {/* Cotas inferiores */}
      <text x="281" y="311" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("t_hold")}
      </text>
      <line x1="156" y1="334" x2="346" y2="334" stroke={SIG_D} strokeWidth="1.6" />
      <ArrowHead x={154} y={334} dir="left" color={SIG_D} size={3.6} />
      <ArrowHead x={348} y={334} dir="right" color={SIG_D} size={3.6} />
      <rect x="196" y="322" width="110" height="22" fill={PAPER} />
      <text x="251" y="337" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_D}>
        {renderSvgText("t_ccq + t_cd")}
      </text>

      <text x="528" y="337" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        {renderSvgText("margem: t_skew piora hold")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.4 — Comparação visual de período mínimo e frequência máxima: RCA 64-bit vs. CLA 64-bit.
 */
export function FrequencyComparisonDiagram({
  caption = "Comparação de atraso crítico e frequência máxima entre somadores de 64 bits (baseado na Tabela 6.6).",
}: DiagramProps) {
  const maxPs = 2025;
  const barX = 186;
  const barMaxW = 316;
  const rcaPdW = Math.round((1935 / maxPs) * barMaxW);
  const rcaOhW = Math.round((90 / maxPs) * barMaxW);
  const claPdW = Math.round((120 / maxPs) * barMaxW);
  const claOhW = Math.round((90 / maxPs) * barMaxW);

  return (
    <DiagramFigure viewBox="0 0 680 296" caption={caption}>
      <rect x="0" y="0" width="680" height="296" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={264}
        title="RCA 64 BITS VS. CLA 64 BITS · PERÍODO MÍNIMO E FREQUÊNCIA MÁXIMA"
        subtitle="Δ = 15 ps · t_pcq + t_setup = 90 ps"
      />

      {/* Linha RCA 64-bit */}
      <text x="38" y="96" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
        RCA 64 bits
      </text>
      <text x="38" y="114" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
        129Δ × 15 + 90 ps
      </text>
      <rect x={barX} y="78" width={rcaPdW} height="42" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.5" />
      <text x={barX + rcaPdW / 2} y="103" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        {renderSvgText("t_pd = 1935 ps (129Δ)")}
      </text>
      <rect x={barX + rcaPdW} y="78" width={rcaOhW} height="42" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.5" />
      <text x={barX + rcaPdW + rcaOhW + 14} y="96" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={INK}>
        494 MHz
      </text>
      <text x={barX + rcaPdW + rcaOhW + 14} y="114" fontFamily={MONO} fontSize="10" fill={MUTED}>
        2025 ps
      </text>

      {/* Linha CLA 64-bit */}
      <text x="38" y="176" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        CLA 64 bits
      </text>
      <text x="38" y="194" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
        8Δ × 15 + 90 ps
      </text>
      <rect x={barX} y="158" width={claPdW} height="42" fill={COBALT} stroke={COBALT_DARK} strokeWidth="1.5" />
      <rect x={barX + claPdW} y="158" width={claOhW} height="42" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.5" />
      <text x={barX + claPdW + claOhW + 14} y="176" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        4,76 GHz  (9,6×)
      </text>
      <text x={barX + claPdW + claOhW + 14} y="194" fontFamily={MONO} fontSize="10" fill={SIG_Q}>
        210 ps (120 + 90 ps)
      </text>

      {/* Legenda e referência */}
      <rect x="38" y="232" width="16" height="14" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
      <text x="62" y="243" fontFamily={MONO} fontSize="10" fill={INK}>
        {renderSvgText("t_pd combinacional (Tabela 6.6)")}
      </text>
      <rect x="300" y="232" width="16" height="14" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.2" />
      <text x="324" y="243" fontFamily={MONO} fontSize="10" fill={SIG_Q}>
        {renderSvgText("overhead: t_pcq + t_setup = 90 ps")}
      </text>
      <text x="642" y="243" textAnchor="end" fontFamily={MONO} fontSize="10" fontWeight="700" fill={MUTED}>
        {renderSvgText("f_max = 1 / T_c")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.10 — Metaestabilidade (equilíbrio instável) e sincronizador de dois flip-flops (empilhados em largura total).
 */
export function MetastabilitySynchronizerDiagram({
  caption = "Figura 7.10: Estado metaestável em VDD/2 e sincronizador de dois flip-flops em série.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 470" caption={caption}>
      <rect x="0" y="0" width="680" height="470" fill={PAPER} />

      {/* Painel superior: Comportamento metaestável */}
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={218}
        title="METAESTABILIDADE EM VDD / 2"
        subtitle="resolução indefinida"
      />
      <line x1="106" y1="84" x2="612" y2="84" stroke={RULE} strokeDasharray="3.5 3.5" strokeWidth="1.1" />
      <line x1="106" y1="126" x2="612" y2="126" stroke={SIG_CLK_EDGE} strokeDasharray="3 2.5" strokeWidth="1.2" />
      <line x1="106" y1="168" x2="612" y2="168" stroke={RULE_STRONG} strokeWidth="1.2" />

      <text x="94" y="89" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        VDD
      </text>
      <text x="94" y="131" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        VDD/2
      </text>
      <text x="94" y="173" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={MUTED}>
        GND
      </text>

      <path d="M 118 168 L 210 168 L 222 126 L 414 126" fill="none" stroke={SIG_Q} strokeWidth="2.4" />
      <path d="M 414 126 C 454 126 468 84 510 84 L 604 84" fill="none" stroke={SIG_Q} strokeWidth="2.2" />
      <path d="M 414 126 C 454 126 468 168 510 168 L 604 168" fill="none" stroke={SIG_NQ} strokeDasharray="5 3.5" strokeWidth="2" />
      <text x="318" y="112" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        estado metaestável
      </text>
      <text x="556" y="76" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        resolve em 1
      </text>
      <text x="556" y="185" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={MUTED}>
        resolve em 0
      </text>

      <rect x="64" y="192" width="552" height="28" fill={PAPER_SUBTLE} stroke={RULE} strokeWidth="0.95" />
      <text x="340" y="210" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fontStyle="italic" fill={INK}>
        {renderSvgText("Quanto maior a janela de espera T_res, menor exponencialmente a chance de permanecer em VDD/2")}
      </text>

      {/* Painel inferior: Sincronizador de dois estágios */}
      <DiagramFrame
        x={16}
        y={250}
        width={648}
        height={204}
        title="SINCRONIZADOR DE 2 FLIP-FLOPS"
        subtitle="T_res = T_c − t_setup − t_pcq"
      />

      <text x="108" y="330" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        Assínc.
      </text>
      <line x1="118" y1="326" x2="174" y2="326" stroke={SIG_D} strokeWidth="1.9" />

      <rect x="174" y="294" width="96" height="78" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.7" />
      <text x="222" y="330" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={INK}>
        FF₁
      </text>
      <polygon points="174,348 186,356 174,364" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      <line x1="270" y1="326" x2="430" y2="326" stroke={SIG_Q} strokeWidth="2" strokeDasharray="5 3" />
      <text x="350" y="314" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("T_res = T_c − t_setup − t_pcq")}
      </text>

      <rect x="430" y="294" width="96" height="78" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.8" />
      <text x="478" y="330" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        FF₂
      </text>
      <polygon points="430,348 442,356 430,364" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      <line x1="526" y1="326" x2="578" y2="326" stroke={SIG_Q} strokeWidth="2.1" />
      <ArrowHead x={582} y={326} dir="right" color={SIG_Q} size={4.4} />
      <text x="592" y="331" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill={SIG_Q}>
        Sync
      </text>

      {/* Linha compartilhada de CLK */}
      <text x="108" y="408" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 118 404 L 478 404 L 478 372" fill="none" stroke={SIG_CLK} strokeWidth="1.85" />
      <path d="M 222 404 L 222 372" fill="none" stroke={SIG_CLK} strokeWidth="1.85" />
      <Junction x={222} y={404} color={SIG_CLK} r={3.4} />

      <text x="340" y="438" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fontStyle="italic" fill={MUTED}>
        FF₂ amostra a saída estabilizada de FF₁ apenas na próxima borda ↑ de CLK
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.11 — Arquiteturas Moore vs. Mealy de Máquinas de Estados Finitos (empilhadas em largura total).
 */
export function FsmArchitectureDiagram({
  caption = "Figura 7.11: Comparação entre as arquiteturas Moore e Mealy de máquinas de estados finitos.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 476" caption={caption}>
      <rect x="0" y="0" width="680" height="476" fill={PAPER} />

      {/* Painel superior: Moore */}
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={222}
        title="MÁQUINA DE MOORE"
        subtitle="Y = g(S)"
      />
      <text x="72" y="108" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        X
      </text>
      <line x1="82" y1="104" x2="124" y2="104" stroke={SIG_D} strokeWidth="1.9" />

      <rect x="124" y="72" width="128" height="72" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.6" />
      <text x="188" y="104" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={INK}>
        Lógica
      </text>
      <text x="188" y="122" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={MUTED}>
        Próximo Estado
      </text>

      <line x1="252" y1="108" x2="294" y2="108" stroke={SIG_Q} strokeWidth="1.9" />
      <rect x="294" y="72" width="102" height="72" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="345" y="112" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill={SIG_Q}>
        REG S
      </text>
      <polygon points="294,124 306,131 294,138" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.4" />

      <line x1="396" y1="108" x2="438" y2="108" stroke={SIG_Q} strokeWidth="1.9" />
      <Junction x={417} y={108} active r={3.4} />
      <path d="M 417 108 L 417 184 L 188 184 L 188 144" fill="none" stroke={MUTED} strokeWidth="1.75" />
      <text x="302" y="200" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={MUTED}>
        estado atual S
      </text>

      <rect x="438" y="72" width="122" height="72" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.6" />
      <text x="499" y="104" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={INK}>
        Lógica
      </text>
      <text x="499" y="122" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={MUTED}>
        de Saída
      </text>
      <line x1="560" y1="108" x2="604" y2="108" stroke={SIG_Q} strokeWidth="2" />
      <ArrowHead x={608} y={108} dir="right" color={SIG_Q} size={4.2} />
      <text x="618" y="113" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        Y
      </text>
      <text x="340" y="224" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fontStyle="italic" fill={MUTED}>
        A saída depende apenas do estado S (atualiza após a borda de clock)
      </text>

      {/* Painel inferior: Mealy */}
      <DiagramFrame
        x={16}
        y={254}
        width={648}
        height={206}
        title="MÁQUINA DE MEALY"
        subtitle="Y = g(S, X)"
      />
      <text x="72" y="340" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        X
      </text>
      <line x1="82" y1="336" x2="124" y2="336" stroke={SIG_D} strokeWidth="1.9" />
      <Junction x={98} y={336} color={SIG_D} r={3.4} />
      <path d="M 98 336 L 98 424 L 499 424 L 499 376" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.9" strokeDasharray="5 3.5" />
      <text x="298" y="416" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={SIG_Q}>
        caminho direto de X para a lógica de saída
      </text>

      <rect x="124" y="304" width="128" height="72" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.6" />
      <text x="188" y="336" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={INK}>
        Lógica
      </text>
      <text x="188" y="354" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={MUTED}>
        Próximo Estado
      </text>

      <line x1="252" y1="340" x2="294" y2="340" stroke={SIG_Q} strokeWidth="1.9" />
      <rect x="294" y="304" width="102" height="72" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="345" y="344" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill={SIG_Q}>
        REG S
      </text>
      <polygon points="294,356 306,363 294,370" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.4" />

      <line x1="396" y1="340" x2="438" y2="340" stroke={SIG_Q} strokeWidth="1.9" />
      <Junction x={417} y={340} active r={3.4} />
      <path d="M 417 340 L 417 398 L 188 398 L 188 376" fill="none" stroke={MUTED} strokeWidth="1.65" />

      <rect x="438" y="304" width="122" height="72" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="499" y="336" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_Q}>
        Lógica
      </text>
      <text x="499" y="354" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={SIG_Q}>
        de Saída
      </text>
      <line x1="560" y1="340" x2="604" y2="340" stroke={SIG_Q} strokeWidth="2" />
      <ArrowHead x={608} y={340} dir="right" color={SIG_Q} size={4.2} />
      <text x="618" y="345" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        Y
      </text>
      <text x="340" y="448" textAnchor="middle" fontFamily={SERIF} fontSize="11.5" fontStyle="italic" fill={SIG_Q}>
        A entrada X pode alterar Y antes mesmo da próxima borda de clock
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.12a — Grafo de estados do detector Moore "101" sem sobreposição.
 */
export function FsmStateGraphDiagram({
  caption = "Figura 7.12a: Grafo de estados do detector Moore da sequência 101 sem sobreposição.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 370" caption={caption}>
      <rect x="0" y="0" width="680" height="370" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={338}
        title="GRAFO DE ESTADOS · DETECTOR MOORE '101'"
        subtitle="sem sobreposição"
      />

      {/* Nós S0(00), S1(01), S2(10), S3(11) com r=40 */}
      {[
        { cx: 184, cy: 142, name: "S₀ (00)", y: "Y = 0", active: false },
        { cx: 496, cy: 142, name: "S₁ (01)", y: "Y = 0", active: false },
        { cx: 496, cy: 286, name: "S₂ (10)", y: "Y = 0", active: false },
        { cx: 184, cy: 286, name: "S₃ (11)", y: "Y = 1", active: true },
      ].map((st) => (
        <g key={st.name}>
          <circle
            cx={st.cx}
            cy={st.cy}
            r="40"
            fill={st.active ? COBALT_WASH : PAPER_SUBTLE}
            stroke={st.active ? COBALT_DARK : INK}
            strokeWidth={st.active ? "2.1" : "1.65"}
          />
          <text
            x={st.cx}
            y={st.cy - 4}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="11.5"
            fontWeight="700"
            fill={st.active ? SIG_Q : INK}
          >
            {st.name}
          </text>
          <text
            x={st.cx}
            y={st.cy + 15}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.8"
            fontWeight="700"
            fill={st.active ? SIG_Q : MUTED}
          >
            {st.y}
          </text>
        </g>
      ))}

      {/* S0 -> S1 (X=1) */}
      <line x1="224" y1="142" x2="452" y2="142" stroke={SIG_Q} strokeWidth="1.9" />
      <ArrowHead x={454} y={142} dir="right" color={SIG_Q} size={4.4} />
      <text x="340" y="130" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        X = 1
      </text>

      {/* S1 -> S2 (X=0) */}
      <line x1="496" y1="182" x2="496" y2="242" stroke={SIG_Q} strokeWidth="1.9" />
      <ArrowHead x={496} y={244} dir="down" color={SIG_Q} size={4.4} />
      <text x="514" y="218" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        X = 0
      </text>

      {/* S2 -> S3 (X=1) */}
      <line x1="456" y1="286" x2="228" y2="286" stroke={SIG_Q} strokeWidth="1.95" />
      <ArrowHead x={226} y={286} dir="left" color={SIG_Q} size={4.4} />
      <text x="340" y="308" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        X = 1
      </text>

      {/* S3 -> S0 (X=0) */}
      <line x1="184" y1="246" x2="184" y2="186" stroke={SIG_D} strokeWidth="1.8" />
      <ArrowHead x={184} y={184} dir="up" color={SIG_D} size={4.2} />
      <text x="166" y="218" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_D}>
        X = 0
      </text>

      {/* S2 -> S0 (X=0) — arco superior */}
      <path d="M 462 264 Q 340 190 222 162" fill="none" stroke={SIG_D} strokeWidth="1.65" />
      <ArrowHead x={220} y={162} dir="left" color={SIG_D} size={3.8} />
      <rect x="316" y="182" width="48" height="20" fill={PAPER} />
      <text x="340" y="196" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_D}>
        X = 0
      </text>

      {/* S3 -> S1 (X=1) — arco inferior */}
      <path d="M 218 268 Q 340 242 460 166" fill="none" stroke={SIG_NQ} strokeDasharray="5 3.2" strokeWidth="1.65" />
      <ArrowHead x={462} y={165} dir="right" color={SIG_NQ} size={3.8} />
      <rect x="316" y="220" width="48" height="20" fill={PAPER} />
      <text x="340" y="234" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_NQ}>
        X = 1
      </text>

      {/* Auto-laço S0 -> S0 (X=0) */}
      <path d="M 148 124 C 92 78 158 58 180 100" fill="none" stroke={SIG_NQ} strokeWidth="1.7" />
      <ArrowHead x={180} y={102} dir="down" color={SIG_NQ} size={3.8} />
      <text x="112" y="84" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_NQ}>
        X = 0
      </text>

      {/* Auto-laço S1 -> S1 (X=1) */}
      <path d="M 532 124 C 588 78 522 58 500 100" fill="none" stroke={SIG_NQ} strokeWidth="1.7" />
      <ArrowHead x={500} y={102} dir="down" color={SIG_NQ} size={3.8} />
      <text x="568" y="84" textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_NQ}>
        X = 1
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.12b — Circuito sintetizado do detector Moore "101" com 2 D flip-flops e CLK explícito.
 */
export function FsmCircuitDiagram({
  caption = "Figura 7.12b: Síntese do detector Moore 101 com lógica combinacional e dois D flip-flops síncronos.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 370" caption={caption}>
      <rect x="0" y="0" width="680" height="370" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={338}
        title="CIRCUITO COMBINACIONAL + 2 D FLIP-FLOPS"
        subtitle="Y = Q₁ · Q₀"
      />

      {/* Entrada X */}
      <text x="72" y="122" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_D}>
        X
      </text>
      <line x1="82" y1="118" x2="146" y2="118" stroke={SIG_D} strokeWidth="1.9" />
      <Junction x={112} y={118} color={SIG_D} r={3.4} />

      {/* Bloco lógica D₁ ampliado */}
      <rect x="146" y="80" width="200" height="76" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.65" />
      <text x="246" y="112" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>
        {renderSvgText("D_1 = ¬Q_1·Q_0·¬X")}
      </text>
      <text x="246" y="134" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("+ Q_1·¬Q_0·X")}
      </text>

      {/* D₁ -> FF Q₁ */}
      <line x1="346" y1="114" x2="404" y2="114" stroke={SIG_D} strokeWidth="1.9" />
      <rect x="404" y="80" width="92" height="68" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.75" />
      <text x="450" y="114" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("FF Q_1")}
      </text>
      <polygon points="404,126 416,133 404,140" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      {/* D₀ = X -> FF Q₀ */}
      <path d="M 112 118 L 112 204 L 404 204" fill="none" stroke={SIG_D} strokeWidth="1.9" />
      <text x="246" y="192" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_D}>
        {renderSvgText("D_0 = X")}
      </text>
      <rect x="404" y="176" width="92" height="68" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.75" />
      <text x="450" y="210" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("FF Q_0")}
      </text>
      <polygon points="404,222 416,229 404,236" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      {/* CLK explícito distribuído para ambos os FFs */}
      <text x="72" y="274" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 82 270 L 376 270 L 376 133 L 404 133" fill="none" stroke={SIG_CLK} strokeWidth="1.8" />
      <Junction x={376} y={229} color={SIG_CLK} r={3.4} />
      <line x1="376" y1="229" x2="404" y2="229" stroke={SIG_CLK} strokeWidth="1.8" />

      {/* Saída Y = Q₁ · Q₀ */}
      <path d="M 496 114 L 542 114 L 542 152 L 554 152" fill="none" stroke={SIG_Q} strokeWidth="1.9" />
      <path d="M 496 210 L 542 210 L 542 172 L 554 172" fill="none" stroke={SIG_Q} strokeWidth="1.9" />
      <AndGate x={554} y={162} w={56} h={40} strokeWidth={1.8} highlight />
      <line x1="610" y1="162" x2="636" y2="162" stroke={SIG_Q} strokeWidth="2.1" />
      <ArrowHead x={638} y={162} dir="right" color={SIG_Q} size={4.2} />
      <text x="646" y="167" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        Y
      </text>

      {/* Realimentação separada de Q₁ e Q₀ para a lógica combinacional */}
      <path d="M 514 114 L 514 298 L 222 298 L 222 156" fill="none" stroke={SIG_Q} strokeWidth="1.65" />
      <Junction x={514} y={114} active r={3.2} />
      <path d="M 528 210 L 528 318 L 270 318 L 270 156" fill="none" stroke={SIG_NQ} strokeWidth="1.65" />
      <Junction x={528} y={210} color={SIG_NQ} r={3.2} />
      <text x="394" y="338" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={MUTED}>
        {renderSvgText("realimentação separada: Q_1 e Q_0")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.14a — Célula SRAM estática de 6 transistores (6T).
 */
export function SramCellDiagram({
  caption = "Figura 7.14a: Célula SRAM 6T formada por dois inversores CMOS e dois transistores de acesso.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 350" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={318}
        title="CÉLULA SRAM · 6 TRANSISTORES (6T)"
        subtitle="estática (sem refresh)"
      />

      {/* Bitlines verticais BL e ¬BL */}
      <line x1="148" y1="74" x2="148" y2="278" stroke={SIG_Q} strokeWidth="2.2" />
      <line x1="532" y1="74" x2="532" y2="278" stroke={SIG_NQ} strokeWidth="2.2" />
      <text x="148" y="298" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        BL
      </text>
      <text x="532" y="298" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_NQ}>
        ¬BL
      </text>

      {/* Wordline horizontal WL */}
      <line x1="88" y1="104" x2="592" y2="104" stroke={SIG_CLK_EDGE} strokeWidth="2.2" />
      <text x="78" y="109" textAnchor="end" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        WL
      </text>

      {/* Transistor de acesso M5 (esquerda) */}
      <line x1="148" y1="184" x2="256" y2="184" stroke={SIG_Q} strokeWidth="1.9" />
      <rect x="178" y="167" width="48" height="34" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="202" y="188" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        M5
      </text>
      <line x1="202" y1="104" x2="202" y2="167" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <Junction x={202} y={104} active r={3.5} />

      {/* Transistor de acesso M6 (direita) */}
      <line x1="424" y1="184" x2="532" y2="184" stroke={SIG_NQ} strokeWidth="1.9" />
      <rect x="454" y="167" width="48" height="34" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.7" />
      <text x="478" y="188" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        M6
      </text>
      <line x1="478" y1="104" x2="478" y2="167" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <Junction x={478} y={104} active r={3.5} />

      {/* Núcleo biestável de 2 inversores CMOS (4T) */}
      <line x1="256" y1="150" x2="312" y2="150" stroke={SIG_Q} strokeWidth="1.95" />
      <NotGate x={312} y={150} w={56} h={36} bubbleR={4.6} strokeWidth={1.85} highlight label="2T" />
      <path d="M 368 150 L 424 150 L 424 218 L 368 218" fill="none" stroke={SIG_NQ} strokeWidth="1.95" />
      <g transform="rotate(180 340 218)">
        <NotGate x={312} y={218} w={56} h={36} bubbleR={4.6} strokeWidth={1.85} label="2T" />
      </g>
      <path d="M 312 218 L 256 218 L 256 150" fill="none" stroke={SIG_Q} strokeWidth="1.95" />
      <Junction x={256} y={184} active r={3.6} />
      <Junction x={424} y={184} color={SIG_NQ} r={3.6} />

      <text x="244" y="144" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        Q
      </text>
      <text x="436" y="144" textAnchor="start" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_NQ}>
        ¬Q
      </text>

      <text x="340" y="298" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={MUTED}>
        4T (inversores CMOS) + 2T (acesso) = 6 transistores / bit
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.14b — Célula DRAM dinâmica 1T1C com curva de decaimento e refresh.
 */
export function DramCellDiagram({
  caption = "Figura 7.14b: Célula DRAM 1T1C com decaimento de carga no capacitor e ciclos periódicos de refresh.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 350" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={318}
        title="CÉLULA DRAM · 1 TRANSISTOR + 1 CAPACITOR (1T1C)"
        subtitle="dinâmica (exige refresh)"
      />

      {/* Bitline BL */}
      <line x1="92" y1="76" x2="92" y2="278" stroke={SIG_Q} strokeWidth="2.2" />
      <text x="92" y="298" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={SIG_Q}>
        BL
      </text>

      {/* Wordline WL */}
      <line x1="56" y1="112" x2="262" y2="112" stroke={SIG_CLK_EDGE} strokeWidth="2.2" />
      <text x="48" y="117" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        WL
      </text>

      {/* Transistor de acesso M1 */}
      <line x1="92" y1="176" x2="216" y2="176" stroke={SIG_Q} strokeWidth="2" />
      <rect x="130" y="159" width="48" height="34" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.7" />
      <text x="154" y="180" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        M₁
      </text>
      <line x1="154" y1="112" x2="154" y2="159" stroke={SIG_CLK_EDGE} strokeWidth="1.7" />
      <Junction x={154} y={112} active r={3.5} />

      {/* Capacitor ligado ao nó de armazenamento e GND */}
      <line x1="216" y1="176" x2="216" y2="212" stroke={SIG_Q} strokeWidth="2" />
      <line x1="186" y1="212" x2="246" y2="212" stroke={SIG_Q} strokeWidth="3" />
      <line x1="186" y1="224" x2="246" y2="224" stroke={INK} strokeWidth="3" />
      <line x1="216" y1="224" x2="216" y2="258" stroke={INK} strokeWidth="1.9" />
      <line x1="196" y1="258" x2="236" y2="258" stroke={INK} strokeWidth="2" />
      <text x="216" y="276" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={MUTED}>
        GND
      </text>
      <text x="256" y="220" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        C (bit)
      </text>

      {/* Curva de decaimento / refresh à direita */}
      <rect x="314" y="76" width="330" height="218" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.1" />
      <text x="334" y="106" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={INK}>
        Decaimento da carga (~64 ms):
      </text>
      <line x1="334" y1="234" x2="626" y2="234" stroke={RULE_STRONG} strokeDasharray="4 3" strokeWidth="1.1" />
      <text x="624" y="252" textAnchor="end" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
        limiar mínimo de leitura
      </text>
      <path
        d="M 334 146 Q 382 154 426 226 L 426 146 Q 474 154 518 226 L 518 146 Q 566 154 610 226"
        fill="none"
        stroke={SIG_Q}
        strokeWidth="2.3"
      />
      <text x="426" y="136" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={SIG_Q}>
        refresh
      </text>
      <text x="518" y="136" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={SIG_Q}>
        refresh
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.15 — Organização matricial 2D de RAM com CS/WE como entradas, Dados[7:0] bidirecional e 8 planos.
 */
export function RamMatrixOrganizationDiagram({
  caption = "Figura 7.15: Organização matricial 2D de uma RAM de 1 MiB com oito planos paralelos de bits por coluna.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 410" caption={caption}>
      <rect x="0" y="0" width="680" height="410" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={378}
        title="ORGANIZAÇÃO MATRICIAL 2D DA RAM · 1 MiB"
        subtitle="1024 × 1024 × 8 bits (8 planos)"
      />

      {/* Barramento de endereço */}
      <text x="64" y="106" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_D}>
        Addr[19:0]
      </text>
      <line x1="28" y1="118" x2="104" y2="118" stroke={SIG_D} strokeWidth="2.1" />
      <Junction x={86} y={118} color={SIG_D} r={3.4} />

      {/* Decodificador de Linha ampliado */}
      <rect x="104" y="76" width="112" height="148" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.65" />
      <text x="160" y="134" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_Q}>
        Decodificador
      </text>
      <text x="160" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={SIG_Q}>
        de Linha
      </text>
      <text x="160" y="172" textAnchor="middle" fontFamily={MONO} fontSize="9.6" fill={MUTED}>
        Addr[19:10]
      </text>

      {/* Matriz de células */}
      <rect x="248" y="76" width="322" height="148" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((col) => {
        const bx = 276 + col * 52;
        return <line key={`bl-${col}`} x1={bx} y1="76" x2={bx} y2="262" stroke={INK} strokeWidth="1.25" />;
      })}
      {[0, 1, 2, 3].map((row) => {
        const wy = 98 + row * 34;
        const isSel = row === 1;
        return (
          <g key={row}>
            <line
              x1="216"
              y1={wy}
              x2="570"
              y2={wy}
              stroke={isSel ? COBALT_DARK : RULE_STRONG}
              strokeWidth={isSel ? "2.2" : "1.15"}
            />
            {[0, 1, 2, 3, 4, 5].map((col) => (
              <rect
                key={col}
                x={267 + col * 52}
                y={wy - 9}
                width="18"
                height="18"
                fill={isSel ? COBALT_WASH : PAPER}
                stroke={isSel ? COBALT_DARK : RULE}
                strokeWidth="1.1"
              />
            ))}
          </g>
        );
      })}
      <rect x="262" y="232" width="294" height="22" fill={PAPER} />
      <text x="409" y="247" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={MUTED}>
        8 bits/coluna (8 planos) · 1024 × 1024 = 1 MiB
      </text>

      {/* Parte baixa do endereço -> MUX de Coluna */}
      <path d="M 86 118 L 86 286 L 248 286" fill="none" stroke={SIG_D} strokeWidth="1.8" />
      <text x="167" y="276" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={MUTED}>
        Addr[9:0] (coluna)
      </text>

      {/* Sense Amplifiers + MUX de Coluna */}
      <rect x="248" y="262" width="322" height="48" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.65" />
      <text x="409" y="290" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        Sense Amplifiers + MUX de Coluna
      </text>

      {/* Sinais CS e WE como ENTRADAS (setas apontando PARA DENTRO do bloco) */}
      <line x1="612" y1="274" x2="574" y2="274" stroke={INK} strokeWidth="1.8" />
      <ArrowHead x={572} y={274} dir="left" color={INK} size={4.2} />
      <text x="618" y="279" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        CS
      </text>

      <line x1="612" y1="298" x2="574" y2="298" stroke={SIG_Q} strokeWidth="1.8" />
      <ArrowHead x={572} y={298} dir="left" color={SIG_Q} size={4.2} />
      <text x="618" y="303" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={SIG_Q}>
        WE
      </text>

      {/* Barramento Dados[7:0] BIDIRECIONAL */}
      <line x1="409" y1="316" x2="409" y2="366" stroke={SIG_Q} strokeWidth="2.4" />
      <ArrowHead x={409} y={313} dir="up" color={SIG_Q} size={4.4} />
      <ArrowHead x={409} y={369} dir="down" color={SIG_Q} size={4.4} />
      <text x="424" y="346" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={SIG_Q}>
        Dados[7:0] (bidirecional)
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.17a — Matriz Mask ROM NOR 4×4 com resistores pull-up e inversores de saída explícitos.
 */
export function MaskRomDiagram({
  caption = "Figura 7.17a: Matriz Mask ROM NOR 4×4 com resistores pull-up nas bitlines e inversores de saída.",
}: DiagramProps) {
  const romData = [
    [1, 0, 1, 0], // 00 -> 1010 (0xA)
    [0, 1, 1, 0], // 01 -> 0110 (0x6)
    [1, 1, 0, 1], // 10 -> 1101 (0xD)
    [0, 0, 1, 1], // 11 -> 0011 (0x3)
  ];

  return (
    <DiagramFigure viewBox="0 0 680 416" caption={caption}>
      <rect x="0" y="0" width="680" height="416" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={384}
        title="MASK ROM NOR 4 × 4 · PULL-UP E INVERSORES DE SAÍDA"
        subtitle="gravada na litografia"
      />

      {/* Entradas de endereço A₁, A₀ no DEC 2→4 */}
      <text x="92" y="164" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        {renderSvgText("A_1")}
      </text>
      <line x1="100" y1="160" x2="132" y2="160" stroke={SIG_D} strokeWidth="1.8" />
      <text x="92" y="218" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        {renderSvgText("A_0")}
      </text>
      <line x1="100" y1="214" x2="132" y2="214" stroke={SIG_D} strokeWidth="1.8" />

      <rect x="132" y="108" width="84" height="162" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.65" />
      <text x="174" y="182" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={INK}>
        DEC
      </text>
      <text x="174" y="202" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fill={MUTED}>
        2 → 4
      </text>

      {/* Linha VDD para resistores pull-up */}
      <line x1="274" y1="68" x2="564" y2="68" stroke={SIG_Q} strokeWidth="1.7" />
      <text x="574" y="72" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_Q}>
        VDD
      </text>

      {/* Colunas com resistor pull-up, bitline e inversor de saída */}
      {[3, 2, 1, 0].map((b, cIdx) => {
        const cx = 310 + cIdx * 76;
        const activeRowBit = romData[2][cIdx];
        return (
          <g key={b}>
            {/* Resistor pull-up */}
            <line x1={cx} y1="68" x2={cx} y2="78" stroke={SIG_Q} strokeWidth="1.6" />
            <rect x={cx - 8} y="78" width="16" height="28" fill={PAPER} stroke={INK} strokeWidth="1.5" />
            <line x1={cx} y1="106" x2={cx} y2="274" stroke={activeRowBit === 1 ? INK : SIG_Q} strokeWidth="1.75" />

            {/* Inversor de saída (rotacionado 90° para baixo) */}
            <g transform={`translate(${cx}, 274) rotate(90)`}>
              <NotGate x={0} y={0} w={32} h={22} bubbleR={3.8} strokeWidth={1.6} highlight={activeRowBit === 1} />
            </g>
            <line x1={cx} y1="306" x2={cx} y2="324" stroke={activeRowBit === 1 ? SIG_Q : MUTED} strokeWidth="1.8" />
            <text x={cx} y="344" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={activeRowBit === 1 ? SIG_Q : INK}>
              {renderSvgText(`D_${b}=${activeRowBit}`)}
            </text>
          </g>
        );
      })}

      {/* Wordlines e transistores NOR */}
      {romData.map((row, rIdx) => {
        const wy = 132 + rIdx * 38;
        const addrBits = rIdx.toString(2).padStart(2, "0");
        const isSel = rIdx === 2;
        return (
          <g key={rIdx}>
            <text
              x="246"
              y={wy - 6}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="10"
              fontWeight={isSel ? "700" : "500"}
              fill={isSel ? SIG_Q : MUTED}
            >
              {addrBits}
            </text>
            <line
              x1="216"
              y1={wy}
              x2="572"
              y2={wy}
              stroke={isSel ? SIG_Q : INK}
              strokeWidth={isSel ? "2.3" : "1.3"}
            />
            {row.map((bit, cIdx) => {
              const cx = 310 + cIdx * 76;
              return bit === 1 ? (
                <circle
                  key={cIdx}
                  cx={cx}
                  cy={wy}
                  r="6.5"
                  fill={isSel ? COBALT : INK}
                  stroke={PAPER}
                  strokeWidth="1.5"
                />
              ) : null;
            })}
          </g>
        );
      })}

      <text x="340" y="382" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="600" fill={MUTED}>
        transistor conectado puxa bitline a 0 → inversor emite 1  ·  ausente → 0
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.17b — Corte transversal de uma célula Flash/EEPROM de porta flutuante.
 */
export function FloatingGateDiagram({
  caption = "Figura 7.17b: Corte transversal de um transistor MOSFET de porta flutuante para memória não volátil.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 370" caption={caption}>
      <rect x="0" y="0" width="680" height="370" fill={PAPER} />
      <DiagramFrame
        x={16}
        y={16}
        width={648}
        height={338}
        title="FLASH / EEPROM · PORTA FLUTUANTE"
        subtitle="não volátil"
      />

      {/* Substrato Tipo P */}
      <rect x="130" y="210" width="420" height="96" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.7" />
      <text x="340" y="286" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={MUTED}>
        Substrato Tipo P
      </text>

      {/* Ilhas Source e Drain */}
      <rect x="150" y="210" width="96" height="42" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.6" />
      <text x="198" y="236" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        Source
      </text>
      <rect x="434" y="210" width="96" height="42" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.6" />
      <text x="482" y="236" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        Drain
      </text>

      {/* Pilha vertical ampliada */}
      <rect x="256" y="182" width="168" height="28" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1.2" />
      <text x="340" y="200" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        óxido fino (túnel)
      </text>

      <rect x="256" y="144" width="168" height="38" fill={COBALT_WASH} stroke={COBALT_DARK} strokeWidth="1.8" />
      <text x="340" y="168" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        Floating Gate (e⁻)
      </text>

      <rect x="256" y="116" width="168" height="28" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1.2" />
      <text x="340" y="134" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={MUTED}>
        óxido isolante
      </text>

      <rect x="256" y="80" width="168" height="36" fill={INK} stroke={INK} strokeWidth="1.6" />
      <text x="340" y="103" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={PAPER}>
        Control Gate (WL)
      </text>

      <text x="340" y="334" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={MUTED}>
        {renderSvgText("Elétrons aprisionados deslocam V_th com retenção sem alimentação")}
      </text>
    </DiagramFigure>
  );
}
