import { useState } from "react";
import { renderRichText, renderSvgText } from "../RichText";
import {
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  DiagramFigure,
  DiagramProps,
  INK,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
  SERIF,
  useSvgPrefix,
} from "./diagramTheme";
import { NandGate as SharedNandGate, NotGate } from "./LogicGates";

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
 * Símbolo geométrico de porta NAND (30×24, bolha 6px) delegando à biblioteca compartilhada.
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
  return (
    <SharedNandGate
      x={x}
      y={cy}
      w={30}
      h={24}
      bubbleR={3}
      highlight={highlight}
      label={label}
    />
  );
}

/**
 * 5.4.3: Margens de ruído e limiares de tensão LVTTL/CMOS de 3,3 V em escala vertical linear (60 px/V).
 */
export function OhmsLawCircuitDiagram({
  caption = "Figura 5.23: Limiares e margens de ruído da interface LVTTL/CMOS de 3,3 V (JEDEC JESD8C).",
}: DiagramProps) {
  const prefix = useSvgPrefix("ch05-nm");
  const yOf = (v: number) => 274 - v * 60;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 44 680 246" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <defs>
          <pattern
            id={`${prefix}-hatch`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke={RULE_STRONG} strokeWidth="0.9" opacity="0.55" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="680" height="340" fill={PAPER} />

        {/* Cabeçalhos das colunas */}
        <text x="198" y="64" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          SAÍDA CMOS (Transmissor)
        </text>
        <text x="482" y="64" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          ENTRADA CMOS (Receptor)
        </text>

        {/* Faixas sombreadas das margens de ruído entre as colunas */}
        <rect x="256" y={yOf(2.4)} width="168" height={yOf(2.0) - yOf(2.4)} fill={COBALT_WASH} opacity="0.7" />
        <rect x="256" y={yOf(0.8)} width="168" height={yOf(0.4) - yOf(0.8)} fill={PAPER_SUBTLE} opacity="0.9" />

        {/* Linhas-guia horizontais proporcionais */}
        <line x1="140" y1={yOf(3.3)} x2="540" y2={yOf(3.3)} stroke={RULE} strokeWidth="0.9" strokeDasharray="3 3" />
        <line x1="256" y1={yOf(2.4)} x2="424" y2={yOf(2.4)} stroke={COBALT} strokeWidth="1" strokeDasharray="3 2.5" />
        <line x1="256" y1={yOf(2.0)} x2="424" y2={yOf(2.0)} stroke={COBALT} strokeWidth="1" strokeDasharray="3 2.5" />
        <line x1="256" y1={yOf(0.8)} x2="424" y2={yOf(0.8)} stroke={INK} strokeWidth="1" strokeDasharray="3 2.5" />
        <line x1="256" y1={yOf(0.4)} x2="424" y2={yOf(0.4)} stroke={INK} strokeWidth="1" strokeDasharray="3 2.5" />
        <line x1="140" y1={yOf(0.0)} x2="540" y2={yOf(0.0)} stroke={RULE} strokeWidth="0.9" strokeDasharray="3 3" />

        {/* Barra esquerda: Saída CMOS (x=140..256) */}
        <rect x="140" y={yOf(3.3)} width="116" height={yOf(2.4) - yOf(3.3)} fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.2" />
        <text x="198" y="100" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          1 lógico
        </text>
        <text x="198" y="114" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={COBALT_DARK}>
          2,4 V a 3,3 V
        </text>

        <rect x="140" y={yOf(2.4)} width="116" height={yOf(0.4) - yOf(2.4)} fill={PAPER} stroke={RULE_STRONG} strokeWidth="0.9" strokeDasharray="3 2" />
        <text x="198" y="182" textAnchor="middle" fontFamily={SERIF} fontSize="9.8" fontStyle="italic" fill={MUTED}>
          Faixa de transição
        </text>
        <text x="198" y="196" textAnchor="middle" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
          (não garantida)
        </text>

        <rect x="140" y={yOf(0.4)} width="116" height={yOf(0.0) - yOf(0.4)} fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
        <text x="198" y="265" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          0 lógico (≤ 0,4 V)
        </text>

        {/* Barra direita: Entrada CMOS (x=424..540) */}
        <rect x="424" y={yOf(3.3)} width="116" height={yOf(2.0) - yOf(3.3)} fill={COBALT_WASH} stroke={COBALT} strokeWidth="1.2" />
        <text x="482" y="111" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={COBALT_DARK}>
          1 lógico
        </text>
        <text x="482" y="125" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={COBALT_DARK}>
          2,0 V a 3,3 V
        </text>

        <rect x="424" y={yOf(2.0)} width="116" height={yOf(0.8) - yOf(2.0)} fill={`url(#${prefix}-hatch)`} stroke={RULE_STRONG} strokeWidth="1.1" strokeDasharray="3 2" />
        <rect x="434" y="170" width="96" height="40" fill={PAPER} opacity="0.92" />
        <text x="482" y="183" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
          FAIXA PROIBIDA
        </text>
        <text x="482" y="196" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="600" fill={MUTED}>
          0,8 V – 2,0 V
        </text>
        <text x="482" y="207" textAnchor="middle" fontFamily={SERIF} fontSize="8.8" fontStyle="italic" fill={MUTED}>
          estado indefinido
        </text>

        <rect x="424" y={yOf(0.8)} width="116" height={yOf(0.0) - yOf(0.8)} fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
        <text x="482" y="247" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill={INK}>
          0 lógico
        </text>
        <text x="482" y="261" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fill={INK}>
          0,0 V a 0,8 V
        </text>

        {/* Ticks lineares discretos na lateral externa da barra de saída */}
        {[0.0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.2, 3.3].map((v) => (
          <line
            key={v}
            x1="135"
            y1={yOf(v)}
            x2="140"
            y2={yOf(v)}
            stroke={RULE_STRONG}
            strokeWidth="0.9"
          />
        ))}

        {/* Rótulos de tensão à esquerda (Saída) */}
        <text x="130" y={yOf(3.3) + 3} textAnchor="end" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={INK}>
          3,3 V · VDD
        </text>
        <text x="130" y={yOf(2.4) + 3} textAnchor="end" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("2,4 V · V_OH")}
        </text>
        <text x="130" y={yOf(0.4) + 3} textAnchor="end" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={INK}>
          {renderSvgText("0,4 V · V_OL")}
        </text>
        <text x="130" y={yOf(0.0) + 3} textAnchor="end" fontFamily={MONO} fontSize="8.3" fill={MUTED}>
          0,0 V · GND
        </text>

        {/* Rótulos de tensão à direita (Entrada) */}
        <text x="550" y={yOf(3.3) + 3} textAnchor="start" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={INK}>
          3,3 V · VDD
        </text>
        <text x="550" y={yOf(2.0) + 3} textAnchor="start" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("2,0 V · V_IH")}
        </text>
        <text x="550" y={yOf(0.8) + 3} textAnchor="start" fontFamily={MONO} fontSize="8.3" fontWeight="700" fill={INK}>
          {renderSvgText("0,8 V · V_IL")}
        </text>
        <text x="550" y={yOf(0.0) + 3} textAnchor="start" fontFamily={MONO} fontSize="8.3" fill={MUTED}>
          0,0 V · GND
        </text>

        {/* Chaves ortogonais e rótulos para NM_H e NM_L */}
        <path
          d={`M 270 ${yOf(2.4)} L 264 ${yOf(2.4)} L 264 ${yOf(2.0)} L 270 ${yOf(2.0)}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.25"
        />
        <path
          d={`M 410 ${yOf(2.4)} L 416 ${yOf(2.4)} L 416 ${yOf(2.0)} L 410 ${yOf(2.0)}`}
          fill="none"
          stroke={COBALT_DARK}
          strokeWidth="1.25"
        />
        <text x="340" y="145" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
          {renderSvgText("NM_H = 0,4 V")}
        </text>

        <path
          d={`M 270 ${yOf(0.8)} L 264 ${yOf(0.8)} L 264 ${yOf(0.4)} L 270 ${yOf(0.4)}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.25"
        />
        <path
          d={`M 410 ${yOf(0.8)} L 416 ${yOf(0.8)} L 416 ${yOf(0.4)} L 410 ${yOf(0.4)}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.25"
        />
        <text x="340" y="241" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
          {renderSvgText("NM_L = 0,4 V")}
        </text>

        </svg>
      {caption && (
        <figcaption className="diagram-caption">
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * 5.4.1: Inversor CMOS NOT (2T) em figura única e interativa: o pino A alterna
 * entre A = 0 (pMOS conduz, Y = VDD) e A = 1 (nMOS conduz, Y = GND).
 */
export function CmosNotDiagram({
  caption = "Figura 5.21: Inversor NOT CMOS (2T): com A = 0 o pMOS liga Y a VDD; com A = 1 o nMOS liga Y a GND.",
}: DiagramProps) {
  const [a, setA] = useState<0 | 1>(0);
  const pmosClosed = a === 0;
  const nmosClosed = a === 1;
  const y: 0 | 1 = pmosClosed ? 1 : 0;
  const topColor = pmosClosed ? COBALT_DARK : MUTED;
  const botColor = nmosClosed ? COBALT_DARK : MUTED;
  const toggleA = () => setA((v) => (v === 1 ? 0 : 1));

  return (
    <DiagramFigure viewBox="0 0 680 314" caption={caption}>
      <rect x="0" y="0" width="680" height="314" fill={PAPER} />

      {/* Trilho VDD */}
      <text x="300" y="42" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={topColor}>
        VDD
      </text>
      <line x1="266" y1="48" x2="334" y2="48" stroke={topColor} strokeWidth="1.6" />
      <line
        x1="300"
        y1="48"
        x2="300"
        y2="76"
        stroke={topColor}
        strokeWidth={pmosClosed ? "1.9" : "1.2"}
        strokeDasharray={pmosClosed ? undefined : "3 2.5"}
      />

      {/* pMOS (PUN) */}
      <g opacity={pmosClosed ? 1 : 0.55}>
        <MosSymbol cx={300} yTop={76} kind="pmos" gateLabel="" closed={pmosClosed} />
      </g>
      <line
        x1="300"
        y1="102"
        x2="300"
        y2="146"
        stroke={topColor}
        strokeWidth={pmosClosed ? "1.9" : "1.2"}
        strokeDasharray={pmosClosed ? undefined : "3 2.5"}
      />
      <text x="320" y="88" fontFamily={MONO} fontSize="8" fontWeight="700" fill={topColor}>
        pMOS (PUN)
      </text>
      <text x="320" y="100" fontFamily={MONO} fontSize="7.4" fill={topColor}>
        {pmosClosed ? "FECHADO" : "ABERTO (isola VDD)"}
      </text>

      {/* Pino A clicável e barramento de gate */}
      <text x="108" y="151" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill={a === 1 ? COBALT_DARK : INK}>
        A
      </text>
      <g
        role="button"
        tabIndex={0}
        aria-label={`Alternar entrada A (atual ${a})`}
        onClick={toggleA}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleA();
          }
        }}
        style={{ cursor: "pointer", outline: "none" }}
      >
        <circle
          cx="140"
          cy="146"
          r="14"
          fill="none"
          stroke={a === 1 ? COBALT : RULE_STRONG}
          strokeDasharray="2.5 2"
          strokeWidth="1"
          opacity="0.75"
        />
        <circle
          cx="140"
          cy="146"
          r="10.5"
          fill={a === 1 ? COBALT : PAPER}
          stroke={a === 1 ? COBALT_DARK : INK}
          strokeWidth="1.6"
        />
        <text
          x="140"
          y="149.8"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill={a === 1 ? PAPER : INK}
          style={{ pointerEvents: "none" }}
        >
          {a}
        </text>
      </g>
      <line x1="154" y1="146" x2="200" y2="146" stroke={a === 1 ? COBALT_DARK : INK} strokeWidth="1.4" />
      <line x1="200" y1="89" x2="200" y2="203" stroke={a === 1 ? COBALT_DARK : INK} strokeWidth="1.3" />
      <circle cx="200" cy="146" r="2.2" fill={a === 1 ? COBALT_DARK : INK} />
      <line x1="200" y1="89" x2="276" y2="89" stroke={a === 1 ? COBALT_DARK : INK} strokeWidth="1.3" />
      <line x1="200" y1="203" x2="276" y2="203" stroke={a === 1 ? COBALT_DARK : INK} strokeWidth="1.3" />

      {/* Nó de saída Y */}
      <circle cx="300" cy="146" r="3.2" fill={COBALT_DARK} />
      <line x1="300" y1="146" x2="452" y2="146" stroke={COBALT_DARK} strokeWidth="1.8" />
      <circle
        cx="464"
        cy="146"
        r="10.5"
        fill={y === 1 ? COBALT : PAPER}
        stroke={y === 1 ? COBALT_DARK : RULE_STRONG}
        strokeWidth="1.6"
      />
      <text
        x="464"
        y="149.8"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="10.5"
        fontWeight="700"
        fill={y === 1 ? PAPER : INK}
      >
        {y}
      </text>
      <text x="484" y="150" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
        {`Y = ${y} (${y === 1 ? "VDD" : "GND"})`}
      </text>

      {/* nMOS (PDN) */}
      <line
        x1="300"
        y1="146"
        x2="300"
        y2="190"
        stroke={botColor}
        strokeWidth={nmosClosed ? "1.9" : "1.2"}
        strokeDasharray={nmosClosed ? undefined : "3 2.5"}
      />
      <g opacity={nmosClosed ? 1 : 0.55}>
        <MosSymbol cx={300} yTop={190} kind="nmos" gateLabel="" closed={nmosClosed} />
      </g>
      <line
        x1="300"
        y1="216"
        x2="300"
        y2="250"
        stroke={botColor}
        strokeWidth={nmosClosed ? "1.9" : "1.2"}
        strokeDasharray={nmosClosed ? undefined : "3 2.5"}
      />
      <text x="320" y="201" fontFamily={MONO} fontSize="8" fontWeight="700" fill={botColor}>
        nMOS (PDN)
      </text>
      <text x="320" y="213" fontFamily={MONO} fontSize="7.4" fill={botColor}>
        {nmosClosed ? "FECHADO" : "ABERTO (isola GND)"}
      </text>

      {/* GND */}
      <line x1="284" y1="250" x2="316" y2="250" stroke={botColor} strokeWidth="1.5" />
      <line x1="289" y1="256" x2="311" y2="256" stroke={botColor} strokeWidth="1.2" />
      <text x="300" y="274" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={botColor}>
        GND
      </text>

      <text x="340" y="298" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={pmosClosed ? COBALT_DARK : INK}>
        {pmosClosed
          ? "pMOS fecha VDD → Y e nMOS isola GND"
          : "nMOS fecha Y → GND e pMOS isola VDD"}
      </text>
    </DiagramFigure>
  );
}

/**
 * 5.4.2: Esquemas completos em CMOS para NAND (4T) e NOR (4T) em figuras separadas.
 */
function CmosGateFigure({
  kind,
  caption,
}: {
  kind: "nand" | "nor";
  caption: string;
}) {
  const isNand = kind === "nand";

  return (
    <figure className="diagram-figure">
      <svg viewBox="100 35 480 232" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="100" y="35" width="480" height="232" fill={PAPER} />

        {isNand ? (
          <>
            {/* VDD */}
            <text x="340" y="63" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              VDD
            </text>
            <line x1="282" y1="68" x2="398" y2="68" stroke={COBALT_DARK} strokeWidth="1.6" />
            <line x1="296" y1="68" x2="296" y2="86" stroke={INK} strokeWidth="1.2" />
            <line x1="384" y1="68" x2="384" y2="86" stroke={INK} strokeWidth="1.2" />

            {/* 2 pMOS em paralelo */}
            <MosSymbol cx={296} yTop={86} kind="pmos" gateLabel="A" />
            <MosSymbol cx={384} yTop={86} kind="pmos" gateLabel="B" />
            <path d="M 296 112 L 296 128 L 384 128 L 384 112" fill="none" stroke={INK} strokeWidth="1.2" />
            <line x1="340" y1="128" x2="340" y2="160" stroke={INK} strokeWidth="1.2" />

            {/* Nó Y */}
            <circle cx="340" cy="144" r="2.8" fill={COBALT_DARK} />
            <line x1="340" y1="144" x2="400" y2="144" stroke={COBALT_DARK} strokeWidth="1.3" />
            <text x="406" y="147" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
              Y = ¬(A·B)
            </text>

            {/* 2 nMOS em série */}
            <MosSymbol cx={340} yTop={160} kind="nmos" gateLabel="A" />
            <line x1="340" y1="186" x2="340" y2="196" stroke={INK} strokeWidth="1.2" />
            <MosSymbol cx={340} yTop={196} kind="nmos" gateLabel="B" />
            <line x1="340" y1="222" x2="340" y2="238" stroke={INK} strokeWidth="1.2" />

            {/* GND */}
            <line x1="326" y1="238" x2="354" y2="238" stroke={INK} strokeWidth="1.4" />
            <line x1="331" y1="243" x2="349" y2="243" stroke={INK} strokeWidth="1.2" />
            <text x="340" y="255" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
              GND
            </text>
          </>
        ) : (
          <>
            {/* VDD */}
            <text x="340" y="63" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
              VDD
            </text>
            <line x1="312" y1="68" x2="368" y2="68" stroke={COBALT_DARK} strokeWidth="1.6" />
            <line x1="340" y1="68" x2="340" y2="76" stroke={INK} strokeWidth="1.2" />

            {/* 2 pMOS em série */}
            <MosSymbol cx={340} yTop={76} kind="pmos" gateLabel="A" />
            <line x1="340" y1="102" x2="340" y2="110" stroke={INK} strokeWidth="1.2" />
            <MosSymbol cx={340} yTop={110} kind="pmos" gateLabel="B" />
            <line x1="340" y1="136" x2="340" y2="162" stroke={INK} strokeWidth="1.2" />

            {/* Nó Y */}
            <circle cx="340" cy="148" r="2.8" fill={COBALT_DARK} />
            <line x1="340" y1="148" x2="400" y2="148" stroke={COBALT_DARK} strokeWidth="1.3" />
            <text x="406" y="151" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={COBALT_DARK}>
              Y = ¬(A+B)
            </text>

            {/* 2 nMOS em paralelo */}
            <path d="M 296 174 L 296 162 L 384 162 L 384 174" fill="none" stroke={INK} strokeWidth="1.2" />
            <MosSymbol cx={296} yTop={174} kind="nmos" gateLabel="A" />
            <MosSymbol cx={384} yTop={174} kind="nmos" gateLabel="B" />
            <path d="M 296 200 L 296 220 L 384 220 L 384 200" fill="none" stroke={INK} strokeWidth="1.2" />
            <line x1="340" y1="220" x2="340" y2="238" stroke={INK} strokeWidth="1.2" />

            {/* GND */}
            <line x1="326" y1="238" x2="354" y2="238" stroke={INK} strokeWidth="1.4" />
            <line x1="331" y1="243" x2="349" y2="243" stroke={INK} strokeWidth="1.2" />
            <text x="340" y="255" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
              GND
            </text>
          </>
        )}
      </svg>
      {caption && (
        <figcaption className="diagram-caption">
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}

export function CmosNandDiagram({
  caption = "Figura 5.22a: NAND (4T): pMOS em paralelo na PUN e nMOS em série na PDN.",
}: DiagramProps) {
  return <CmosGateFigure kind="nand" caption={caption} />;
}

export function CmosNorDiagram({
  caption = "Figura 5.22b: NOR (4T): pMOS em série na PUN e nMOS em paralelo na PDN.",
}: DiagramProps) {
  return <CmosGateFigure kind="nor" caption={caption} />;
}

/**
 * 5.5: Custo em transistores — figuras separadas para AND, AOI21 e XOR.
 */
export function CmosAndDiagram({
  caption = "Figura 5.24a: AND com 6T = NAND (4T) + NOT (2T) em dois estágios.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 320" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="320" fill={PAPER} />

        <text x="34" y="38" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          AND = NAND + NOT
        </text>
        <text x="646" y="38" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          6T
        </text>

        {/* Esquema NAND -> NOT */}
        <text x="253" y="101" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="253" y="117" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          B
        </text>
        <line x1="263" y1="98" x2="285" y2="98" stroke={INK} strokeWidth="1.2" />
        <line x1="263" y1="114" x2="285" y2="114" stroke={INK} strokeWidth="1.2" />
        <NandGate x={285} cy={106} label="4T" />
        <line x1="315" y1="106" x2="347" y2="106" stroke={INK} strokeWidth="1.2" />

        {/* NOT símbolo */}
        <NotGate x={347} y={106} w={28} h={22} bubbleR={3} label="2T" />
        <line x1="375" y1="106" x2="401" y2="106" stroke={COBALT_DARK} strokeWidth="1.25" />
        <text x="405" y="109" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          A·B
        </text>

        {/* Cartão explicativo */}
        <rect x="249" y="156" width="182" height="148" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
        <text x="259" y="176" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={INK}>
          POR QUE 2 ESTÁGIOS?
        </text>
        <text x="259" y="196" fontFamily={SERIF} fontSize="10.5" fill={INK}>
          Em CMOS, cada estágio
        </text>
        <text x="259" y="210" fontFamily={SERIF} fontSize="10.5" fill={INK}>
          inverte o sinal naturalmente
        </text>
        <text x="259" y="224" fontFamily={SERIF} fontSize="10.5" fill={INK}>
          (NAND e NOR usam 4T).
        </text>
        <line x1="259" y1="238" x2="419" y2="238" stroke={RULE} strokeWidth="0.8" />
        <text x="259" y="256" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          NAND (4T) + NOT (2T) = 6T
        </text>
        <text x="259" y="274" fontFamily={MONO} fontSize="8" fill={MUTED}>
          Custo: +2 transistores
        </text>
        <text x="259" y="289" fontFamily={MONO} fontSize="8" fill={MUTED}>
          e 2 atrasos de propagação.
        </text>
      </svg>
      {caption && (
        <figcaption className="diagram-caption">
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}

export function CmosAoiDiagram({
  caption = "Figura 5.24b: Porta composta AOI ¬(A·B + C) com 6T em um único estágio.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 320" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="320" fill={PAPER} />

        <text x="34" y="38" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          AOI ¬(A·B + C)
        </text>
        <text x="646" y="38" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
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
      </svg>
      {caption && (
        <figcaption className="diagram-caption">
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}

export function CmosXorVariantsDiagram({
  caption = "Figura 5.24c: XOR de 16T em quatro NANDs, 12T em CMOS com AOI22 ou 8–12T com transmission gates.",
}: DiagramProps) {
  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 320" className="diagram-svg" role="img" aria-label={caption.replace(/_/g, " ")}>
        <rect x="0" y="0" width="680" height="320" fill={PAPER} />

        <text x="34" y="38" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
          XOR: 16T vs. OTIMIZADO
        </text>
        <text x="646" y="38" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={COBALT_DARK}>
          16T · 12T · 8–12T
        </text>

        {/* Rede 4x NAND com fios 100% ortogonais */}
        <text x="249" y="84" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          A
        </text>
        <text x="249" y="146" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          B
        </text>

        {/* N1 central esquerda */}
        <NandGate x={281} cy={112} label="1" />
        {/* Fios de A e B para N1, N2 e N3 */}
        <path d="M 259 81 L 327 81" fill="none" stroke={INK} strokeWidth="1.1" />
        <path d="M 269 81 L 269 107 L 281 107" fill="none" stroke={INK} strokeWidth="1.1" />
        <circle cx="269" cy="81" r="2" fill={INK} />

        <path d="M 259 143 L 327 143" fill="none" stroke={INK} strokeWidth="1.1" />
        <path d="M 269 143 L 269 117 L 281 117" fill="none" stroke={INK} strokeWidth="1.1" />
        <circle cx="269" cy="143" r="2" fill={INK} />

        {/* Saída de N1 ramificando para N2 e N3 */}
        <path d="M 311 112 L 319 112 L 319 91 L 327 91" fill="none" stroke={INK} strokeWidth="1.1" />
        <path d="M 319 112 L 319 133 L 327 133" fill="none" stroke={INK} strokeWidth="1.1" />
        <circle cx="319" cy="112" r="2" fill={INK} />

        <NandGate x={327} cy={86} label="2" />
        <NandGate x={327} cy={138} label="3" />

        {/* Saídas de N2 e N3 para N4 */}
        <path d="M 357 86 L 369 86 L 369 107 L 377 107" fill="none" stroke={INK} strokeWidth="1.1" />
        <path d="M 357 138 L 369 138 L 369 117 L 377 117" fill="none" stroke={INK} strokeWidth="1.1" />
        <NandGate x={377} cy={112} label="4" highlight />
        <line x1="407" y1="112" x2="414" y2="112" stroke={COBALT_DARK} strokeWidth="1.2" />
        <text x="417" y="115" fontFamily={MONO} fontSize="7.8" fontWeight="700" fill={COBALT_DARK}>
          A⊕B
        </text>

        <text x="340" y="172" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
          4 × NAND = 16T · 3 estágios
        </text>

        {/* Tabela comparativa fechada */}
        <rect x="249" y="186" width="182" height="124" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <rect x="249" y="186" width="182" height="22" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="1" />
        <text x="259" y="200.5" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
          TOPOLOGIA XOR
        </text>
        <text x="421" y="200.5" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill={INK}>
          CUSTO
        </text>

        <line x1="249" y1="242" x2="431" y2="242" stroke={RULE} strokeWidth="0.8" />
        <text x="259" y="224" fontFamily={MONO} fontSize="8.2" fill={INK}>
          4 × NAND padrão
        </text>
        <text x="421" y="224" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={MUTED}>
          16T (3 est.)
        </text>
        <text x="259" y="236" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          Modular, porém lento
        </text>

        <line x1="249" y1="276" x2="431" y2="276" stroke={RULE} strokeWidth="0.8" />
        <text x="259" y="258" fontFamily={MONO} fontSize="8.2" fill={INK}>
          CMOS complementar
        </text>
        <text x="421" y="258" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
          12T (c/ ¬A,¬B)
        </text>
        <text x="259" y="270" fontFamily={MONO} fontSize="7.4" fill={MUTED}>
          2 estágios (inversores + AOI22)
        </text>

        <rect x="250" y="277" width="180" height="32" fill={COBALT_WASH} />
        <text x="259" y="292" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          Transmission-gate
        </text>
        <text x="421" y="292" textAnchor="end" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={COBALT_DARK}>
          8T a 12T
        </text>
        <text x="259" y="304" fontFamily={MONO} fontSize="7.4" fill={INK}>
          Chaves nMOS // pMOS
        </text>
        <rect x="249" y="186" width="182" height="124" fill="none" stroke={RULE_STRONG} strokeWidth="1" />
      </svg>
      {caption && (
        <figcaption className="diagram-caption">
          {renderRichText(caption)}
        </figcaption>
      )}
    </figure>
  );
}
