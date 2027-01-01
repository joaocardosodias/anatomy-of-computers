import { useState } from "react";
import { renderSvgText } from "../RichText";
import {
  ArrowHead,
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  DiagramFigure,
  DiagramProps,
  INK,
  INK_SECONDARY,
  MONO,
  MUTED,
  OpenHeader,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
  SERIF,
} from "./diagramTheme";
import {
  AndGate,
  Junction,
  NorGate,
  NotGate,
} from "./LogicGates";

/** Cores semânticas unificadas para sinais digitais do Capítulo 7. */
const SIG_CLK = INK;
const SIG_CLK_EDGE = COBALT;
const SIG_D = INK_SECONDARY;
const SIG_Q = COBALT_DARK;
const SIG_NQ = MUTED;

/** Pino clicável discreto integrado diretamente ao esquema SVG. */
function ClickablePin({
  x,
  y,
  label,
  active,
  ariaLabel,
  onClick,
  r = 10,
}: {
  x: number;
  y: number;
  label: string | number;
  active: boolean;
  ariaLabel: string;
  onClick: () => void;
  r?: number;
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
        r={r + 3.2}
        fill="none"
        stroke={active ? COBALT : RULE_STRONG}
        strokeDasharray="2.5 2"
        strokeWidth={1}
        opacity={0.75}
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : INK}
        strokeWidth={1.6}
      />
      <text
        x={x}
        y={y + 3.8}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="10.2"
        fontWeight="700"
        fill={active ? PAPER : INK}
        style={{ pointerEvents: "none" }}
      >
        {label}
      </text>
    </g>
  );
}

/** Indicador discreto de bit de saída no esquema SVG. */
function OutputPin({
  x,
  y,
  value,
  r = 9,
}: {
  x: number;
  y: number;
  value: 0 | 1;
  r?: number;
}) {
  const active = value === 1;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : RULE_STRONG}
        strokeWidth={1.5}
      />
      <text
        x={x}
        y={y + 3.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9.8"
        fontWeight="700"
        fill={active ? PAPER : INK}
      >
        {value}
      </text>
    </g>
  );
}

/**
 * 7.1a — Realimentação em laço par (elemento biestável estável).
 */
export function BistableLoopDiagram({
  caption = "Figura 7.1a: Dois inversores em anel mantêm um bit estável enquanto houver alimentação.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 320" caption={caption}>
      <rect x="0" y="0" width="680" height="320" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Laço par: elemento biestável (2 inversores)"
      />

      {/* Fio superior: Q=1 -> NOT1 -> ¬Q=0 */}
      <text x="148" y="114" textAnchor="end" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_Q}>
        Q = 1
      </text>
      <line x1="160" y1="109" x2="298" y2="109" stroke={SIG_Q} strokeWidth="2.1" />
      <NotGate x={304} y={109} w={60} h={42} bubbleR={5.2} strokeWidth={1.9} highlight />

      <path
        d="M 364 109 L 486 109 L 486 202 L 372 202"
        fill="none"
        stroke={SIG_NQ}
        strokeWidth="2"
      />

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
    <DiagramFigure viewBox="0 0 680 200" caption={caption}>
      <rect x="0" y="0" width="680" height="200" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Laço ímpar: anel oscilador (3 inversores)"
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

    </DiagramFigure>
  );
}


/**
 * 7.1c — Forma de onda periódica da saída do anel oscilador.
 */
export function RingOscillatorWaveformDiagram({
  caption = "Figura 7.1c: Forma de onda da saída do ring oscillator: cada passagem pelo anel inverte o nível; o período completo é T = 6 · t_NOT.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 170" caption={caption}>
      <rect x="0" y="0" width="680" height="170" fill={PAPER} />

      <rect x="48" y="18" width="584" height="122" fill={PAPER_SUBTLE} />
      <text x="68" y="42" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={INK}>
        {renderSvgText("Y(t) · período T = 6 · t_NOT")}
      </text>

      <path
        d="M 68 106 L 122 106 L 122 56 L 204 56 L 204 106 L 286 106 L 286 56 L 368 56 L 368 106 L 450 106 L 450 56 L 532 56 L 532 106 L 608 106"
        fill="none"
        stroke={SIG_Q}
        strokeWidth="2.3"
      />
      <line x1="122" y1="56" x2="122" y2="130" stroke={RULE_STRONG} strokeDasharray="3 2.5" strokeWidth="1.1" />
      <line x1="286" y1="56" x2="286" y2="130" stroke={RULE_STRONG} strokeDasharray="3 2.5" strokeWidth="1.1" />
      <line x1="126" y1="124" x2="282" y2="124" stroke={SIG_Q} strokeWidth="1.6" />
      <ArrowHead x={124} y={124} dir="left" color={SIG_Q} size={3.6} />
      <ArrowHead x={284} y={124} dir="right" color={SIG_Q} size={3.6} />
      <rect x="160" y="114" width="88" height="19" fill={PAPER_SUBTLE} />
      <text x="204" y="127" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={SIG_Q}>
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
    <DiagramFigure viewBox="0 0 680 380" caption={caption}>
      <rect x="0" y="0" width="680" height="380" fill={PAPER} />

      <OpenHeader
        y={32}
        title="Sinal de clock: período T, nível alto e bordas de transição"
      />

      {/* Linhas guia VDD e GND */}
      <line x1="120" y1="124" x2="644" y2="124" stroke={RULE} strokeDasharray="4 4" strokeWidth="1.2" />
      <line x1="120" y1="252" x2="644" y2="252" stroke={RULE} strokeDasharray="4 4" strokeWidth="1.2" />
      <text x="106" y="130" textAnchor="end" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_Q}>
        1 (VDD)
      </text>
      <text x="106" y="258" textAnchor="end" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={MUTED}>
        0 (GND)
      </text>

      {/* Onda quadrada: ciclo T = 176px (88px alto, 88px baixo), amplitude 128px */}
      <path
        d="M 120 252 L 160 252 L 160 124 L 248 124 L 248 252 L 336 252 L 336 124 L 424 124 L 424 252 L 512 252 L 512 124 L 600 124 L 600 252 L 644 252"
        fill="none"
        stroke={SIG_CLK}
        strokeWidth="3"
      />

      {/* Destaques das bordas no ciclo 1 */}
      <line x1="160" y1="252" x2="160" y2="124" stroke={SIG_CLK_EDGE} strokeWidth="4" />
      <ArrowHead x={160} y={180} dir="up" color={SIG_CLK_EDGE} size={6} />
      <text x="160" y="96" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_Q}>
        borda de subida ↑
      </text>

      <line x1="248" y1="124" x2="248" y2="252" stroke={MUTED} strokeWidth="3.4" />
      <ArrowHead x={248} y={196} dir="down" color={MUTED} size={5.8} />
      <text x="248" y="284" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={MUTED}>
        borda de descida ↓
      </text>

      {/* Marcação de tempo alto (duty cycle) no ciclo 2 */}
      <line x1="340" y1="98" x2="420" y2="98" stroke={SIG_CLK} strokeWidth="2" />
      <ArrowHead x={338} y={98} dir="left" color={SIG_CLK} size={4.6} />
      <ArrowHead x={422} y={98} dir="right" color={SIG_CLK} size={4.6} />
      <text x="380" y="82" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={SIG_CLK}>
        {renderSvgText("t_alto = 50% de T")}
      </text>

      {/* Marcação do período T = 176px entre duas bordas de subida */}
      <line x1="336" y1="252" x2="336" y2="348" stroke={RULE_STRONG} strokeDasharray="3.5 3" strokeWidth="1.3" />
      <line x1="512" y1="252" x2="512" y2="348" stroke={RULE_STRONG} strokeDasharray="3.5 3" strokeWidth="1.3" />
      <line x1="340" y1="332" x2="508" y2="332" stroke={SIG_Q} strokeWidth="2.2" />
      <ArrowHead x={338} y={332} dir="left" color={SIG_Q} size={5} />
      <ArrowHead x={510} y={332} dir="right" color={SIG_Q} size={5} />
      <rect x="378" y="318" width="92" height="28" fill={PAPER} />
      <text x="424" y="337" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={SIG_Q}>
        Período T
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
  const [rVal, setRVal] = useState<0 | 1>(0);
  const [sVal, setSVal] = useState<0 | 1>(0);
  const [q, setQ] = useState<0 | 1>(1);

  const toggleR = () => {
    const nextR: 0 | 1 = rVal === 1 ? 0 : 1;
    setRVal(nextR);
    if (sVal === 1 && nextR === 0) setQ(1);
    else if (sVal === 0 && nextR === 1) setQ(0);
  };

  const toggleS = () => {
    const nextS: 0 | 1 = sVal === 1 ? 0 : 1;
    setSVal(nextS);
    if (nextS === 1 && rVal === 0) setQ(1);
    else if (nextS === 0 && rVal === 1) setQ(0);
  };

  const forbidden = sVal === 1 && rVal === 1;
  const qOut: 0 | 1 = forbidden ? 0 : q;
  const nqOut: 0 | 1 = forbidden ? 0 : (q === 1 ? 0 : 1);
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 264" caption={caption}>
      <rect x="0" y="0" width="680" height="264" fill={PAPER} />
      <OpenHeader
        y={32}
        title="SR latch: portas NOR em realimentação cruzada"
        alert={forbidden ? "proibido: Q = ¬Q = 0" : undefined}
        alertColor={COBALT_DARK}
      />

      {/* Entradas R (topo) e S (base) */}
      <text x="156" y="96" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(rVal === 1)}>
        R (Reset)
      </text>
      <line x1="186" y1="92" x2="310" y2="92" stroke={wire(rVal === 1)} strokeWidth={rVal === 1 ? 2.1 : 1.65} />
      <ClickablePin
        x={176}
        y={92}
        r={9.5}
        label={rVal}
        active={rVal === 1}
        ariaLabel={`Alternar entrada R (atual ${rVal})`}
        onClick={toggleR}
      />

      <text x="156" y="216" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(sVal === 1)}>
        S (Set)
      </text>
      <line x1="186" y1="212" x2="310" y2="212" stroke={wire(sVal === 1)} strokeWidth={sVal === 1 ? 2.1 : 1.65} />
      <ClickablePin
        x={176}
        y={212}
        r={9.5}
        label={sVal}
        active={sVal === 1}
        ariaLabel={`Alternar entrada S (atual ${sVal})`}
        onClick={toggleS}
      />

      {/* Fios de realimentação cruzada amplos com halo no cruzamento */}
      <path d="M 464 102 L 464 134 L 266 172 L 266 192 L 310 192" fill="none" stroke={wire(qOut === 1)} strokeWidth={qOut === 1 ? 2 : 1.55} />
      <path
        d="M 464 202 L 464 170 L 266 132 L 266 112 L 310 112"
        fill="none"
        stroke={PAPER}
        strokeWidth="6.4"
      />
      <path d="M 464 202 L 464 170 L 266 132 L 266 112 L 310 112" fill="none" stroke={wire(nqOut === 1)} strokeWidth={nqOut === 1 ? 2 : 1.55} />

      {/* Duas portas NOR grandes (w=68, h=46, entradas em cy±10) */}
      <NorGate x={310} y={102} w={68} h={46} bubbleR={5} strokeWidth={1.7} fontSize={10} active={qOut === 1} label="NOR1" />
      <NorGate x={310} y={202} w={68} h={46} bubbleR={5} strokeWidth={1.7} fontSize={10} active={nqOut === 1} label="NOR2" />

      {/* Saídas Q (topo) e ¬Q (base) */}
      <line x1="378" y1="102" x2="520" y2="102" stroke={wire(qOut === 1)} strokeWidth={qOut === 1 ? 2.1 : 1.65} />
      <Junction x={464} y={102} color={wire(qOut === 1)} r={3.2} />
      <OutputPin x={530} y={102} value={qOut} r={9} />
      <text x="548" y="107" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(qOut === 1)}>
        Q
      </text>

      <line x1="378" y1="202" x2="520" y2="202" stroke={wire(nqOut === 1)} strokeWidth={nqOut === 1 ? 2.1 : 1.65} />
      <Junction x={464} y={202} color={wire(nqOut === 1)} r={3.2} />
      <OutputPin x={530} y={202} value={nqOut} r={9} />
      <text x="548" y="207" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(nqOut === 1)}>
        ¬Q
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.4 — D Latch habilitado por CLK e janela de transparência.
 */
export function DLatchDiagram({
  caption = "Figura 7.4a: Circuito do D latch controlado por nível de CLK.",
}: DiagramProps) {
  const [dVal, setDVal] = useState<0 | 1>(1);
  const [clk, setClk] = useState<0 | 1>(1);
  const [q, setQ] = useState<0 | 1>(1);

  const toggleD = () => {
    const nextD: 0 | 1 = dVal === 1 ? 0 : 1;
    setDVal(nextD);
    if (clk === 1) setQ(nextD);
  };

  const toggleClk = () => {
    const nextClk: 0 | 1 = clk === 1 ? 0 : 1;
    setClk(nextClk);
    if (nextClk === 1) setQ(dVal);
  };

  const nq: 0 | 1 = q === 1 ? 0 : 1;
  const andS = clk === 1 && dVal === 1;
  const andR = clk === 1 && dVal === 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 246" caption={caption}>
      <rect x="0" y="0" width="680" height="246" fill={PAPER} />

      {/* Painel superior: circuito D latch em largura total */}
      <OpenHeader
        y={32}
        title="D latch: eliminando o estado S = R = 1"
      />

      {/* Entrada D (topo) -> AND_S e NOT -> AND_R */}
      <text x="68" y="84" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(dVal === 1)}>
        D
      </text>
      <line x1="98" y1="80" x2="242" y2="80" stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 2.1 : 1.65} />
      <ClickablePin
        x={88}
        y={80}
        r={9.5}
        label={dVal}
        active={dVal === 1}
        ariaLabel={`Alternar entrada D (atual ${dVal})`}
        onClick={toggleD}
      />
      <Junction x={118} y={80} color={wire(dVal === 1)} r={3.2} />
      <path d="M 118 80 L 118 206 L 146 206" fill="none" stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 1.9 : 1.55} />
      <NotGate x={146} y={206} w={38} h={26} bubbleR={4.2} strokeWidth={1.65} active={dVal === 0} />
      <line x1="184" y1="206" x2="242" y2="206" stroke={wire(dVal === 0)} strokeWidth={dVal === 0 ? 1.9 : 1.55} />

      {/* Entrada CLK (centro) -> ambos os ANDs */}
      <text x="68" y="148" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>
      <line x1="98" y1="144" x2="210" y2="144" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2.1 : 1.65} />
      <ClickablePin
        x={88}
        y={144}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />
      <Junction x={210} y={144} color={wire(clk === 1)} r={3.2} />
      <path d="M 210 144 L 210 100 L 242 100" fill="none" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 1.9 : 1.55} />
      <path d="M 210 144 L 210 186 L 242 186" fill="none" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 1.9 : 1.55} />

      {/* Portas AND grandes (w=56, h=40) */}
      <AndGate x={242} y={90} w={56} h={40} strokeWidth={1.7} fontSize={10} active={andS} label="S" />
      <AndGate x={242} y={196} w={56} h={40} strokeWidth={1.7} fontSize={10} active={andR} label="R" />

      {/* Ligações AND -> NOR */}
      <line x1="298" y1="90" x2="386" y2="90" stroke={wire(andS)} strokeWidth={andS ? 2 : 1.55} />
      <line x1="298" y1="196" x2="386" y2="196" stroke={wire(andR)} strokeWidth={andR ? 2 : 1.55} />

      {/* Cruzamento amplo de realimentação com halo */}
      <path d="M 526 99 L 526 130 L 348 160 L 348 178 L 386 178" fill="none" stroke={wire(nq === 1)} strokeWidth={nq === 1 ? 1.9 : 1.55} />
      <path
        d="M 526 187 L 526 156 L 348 126 L 348 108 L 386 108"
        fill="none"
        stroke={PAPER}
        strokeWidth="6.2"
      />
      <path d="M 526 187 L 526 156 L 348 126 L 348 108 L 386 108" fill="none" stroke={wire(q === 1)} strokeWidth={q === 1 ? 1.9 : 1.55} />

      {/* Portas NOR grandes (w=60, h=42) */}
      <NorGate x={386} y={99} w={60} h={42} bubbleR={4.6} strokeWidth={1.7} fontSize={9.6} active={nq === 1} label="NOR1" />
      <NorGate x={386} y={187} w={60} h={42} bubbleR={4.6} strokeWidth={1.7} fontSize={9.6} active={q === 1} label="NOR2" />

      {/* Saídas ¬Q e Q */}
      <line x1="446" y1="99" x2="576" y2="99" stroke={wire(nq === 1)} strokeWidth={nq === 1 ? 2 : 1.6} />
      <Junction x={526} y={99} color={wire(nq === 1)} r={3.2} />
      <OutputPin x={586} y={99} value={nq} r={9} />
      <text x="604" y="104" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(nq === 1)}>
        ¬Q
      </text>

      <line x1="446" y1="187" x2="576" y2="187" stroke={wire(q === 1)} strokeWidth={q === 1 ? 2.1 : 1.6} />
      <Junction x={526} y={187} color={wire(q === 1)} r={3.2} />
      <OutputPin x={586} y={187} value={q} r={9} />
      <text x="604" y="192" fontFamily={MONO} fontSize="13" fontWeight="700" fill={wire(q === 1)}>
        Q
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.4b — Forma de onda do D latch: janela transparente (CLK = 1) e retenção (CLK = 0).
 */
export function DLatchWaveformDiagram({
  caption = "Figura 7.4b: Forma de onda do D latch: enquanto CLK = 1, Q acompanha D; enquanto CLK = 0, Q mantém o último valor.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 262 680 206" caption={caption}>
      <rect x="0" y="0" width="680" height="496" fill={PAPER} />

      {/* Painel inferior: forma de onda em largura total com espaçamento generoso */}
      <OpenHeader
        y={278}
        title="Forma de onda: janela de transparência"
      />
      <rect x="136" y="324" width="248" height="134" fill={COBALT_WASH} />
      <text x="260" y="314" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={SIG_Q}>
        janela transparente (CLK = 1)
      </text>
      <text x="510" y="314" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="600" fill={MUTED}>
        retido (CLK = 0)
      </text>

      <text x="78" y="352" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 88 358 L 136 358 L 136 330 L 384 330 L 384 358 L 636 358" fill="none" stroke={SIG_CLK} strokeWidth="2.1" />

      <text x="78" y="396" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <path d="M 88 402 L 180 402 L 180 374 L 252 374 L 252 402 L 324 402 L 324 374 L 468 374 L 468 402 L 548 402 L 548 374 L 636 374" fill="none" stroke={SIG_D} strokeWidth="2.1" />

      <text x="78" y="440" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        Q
      </text>
      <path d="M 88 446 L 180 446 L 180 418 L 252 418 L 252 446 L 324 446 L 324 418 L 636 418" fill="none" stroke={SIG_Q} strokeWidth="2.4" />
    </DiagramFigure>
  );
}

/**
 * 7.6 — D Flip-Flop Master-Slave aberto em portas lógicas, visão em blocos com símbolo D-FF e forma de onda.
 */
export function MasterSlaveFlipFlopDiagram({
  caption = "Figura 7.5a: Circuito interno do D flip-flop master-slave em portas lógicas (master com ¬CLK e slave com CLK).",
}: DiagramProps) {
  const [dVal, setDVal] = useState<0 | 1>(1);
  const [clk, setClk] = useState<0 | 1>(0);
  const [masterQ, setMasterQ] = useState<0 | 1>(1);
  const [slaveQ, setSlaveQ] = useState<0 | 1>(0);

  const toggleD = () => {
    const next: 0 | 1 = dVal === 1 ? 0 : 1;
    setDVal(next);
    if (clk === 0) setMasterQ(next);
  };

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      setSlaveQ(masterQ);
    } else {
      setClk(0);
      setMasterQ(dVal);
    }
  };

  const nClk: 0 | 1 = clk === 0 ? 1 : 0;
  const masterOpen = clk === 0;
  const slaveOpen = clk === 1;
  const qBar: 0 | 1 = slaveQ === 1 ? 0 : 1;
  const mBar: 0 | 1 = masterQ === 1 ? 0 : 1;

  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  // Sinais internos do estágio Master (D latch habilitado por ¬CLK)
  const mAndS = dVal === 1 && masterOpen;
  const mAndR = dVal === 0 && masterOpen;
  const mFill = masterOpen ? COBALT_WASH : PAPER_SUBTLE;
  const mStroke = masterOpen ? COBALT_DARK : RULE_STRONG;

  // Sinais internos do estágio Slave (SR latch habilitado por CLK, alimentado por ¬Q_m e Q_m)
  const sAndR = mBar === 1 && slaveOpen;
  const sAndS = masterQ === 1 && slaveOpen;
  const sFill = slaveOpen ? COBALT_WASH : PAPER_SUBTLE;
  const sStroke = slaveOpen ? COBALT_DARK : RULE_STRONG;

  return (
    <DiagramFigure viewBox="0 0 680 318" caption={caption}>
      <rect x="0" y="0" width="680" height="318" fill={PAPER} />

      {/* Painel 1: circuito aberto em portas lógicas */}
      <OpenHeader
        x={20}
        y={30}
        width={640}
        title="Circuito aberto em portas lógicas: master (D latch) + slave (SR latch)"
      />

      {/* Entrada D */}
      <text x="36" y="109" textAnchor="end" fontFamily={MONO} fontSize="12" fontWeight="700" fill={wire(dVal === 1)}>
        D
      </text>
      <line x1="66" y1="105" x2="80" y2="105" stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 2.1 : 1.6} />
      <ClickablePin
        x={56}
        y={105}
        r={10}
        label={dVal}
        active={dVal === 1}
        ariaLabel={`Alternar entrada D (atual ${dVal})`}
        onClick={toggleD}
      />

      {/* ─── ESTÁGIO MASTER (¬CLK): D latch completo (1 NOT + 2 AND + 2 NOR) ─── */}
      <rect
        x={80}
        y={62}
        width={250}
        height={184}
        fill={mFill}
        stroke={mStroke}
        strokeDasharray="4 3"
        strokeWidth={masterOpen ? "1.65" : "1.2"}
      />
      <text x={205} y={80} textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={masterOpen ? COBALT_DARK : MUTED}>
        MASTER (¬CLK)
      </text>

      {/* D -> AND_S (topo) e NOT -> AND_R (base) */}
      <line x1={80} y1={105} x2={154} y2={105} stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 2 : 1.5} />
      <Junction x={92} y={105} color={wire(dVal === 1)} r={2.6} />
      <path d="M 92 105 L 92 211 L 100 211" fill="none" stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 1.85 : 1.45} />
      <NotGate x={100} y={211} w={28} h={20} bubbleR={3.5} strokeWidth={1.55} active={dVal === 0} />
      <line x1={128} y1={211} x2={154} y2={211} stroke={wire(dVal === 0)} strokeWidth={dVal === 0 ? 1.85 : 1.45} />

      {/* Habilitação ¬CLK entrando pela base do Master */}
      <path d="M 140 246 L 140 121 L 154 121" fill="none" stroke={wire(masterOpen)} strokeWidth={masterOpen ? 1.9 : 1.45} />
      <Junction x={140} y={195} color={wire(masterOpen)} r={2.6} />
      <line x1={140} y1={195} x2={154} y2={195} stroke={wire(masterOpen)} strokeWidth={masterOpen ? 1.9 : 1.45} />

      {/* Portas AND do Master */}
      <AndGate x={154} y={113} w={42} h={32} strokeWidth={1.6} fontSize={9.5} label="S" active={mAndS} />
      <AndGate x={154} y={203} w={42} h={32} strokeWidth={1.6} fontSize={9.5} label="R" active={mAndR} />

      {/* Ligações AND -> NOR do Master */}
      <line x1={196} y1={113} x2={242} y2={113} stroke={wire(mAndS)} strokeWidth={mAndS ? 1.9 : 1.45} />
      <line x1={196} y1={203} x2={242} y2={203} stroke={wire(mAndR)} strokeWidth={mAndR ? 1.9 : 1.45} />

      {/* Realimentação cruzada NOR do Master (N1 = ¬Q_m, N2 = Q_m) */}
      <path d="M 312 120 L 312 142 L 220 174 L 220 189 L 242 189" fill="none" stroke={wire(mBar === 1)} strokeWidth={mBar === 1 ? 1.85 : 1.4} />
      <path d="M 312 196 L 312 174 L 220 142 L 220 127 L 242 127" fill="none" stroke={mFill} strokeWidth="5.2" />
      <path d="M 312 196 L 312 174 L 220 142 L 220 127 L 242 127" fill="none" stroke={wire(masterQ === 1)} strokeWidth={masterQ === 1 ? 1.85 : 1.4} />

      <NorGate x={242} y={120} w={48} h={34} bubbleR={4.2} strokeWidth={1.6} fontSize={8.5} label="N1" active={mBar === 1} />
      <NorGate x={242} y={196} w={48} h={34} bubbleR={4.2} strokeWidth={1.6} fontSize={8.5} label="N2" active={masterQ === 1} />

      {/* Saídas ¬Q_m (N1) e Q_m (N2) até a borda direita do Master */}
      <line x1={290} y1={120} x2={330} y2={120} stroke={wire(mBar === 1)} strokeWidth={mBar === 1 ? 1.9 : 1.45} />
      <Junction x={312} y={120} color={wire(mBar === 1)} r={2.6} />
      <line x1={290} y1={196} x2={330} y2={196} stroke={wire(masterQ === 1)} strokeWidth={masterQ === 1 ? 1.95 : 1.5} />
      <Junction x={312} y={196} color={wire(masterQ === 1)} r={2.6} />

      {/* ─── INTERLIGAÇÃO MASTER -> SLAVE (¬Q_m -> R no topo; Q_m -> S na base, zero cruzamentos) ─── */}
      <path d="M 330 120 L 357 120 L 357 105 L 384 105" fill="none" stroke={wire(mBar === 1)} strokeWidth={mBar === 1 ? 2 : 1.5} />
      <text x={357} y={96} textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(mBar === 1)}>
        {renderSvgText("¬Q_m")}
      </text>

      <path d="M 330 196 L 357 196 L 357 211 L 384 211" fill="none" stroke={wire(masterQ === 1)} strokeWidth={masterQ === 1 ? 2.1 : 1.55} />
      <text x={357} y={228} textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(masterQ === 1)}>
        {renderSvgText("Q_m")}
      </text>

      {/* ─── ESTÁGIO SLAVE (CLK): SR latch habilitado (2 AND + 2 NOR, sem NOT redundante) ─── */}
      <rect
        x={384}
        y={62}
        width={230}
        height={184}
        fill={sFill}
        stroke={sStroke}
        strokeDasharray="4 3"
        strokeWidth={slaveOpen ? "1.65" : "1.2"}
      />
      <text x={499} y={80} textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={slaveOpen ? COBALT_DARK : MUTED}>
        SLAVE (CLK)
      </text>

      {/* ¬Q_m -> AND_R (topo) e Q_m -> AND_S (base) */}
      <line x1={384} y1={105} x2={422} y2={105} stroke={wire(mBar === 1)} strokeWidth={mBar === 1 ? 2 : 1.5} />
      <line x1={384} y1={211} x2={422} y2={211} stroke={wire(masterQ === 1)} strokeWidth={masterQ === 1 ? 2.1 : 1.55} />

      {/* Habilitação CLK entrando pela base do Slave */}
      <path d="M 408 246 L 408 121 L 422 121" fill="none" stroke={wire(slaveOpen)} strokeWidth={slaveOpen ? 1.9 : 1.45} />
      <Junction x={408} y={195} color={wire(slaveOpen)} r={2.6} />
      <line x1={408} y1={195} x2={422} y2={195} stroke={wire(slaveOpen)} strokeWidth={slaveOpen ? 1.9 : 1.45} />

      {/* Portas AND do Slave (R no topo -> Q no topo; S na base -> ¬Q na base) */}
      <AndGate x={422} y={113} w={42} h={32} strokeWidth={1.6} fontSize={9.5} label="R" active={sAndR} />
      <AndGate x={422} y={203} w={42} h={32} strokeWidth={1.6} fontSize={9.5} label="S" active={sAndS} />

      {/* Ligações AND -> NOR do Slave */}
      <line x1={464} y1={113} x2={514} y2={113} stroke={wire(sAndR)} strokeWidth={sAndR ? 1.9 : 1.45} />
      <line x1={464} y1={203} x2={514} y2={203} stroke={wire(sAndS)} strokeWidth={sAndS ? 1.9 : 1.45} />

      {/* Realimentação cruzada NOR do Slave (N3 = Q no topo, N4 = ¬Q na base) */}
      <path d="M 586 120 L 586 142 L 490 174 L 490 189 L 514 189" fill="none" stroke={wire(slaveQ === 1)} strokeWidth={slaveQ === 1 ? 1.85 : 1.4} />
      <path d="M 586 196 L 586 174 L 490 142 L 490 127 L 514 127" fill="none" stroke={sFill} strokeWidth="5.2" />
      <path d="M 586 196 L 586 174 L 490 142 L 490 127 L 514 127" fill="none" stroke={wire(qBar === 1)} strokeWidth={qBar === 1 ? 1.85 : 1.4} />

      <NorGate x={514} y={120} w={48} h={34} bubbleR={4.2} strokeWidth={1.6} fontSize={8.5} label="N3" active={slaveQ === 1} />
      <NorGate x={514} y={196} w={48} h={34} bubbleR={4.2} strokeWidth={1.6} fontSize={8.5} label="N4" active={qBar === 1} />

      {/* Saídas finais Q (topo) e ¬Q (base) do Slave */}
      <line x1={562} y1={120} x2={628} y2={120} stroke={wire(slaveQ === 1)} strokeWidth={slaveQ === 1 ? 2.1 : 1.55} />
      <Junction x={586} y={120} color={wire(slaveQ === 1)} r={2.6} />
      <OutputPin x={638} y={120} value={slaveQ} r={9.5} />
      <text x="656" y="124" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={wire(slaveQ === 1)}>
        Q
      </text>

      <line x1={562} y1={196} x2={628} y2={196} stroke={wire(qBar === 1)} strokeWidth={qBar === 1 ? 2 : 1.5} />
      <Junction x={586} y={196} color={wire(qBar === 1)} r={2.6} />
      <OutputPin x={638} y={196} value={qBar} r={9.5} />
      <text x="656" y="200" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={wire(qBar === 1)}>
        ¬Q
      </text>

      {/* Barramento CLK global alimentando Master (via NOT) e Slave (direto) */}
      <text x="36" y="292" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>
      <path d="M 66 288 L 408 288 L 408 246" fill="none" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2.1 : 1.6} />
      <ClickablePin
        x={56}
        y={288}
        r={10}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />
      <Junction x={88} y={288} color={wire(clk === 1)} r={3} />
      <path d="M 88 288 L 88 267 L 96 267" fill="none" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 1.9 : 1.45} />
      <NotGate x={96} y={267} w={28} h={20} bubbleR={3.5} strokeWidth={1.6} active={nClk === 1} />
      <path d="M 124 267 L 140 267 L 140 246" fill="none" stroke={wire(nClk === 1)} strokeWidth={nClk === 1 ? 2 : 1.5} />
      <text x="152" y="271" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(nClk === 1)}>
        ¬CLK
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.6b — Forma de onda da amostragem na borda de subida do D flip-flop.
 */
export function FlipFlopWaveformDiagram({
  caption = "Figura 7.5b: Forma de onda do D flip-flop: a saída Q só muda nos instantes de borda de subida do clock (CLK ↑).",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 740 202" caption={caption}>
      <rect x="0" y="0" width="740" height="202" fill={PAPER} />

      <OpenHeader
        x={28}
        y={30}
        width={684}
        title="Forma de onda: amostragem na borda de subida"
      />

      {/* Linhas guia das bordas de subida (atrás das formas de onda) */}
      <line x1="184" y1="54" x2="184" y2="184" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.2" opacity="0.65" />
      <line x1="348" y1="54" x2="348" y2="184" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.2" opacity="0.65" />
      <line x1="512" y1="54" x2="512" y2="184" stroke={SIG_CLK_EDGE} strokeDasharray="3.5 3" strokeWidth="1.2" opacity="0.65" />

      <text x="122" y="82" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_CLK}>
        CLK
      </text>
      <path d="M 136 88 L 184 88 L 184 60 L 266 60 L 266 88 L 348 88 L 348 60 L 430 60 L 430 88 L 512 88 L 512 60 L 594 60 L 594 88 L 666 88" fill="none" stroke={SIG_CLK} strokeWidth="2" />

      <text x="122" y="128" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_D}>
        D
      </text>
      <path d="M 136 134 L 160 134 L 160 106 L 224 106 L 224 134 L 384 134 L 384 106 L 546 106 L 546 134 L 666 134" fill="none" stroke={SIG_D} strokeWidth="2" />

      <text x="122" y="174" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("Q_FF")}
      </text>
      <path d="M 136 180 L 184 180 L 184 152 L 348 152 L 348 180 L 512 180 L 512 152 L 666 152" fill="none" stroke={SIG_Q} strokeWidth="2.4" />
    </DiagramFigure>
  );
}

/**
 * 7.7a — Estrutura interna de um registrador paralelo de 4 bits (4 D flip-flops + MUX 2:1 de Enable).
 */
export function Register4BitDiagram({
  caption = "Figura 7.6a: Estrutura interna de um registrador de 4 bits com quatro D flip-flops em paralelo, MUX 2:1 de Enable (EN), Reset (RST) e clock compartilhado.",
}: DiagramProps) {
  const [dBits, setDBits] = useState<[0 | 1, 0 | 1, 0 | 1, 0 | 1]>([0, 1, 0, 1]);
  const [en, setEn] = useState<0 | 1>(1);
  const [clk, setClk] = useState<0 | 1>(0);
  const [rst, setRst] = useState<0 | 1>(0);
  const [qBits, setQBits] = useState<[0 | 1, 0 | 1, 0 | 1, 0 | 1]>([0, 0, 0, 0]);

  const cols = [
    { bit: 3, idx: 0, cx: 132 },
    { bit: 2, idx: 1, cx: 274 },
    { bit: 1, idx: 2, cx: 416 },
    { bit: 0, idx: 3, cx: 558 },
  ];

  const toggleDBit = (idx: number) => {
    setDBits((prev) => {
      const next = [...prev] as [0 | 1, 0 | 1, 0 | 1, 0 | 1];
      next[idx] = next[idx] === 1 ? 0 : 1;
      return next;
    });
  };

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      if (rst === 1) {
        setQBits([0, 0, 0, 0]);
      } else if (en === 1) {
        setQBits([...dBits] as [0 | 1, 0 | 1, 0 | 1, 0 | 1]);
      }
    } else {
      setClk(0);
    }
  };

  const toggleRst = () => {
    const next: 0 | 1 = rst === 1 ? 0 : 1;
    setRst(next);
    if (next === 1) setQBits([0, 0, 0, 0]);
  };

  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  return (
    <DiagramFigure viewBox="0 0 680 426" caption={caption}>
      <rect x="0" y="0" width="680" height="426" fill={PAPER} />

      {/* Cabeçalho editorial aberto */}
      <OpenHeader
        y={32}
        title="Interior de um registrador de 4 bits: quatro D flip-flops em paralelo"
      />

      {/* Barramento horizontal EN (entre MUXes e DFFs, sem cruzar nenhuma caixa) */}
      <text x="34" y="174" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(en === 1)}>
        EN
      </text>
      <line x1="64" y1="170" x2="532" y2="170" stroke={wire(en === 1)} strokeWidth={en === 1 ? 2 : 1.5} />
      <ClickablePin
        x={54}
        y={170}
        r={9.5}
        label={en}
        active={en === 1}
        ariaLabel={`Alternar EN (atual ${en})`}
        onClick={() => setEn((e) => (e === 1 ? 0 : 1))}
      />

      {/* Barramento horizontal CLK (abaixo dos DFFs) */}
      <text x="34" y="300" textAnchor="end" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>
      <line x1="64" y1="296" x2="510" y2="296" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2 : 1.6} />
      <ClickablePin
        x={54}
        y={296}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />

      {/* Barramento horizontal RST (reset assíncrono ligado ao pino R de cada DFF) */}
      <text x="34" y="328" textAnchor="end" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={wire(rst === 1)}>
        RST
      </text>
      <line x1="64" y1="324" x2="536" y2="324" stroke={wire(rst === 1)} strokeWidth={rst === 1 ? 2 : 1.5} />
      <ClickablePin
        x={54}
        y={324}
        r={9.5}
        label={rst}
        active={rst === 1}
        ariaLabel={`Alternar RST (atual ${rst})`}
        onClick={toggleRst}
      />

      {cols.map(({ bit, idx, cx }) => {
        const dVal = dBits[idx];
        const qVal = qBits[idx];
        const muxOut = en === 1 ? dVal : qVal;
        const muxTop = 114;
        const muxBot = 150;
        const dffTop = 194;
        const dffBot = 270;
        const dffLeft = cx - 36;
        const fbX = cx + 52;
        const clkStubX = cx - 48;
        const rstStubX = cx - 22;
        const enStubX = cx - 26;

        return (
          <g key={bit}>
            {/* Realimentação local Q_i -> pino 0 do MUX (corredor livre à direita da coluna) */}
            <path
              d={`M ${cx} 348 L ${fbX} 348 L ${fbX} 94 L ${cx + 14} 94 L ${cx + 14} ${muxTop}`}
              fill="none"
              stroke={PAPER}
              strokeWidth="5"
            />
            <path
              d={`M ${cx} 348 L ${fbX} 348 L ${fbX} 94 L ${cx + 14} 94 L ${cx + 14} ${muxTop}`}
              fill="none"
              stroke={wire(qVal === 1)}
              strokeWidth={qVal === 1 ? 1.85 : 1.35}
            />

            {/* Entrada externa D_i -> pino 1 do MUX com pino clicável direto no diagrama */}
            <text x={cx - 14} y="64" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={wire(dVal === 1)}>
              {renderSvgText(`D_${bit}`)}
            </text>
            <line x1={cx - 14} y1="92" x2={cx - 14} y2={muxTop} stroke={wire(dVal === 1)} strokeWidth={dVal === 1 ? 2 : 1.5} />
            <ClickablePin
              x={cx - 14}
              y={82}
              r={9.5}
              label={dVal}
              active={dVal === 1}
              ariaLabel={`Alternar D${bit} (atual ${dVal})`}
              onClick={() => toggleDBit(idx)}
            />

            {/* Stub do barramento EN -> lateral esquerda do MUX */}
            {bit !== 0 && <Junction x={enStubX} y={170} color={wire(en === 1)} r={2.8} />}
            <path
              d={`M ${enStubX} 170 L ${enStubX} 132 L ${cx - 22} 132`}
              fill="none"
              stroke={wire(en === 1)}
              strokeWidth={en === 1 ? 1.8 : 1.35}
            />

            {/* MUX 2:1 (trapézio orientado de cima para baixo) */}
            <polygon
              points={`${cx - 28},${muxTop} ${cx + 28},${muxTop} ${cx + 16},${muxBot} ${cx - 16},${muxBot}`}
              fill={en === 1 ? COBALT_WASH : PAPER_SUBTLE}
              stroke={en === 1 ? COBALT_DARK : RULE_STRONG}
              strokeWidth="1.6"
            />
            <text x={cx - 14} y={muxTop + 13} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={en === 1 ? COBALT_DARK : MUTED}>
              1
            </text>
            <text x={cx + 14} y={muxTop + 13} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={en === 0 ? COBALT_DARK : MUTED}>
              0
            </text>
            <text x={cx} y={muxBot - 7} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={en === 1 ? COBALT_DARK : INK}>
              MUX
            </text>

            {/* Saída do MUX -> entrada D do Flip-Flop (com halo sobre a linha EN) */}
            <line x1={cx} y1={muxBot} x2={cx} y2={dffTop} stroke={PAPER} strokeWidth="5.2" />
            <line x1={cx} y1={muxBot} x2={cx} y2={dffTop} stroke={wire(muxOut === 1)} strokeWidth={muxOut === 1 ? 2.1 : 1.5} />

            {/* Stub do barramento CLK -> triângulo de borda na lateral esquerda do DFF */}
            {bit !== 0 && <Junction x={clkStubX} y={296} color={wire(clk === 1)} r={2.8} />}
            <path
              d={`M ${clkStubX} 296 L ${clkStubX} 250 L ${dffLeft} 250`}
              fill="none"
              stroke={wire(clk === 1)}
              strokeWidth={clk === 1 ? 1.9 : 1.6}
            />

            {/* Stub do barramento RST -> pino R na base esquerda do DFF (com halo sobre CLK) */}
            {bit !== 0 && <Junction x={rstStubX} y={324} color={wire(rst === 1)} r={2.8} />}
            <line x1={rstStubX} y1="304" x2={rstStubX} y2="288" stroke={PAPER} strokeWidth="5" />
            <line x1={rstStubX} y1="324" x2={rstStubX} y2={dffBot} stroke={wire(rst === 1)} strokeWidth={rst === 1 ? 1.9 : 1.45} />

            {/* Bloco D Flip-Flop */}
            <rect
              x={dffLeft}
              y={dffTop}
              width="72"
              height="76"
              fill={qVal === 1 ? COBALT_WASH : PAPER_SUBTLE}
              stroke={qVal === 1 ? COBALT_DARK : RULE_STRONG}
              strokeWidth="1.75"
            />
            <text x={cx} y={dffTop + 15} textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(muxOut === 1)}>
              D
            </text>
            <text x={cx} y={dffTop + 42} textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={qVal === 1 ? COBALT_DARK : INK}>
              {renderSvgText(`DFF_${bit}`)}
            </text>
            <text x={rstStubX} y={dffBot - 8} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={wire(rst === 1)}>
              R
            </text>
            <text x={cx} y={dffBot - 8} textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={wire(qVal === 1)}>
              Q
            </text>
            <polygon
              points={`${dffLeft},244 ${dffLeft + 10},250 ${dffLeft},256`}
              fill="none"
              stroke={SIG_CLK_EDGE}
              strokeWidth="1.5"
            />

            {/* Saída Q_i (com halo sobre os barramentos CLK e RST) */}
            <line x1={cx} y1={dffBot} x2={cx} y2="370" stroke={PAPER} strokeWidth="5.2" />
            <line x1={cx} y1={dffBot} x2={cx} y2="370" stroke={wire(qVal === 1)} strokeWidth={qVal === 1 ? 2.2 : 1.7} />
            <Junction x={cx} y={348} color={wire(qVal === 1)} r={3.1} />
            <OutputPin x={cx} y={380} value={qVal} r={9} />
            <text x={cx} y="406" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={wire(qVal === 1)}>
              {renderSvgText(`Q_${bit}`)}
            </text>
          </g>
        );
      })}
    </DiagramFigure>
  );
}

/**
 * 7.7b — Contador binário síncrono de 4 bits com quatro half-adders em cadeia.
 */
export function SyncCounter4BitDiagram({
  caption = "Figura 7.6b: Contador binário síncrono de 4 bits com quatro half-adders em cadeia e clock global.",
}: DiagramProps) {
  const [count, setCount] = useState(0);
  const [clk, setClk] = useState<0 | 1>(0);

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      setCount((c) => (c + 1) & 0xf);
    } else {
      setClk(0);
    }
  };

  const qBit = (bit: number): 0 | 1 => ((count >> bit) & 1) as 0 | 1;
  const carries: Record<number, 0 | 1> = {
    0: 1,
    1: (qBit(0) & 1) as 0 | 1,
    2: (qBit(1) & qBit(0)) as 0 | 1,
    3: (qBit(2) & qBit(1) & qBit(0)) as 0 | 1,
  };
  const sumBit = (bit: number): 0 | 1 => (qBit(bit) ^ carries[bit]) as 0 | 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  const syncCols = [
    { bit: 3, cx: 122 },
    { bit: 2, cx: 256 },
    { bit: 1, cx: 390 },
    { bit: 0, cx: 524 },
  ];

  return (
    <DiagramFigure viewBox="0 0 680 364" caption={caption}>
      <rect x="0" y="0" width="680" height="364" fill={PAPER} />

      <OpenHeader
        y={30}
        title="Contador binário síncrono de 4 bits (com 4 half-adders)"
      />

      {/* Barramento horizontal CLK abaixo dos DFFs */}
      <text x="34" y="266" textAnchor="end" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>
      <line x1="64" y1="262" x2="478" y2="262" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2 : 1.6} />
      <ClickablePin
        x={54}
        y={262}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />

      {/* Constante 1 alinhada ao eixo de carry (direita -> entrada B de HA_0, zero cruzamentos) */}
      <line x1="604" y1="101" x2="561" y2="101" stroke={COBALT} strokeWidth="2" />
      <ArrowHead x={561} y={101} dir="left" color={COBALT} size={4.2} />
      <circle cx="614" cy="101" r="9.5" fill={COBALT} stroke={COBALT_DARK} strokeWidth="1.5" />
      <text x="614" y="104.6" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={PAPER}>
        1
      </text>

      {/* Linhas de carry entre os half-adders: CO -> B (direita -> esquerda, zero cruzamentos) */}
      {[
        { from: 487, to: 427, c: carries[1] },
        { from: 353, to: 293, c: carries[2] },
        { from: 219, to: 159, c: carries[3] },
      ].map(({ from, to, c }, idx) => (
        <g key={idx}>
          <line x1={from} y1="101" x2={to} y2="101" stroke={wire(c === 1)} strokeWidth={c === 1 ? 2 : 1.5} />
          <ArrowHead x={to} y={101} dir="left" color={wire(c === 1)} size={4.2} />
        </g>
      ))}

      {syncCols.map(({ bit, cx }) => {
        const qVal = qBit(bit);
        const sVal = sumBit(bit);
        const carryIn = carries[bit];
        const carryOut: 0 | 1 = (qVal & carryIn) as 0 | 1;
        const haLeft = cx - 37;
        const haTop = 74;
        const haBot = 128;
        const dffLeft = cx - 34;
        const dffTop = 166;
        const dffBot = 234;
        const fbX = cx + 46;
        const clkStubX = cx - 46;
        const sumX = cx - 14;
        const qInX = cx + 14;

        return (
          <g key={bit}>
            {/* Realimentação local Q_i -> entrada A na base direita de HA_i (nunca sobe até o eixo de carry) */}
            <path
              d={`M ${cx} 288 L ${fbX} 288 L ${fbX} 148 L ${qInX} 148 L ${qInX} ${haBot}`}
              fill="none"
              stroke={PAPER}
              strokeWidth="5"
            />
            <path
              d={`M ${cx} 288 L ${fbX} 288 L ${fbX} 148 L ${qInX} 148 L ${qInX} ${haBot}`}
              fill="none"
              stroke={wire(qVal === 1)}
              strokeWidth={qVal === 1 ? 1.85 : 1.35}
            />

            {/* Bloco Half-Adder (HA_i) com entradas A, B e saídas S, CO */}
            <rect
              x={haLeft}
              y={haTop}
              width="74"
              height="54"
              fill={carryIn === 1 ? COBALT_WASH : PAPER_SUBTLE}
              stroke={carryIn === 1 ? COBALT_DARK : RULE_STRONG}
              strokeWidth="1.7"
            />
            <text x={cx} y={haTop + 16} textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={carryIn === 1 ? COBALT_DARK : INK}>
              {renderSvgText(`HA_${bit}`)}
            </text>
            <text x={haLeft + 5} y="104" textAnchor="start" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={wire(carryOut === 1)}>
              {renderSvgText("C_o")}
            </text>
            <text x={haLeft + 69} y="104" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={wire(carryIn === 1)}>
              B
            </text>
            <text x={sumX} y={haBot - 5} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={wire(sVal === 1)}>
              S
            </text>
            <text x={qInX} y={haBot - 5} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={wire(qVal === 1)}>
              A
            </text>

            {/* Saída soma S_i -> D do DFF_i */}
            <line x1={sumX} y1={haBot} x2={sumX} y2={dffTop} stroke={wire(sVal === 1)} strokeWidth={sVal === 1 ? 2.1 : 1.5} />

            {/* Stub do barramento CLK -> triângulo de borda */}
            {bit !== 0 && <Junction x={clkStubX} y={262} color={wire(clk === 1)} r={2.8} />}
            <path
              d={`M ${clkStubX} 262 L ${clkStubX} 216 L ${dffLeft} 216`}
              fill="none"
              stroke={wire(clk === 1)}
              strokeWidth={clk === 1 ? 1.9 : 1.6}
            />

            {/* Bloco D Flip-Flop */}
            <rect
              x={dffLeft}
              y={dffTop}
              width="68"
              height="68"
              fill={qVal === 1 ? COBALT_WASH : PAPER_SUBTLE}
              stroke={qVal === 1 ? COBALT_DARK : RULE_STRONG}
              strokeWidth="1.75"
            />
            <text x={sumX} y={dffTop + 14} textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={wire(sVal === 1)}>
              D
            </text>
            <text x={cx} y={dffTop + 39} textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={qVal === 1 ? COBALT_DARK : INK}>
              {renderSvgText(`DFF_${bit}`)}
            </text>
            <text x={cx} y={dffBot - 6} textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={wire(qVal === 1)}>
              Q
            </text>
            <polygon
              points={`${dffLeft},210 ${dffLeft + 10},216 ${dffLeft},222`}
              fill="none"
              stroke={SIG_CLK_EDGE}
              strokeWidth="1.5"
            />

            {/* Saída Q_i (com halo sobre CLK) */}
            <line x1={cx} y1={dffBot} x2={cx} y2="306" stroke={PAPER} strokeWidth="5.2" />
            <line x1={cx} y1={dffBot} x2={cx} y2="306" stroke={wire(qVal === 1)} strokeWidth={qVal === 1 ? 2.2 : 1.65} />
            <Junction x={cx} y={288} color={wire(qVal === 1)} r={3} />
            <OutputPin x={cx} y={316} value={qVal} r={9} />
            <text x={cx} y="342" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={wire(qVal === 1)}>
              {renderSvgText(`Q_${bit}`)}
            </text>
          </g>
        );
      })}
    </DiagramFigure>
  );
}

/**
 * 7.7c — Contador binário assíncrono (ripple counter) de 4 bits sem half-adders.
 */
export function AsyncRippleCounterDiagram({
  caption = "Figura 7.6c: Contador binário assíncrono (ripple counter) de 4 bits com clock propagado em cascata via ¬Q.",
}: DiagramProps) {
  const [count, setCount] = useState(0);
  const [clk, setClk] = useState<0 | 1>(0);

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      setCount((c) => (c + 1) & 0xf);
    } else {
      setClk(0);
    }
  };

  const qBit = (bit: number): 0 | 1 => ((count >> bit) & 1) as 0 | 1;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  const asyncCols = [
    { bit: 3, cx: 122, label: "Q_3 (MSB)" },
    { bit: 2, cx: 256, label: "Q_2" },
    { bit: 1, cx: 390, label: "Q_1" },
    { bit: 0, cx: 524, label: "Q_0 (LSB)" },
  ];

  return (
    <DiagramFigure viewBox="0 0 680 292" caption={caption}>
      <rect x="0" y="0" width="680" height="292" fill={PAPER} />

      <OpenHeader
        y={30}
        title="Contador binário assíncrono (ripple counter): sem half-adders"
      />

      {/* CLK externo clicável entrando pela direita em DFF_0 (mesma ordem binária Q_3..Q_0) */}
      <line x1="604" y1="148" x2="560" y2="148" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2.1 : 1.7} />
      <ArrowHead x={560} y={148} dir="left" color={wire(clk === 1)} size={4} />
      <ClickablePin
        x={614}
        y={148}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />
      <text x="634" y="152" textAnchor="start" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>

      {asyncCols.map(({ bit, cx, label }) => {
        const qVal = qBit(bit);
        const nqVal: 0 | 1 = qVal === 1 ? 0 : 1;
        const left = cx - 36;
        const right = cx + 36;
        const top = 88;
        const bot = 172;
        const tapX = cx - 50;
        const loopRight = cx + 50;

        return (
          <g key={bit}>
            {/* Realimentação ¬Q_i -> D_i por cima do próprio bloco (zero cruzamentos) */}
            <path
              d={`M ${left} 148 L ${tapX} 148 L ${tapX} 70 L ${loopRight} 70 L ${loopRight} 108 L ${right} 108`}
              fill="none"
              stroke={wire(nqVal === 1)}
              strokeWidth={nqVal === 1 ? 1.85 : 1.35}
            />
            {bit < 3 && (
              <>
                <Junction x={tapX} y={148} color={wire(nqVal === 1)} r={2.8} />
                <line x1={tapX} y1="148" x2={cx - 98} y2="148" stroke={wire(nqVal === 1)} strokeWidth={nqVal === 1 ? 1.9 : 1.45} />
                <ArrowHead x={cx - 98} y={148} dir="left" color={wire(nqVal === 1)} size={3.8} />
              </>
            )}

            {/* Bloco D Flip-Flop (fluxo direita -> esquerda: CLK e D à direita, ¬Q à esquerda) */}
            <rect
              x={left}
              y={top}
              width="72"
              height="84"
              fill={qVal === 1 ? COBALT_WASH : PAPER_SUBTLE}
              stroke={qVal === 1 ? COBALT_DARK : RULE_STRONG}
              strokeWidth="1.75"
            />
            <text x={right - 10} y="112" textAnchor="end" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={wire(nqVal === 1)}>
              D
            </text>
            <text x={cx} y="132" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={qVal === 1 ? COBALT_DARK : INK}>
              {renderSvgText(`DFF_${bit}`)}
            </text>
            <text x={left + 8} y="152" textAnchor="start" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={wire(nqVal === 1)}>
              ¬Q
            </text>
            <text x={cx} y={bot - 8} textAnchor="middle" fontFamily={MONO} fontSize="9.8" fontWeight="700" fill={wire(qVal === 1)}>
              Q
            </text>
            <polygon
              points={`${right},142 ${right - 10},148 ${right},154`}
              fill="none"
              stroke={SIG_CLK_EDGE}
              strokeWidth="1.5"
            />

            {/* Saída Q_i */}
            <line x1={cx} y1={bot} x2={cx} y2="216" stroke={wire(qVal === 1)} strokeWidth={qVal === 1 ? 2.2 : 1.65} />
            <OutputPin x={cx} y={226} value={qVal} r={9} />
            <text x={cx} y="252" textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={wire(qVal === 1)}>
              {renderSvgText(label)}
            </text>
          </g>
        );
      })}

      <text x="340" y="280" textAnchor="middle" fontFamily={SERIF} fontSize="12" fontStyle="italic" fill={MUTED}>
        Cada estágio dispara o próximo via ¬Q; o atraso de clock acumula bit a bit na transição
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.9a — Restrição de setup (caminho crítico entre dois registradores).
 */
export function SetupTimingDiagram({
  caption = "Figura 7.7a: Restrição de setup entre R₁ e R₂ ao longo de um período de clock T_c.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 420" caption={caption}>
      <rect x="0" y="0" width="680" height="420" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Restrição de setup: caminho crítico"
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
 * 7.9c — Restrição de hold com clock skew entre R₁ e R₂.
 */
export function HoldTimingDiagram({
  caption = "Figura 7.7c: Restrição de hold considerando atraso de propagação mínimo e clock skew entre R₁ e R₂.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 380" caption={caption}>
      <rect x="0" y="0" width="680" height="380" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Restrição de hold: caminho curto e clock skew"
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
  caption = "Figura 7.7b: Comparação de atraso crítico e frequência máxima entre somadores de 64 bits (RCA × CLA, baseada na Tabela 6.7).",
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
      <OpenHeader
        y={32}
        title="RCA 64 bits vs. CLA 64 bits: período mínimo e frequência máxima"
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
        {renderSvgText("t_pd combinacional (Tabela 6.7)")}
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
 * 7.10a — Estado metaestável: tensão intermediária em VDD/2 com resolução exponencial.
 */
export function MetastableStateDiagram({
  caption = "Figura 7.8a: Nó metaestável em VDD/2: a tensão permanece indefinida por um intervalo de resolução T_res antes de se resolver em 0 ou 1.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 236" caption={caption}>
      <rect x="0" y="0" width="680" height="470" fill={PAPER} />

      {/* Painel superior: Comportamento metaestável */}
      <OpenHeader
        y={32}
        title="Metaestabilidade em VDD / 2"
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
    </DiagramFigure>
  );
}

/**
 * 7.10b — Sincronizador de dois flip-flops em série para entradas assíncronas.
 */
export function Synchronizer2FFDiagram({
  caption = "Figura 7.8b: Sincronizador de dois flip-flops: FF1 amostra o sinal assíncrono e FF2 lê a saída estabilizada na borda seguinte.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 252 680 198" caption={caption}>
      <rect x="0" y="0" width="680" height="470" fill={PAPER} />

      {/* Painel inferior: Sincronizador de dois estágios */}
      <OpenHeader
        y={266}
        title="Sincronizador de dois flip-flops"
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
 * 7.11a — Arquitetura da máquina de estados finitos de Moore.
 */
export function MooreFsmDiagram({
  caption = "Figura 7.9a: Máquina de Moore: a saída Y depende apenas do estado S armazenado no registrador.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 8 680 236" caption={caption}>
      <rect x="0" y="0" width="680" height="476" fill={PAPER} />

      <OpenHeader
        y={32}
        title="Máquina de Moore"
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
    </DiagramFigure>
  );
}

/**
 * 7.11b — Arquitetura da máquina de estados finitos de Mealy.
 */
export function MealyFsmDiagram({
  caption = "Figura 7.9b: Máquina de Mealy: a entrada X também alimenta a lógica de saída, que pode alterar Y antes da próxima borda de clock.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 252 680 220" caption={caption}>
      <rect x="0" y="0" width="680" height="476" fill={PAPER} />

      <OpenHeader
        y={270}
        title="Máquina de Mealy"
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
  caption = "Figura 7.10a: Grafo de estados do detector Moore da sequência 101 sem sobreposição.",
}: DiagramProps) {
  const [state, setState] = useState<0 | 1 | 2 | 3>(0);
  const [xVal, setXVal] = useState<0 | 1>(1);
  const [clk, setClk] = useState<0 | 1>(0);

  const nextState = (s: 0 | 1 | 2 | 3, x: 0 | 1): 0 | 1 | 2 | 3 => {
    if (s === 0) return x === 1 ? 1 : 0;
    if (s === 1) return x === 0 ? 2 : 1;
    if (s === 2) return x === 1 ? 3 : 0;
    return x === 1 ? 1 : 0;
  };

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      setState((s) => nextState(s, xVal));
    } else {
      setClk(0);
    }
  };

  const yOut: 0 | 1 = state === 3 ? 1 : 0;
  const target = nextState(state, xVal);
  const isEdge = (from: number, to: number, x: number) =>
    state === from && target === to && xVal === x;
  const edgeColor = (from: number, to: number, x: number, fallback: string) =>
    isEdge(from, to, x) ? COBALT : fallback;
  const edgeWidth = (from: number, to: number, x: number, fallback: number) =>
    isEdge(from, to, x) ? 2.5 : fallback;

  return (
    <DiagramFigure viewBox="0 0 680 398" caption={caption}>
      <rect x="0" y="0" width="680" height="398" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Grafo de estados: detector Moore '101'"
      />

      {/* Nós S0(00), S1(01), S2(10), S3(11) com r=40 */}
      {[
        { idx: 0, cx: 184, cy: 142, name: "S₀ (00)", y: "Y = 0" },
        { idx: 1, cx: 496, cy: 142, name: "S₁ (01)", y: "Y = 0" },
        { idx: 2, cx: 496, cy: 286, name: "S₂ (10)", y: "Y = 0" },
        { idx: 3, cx: 184, cy: 286, name: "S₃ (11)", y: "Y = 1" },
      ].map((st) => {
        const active = st.idx === state;
        return (
          <g key={st.name}>
            <circle
              cx={st.cx}
              cy={st.cy}
              r="40"
              fill={active ? COBALT_WASH : PAPER_SUBTLE}
              stroke={active ? COBALT_DARK : INK}
              strokeWidth={active ? "2.2" : "1.5"}
            />
            <text
              x={st.cx}
              y={st.cy - 4}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="11.5"
              fontWeight="700"
              fill={active ? SIG_Q : INK}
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
              fill={active ? SIG_Q : MUTED}
            >
              {st.y}
            </text>
          </g>
        );
      })}

      {/* S0 -> S1 (X=1) */}
      <line x1="224" y1="142" x2="452" y2="142" stroke={edgeColor(0, 1, 1, RULE_STRONG)} strokeWidth={edgeWidth(0, 1, 1, 1.7)} />
      <ArrowHead x={454} y={142} dir="right" color={edgeColor(0, 1, 1, RULE_STRONG)} size={4.4} />
      <text x="340" y="130" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={edgeColor(0, 1, 1, MUTED)}>
        X = 1
      </text>

      {/* S1 -> S2 (X=0) */}
      <line x1="496" y1="182" x2="496" y2="242" stroke={edgeColor(1, 2, 0, RULE_STRONG)} strokeWidth={edgeWidth(1, 2, 0, 1.7)} />
      <ArrowHead x={496} y={244} dir="down" color={edgeColor(1, 2, 0, RULE_STRONG)} size={4.4} />
      <text x="514" y="218" fontFamily={MONO} fontSize="11" fontWeight="700" fill={edgeColor(1, 2, 0, MUTED)}>
        X = 0
      </text>

      {/* S2 -> S3 (X=1) */}
      <line x1="456" y1="286" x2="228" y2="286" stroke={edgeColor(2, 3, 1, RULE_STRONG)} strokeWidth={edgeWidth(2, 3, 1, 1.7)} />
      <ArrowHead x={226} y={286} dir="left" color={edgeColor(2, 3, 1, RULE_STRONG)} size={4.4} />
      <text x="340" y="308" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={edgeColor(2, 3, 1, MUTED)}>
        X = 1
      </text>

      {/* S3 -> S0 (X=0) */}
      <line x1="184" y1="246" x2="184" y2="186" stroke={edgeColor(3, 0, 0, RULE_STRONG)} strokeWidth={edgeWidth(3, 0, 0, 1.6)} />
      <ArrowHead x={184} y={184} dir="up" color={edgeColor(3, 0, 0, RULE_STRONG)} size={4.2} />
      <text x="166" y="218" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={edgeColor(3, 0, 0, MUTED)}>
        X = 0
      </text>

      {/* S2 -> S0 (X=0) — arco superior */}
      <path d="M 462 264 Q 340 190 222 162" fill="none" stroke={edgeColor(2, 0, 0, RULE_STRONG)} strokeWidth={edgeWidth(2, 0, 0, 1.5)} />
      <ArrowHead x={220} y={162} dir="left" color={edgeColor(2, 0, 0, RULE_STRONG)} size={3.8} />
      <rect x="316" y="182" width="48" height="20" fill={PAPER} />
      <text x="340" y="196" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={edgeColor(2, 0, 0, MUTED)}>
        X = 0
      </text>

      {/* S3 -> S1 (X=1) — arco inferior */}
      <path d="M 218 268 Q 340 242 460 166" fill="none" stroke={edgeColor(3, 1, 1, SIG_NQ)} strokeDasharray="5 3.2" strokeWidth={edgeWidth(3, 1, 1, 1.5)} />
      <ArrowHead x={462} y={165} dir="right" color={edgeColor(3, 1, 1, SIG_NQ)} size={3.8} />
      <rect x="316" y="220" width="48" height="20" fill={PAPER} />
      <text x="340" y="234" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={edgeColor(3, 1, 1, MUTED)}>
        X = 1
      </text>

      {/* Auto-laço S0 -> S0 (X=0) */}
      <path d="M 148 124 C 92 78 158 58 180 100" fill="none" stroke={edgeColor(0, 0, 0, SIG_NQ)} strokeWidth={edgeWidth(0, 0, 0, 1.55)} />
      <ArrowHead x={180} y={102} dir="down" color={edgeColor(0, 0, 0, SIG_NQ)} size={3.8} />
      <text x="112" y="84" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={edgeColor(0, 0, 0, MUTED)}>
        X = 0
      </text>

      {/* Auto-laço S1 -> S1 (X=1) */}
      <path d="M 532 124 C 588 78 522 58 500 100" fill="none" stroke={edgeColor(1, 1, 1, SIG_NQ)} strokeWidth={edgeWidth(1, 1, 1, 1.55)} />
      <ArrowHead x={500} y={102} dir="down" color={edgeColor(1, 1, 1, SIG_NQ)} size={3.8} />
      <text x="568" y="84" textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={edgeColor(1, 1, 1, MUTED)}>
        X = 1
      </text>

      {/* Controles discretos integrados diretamente ao SVG */}
      <line x1="28" y1="340" x2="652" y2="340" stroke={RULE} strokeWidth="0.9" />
      <text x="160" y="372" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={xVal === 1 ? SIG_Q : INK}>
        X
      </text>
      <ClickablePin
        x={182}
        y={368}
        r={9.5}
        label={xVal}
        active={xVal === 1}
        ariaLabel={`Alternar entrada X (atual ${xVal})`}
        onClick={() => setXVal((v) => (v === 1 ? 0 : 1))}
      />

      <text x="276" y="372" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={clk === 1 ? SIG_Q : SIG_CLK}>
        CLK
      </text>
      <ClickablePin
        x={298}
        y={368}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />

      <text x="392" y="372" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={MUTED}>
        RST
      </text>
      <ClickablePin
        x={414}
        y={368}
        r={9.5}
        label="0"
        active={false}
        ariaLabel="Reiniciar máquina para S0"
        onClick={() => setState(0)}
      />

      <text x="506" y="372" textAnchor="end" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill={yOut === 1 ? SIG_Q : MUTED}>
        Y
      </text>
      <OutputPin x={528} y={368} value={yOut} r={9} />
    </DiagramFigure>
  );
}

/**
 * 7.12b — Circuito sintetizado do detector Moore "101" com 2 D flip-flops e CLK explícito.
 */
export function FsmCircuitDiagram({
  caption = "Figura 7.10b: Síntese do detector Moore 101 com lógica combinacional e dois D flip-flops síncronos.",
}: DiagramProps) {
  const [state, setState] = useState<0 | 1 | 2 | 3>(0);
  const [xVal, setXVal] = useState<0 | 1>(1);
  const [clk, setClk] = useState<0 | 1>(0);

  const q1: 0 | 1 = ((state >> 1) & 1) as 0 | 1;
  const q0: 0 | 1 = (state & 1) as 0 | 1;
  const d1: 0 | 1 =
    (q1 === 0 && q0 === 1 && xVal === 0) || (q1 === 1 && q0 === 0 && xVal === 1) ? 1 : 0;
  const d0: 0 | 1 = xVal;
  const yOut: 0 | 1 = q1 === 1 && q0 === 1 ? 1 : 0;
  const wire = (on: boolean) => (on ? COBALT : RULE_STRONG);

  const toggleClk = () => {
    if (clk === 0) {
      setClk(1);
      setState(((d1 << 1) | d0) as 0 | 1 | 2 | 3);
    } else {
      setClk(0);
    }
  };

  return (
    <DiagramFigure viewBox="0 0 680 370" caption={caption}>
      <rect x="0" y="0" width="680" height="370" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Circuito combinacional e dois D flip-flops"
      />

      {/* Entrada X */}
      <text x="66" y="122" textAnchor="end" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(xVal === 1)}>
        X
      </text>
      <line x1="96" y1="118" x2="146" y2="118" stroke={wire(xVal === 1)} strokeWidth={xVal === 1 ? 2.1 : 1.7} />
      <ClickablePin
        x={86}
        y={118}
        r={9.5}
        label={xVal}
        active={xVal === 1}
        ariaLabel={`Alternar entrada X (atual ${xVal})`}
        onClick={() => setXVal((v) => (v === 1 ? 0 : 1))}
      />
      <Junction x={118} y={118} color={wire(xVal === 1)} r={3.4} />

      {/* Bloco lógica D₁ ampliado */}
      <rect x="146" y="80" width="200" height="76" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.65" />
      <text x="246" y="112" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>
        {renderSvgText("D_1 = ¬Q_1·Q_0·¬X")}
      </text>
      <text x="246" y="134" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={SIG_Q}>
        {renderSvgText("+ Q_1·¬Q_0·X")}
      </text>

      {/* D₁ -> FF Q₁ */}
      <line x1="346" y1="114" x2="404" y2="114" stroke={wire(d1 === 1)} strokeWidth={d1 === 1 ? 2.1 : 1.7} />
      <rect x="404" y="80" width="92" height="68" fill={q1 === 1 ? COBALT_WASH : PAPER_SUBTLE} stroke={q1 === 1 ? COBALT_DARK : INK} strokeWidth="1.75" />
      <text x="450" y="109" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={q1 === 1 ? SIG_Q : INK}>
        {renderSvgText("FF Q_1")}
      </text>
      <text x="450" y="130" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={q1 === 1 ? SIG_Q : MUTED}>
        {q1}
      </text>
      <polygon points="404,126 416,133 404,140" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      {/* D₀ = X -> FF Q₀ */}
      <path d="M 118 118 L 118 204 L 404 204" fill="none" stroke={wire(d0 === 1)} strokeWidth={d0 === 1 ? 2.1 : 1.7} />
      <text x="246" y="192" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={wire(d0 === 1)}>
        {renderSvgText("D_0 = X")}
      </text>
      <rect x="404" y="176" width="92" height="68" fill={q0 === 1 ? COBALT_WASH : PAPER_SUBTLE} stroke={q0 === 1 ? COBALT_DARK : INK} strokeWidth="1.75" />
      <text x="450" y="205" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={q0 === 1 ? SIG_Q : INK}>
        {renderSvgText("FF Q_0")}
      </text>
      <text x="450" y="226" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill={q0 === 1 ? SIG_Q : MUTED}>
        {q0}
      </text>
      <polygon points="404,222 416,229 404,236" fill="none" stroke={SIG_CLK_EDGE} strokeWidth="1.5" />

      {/* CLK explícito distribuído para ambos os FFs */}
      <text x="66" y="274" textAnchor="end" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={wire(clk === 1)}>
        CLK
      </text>
      <path d="M 96 270 L 376 270 L 376 133 L 404 133" fill="none" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2.1 : 1.7} />
      <ClickablePin
        x={86}
        y={270}
        r={9.5}
        label={clk}
        active={clk === 1}
        ariaLabel={`Alternar CLK (atual ${clk})`}
        onClick={toggleClk}
      />
      <Junction x={376} y={229} color={wire(clk === 1)} r={3.4} />
      <line x1="376" y1="229" x2="404" y2="229" stroke={wire(clk === 1)} strokeWidth={clk === 1 ? 2.1 : 1.7} />

      {/* Saída Y = Q₁ · Q₀ */}
      <path d="M 496 114 L 542 114 L 542 152 L 554 152" fill="none" stroke={wire(q1 === 1)} strokeWidth={q1 === 1 ? 2.1 : 1.7} />
      <path d="M 496 210 L 542 210 L 542 172 L 554 172" fill="none" stroke={wire(q0 === 1)} strokeWidth={q0 === 1 ? 2.1 : 1.7} />
      <AndGate x={554} y={162} w={54} h={38} strokeWidth={1.8} active={yOut === 1} />
      <line x1="608" y1="162" x2="624" y2="162" stroke={wire(yOut === 1)} strokeWidth={yOut === 1 ? 2.2 : 1.7} />
      <OutputPin x={634} y={162} value={yOut} r={9} />
      <text x="650" y="167" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={wire(yOut === 1)}>
        Y
      </text>

      {/* Realimentação separada de Q₁ e Q₀ para a lógica combinacional */}
      <path d="M 514 114 L 514 298 L 222 298 L 222 156" fill="none" stroke={wire(q1 === 1)} strokeWidth={q1 === 1 ? 1.85 : 1.5} />
      <Junction x={514} y={114} color={wire(q1 === 1)} r={3.2} />
      <path d="M 528 210 L 528 318 L 270 318 L 270 156" fill="none" stroke={wire(q0 === 1)} strokeWidth={q0 === 1 ? 1.85 : 1.5} />
      <Junction x={528} y={210} color={wire(q0 === 1)} r={3.2} />
      <text x="394" y="340" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={MUTED}>
        {renderSvgText("realimentação separada: Q_1 e Q_0")}
      </text>
    </DiagramFigure>
  );
}

/**
 * 7.14a — Célula SRAM estática de 6 transistores (6T).
 */
export function SramCellDiagram({
  caption = "Figura 7.11a: Célula SRAM 6T formada por dois inversores CMOS e dois transistores de acesso.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 350" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Célula SRAM: 6 transistores (6T)"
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
 * 7.14b — Célula DRAM dinâmica 1T1C.
 */
export function DramCellDiagram({
  caption = "Figura 7.11b: Célula DRAM 1T1C: transistor de acesso M1 controlado por WL conecta a bitline BL ao capacitor de armazenamento.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 60 680 248" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />
      <OpenHeader y={32} title="Célula DRAM: 1 transistor e 1 capacitor (1T1C)" />

      <g transform="translate(170, 0)">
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
      </g>
    </DiagramFigure>
  );
}

/**
 * 7.14c — Decaimento da carga do capacitor da DRAM e ciclos periódicos de refresh.
 */
export function DramRefreshDiagram({
  caption = "Figura 7.11c: Carga do capacitor DRAM ao longo do tempo: a tensão decai por fuga e é restaurada a cada ciclo de refresh antes de cruzar o limiar de leitura (~64 ms).",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 60 680 250" caption={caption}>
      <rect x="0" y="0" width="680" height="350" fill={PAPER} />

      <g transform="translate(-150, 0)">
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
      </g>
    </DiagramFigure>
  );
}

/**
 * 7.15 — Organização matricial 2D de RAM com CS/WE como entradas, Dados[7:0] bidirecional e 8 planos.
 */
export function RamMatrixOrganizationDiagram({
  caption = "Figura 7.12: Organização matricial 2D de uma RAM de 1 MiB com oito planos paralelos de bits por coluna.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 410" caption={caption}>
      <rect x="0" y="0" width="680" height="410" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Organização matricial 2D da RAM: 1 MiB"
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
  caption = "Figura 7.14a: Matriz Mask ROM NOR 4×4 com resistores pull-up nas bitlines e inversores de saída.",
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
      <OpenHeader
        y={32}
        title="Mask ROM NOR 4 × 4: pull-up e inversores de saída"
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
  caption = "Figura 7.14b: Corte transversal de um transistor MOSFET de porta flutuante para memória não volátil.",
}: DiagramProps) {
  return (
    <DiagramFigure viewBox="0 0 680 370" caption={caption}>
      <rect x="0" y="0" width="680" height="370" fill={PAPER} />
      <OpenHeader
        y={32}
        title="Flash / EEPROM: célula de porta flutuante"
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
