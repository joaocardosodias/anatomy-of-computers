import React, { useState } from "react";
import { AnimatedWire, PetzoldGround } from "./Ch05AnimatedCircuits";

/* ==========================================================================
   Laboratórios interativos da Seção 5.3:
   - FIGURA 5.19: StrongWeakComparisonDiagram (níveis fortes e fracos lado a lado)
   - FIGURA 5.20: PullUpVsCmosDemo (pull-up resistivo vs. par complementar CMOS)

   Regras: zero timers/setInterval, apenas animações CSS contínuas do estado
   selecionado e variáveis CSS do tema para funcionar em claro e escuro.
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

const VDD = 3.3;
const VTH = 0.7;

function fmt(v: number, digits = 1): string {
  return v.toFixed(digits).replace(".", ",");
}

function useSvgId(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

/**
 * Símbolo IEEE de MOSFET (linha de canal, vão do óxido, barra de gate e
 * bolinha de inversão para pMOS). Cor ACCENT quando fechado, INK quando aberto.
 */
function MosfetSymbol({
  cx,
  cy,
  kind,
  closed,
  orientation = "vertical",
  gateEnd,
  pinched = false,
}: {
  cx: number;
  cy: number;
  kind: "nmos" | "pmos";
  closed: boolean;
  orientation?: "vertical" | "horizontal";
  gateEnd?: number;
  pinched?: boolean;
}) {
  const stroke = closed ? ACCENT : INK;

  if (orientation === "horizontal") {
    // Terminais em (cx - 28, cy) e (cx + 28, cy); gate entra por cima em x = cx
    const chanY = cy - 9;
    const plateY = cy - 16;
    const stemTop = gateEnd ?? cy - 42;
    return (
      <g style={{ transition: "stroke 0.2s ease" }}>
        {/* Terminais esquerdo e direito dobrando até o canal */}
        <line x1={cx - 28} y1={cy} x2={cx - 18} y2={cy} stroke={stroke} strokeWidth="1.9" />
        <line x1={cx - 18} y1={cy} x2={cx - 18} y2={chanY} stroke={stroke} strokeWidth="1.9" />
        <line x1={cx + 28} y1={cy} x2={cx + 18} y2={cy} stroke={stroke} strokeWidth="1.9" />
        <line x1={cx + 18} y1={cy} x2={cx + 18} y2={chanY} stroke={stroke} strokeWidth="1.9" />

        {/* Canal horizontal */}
        {pinched ? (
          <>
            <line x1={cx - 21} y1={chanY} x2={cx - 5} y2={chanY} stroke={ACCENT} strokeWidth="2.2" />
            <line x1={cx + 5} y1={chanY} x2={cx + 21} y2={chanY} stroke={MUTED} strokeWidth="1.8" strokeDasharray="3 2.5" />
            <line x1={cx - 4} y1={chanY - 4} x2={cx + 4} y2={chanY + 4} stroke={INK} strokeWidth="1.6" />
            <line x1={cx + 4} y1={chanY - 4} x2={cx - 4} y2={chanY + 4} stroke={INK} strokeWidth="1.6" />
          </>
        ) : (
          <line
            x1={cx - 21}
            y1={chanY}
            x2={cx + 21}
            y2={chanY}
            stroke={stroke}
            strokeWidth={closed ? 2.6 : 1.7}
            strokeDasharray={closed ? undefined : "4 3"}
          />
        )}

        {/* Barra de gate (separada pelo vão do óxido) */}
        <line x1={cx - 18} y1={plateY} x2={cx + 18} y2={plateY} stroke={stroke} strokeWidth="2.2" />

        {/* Bolha de inversão no pMOS + fio do gate */}
        {kind === "pmos" ? (
          <>
            <circle
              cx={cx}
              cy={plateY - 5.2}
              r="4.2"
              fill={PAPER}
              stroke={stroke}
              strokeWidth="1.5"
            />
            <line x1={cx} y1={stemTop} x2={cx} y2={plateY - 9.4} stroke={stroke} strokeWidth="1.7" />
          </>
        ) : (
          <line x1={cx} y1={stemTop} x2={cx} y2={plateY} stroke={stroke} strokeWidth="1.7" />
        )}
      </g>
    );
  }

  // Vertical: terminais em (cx, cy - 20) e (cx, cy + 20); gate entra pela esquerda em y = cy
  const chanX = cx - 4;
  const plateX = cx - 10;
  const stemLeft = gateEnd ?? cx - 32;
  return (
    <g style={{ transition: "stroke 0.2s ease" }}>
      {/* Terminais superior e inferior dobrando até o canal */}
      <line x1={cx} y1={cy - 20} x2={cx} y2={cy - 12} stroke={stroke} strokeWidth="1.9" />
      <line x1={chanX} y1={cy - 12} x2={cx} y2={cy - 12} stroke={stroke} strokeWidth="1.9" />
      <line x1={cx} y1={cy + 20} x2={cx} y2={cy + 12} stroke={stroke} strokeWidth="1.9" />
      <line x1={chanX} y1={cy + 12} x2={cx} y2={cy + 12} stroke={stroke} strokeWidth="1.9" />

      {/* Linha de canal vertical */}
      <line
        x1={chanX}
        y1={cy - 14}
        x2={chanX}
        y2={cy + 14}
        stroke={stroke}
        strokeWidth={closed ? 2.6 : 1.7}
        strokeDasharray={closed ? undefined : "4 3"}
      />

      {/* Barra de gate (separada pelo vão do óxido) */}
      <line x1={plateX} y1={cy - 13} x2={plateX} y2={cy + 13} stroke={stroke} strokeWidth="2.1" />

      {/* Bolha de inversão no pMOS + fio do gate */}
      {kind === "pmos" ? (
        <>
          <circle
            cx={plateX - 4.8}
            cy={cy}
            r="4"
            fill={PAPER}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line x1={stemLeft} y1={cy} x2={plateX - 8.8} y2={cy} stroke={stroke} strokeWidth="1.7" />
        </>
      ) : (
        <line x1={stemLeft} y1={cy} x2={plateX} y2={cy} stroke={stroke} strokeWidth="1.7" />
      )}
    </g>
  );
}

/* ==========================================================================
   FIGURA 5.19 · Níveis fortes e fracos (StrongWeakComparisonDiagram)
   ========================================================================== */

type PassTarget = 0 | 1;

interface PanelSpec {
  kind: "nmos" | "pmos";
  title: string;
  gateLabel: string;
  outputValue: number;
  strong: boolean;
  badge: string;
  outputTag: string;
  channelTitle: string;
  channelDetail: string;
  lossLabel: string | null;
  lossFrom: number;
  lossTo: number;
  footerTitle: string;
  footerDetail: string;
}

function getPanelSpec(kind: "nmos" | "pmos", target: PassTarget): PanelSpec {
  if (kind === "nmos") {
    if (target === 1) {
      return {
        kind: "nmos",
        title: "nMOS · PASSANDO 1 (VDD)",
        gateLabel: "Gate = VDD (3,3 V)",
        outputValue: VDD - VTH,
        strong: false,
        badge: "1 FRACO",
        outputTag: "1 fraco",
        channelTitle: "CORTA EM Vth",
        channelDetail: "Perde Vth = 0,7 V",
        lossLabel: "perde 0,7 V",
        lossFrom: VDD - VTH,
        lossTo: VDD,
        footerTitle: "Trava em 2,6 V · perde Vth = 0,7 V",
        footerDetail: "Diferença Gate–Source cai para 0,7 V e o canal corta",
      };
    }
    return {
      kind: "nmos",
      title: "nMOS · PASSANDO 0 (GND)",
      gateLabel: "Gate = VDD (3,3 V)",
      outputValue: 0,
      strong: true,
      badge: "0 FORTE",
      outputTag: "0 forte",
      channelTitle: "CANAL FECHADO",
      channelDetail: "Gate–Source = 3,3 V",
      lossLabel: null,
      lossFrom: 0,
      lossTo: 0,
      footerTitle: "Chega pleno em 0,0 V · 0 FORTE",
      footerDetail: "Gate–Source fica fixo em 3,3 V até descarregar Y",
    };
  }

  if (target === 1) {
    return {
      kind: "pmos",
      title: "pMOS · PASSANDO 1 (VDD)",
      gateLabel: "Gate = 0 V (GND)",
      outputValue: VDD,
      strong: true,
      badge: "1 FORTE",
      outputTag: "1 forte",
      channelTitle: "CANAL FECHADO",
      channelDetail: "Source–Gate = 3,3 V",
      lossLabel: null,
      lossFrom: VDD,
      lossTo: VDD,
      footerTitle: "Chega pleno em 3,3 V · 1 FORTE",
      footerDetail: "Source–Gate fica fixo em 3,3 V até carregar Y",
    };
  }

  return {
    kind: "pmos",
    title: "pMOS · PASSANDO 0 (GND)",
    gateLabel: "Gate = 0 V (GND)",
    outputValue: VTH,
    strong: false,
    badge: "0 FRACO",
    outputTag: "0 fraco",
    channelTitle: "CORTA EM |Vth|",
    channelDetail: "Sobra |Vth| = 0,7 V",
    lossLabel: "sobra 0,7 V",
    lossFrom: 0,
    lossTo: VTH,
    footerTitle: "Trava em 0,7 V · sobra |Vth| = 0,7 V",
    footerDetail: "Diferença Source–Gate cai para 0,7 V e o canal corta",
  };
}

export function StrongWeakComparisonDiagram() {
  const [target, setTarget] = useState<PassTarget>(1);
  const uid = useSvgId("strong-weak");
  const isPassingOne = target === 1;

  const panels: { px: number; spec: PanelSpec }[] = [
    { px: 14, spec: getPanelSpec("nmos", target) },
    { px: 348, spec: getPanelSpec("pmos", target) },
  ];

  const barW = 270;
  const barY = 228;
  const barH = 24;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.19 · NÍVEIS FORTES E FRACOS
          </div>
          <h3 className="interactive-lab-title">
            nMOS vs. pMOS: por que cada um conduz melhor um nível
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Alterne o sinal a passar e compare nMOS e pMOS lado a lado com a
          tensão entregue em Y.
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
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.66rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              fontWeight: 600,
            }}
          >
            Nível a passar:
          </span>
          <button
            type="button"
            className={
              !isPassingOne ? "editorial-btn editorial-btn--active" : "editorial-btn"
            }
            aria-pressed={!isPassingOne}
            onClick={() => setTarget(0)}
          >
            Passar 0 (GND)
          </button>
          <button
            type="button"
            className={
              isPassingOne ? "editorial-btn editorial-btn--active" : "editorial-btn"
            }
            aria-pressed={isPassingOne}
            onClick={() => setTarget(1)}
          >
            Passar 1 (VDD)
          </button>
        </div>

        <svg
          viewBox="0 0 680 340"
          role="img"
          aria-label={
            isPassingOne
              ? "Passar 1 (VDD): nMOS trava em 2,6 V (1 fraco, perde Vth = 0,7 V) enquanto pMOS chega pleno em 3,3 V (1 forte)."
              : "Passar 0 (GND): nMOS chega pleno em 0,0 V (0 forte) enquanto pMOS trava em 0,7 V (0 fraco, sobra |Vth| = 0,7 V)."
          }
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            marginTop: "0.65rem",
          }}
        >
          <defs>
            <pattern
              id={`${uid}-hatch`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill={PAPER_SUBTLE} />
              <line x1="0" y1="0" x2="0" y2="6" stroke={RULE_STRONG} strokeWidth="1.4" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="680" height="340" fill={PAPER} />

          {panels.map(({ px, spec }) => {
            const isPmos = spec.kind === "pmos";
            const cx = px + 159;
            const railX = px + 44;
            const nodeX = px + 274;
            const barX = px + 24;
            const vx = (v: number) => barX + (v / VDD) * barW;

            const vilX = vx(0.8);
            const vihX = vx(2.0);
            const outX = vx(spec.outputValue);
            const lossLeftX = vx(spec.lossFrom);
            const lossRightX = vx(spec.lossTo);

            return (
              <g key={spec.kind}>
                {/* Moldura do painel */}
                <rect
                  x={px}
                  y="14"
                  width="318"
                  height="312"
                  fill={PAPER}
                  stroke={RULE_STRONG}
                  strokeWidth="1"
                />
                <line
                  x1={px}
                  y1="14"
                  x2={px + 318}
                  y2="14"
                  stroke={spec.strong ? ACCENT : INK}
                  strokeWidth="2"
                />
                <text
                  x={px + 14}
                  y="34"
                  fontFamily={MONO}
                  fontSize="9"
                  fontWeight="700"
                  fill={INK}
                  letterSpacing="0.05em"
                >
                  {spec.title}
                </text>
                <text
                  x={px + 304}
                  y="34"
                  textAnchor="end"
                  fontFamily={MONO}
                  fontSize="8.4"
                  fontWeight="700"
                  fill={spec.strong ? ACCENT_DEEP : MUTED}
                >
                  {spec.badge}
                </text>
                <line
                  x1={px + 12}
                  y1="43"
                  x2={px + 306}
                  y2="43"
                  stroke={RULE}
                  strokeWidth="0.9"
                />

                {/* Trilho esquerdo (VDD ou GND) */}
                {isPassingOne ? (
                  <g>
                    <text
                      x={railX}
                      y="85"
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="8.8"
                      fontWeight="700"
                      fill={ACCENT_DEEP}
                    >
                      VDD
                    </text>
                    <text
                      x={railX}
                      y="96"
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="7.4"
                      fill={MUTED}
                    >
                      3,3 V
                    </text>
                    <line
                      x1={railX - 14}
                      y1="103"
                      x2={railX + 14}
                      y2="103"
                      stroke={ACCENT_DEEP}
                      strokeWidth="2.2"
                    />
                    <line
                      x1={railX}
                      y1="103"
                      x2={railX}
                      y2="122"
                      stroke={spec.strong ? ACCENT : INK}
                      strokeWidth="1.9"
                    />
                  </g>
                ) : (
                  <g>
                    <line
                      x1={railX}
                      y1="122"
                      x2={railX}
                      y2="136"
                      stroke={spec.strong ? ACCENT : INK}
                      strokeWidth="1.9"
                    />
                    <PetzoldGround cx={railX} y={136} active={spec.strong} />
                    <text
                      x={railX}
                      y="160"
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="8.4"
                      fontWeight="700"
                      fill={INK}
                    >
                      GND
                    </text>
                    <text
                      x={railX}
                      y="171"
                      textAnchor="middle"
                      fontFamily={MONO}
                      fontSize="7.2"
                      fill={MUTED}
                    >
                      0,0 V
                    </text>
                  </g>
                )}

                {/* Fio da esquerda até o MOSFET (sentido físico de descarga quando target === 0) */}
                <AnimatedWire
                  d={
                    isPassingOne
                      ? `M ${railX} 122 L ${cx - 28} 122`
                      : `M ${cx - 28} 122 L ${railX} 122`
                  }
                  active={spec.strong}
                  flowing={spec.strong}
                  width={2.1}
                />

                {/* Fio do MOSFET até a saída Y (descarga Y → MOSFET quando target === 0) */}
                {spec.strong ? (
                  <AnimatedWire
                    d={
                      isPassingOne
                        ? `M ${cx + 28} 122 L ${nodeX - 8} 122`
                        : `M ${nodeX - 8} 122 L ${cx + 28} 122`
                    }
                    active={true}
                    flowing={true}
                    width={2.1}
                  />
                ) : (
                  <line
                    x1={cx + 28}
                    y1="122"
                    x2={nodeX - 8}
                    y2="122"
                    stroke={MUTED}
                    strokeWidth="1.7"
                    strokeDasharray="4 3.5"
                  />
                )}

                {/* Símbolo IEEE do MOSFET */}
                <MosfetSymbol
                  cx={cx}
                  cy={122}
                  kind={spec.kind}
                  closed={spec.strong}
                  orientation="horizontal"
                  gateEnd={78}
                  pinched={!spec.strong}
                />

                {/* Rótulo do Gate */}
                <text
                  x={cx}
                  y="68"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.4"
                  fontWeight="700"
                  fill={isPmos ? INK : ACCENT_DEEP}
                >
                  {spec.gateLabel}
                </text>

                {/* Estado do canal */}
                <text
                  x={cx}
                  y="148"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8"
                  fontWeight="700"
                  fill={spec.strong ? ACCENT_DEEP : INK}
                >
                  {spec.channelTitle}
                </text>
                <text
                  x={cx}
                  y="161"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.4"
                  fill={MUTED}
                >
                  {spec.channelDetail}
                </text>

                {/* Nó Saída Y */}
                <circle
                  cx={nodeX}
                  cy={122}
                  r="8"
                  fill={spec.strong ? ACCENT : PAPER_SUBTLE}
                  stroke={spec.strong ? ACCENT_DEEP : INK}
                  strokeWidth="1.7"
                />
                <text
                  x={nodeX}
                  y="106"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.6"
                  fontWeight="700"
                  fill={INK}
                >
                  Y
                </text>
                <text
                  x={nodeX}
                  y="147"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9.2"
                  fontWeight="700"
                  fill={spec.strong ? ACCENT_DEEP : INK}
                >
                  {`${fmt(spec.outputValue)} V`}
                </text>
                <text
                  x={nodeX}
                  y="159"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.2"
                  fill={MUTED}
                >
                  {spec.outputTag}
                </text>

                {/* Divisor antes da barra de tensão */}
                <line
                  x1={px + 12}
                  y1="184"
                  x2={px + 306}
                  y2="184"
                  stroke={RULE}
                  strokeWidth="0.9"
                />

                {/* Título da barra de tensão */}
                <text
                  x={barX}
                  y="202"
                  fontFamily={MONO}
                  fontSize="7.6"
                  fontWeight="700"
                  fill={INK}
                  letterSpacing="0.05em"
                >
                  TENSÃO EM Y (0,0 V A 3,3 V)
                </text>

                {/* Rótulo da faixa perdida/sobrando acima da barra */}
                {!spec.strong && spec.lossLabel && (
                  <text
                    x={spec.kind === "nmos" ? barX + barW : barX}
                    y="220"
                    textAnchor={spec.kind === "nmos" ? "end" : "start"}
                    fontFamily={MONO}
                    fontSize="7.6"
                    fontWeight="700"
                    fill={ACCENT_DEEP}
                  >
                    {spec.lossLabel}
                  </text>
                )}

                {/* Corpo da barra de tensão */}
                <rect
                  x={barX}
                  y={barY}
                  width={barW}
                  height={barH}
                  fill={PAPER}
                  stroke={INK}
                  strokeWidth="1.2"
                />

                {/* Faixa proibida hachurada (0,8 V – 2,0 V) */}
                <rect
                  x={vilX}
                  y={barY + 1}
                  width={vihX - vilX}
                  height={barH - 2}
                  fill={`url(#${uid}-hatch)`}
                />
                <line
                  x1={vilX}
                  y1={barY}
                  x2={vilX}
                  y2={barY + barH}
                  stroke={RULE_STRONG}
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <line
                  x1={vihX}
                  y1={barY}
                  x2={vihX}
                  y2={barY + barH}
                  stroke={RULE_STRONG}
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <rect
                  x={(vilX + vihX) / 2 - 24}
                  y={barY + barH / 2 - 6}
                  width={48}
                  height={12}
                  rx={2}
                  fill={PAPER}
                />
                <text
                  x={(vilX + vihX) / 2}
                  y={barY + barH / 2 + 3}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7"
                  fontWeight="700"
                  fill={MUTED}
                  letterSpacing="0.04em"
                >
                  PROIBIDA
                </text>

                {/* Faixa perdida / sobrando */}
                {!spec.strong && spec.lossLabel && (
                  <rect
                    x={lossLeftX}
                    y={barY + 1}
                    width={Math.max(4, lossRightX - lossLeftX)}
                    height={barH - 2}
                    fill={ACCENT_WASH}
                    stroke={ACCENT_DEEP}
                    strokeWidth="1"
                    strokeDasharray="2.5 2"
                  />
                )}

                {/* Marcador vertical do nível entregue em Y */}
                <line
                  x1={outX}
                  y1={barY - 4}
                  x2={outX}
                  y2={barY + barH + 4}
                  stroke={spec.strong ? ACCENT_DEEP : INK}
                  strokeWidth="2.8"
                />
                <circle
                  cx={outX}
                  cy={barY + barH / 2}
                  r="4.5"
                  fill={spec.strong ? ACCENT : PAPER}
                  stroke={spec.strong ? ACCENT_DEEP : INK}
                  strokeWidth="1.8"
                />

                {/* Ticks e rótulos abaixo da barra */}
                {[
                  { v: 0.0, label: "0,0 V", anchor: "start" as const },
                  { v: 0.8, label: "0,8 V", anchor: "middle" as const },
                  { v: 2.0, label: "2,0 V", anchor: "middle" as const },
                  { v: 3.3, label: "3,3 V", anchor: "end" as const },
                ].map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1={vx(tick.v)}
                      y1={barY + barH}
                      x2={vx(tick.v)}
                      y2={barY + barH + 4}
                      stroke={INK}
                      strokeWidth="1"
                    />
                    <text
                      x={vx(tick.v)}
                      y={barY + barH + 15}
                      textAnchor={tick.anchor}
                      fontFamily={MONO}
                      fontSize="7.4"
                      fill={MUTED}
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {/* Rodapé explicativo */}
                <rect
                  x={px + 12}
                  y="278"
                  width="294"
                  height="36"
                  fill={spec.strong ? ACCENT_WASH : PAPER_SUBTLE}
                  stroke={spec.strong ? ACCENT : RULE_STRONG}
                  strokeWidth="0.9"
                />
                <text
                  x={cx}
                  y="293"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.8"
                  fontWeight="700"
                  fill={spec.strong ? ACCENT_DEEP : INK}
                >
                  {spec.footerTitle}
                </text>
                <text
                  x={cx}
                  y="306"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.1"
                  fill={MUTED}
                >
                  {spec.footerDetail}
                </text>
              </g>
            );
          })}
        </svg>

        <div
          className="lab-readout"
          aria-live="polite"
        >
          <span className="lab-readout-tag">
            {isPassingOne ? "PASSAR 1 (VDD)" : "PASSAR 0 (GND)"}
          </span>
          {isPassingOne
            ? "Ao tentar passar 1 (VDD = 3,3 V), o nMOS perde o limiar Vth = 0,7 V e trava em 2,6 V (1 fraco). Já o pMOS mantém Source–Gate em 3,3 V até o fim e entrega 3,3 V pleno (1 forte)."
            : "Ao tentar passar 0 (GND = 0,0 V), o nMOS mantém Gate–Source em 3,3 V e descarrega a saída até 0,0 V pleno (0 forte). Já o pMOS corta quando Source–Gate cai para |Vth| = 0,7 V, deixando sobrar 0,7 V (0 fraco)."}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 5.20 · Pull-up resistivo vs. par CMOS (PullUpVsCmosDemo)
   ========================================================================== */

export function PullUpVsCmosDemo() {
  const [inputA, setInputA] = useState<0 | 1>(1);
  const isHigh = inputA === 1;

  const outputY: 0 | 1 = isHigh ? 0 : 1;
  const pullUpWasting = isHigh;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.20 · PULL-UP RESISTIVO VS. PAR CMOS
          </div>
          <h3 className="interactive-lab-title">
            Por que o par CMOS elimina o consumo parado
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Alterne a entrada A compartilhada e compare a corrente e o calor em
          repouso nos dois inversores.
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
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.66rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              fontWeight: 600,
            }}
          >
            Entrada compartilhada:
          </span>
          <button
            type="button"
            className={!isHigh ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={!isHigh}
            onClick={() => setInputA(0)}
          >
            Entrada A = 0
          </button>
          <button
            type="button"
            className={isHigh ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={isHigh}
            onClick={() => setInputA(1)}
          >
            Entrada A = 1
          </button>
        </div>

        <svg
          viewBox="0 0 680 308"
          role="img"
          aria-label={
            isHigh
              ? "Entrada A igual a 1. No pull-up resistivo o nMOS fecha e há corrente desperdiçada contínua com calor no resistor. No CMOS o pMOS abre, o nMOS fecha e a corrente parada é zero."
              : "Entrada A igual a 0. No pull-up resistivo o nMOS abre, Y vale 1 (3,3 V) e I vale 0. No CMOS o pMOS fecha entregando Y = 1 forte e o nMOS abre bloqueando o GND, com I igual a 0."
          }
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            marginTop: "0.65rem",
          }}
        >
          <rect x="0" y="0" width="680" height="308" fill={PAPER} />

          {/* ============== PAINEL ESQUERDO: PULL-UP RESISTIVO ============== */}
          <rect
            x="14"
            y="14"
            width="318"
            height="280"
            fill={PAPER}
            stroke={RULE_STRONG}
            strokeWidth="1"
          />
          <line
            x1="14"
            y1="14"
            x2="332"
            y2="14"
            stroke={pullUpWasting ? INK : ACCENT}
            strokeWidth="2"
          />
          <text
            x="28"
            y="34"
            fontFamily={MONO}
            fontSize="9.2"
            fontWeight="700"
            fill={INK}
            letterSpacing="0.05em"
          >
            PULL-UP RESISTIVO · R + nMOS
          </text>
          <line x1="26" y1="43" x2="320" y2="43" stroke={RULE} strokeWidth="0.9" />

          {/* Trilho VDD bem no topo (y = 58) */}
          <text
            x="150"
            y="58"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.4"
            fontWeight="700"
            fill={ACCENT_DEEP}
          >
            VDD (3,3 V)
          </text>
          <line x1="134" y1="64" x2="166" y2="64" stroke={ACCENT_DEEP} strokeWidth="2.1" />

          {/* Fio VDD -> topo do resistor R */}
          <AnimatedWire
            d="M 150 64 L 150 86"
            active={pullUpWasting}
            flowing={pullUpWasting}
            fast={pullUpWasting}
            width={2}
          />

          {/* Resistor R seguindo exatamente o zigue-zague real (sem linha reta atravessando!) */}
          <AnimatedWire
            d="M 150 86 L 140 92 L 160 100 L 140 108 L 160 116 L 140 124 L 150 134"
            active={pullUpWasting}
            flowing={pullUpWasting}
            fast={pullUpWasting}
            width={2}
          />
          <text
            x="130"
            y="113"
            textAnchor="end"
            fontFamily={MONO}
            fontSize="9.6"
            fontWeight="700"
            fill={pullUpWasting ? ACCENT_DEEP : INK}
          >
            R
          </text>

          {/* Ondas de calor à DIREITA do resistor R (x = 188..208, y = 96..126), com folga ampla de VDD e rótulos */}
          {pullUpWasting && (
            <g>
              {[188, 198, 208].map((wx, i) => (
                <path
                  key={wx}
                  d={`M ${wx} 126 Q ${wx - 4} 118 ${wx} 111 Q ${wx + 4} 103 ${wx} 96`}
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="circuit-heat-wave"
                  style={{ animationDelay: `${i * 0.32}s` }}
                />
              ))}
              <text
                x="222"
                y="108"
                fontFamily={MONO}
                fontSize="8.2"
                fontWeight="700"
                fill={ACCENT_DEEP}
              >
                I ≈ VDD/R
              </text>
              <text
                x="222"
                y="120"
                fontFamily={MONO}
                fontSize="7.8"
                fill={INK}
              >
                calor contínuo
              </text>
            </g>
          )}
          {!pullUpWasting && (
            <text x="186" y="112" fontFamily={MONO} fontSize="8" fill={MUTED}>
              I = 0 (sem caminho)
            </text>
          )}

          {/* Fio resistor -> nó Y -> nMOS -> GND */}
          <AnimatedWire
            d="M 150 134 L 150 178"
            active={pullUpWasting}
            flowing={pullUpWasting}
            fast={pullUpWasting}
            width={2}
          />
          <AnimatedWire
            d="M 150 218 L 150 236"
            active={pullUpWasting}
            flowing={pullUpWasting}
            fast={pullUpWasting}
            width={2}
          />

          {/* Nó Y */}
          <AnimatedWire
            d="M 150 154 L 248 154"
            active={!isHigh}
            flowing={false}
            width={1.9}
          />
          <circle cx="150" cy="154" r="3.6" fill={INK} />
          <circle
            cx="256"
            cy="154"
            r="7.5"
            fill={outputY === 1 ? ACCENT : PAPER_SUBTLE}
            stroke={outputY === 1 ? ACCENT_DEEP : INK}
            strokeWidth="1.6"
          />
          <text
            x="256"
            y="140"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="700"
            fill={INK}
          >
            {`Y = ${outputY}`}
          </text>
          <text
            x="256"
            y="174"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="7.8"
            fill={MUTED}
          >
            {outputY === 1 ? "(3,3 V)" : "(≈ 0 V)"}
          </text>

          {/* MOSFET nMOS real no estilo IEEE */}
          <MosfetSymbol
            cx={150}
            cy={198}
            kind="nmos"
            closed={isHigh}
            orientation="vertical"
            gateEnd={84}
          />
          <text
            x="78"
            y="201"
            textAnchor="end"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="700"
            fill={isHigh ? ACCENT_DEEP : INK}
          >
            {`A = ${inputA}`}
          </text>
          <text
            x="166"
            y="194"
            fontFamily={MONO}
            fontSize="8.2"
            fontWeight="700"
            fill={INK}
          >
            nMOS
          </text>
          <text
            x="166"
            y="206"
            fontFamily={MONO}
            fontSize="7.6"
            fill={isHigh ? ACCENT_DEEP : MUTED}
          >
            {isHigh ? "FECHADO" : "ABERTO"}
          </text>

          <PetzoldGround cx={150} y={236} active={pullUpWasting} />

          {/* Rodapé do painel esquerdo */}
          <rect
            x="26"
            y="260"
            width="294"
            height="24"
            fill={pullUpWasting ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={pullUpWasting ? ACCENT : RULE_STRONG}
            strokeWidth="0.9"
          />
          <text
            x="173"
            y="276"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8"
            fontWeight="700"
            fill={pullUpWasting ? ACCENT_DEEP : MUTED}
          >
            {pullUpWasting
              ? "I ≈ VDD/R · calor contínuo"
              : "I = 0 em repouso (sem corrente contínua)"}
          </text>

          {/* ============== PAINEL DIREITO: INVERSOR CMOS ============== */}
          <rect
            x="348"
            y="14"
            width="318"
            height="280"
            fill={PAPER}
            stroke={RULE_STRONG}
            strokeWidth="1"
          />
          <line x1="348" y1="14" x2="666" y2="14" stroke={ACCENT} strokeWidth="2" />
          <text
            x="362"
            y="34"
            fontFamily={MONO}
            fontSize="9.2"
            fontWeight="700"
            fill={INK}
            letterSpacing="0.05em"
          >
            INVERSOR CMOS · pMOS + nMOS
          </text>
          <line x1="360" y1="43" x2="654" y2="43" stroke={RULE} strokeWidth="0.9" />

          {/* Trilho VDD bem no topo (y = 58) */}
          <text
            x="484"
            y="58"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.4"
            fontWeight="700"
            fill={ACCENT_DEEP}
          >
            VDD (3,3 V)
          </text>
          <line x1="468" y1="64" x2="500" y2="64" stroke={ACCENT_DEEP} strokeWidth="2.1" />

          {/* Fios sólidos (sem fluxo contínuo entre trilhos!) */}
          <AnimatedWire
            d="M 484 64 L 484 82"
            active={!isHigh}
            flowing={false}
            width={2}
          />
          <AnimatedWire
            d="M 484 122 L 484 154"
            active={!isHigh}
            flowing={false}
            width={2}
          />
          <AnimatedWire
            d="M 484 154 L 484 178"
            active={isHigh}
            flowing={false}
            width={2}
          />
          <AnimatedWire
            d="M 484 218 L 484 236"
            active={isHigh}
            flowing={false}
            width={2}
          />

          {/* Entrada A compartilhada */}
          <line
            x1="418"
            y1="102"
            x2="418"
            y2="198"
            stroke={isHigh ? ACCENT_DEEP : INK}
            strokeWidth="1.7"
          />
          <line
            x1="406"
            y1="150"
            x2="418"
            y2="150"
            stroke={isHigh ? ACCENT_DEEP : INK}
            strokeWidth="1.7"
          />
          <circle cx="418" cy="150" r="2.6" fill={isHigh ? ACCENT_DEEP : INK} />
          <text
            x="400"
            y="153"
            textAnchor="end"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="700"
            fill={isHigh ? ACCENT_DEEP : INK}
          >
            {`A = ${inputA}`}
          </text>

          {/* MOSFET pMOS real no topo (com bolinha) */}
          <MosfetSymbol
            cx={484}
            cy={102}
            kind="pmos"
            closed={!isHigh}
            orientation="vertical"
            gateEnd={418}
          />
          <text
            x="500"
            y="98"
            fontFamily={MONO}
            fontSize="8.2"
            fontWeight="700"
            fill={INK}
          >
            pMOS
          </text>
          <text
            x="500"
            y="110"
            fontFamily={MONO}
            fontSize="7.6"
            fill={!isHigh ? ACCENT_DEEP : MUTED}
          >
            {!isHigh ? "FECHADO" : "ABERTO"}
          </text>

          {/* Nó Y */}
          <AnimatedWire
            d="M 484 154 L 584 154"
            active={true}
            flowing={false}
            width={1.9}
          />
          <circle cx="484" cy="154" r="3.6" fill={INK} />
          <circle
            cx="592"
            cy="154"
            r="7.5"
            fill={outputY === 1 ? ACCENT : PAPER_SUBTLE}
            stroke={outputY === 1 ? ACCENT_DEEP : INK}
            strokeWidth="1.6"
          />
          <text
            x="592"
            y="140"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="700"
            fill={INK}
          >
            {`Y = ${outputY}`}
          </text>
          <text
            x="592"
            y="174"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="7.8"
            fill={ACCENT_DEEP}
            fontWeight="700"
          >
            {outputY === 1 ? "3,3 V forte" : "0,0 V forte"}
          </text>

          {/* MOSFET nMOS real na base */}
          <MosfetSymbol
            cx={484}
            cy={198}
            kind="nmos"
            closed={isHigh}
            orientation="vertical"
            gateEnd={418}
          />
          <text
            x="500"
            y="194"
            fontFamily={MONO}
            fontSize="8.2"
            fontWeight="700"
            fill={INK}
          >
            nMOS
          </text>
          <text
            x="500"
            y="206"
            fontFamily={MONO}
            fontSize="7.6"
            fill={isHigh ? ACCENT_DEEP : MUTED}
          >
            {isHigh ? "FECHADO" : "ABERTO"}
          </text>

          <PetzoldGround cx={484} y={236} active={isHigh} />

          {/* Rodapé do painel direito */}
          <rect
            x="360"
            y="260"
            width="294"
            height="24"
            fill={ACCENT_WASH}
            stroke={ACCENT}
            strokeWidth="0.9"
          />
          <text
            x="507"
            y="276"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8"
            fontWeight="700"
            fill={ACCENT_DEEP}
          >
            I = 0 · zero calor parado
          </text>
        </svg>

        <div
          className={isHigh ? "lab-readout lab-readout--alert" : "lab-readout"}
          aria-live="polite"
        >
          <span className="lab-readout-tag">
            {isHigh ? "A = 1" : "A = 0"}
          </span>
          {isHigh
            ? "Com A = 1, o inversor com pull-up mantém um caminho direto VDD → R → nMOS → GND e desperdiça I ≈ VDD/R em calor o tempo todo. No par CMOS, em estado estável o pMOS está aberto e o nMOS está fechado: Y cai para 0,0 V forte com I = 0 e zero calor parado."
            : "Com A = 0, os dois inversores entregam Y = 1 (3,3 V) sem corrente contínua em repouso. A vantagem do par CMOS aparece assim que a saída vira 0, e também na força do nível lógico, porque o pMOS entrega VDD direto sem depender do resistor."}
        </div>
      </div>
    </div>
  );
}
