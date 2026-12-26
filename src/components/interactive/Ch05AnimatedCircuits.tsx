import { useState } from "react";

const PAPER = "var(--paper)";
const PAPER_SUBTLE = "var(--paper-subtle)";
const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";
const RULE_STRONG = "var(--rule-strong)";
const ACCENT = "var(--accent)";
const ACCENT_WASH = "var(--accent-wash)";
const SERIF = "var(--font-serif)";
const MONO = "var(--font-mono)";

/**
 * Animated rounded-corner wire path.
 * Active wires highlight in var(--accent) with a flowing dashed overlay.
 */
export function AnimatedWire({
  d,
  active,
  flowing = active,
  slow = false,
  fast = false,
  width = 2.05,
}: {
  d: string;
  active: boolean;
  flowing?: boolean;
  slow?: boolean;
  fast?: boolean;
  width?: number;
}) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={active ? ACCENT : INK}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "stroke 0.22s ease" }}
      />
      {flowing && (
        <path
          d={d}
          fill="none"
          stroke={PAPER}
          strokeWidth={Math.max(1.2, width * 0.58)}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={
            fast
              ? "circuit-flow-fast"
              : slow
                ? "circuit-flow-slow"
                : "circuit-flow-active"
          }
          opacity="0.72"
        />
      )}
    </g>
  );
}

/**
 * Editorial Battery matching the broadsheet design system:
 * clean flat geometry, positive cobalt collar with +, subtle left-side
 * architectural hatch lines, and crisp - below.
 * Top terminal connects at (cx, y - 6). Bottom terminal connects at (cx, y + h).
 */
function PetzoldBattery({
  cx,
  y,
  w = 50,
  h = 80,
}: {
  cx: number;
  y: number;
  w?: number;
  h?: number;
}) {
  const x = cx - w / 2;
  const capW = Math.round(w * 0.34);
  const capH = 6;
  const collarH = Math.round(h * 0.3);
  const stripW = Math.round(w * 0.16);

  return (
    <g>
      {/* Positive top terminal cap */}
      <rect
        x={cx - capW / 2}
        y={y - capH}
        width={capW}
        height={capH}
        fill={PAPER_SUBTLE}
        stroke={INK}
        strokeWidth="1.6"
      />
      {/* Main rectangular body */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.8"
      />
      {/* Top positive collar band */}
      <rect
        x={x + 0.9}
        y={y + 0.9}
        width={w - 1.8}
        height={collarH}
        fill={ACCENT_WASH}
      />
      {/* Subtle architectural left-side vertical shading strip */}
      <rect
        x={x + 0.9}
        y={y + collarH + 0.9}
        width={stripW}
        height={h - collarH - 1.8}
        fill={PAPER_SUBTLE}
      />
      <line
        x1={x + 3.5}
        y1={y + collarH + 2}
        x2={x + 3.5}
        y2={y + h - 2}
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.22"
      />
      <line
        x1={x + 6}
        y1={y + collarH + 2}
        x2={x + 6}
        y2={y + h - 2}
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.14"
      />
      {/* Divider between positive collar and cell body */}
      <line
        x1={x}
        y1={y + collarH}
        x2={x + w}
        y2={y + collarH}
        stroke={INK}
        strokeWidth="1.2"
      />
      {/* Subtle horizontal rule in lower body */}
      <line
        x1={x + w * 0.3}
        y1={y + h * 0.56}
        x2={x + w * 0.7}
        y2={y + h * 0.56}
        stroke={RULE}
        strokeWidth="1"
      />
      {/* Polarity symbols */}
      <text
        x={cx}
        y={y + collarH * 0.68}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="13.5"
        fontWeight="700"
        fill={ACCENT}
      >
        +
      </text>
      <text
        x={cx + 2}
        y={y + h - 10}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="14.5"
        fontWeight="700"
        fill={INK}
      >
        −
      </text>
    </g>
  );
}

/**
 * Petzold Light Bulb (Reference 3): smooth pear/teardrop glass bulb with
 * graceful lead-in stems and a 5-loop coiled helical tungsten filament.
 * Wires enter at (cx - 5, baseY) and (cx + 5, baseY).
 */
export function PetzoldBulb({
  cx,
  baseY,
  lit,
  scale = 1,
  rotate = 0,
}: {
  cx: number;
  baseY: number;
  lit: boolean;
  scale?: number;
  rotate?: number;
}) {
  const rays = [
    [-34, -44, -46, -44],
    [-31, -60, -41, -67],
    [-19, -73, -25, -83],
    [0, -78, 0, -90],
    [19, -73, 25, -83],
    [31, -60, 41, -67],
    [34, -44, 46, -44],
  ];

  // Classic smooth pear/teardrop bulb outline centered at (0, 0) where bottom rim is y=0
  const glassPath =
    "M -13 0 L -13 -8 C -13 -20 -29 -28 -29 -45 C -29 -62 -16 -73 0 -73 C 16 -73 29 -62 29 -45 C 29 -28 13 -20 13 -8 L 13 0 Z";

  // 5-loop coiled helical tungsten filament spanning x=-11 to x=+11 around y=-44
  const filamentLoops =
    "M -12 -39 " +
    "C -12 -50 -7.5 -51 -7.5 -42 " +
    "C -7.5 -35 -5.5 -35 -5.5 -42 " +
    "C -5.5 -51 -2 -51 -2 -42 " +
    "C -2 -35 0 -35 0 -42 " +
    "C 0 -51 3.5 -51 3.5 -42 " +
    "C 3.5 -35 5.5 -35 5.5 -42 " +
    "C 5.5 -51 9 -51 9 -42 " +
    "C 9 -36 11 -36 12 -39";

  return (
    <g transform={`translate(${cx}, ${baseY}) rotate(${rotate}) scale(${scale})`}>
      {/* Radiating light rays */}
      <g className="circuit-bulb-rays" opacity={lit ? 1 : 0}>
        {rays.map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={ACCENT}
            strokeWidth="1.9"
            strokeLinecap="round"
            className={lit ? "circuit-mag-pulse" : undefined}
          />
        ))}
      </g>

      {/* Glass bulb dome */}
      <path
        d={glassPath}
        fill={lit ? ACCENT_WASH : PAPER}
        stroke={lit ? ACCENT : INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
        style={{ transition: "fill 0.22s ease, stroke 0.22s ease" }}
      />

      {/* Graceful internal lead-in stems from base rim to filament */}
      <path
        d="M -5 0 L -5 -18 C -5 -26 -14 -33 -15 -39 L -12 -39"
        fill="none"
        stroke={lit ? ACCENT : INK}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M 5 0 L 5 -18 C 5 -26 14 -33 15 -39 L 12 -39"
        fill="none"
        stroke={lit ? ACCENT : INK}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Subtle central glass stem brace */}
      <path
        d="M -2.5 -24 Q 0 -22 2.5 -24"
        fill="none"
        stroke={lit ? ACCENT : MUTED}
        strokeWidth="1"
        opacity="0.7"
      />

      {/* Coiled tungsten filament */}
      <path
        d={filamentLoops}
        fill="none"
        stroke={lit ? ACCENT : INK}
        strokeWidth={lit ? "2.1" : "1.45"}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "stroke 0.22s ease" }}
      />
    </g>
  );
}

/**
 * Petzold Switch (References 3 & 4): two circular terminals and a pivoting hinged lever.
 * Clicking directly on the switch toggles it.
 */
function PetzoldSwitch({
  x1,
  y,
  length = 42,
  closed,
  active,
  label,
  normallyClosed = false,
  inputValue,
  onToggle,
}: {
  x1: number;
  y: number;
  length?: number;
  closed: boolean;
  active?: boolean;
  label?: string;
  normallyClosed?: boolean;
  inputValue?: boolean;
  onToggle: () => void;
}) {
  const x2 = x1 + length;
  const strokeColor = active ? ACCENT : INK;
  const displayBit = inputValue !== undefined ? (inputValue ? "1" : "0") : closed ? "1" : "0";
  const labelText = label
    ? normallyClosed
      ? `${label}=${displayBit} (NC)`
      : `${label} = ${displayBit}`
    : undefined;

  return (
    <g
      className="circuit-clickable"
      style={{ outline: "none" }}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-label={label ? `Chave ${label}: ${closed ? "fechada" : "aberta"}` : `Chave: ${closed ? "fechada" : "aberta"}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      {/* Generous invisible hit target */}
      <rect
        x={x1 - 10}
        y={y - 26}
        width={length + 20}
        height={40}
        fill="transparent"
      />
      {/* Optional NC resting contact bar above lever tip */}
      {normallyClosed && (
        <line
          x1={x2}
          y1={y - 6}
          x2={x2}
          y2={y + 6}
          stroke={MUTED}
          strokeWidth="1.2"
        />
      )}
      {/* Pivoting lever arm */}
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke={strokeColor}
        strokeWidth="2.15"
        strokeLinecap="round"
        className="circuit-switch-arm"
        style={{
          transformOrigin: `${x1}px ${y}px`,
          transform: closed ? "rotate(0deg)" : "rotate(-28deg)",
          transition: "transform 0.26s cubic-bezier(0.34, 1.45, 0.64, 1), stroke 0.2s ease",
        }}
      />
      {/* Terminal dots */}
      <circle cx={x1} cy={y} r="3.8" fill={strokeColor} />
      <circle cx={x2} cy={y} r="3.8" fill={strokeColor} />
      {labelText && (
        <text
          x={x1 + length / 2}
          y={y + 18}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.8"
          fontWeight="600"
          fill={closed ? ACCENT : MUTED}
        >
          {labelText}
        </text>
      )}
    </g>
  );
}

/**
 * Petzold Zigzag Resistor (Reference 2): sharp 5-peak vertical zigzag.
 * Connects vertically from (cx, yTop) to (cx, yTop + height).
 */
function PetzoldResistor({
  cx,
  yTop,
  height = 84,
  active,
}: {
  cx: number;
  yTop: number;
  height?: number;
  active: boolean;
}) {
  const amp = 14;
  const peaks = 5;
  const step = height / (peaks * 2);
  const pts: string[] = [`${cx},${yTop}`];
  for (let i = 0; i < peaks; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    pts.push(`${cx + dir * amp},${(yTop + step * (i * 2 + 1)).toFixed(1)}`);
    if (i < peaks - 1) {
      pts.push(`${cx - dir * amp},${(yTop + step * (i * 2 + 2)).toFixed(1)}`);
    } else {
      pts.push(`${cx + dir * amp},${(yTop + step * (i * 2 + 1)).toFixed(1)}`);
    }
  }
  // Exact crisp symmetric 5-peak zigzag
  const d =
    `M ${cx} ${yTop} ` +
    Array.from({ length: peaks })
      .map((_, i) => {
        const y1 = yTop + (i * 2 + 0.5) * step;
        const y2 = yTop + (i * 2 + 1.5) * step;
        return `L ${cx - amp} ${y1.toFixed(1)} L ${cx + amp} ${y2.toFixed(1)}`;
      })
      .join(" ") +
    ` L ${cx} ${yTop + height}`;

  void pts;
  return <AnimatedWire d={d} active={active} slow width={2.05} />;
}

/**
 * Petzold Ground symbol (Reference 5): 3 descending horizontal bars.
 */
export function PetzoldGround({
  cx,
  y,
  active = false,
}: {
  cx: number;
  y: number;
  active?: boolean;
}) {
  const c = active ? ACCENT : INK;
  return (
    <g style={{ transition: "stroke 0.2s ease" }}>
      <line x1={cx - 13} y1={y} x2={cx + 13} y2={y} stroke={c} strokeWidth="1.85" />
      <line x1={cx - 8.5} y1={y + 5.5} x2={cx + 8.5} y2={y + 5.5} stroke={c} strokeWidth="1.65" />
      <line x1={cx - 4} y1={y + 11} x2={cx + 4} y2={y + 11} stroke={c} strokeWidth="1.45" />
    </g>
  );
}

/**
 * Editorial Cylindrical Electromagnet.
 *
 * The winding is a true helix seen slightly from above, sampled parametrically:
 *   X(φ) = cx − R·cos φ,   Y(φ) = coilTop + pitch·φ/2π + b·sin φ
 * with R = core radius + 4 and b = R·(ry/rx), the same perspective as the pole face.
 * Half-turns with sin φ > 0 pass in front of the core; the others pass behind it.
 * Because front and back halves come from one continuous curve, every turn wraps
 * around the core edge tangentially instead of ending in loose hooks.
 *
 * Painter's order: back half-turns → opaque iron core → front half-turns.
 * External leads connect at (x − 4, y + coilPadTop) and (x − 4, y + height − coilPadBottom).
 */
function PetzoldElectromagnet({
  x,
  y,
  width = 58,
  height = 120,
  turns = 10,
  coilPadTop = 14,
  coilPadBottom = 14,
  energized,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  turns?: number;
  coilPadTop?: number;
  coilPadBottom?: number;
  energized: boolean;
}) {
  const rx = width / 2;
  const ry = Math.min(5.5, width * 0.1);
  const cx = x + rx;
  const coilTop = y + coilPadTop;
  const coilBottom = y + height - coilPadBottom;
  const coilStroke = energized ? ACCENT : INK;
  const stripW = Math.round(width * 0.16);

  // Helix geometry
  const R = rx + 4;
  const b = R * (ry / rx);
  const pitch = (coilBottom - coilTop) / turns;
  const SAMPLES = 28; // per half-turn
  // Thinner wire on tightly wound (small) coils so adjacent turns never merge.
  const wireW = Math.min(1.95, Math.max(1.5, pitch * 0.26)).toFixed(2);

  const halfTurnPath = (k: number, isFirstBack = false, isLastFront = false) => {
    // Clockwise helix viewed from above: even k = back (left->right), odd k = front (right->left).
    // Straight horizontal entry at (cx - R, coilTop) and exit at (cx - R, coilBottom).
    const startFrac = isFirstBack ? 0.5 : 0;
    let d = "";
    for (let j = 0; j <= SAMPLES; j++) {
      const t = startFrac + (1 - startFrac) * (j / SAMPLES);
      const phi = Math.PI * (k + t);
      const px = cx - R * Math.cos(phi);
      let py = coilTop + (pitch * phi) / (2 * Math.PI) - b * Math.sin(phi);
      if (isLastFront && t > 0.72) {
        // Level smoothly into the horizontal GND exit wire
        const blend = (t - 0.72) / 0.28;
        py = py * (1 - blend) + coilBottom * blend;
      }
      d += `${j === 0 ? "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)} `;
    }
    return d.trim();
  };

  const backPaths = Array.from({ length: turns }, (_, i) => halfTurnPath(2 * i, i === 0, false));
  const frontPaths = Array.from({ length: turns }, (_, i) => halfTurnPath(2 * i + 1, false, i === turns - 1));
  const entryLead = `M ${(cx - R).toFixed(2)} ${coilTop.toFixed(2)} L ${cx.toFixed(2)} ${coilTop.toFixed(2)}`;

  const bodyPath =
    `M ${x} ${y + ry} ` +
    `A ${rx} ${ry} 0 0 1 ${x + width} ${y + ry} ` +
    `L ${x + width} ${y + height - ry} ` +
    `A ${rx} ${ry} 0 0 1 ${x} ${y + height - ry} Z`;

  return (
    <g>
      {/* Layer 1: straight horizontal entry lead + back half-turns behind the core */}
      <path
        d={entryLead}
        fill="none"
        stroke={coilStroke}
        strokeWidth={wireW}
        strokeLinecap="round"
        style={{ transition: "stroke 0.22s ease" }}
      />
      {backPaths.map((d, i) => (
        <path
          key={`back-${i}`}
          d={d}
          fill="none"
          stroke={coilStroke}
          strokeWidth={wireW}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: "stroke 0.22s ease" }}
        />
      ))}

      {/* Layer 2: opaque cylindrical iron core */}
      <path d={bodyPath} fill={PAPER} stroke={INK} strokeWidth="1.65" />
      <rect
        x={x + 1.2}
        y={y + ry + 3}
        width={stripW}
        height={Math.max(4, height - ry * 2 - 6)}
        fill={PAPER_SUBTLE}
      />
      <line
        x1={x + 4}
        y1={y + ry + 4}
        x2={x + 4}
        y2={y + height - ry - 4}
        stroke={INK}
        strokeWidth="0.75"
        opacity="0.22"
      />
      <line
        x1={x + 7}
        y1={y + ry + 4}
        x2={x + 7}
        y2={y + height - ry - 4}
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.14"
      />
      <path
        d={`M ${x} ${y + height - ry} A ${rx} ${ry} 0 0 0 ${x + width} ${y + height - ry}`}
        fill="none"
        stroke={INK}
        strokeWidth="1.65"
      />
      {/* Elliptical top pole face */}
      <ellipse
        cx={cx}
        cy={y + ry}
        rx={rx}
        ry={ry}
        fill={energized ? ACCENT_WASH : PAPER_SUBTLE}
        stroke={INK}
        strokeWidth="1.35"
        style={{ transition: "fill 0.22s ease" }}
      />

      {/* Layer 3: front half-turns, continuous with the back ones at the core edges */}
      {frontPaths.map((d, i) => (
        <g key={`front-${i}`}>
          <path
            d={d}
            fill="none"
            stroke={coilStroke}
            strokeWidth={wireW}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: "stroke 0.22s ease" }}
          />
          {energized && (
            <path
              d={d}
              fill="none"
              stroke={PAPER}
              strokeWidth="1.05"
              strokeLinecap="round"
              className="circuit-flow-active"
              opacity="0.7"
            />
          )}
        </g>
      ))}
    </g>
  );
}

/**
 * Petzold Zigzag Resistor (unused in single-mode BatteryBulbCircuitDiagram, kept for reference).
 */
void PetzoldResistor;

/* ==========================================================================
   1. BatteryBulbCircuitDiagram (Section 5.1.1 - single focused circuit)
   ========================================================================== */
export function BatteryBulbCircuitDiagram() {
  const [switchClosed, setSwitchClosed] = useState(false);

  const handleToggleSwitch = () => {
    setSwitchClosed((prev) => !prev);
  };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.1 · CIRCUITO INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Bateria, interruptor e lâmpada
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique no interruptor do desenho ou no botão para abrir e fechar o circuito.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.04em",
              color: switchClosed ? ACCENT : MUTED,
            }}
          >
            {switchClosed
              ? "Estado: circuito fechado (corrente circulando)"
              : "Estado: circuito aberto (sem corrente)"}
          </span>

          <button
            type="button"
            className={
              switchClosed
                ? "editorial-btn editorial-btn--active"
                : "editorial-btn"
            }
            onClick={handleToggleSwitch}
          >
            {switchClosed ? "Abrir chave" : "Fechar chave"}
          </button>
        </div>

        <svg
          viewBox="0 0 680 256"
          className="diagram-svg"
          role="img"
          aria-label="Circuito elétrico interativo com bateria, interruptor e lâmpada"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="256" fill={PAPER} />

          {/* Wire from battery + up to switch left */}
          <AnimatedWire
            d="M 122 100 L 122 66 Q 122 52 136 52 L 178 52"
            active={switchClosed}
          />
          {/* Wire from switch right across and down to bulb left terminal */}
          <AnimatedWire
            d="M 222 52 L 266 52 Q 280 52 280 66 L 280 154 Q 280 168 294 168 L 538 168 Q 550 168 550 156 L 550 144"
            active={switchClosed}
          />
          {/* Return wire from bulb right terminal back to battery - */}
          <AnimatedWire
            d="M 560 144 L 560 190 Q 560 204 546 204 L 136 204 Q 122 204 122 190 L 122 186"
            active={switchClosed}
          />

          {/* Components */}
          <PetzoldBattery cx={122} y={106} w={48} h={80} />
          <PetzoldSwitch
            x1={178}
            y={52}
            length={44}
            closed={switchClosed}
            active={switchClosed}
            onToggle={handleToggleSwitch}
          />
          <PetzoldBulb cx={555} baseY={144} lit={switchClosed} scale={1.08} />

          {/* Labels */}
          <text
            x="122"
            y="228"
            textAnchor="middle"
            fontFamily={SERIF}
            fontSize="13.5"
            fill={INK}
          >
            Bateria e interruptor
          </text>
          <text
            x="122"
            y="245"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.3"
            fill={MUTED}
          >
            Fonte de tensão (V)
          </text>

          <text
            x="555"
            y="228"
            textAnchor="middle"
            fontFamily={SERIF}
            fontSize="13.5"
            fill={INK}
          >
            Lâmpada (carga)
          </text>
          <text
            x="555"
            y="245"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.3"
            fill={switchClosed ? ACCENT : MUTED}
          >
            {switchClosed ? "Lâmpada acesa (circuito fechado)" : "Lâmpada apagada (circuito aberto)"}
          </text>

          <text
            x="408"
            y="154"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10"
            fill={switchClosed ? ACCENT : MUTED}
          >
            {switchClosed
              ? "Corrente circula no laço completo"
              : "Caminho interrompido: zero corrente"}
          </text>
        </svg>
      </div>
    </div>
  );
}


/* ==========================================================================
   3. RelayCutawayActionDiagram (Section 5.2.1 - single editorial relay view)
   ========================================================================== */
export function RelayCutawayActionDiagram() {
  const [energized, setEnergized] = useState(false);

  const toggleEnergized = () => {
    setEnergized((v) => !v);
  };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.6 · CORTE INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Relé eletromecânico em ação
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Acione a bobina para ver a armadura fechar o circuito local independente.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: energized ? ACCENT : MUTED,
            }}
          >
            {energized
              ? "Estado: bobina energizada (contato NO fechado)"
              : "Estado: repouso (contato NO aberto)"}
          </span>

          <button
            type="button"
            className={
              energized ? "editorial-btn editorial-btn--active" : "editorial-btn"
            }
            aria-pressed={energized}
            onClick={toggleEnergized}
          >
            {energized
              ? "Desligar entrada (In = 0)"
              : "Energizar entrada (In = 1)"}
          </button>
        </div>

        <svg
          viewBox="0 0 680 324"
          className="diagram-svg"
          role="img"
          aria-label="Corte interativo de um relé eletromecânico no estilo editorial do site"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="324" fill={PAPER} />

          {/* Clean Editorial Relay Enclosure */}
          <rect
            x="154"
            y="44"
            width="272"
            height="228"
            fill={PAPER_SUBTLE}
            fillOpacity="0.3"
            stroke={RULE_STRONG}
            strokeWidth="1.65"
          />
          <text
            x="166"
            y="60"
            fontFamily={MONO}
            fontSize="8.8"
            fontWeight="600"
            letterSpacing="0.08em"
            fill={MUTED}
          >
            RELÉ
          </text>

          {/* VDD supply wire entering from top to left pivot dot */}
          <text
            x="212"
            y="22"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="12"
            fontWeight="600"
            fill={ACCENT}
          >
            VDD
          </text>
          <AnimatedWire d="M 212 28 L 212 74" active={true} flowing={energized} />
          <circle cx="212" cy="44" r="2.6" fill={ACCENT} />

          {/* In wire entering from left into electromagnet top winding */}
          <text
            x="96"
            y="153"
            textAnchor="end"
            fontFamily={MONO}
            fontSize="12"
            fontWeight="600"
            fill={energized ? ACCENT : INK}
          >
            In
          </text>
          <AnimatedWire d="M 104 148 L 212 148" active={energized} />
          <circle cx="154" cy="148" r="2.6" fill={energized ? ACCENT : RULE_STRONG} />

          {/* Return wire from electromagnet bottom winding down to Ground */}
          <AnimatedWire
            d="M 212 240 L 194 240 Q 182 240 182 252 L 182 286"
            active={energized}
          />
          <PetzoldGround cx={182} y={286} active={energized} />

          {/* Animated return spring anchored at top wall (294, 44) */}
          <path
            d="M 294 44 L 294 48 L 289 51 L 299 55 L 289 59 L 299 63 L 289 67 L 294 70 L 294 74"
            fill="none"
            stroke={energized ? ACCENT : MUTED}
            strokeWidth="1.35"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
              transformOrigin: "294px 44px",
              transform: energized ? "scaleY(1.73)" : "scaleY(1)",
              transition: "transform 0.3s cubic-bezier(0.34, 1.35, 0.64, 1), stroke 0.2s ease",
            }}
          />
          <text x="304" y="60" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            Mola
          </text>

          {/* Upper rest contact dot (NC) and lower active contact dot (NO / Out) */}
          <circle cx="348" cy="74" r="3.8" fill={energized ? MUTED : ACCENT} opacity={energized ? 0.55 : 1} />
          <text x="360" y="77" fontFamily={MONO} fontSize="8.6" fontWeight="600" fill={energized ? MUTED : INK}>
            NC
          </text>
          <circle cx="348" cy="112" r="3.8" fill={energized ? ACCENT : INK} />
          <text x="360" y="115" fontFamily={MONO} fontSize="8.6" fontWeight="600" fill={energized ? ACCENT : INK}>
            NO
          </text>

          {/* Pivoting armature beam + iron attraction plate anchored at (212, 74) */}
          <g
            className="circuit-relay-armature"
            style={{
              transformOrigin: "212px 74px",
              transform: energized ? "rotate(15.5deg)" : "rotate(0deg)",
              transition: "transform 0.3s cubic-bezier(0.34, 1.35, 0.64, 1)",
            }}
          >
            {/* Iron attraction plate directly above core pole face */}
            <rect
              x="224"
              y="74"
              width="46"
              height="6"
              fill={energized ? ACCENT_WASH : PAPER_SUBTLE}
              stroke={energized ? ACCENT : INK}
              strokeWidth="1.2"
              style={{ transition: "fill 0.22s ease, stroke 0.22s ease" }}
            />
            <line
              x1="212"
              y1="74"
              x2="348"
              y2="74"
              stroke={energized ? ACCENT : INK}
              strokeWidth="2.8"
              strokeLinecap="round"
              style={{ transition: "stroke 0.2s ease" }}
            />
          </g>
          <circle cx="212" cy="74" r="4.2" fill={energized ? ACCENT : INK} />
          <text x="204" y="92" textAnchor="end" fontFamily={MONO} fontSize="8.6" fontWeight="600" fill={MUTED}>
            COM
          </text>

          {/* Magnetic field attraction arcs when energized */}
          {energized && (
            <g className="circuit-mag-pulse">
              <path
                d="M 228 122 Q 247 110 266 122"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.35"
                strokeDasharray="3 3"
              />
              <path
                d="M 218 114 Q 247 96 276 114"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.35"
                strokeDasharray="3 3"
              />
              <path
                d="M 247 126 L 247 96"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.2"
              />
              <polyline
                points="243,120 247,127 251,120"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.2"
              />
            </g>
          )}

          {/* Cylindrical editorial iron core + seamless helical coil */}
          <PetzoldElectromagnet
            x={216}
            y={134}
            width={62}
            height={120}
            turns={10}
            coilPadTop={14}
            coilPadBottom={14}
            energized={energized}
          />

          {/* Out wire exiting right from NO contact to external local bulb */}
          <AnimatedWire
            d="M 348 112 L 348 168 Q 348 180 360 180 L 456 180"
            active={energized}
          />
          <circle cx="426" cy="180" r="2.6" fill={energized ? ACCENT : RULE_STRONG} />
          <text
            x="442"
            y="170"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="11"
            fontWeight="600"
            fill={energized ? ACCENT : INK}
          >
            Out
          </text>

          {/* External local bulb powered by Out */}
          <AnimatedWire
            d="M 456 180 L 542 180 Q 554 180 554 168 L 554 162"
            active={energized}
          />
          <PetzoldBulb cx={559} baseY={162} lit={energized} scale={0.95} />
          <AnimatedWire
            d="M 564 162 L 564 260"
            active={energized}
          />
          <PetzoldGround cx={564} y={260} active={energized} />

          <text
            x="559"
            y="290"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fill={energized ? ACCENT : MUTED}
          >
            {energized ? "Lâmpada acesa (VDD → Out)" : "Saída isolada (aberta)"}
          </text>

          <text
            x="335"
            y="310"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.8"
            fill={energized ? ACCENT : MUTED}
          >
            {energized
              ? "In = 1: bobina magnetizada atrai a armadura e fecha o contato NO"
              : "In = 0: bobina desligada, armadura permanece em repouso no contato superior"}
          </text>
        </svg>
      </div>
    </div>
  );
}


/* ==========================================================================
   JouleHeatingDiagram (Section 5.1.2 - animated collisions & quadratic power)
   ========================================================================== */
export function JouleHeatingDiagram() {
  const [mult, setMult] = useState<1 | 2 | 3>(1);

  const durSec = mult === 1 ? 4.2 : mult === 2 ? 2.1 : 1.4;
  const dur = `${durSec}s`;
  const heatDur = mult === 1 ? "1.6s" : mult === 2 ? "0.95s" : "0.55s";
  const power = mult * mult;

  const atoms = [
    [66, 86], [126, 86], [186, 86], [246, 86],
    [96, 128], [156, 128], [216, 128], [276, 128],
    [66, 170], [126, 170], [186, 170], [246, 170],
  ];

  const paths = [
    "M 42 106 L 66 96 L 96 118 L 126 96 L 156 118 L 186 96 L 216 118 L 246 96 L 276 118 L 312 106",
    "M 42 150 L 66 160 L 96 138 L 126 160 L 156 138 L 186 160 L 216 138 L 246 160 L 276 138 L 312 150",
    "M 42 128 L 84 128 L 96 116 L 144 128 L 156 140 L 204 128 L 216 116 L 264 128 L 276 140 L 312 128",
  ];

  const waveXs = mult === 1 ? [136, 220] : mult === 2 ? [92, 178, 264] : [68, 122, 178, 234, 290];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.2 · ANIMAÇÃO INTERATIVA
          </div>
          <h3 className="interactive-lab-title">
            Efeito Joule: colisões e calor (P = I² · R)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Aumente a corrente para ver a velocidade das colisões e o crescimento quadrático do calor.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "flex-start",
          }}
        >
          {([1, 2, 3] as const).map((m) => (
            <button
              key={m}
              type="button"
              className={
                mult === m ? "editorial-btn editorial-btn--active" : "editorial-btn"
              }
              aria-pressed={mult === m}
              onClick={() => setMult(m)}
            >
              {m}× corrente ({m === 1 ? "I" : `${m}I`})
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 680 238"
          className="diagram-svg"
          role="img"
          aria-label="Animação interativa do efeito Joule mostrando elétrons colidindo com átomos e potência térmica crescendo com I ao quadrado"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="238" fill={PAPER} />

          {/* Left panel: animated electron collisions */}
          <rect x="14" y="14" width="324" height="210" fill={PAPER} stroke={RULE} strokeWidth="1" />
          <text
            x="176"
            y="34"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight="600"
            fill={INK}
          >
            COLISÕES NO INTERIOR DO RESISTOR
          </text>

          {/* Conductor body */}
          <rect
            x="36"
            y="64"
            width="280"
            height="128"
            fill={mult === 3 ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={RULE_STRONG}
            strokeWidth="1.5"
            style={{ transition: "fill 0.25s ease" }}
          />

          {/* Rising heat waves */}
          {waveXs.map((wx, idx) => (
            <g
              key={`${mult}-${idx}`}
              className="circuit-heat-wave"
              style={{
                animationDuration: heatDur,
                animationDelay: `${(idx * 0.22).toFixed(2)}s`,
              }}
            >
              <line
                x1={wx}
                y1="62"
                x2={wx}
                y2="46"
                stroke={ACCENT}
                strokeWidth={mult === 3 ? "2" : "1.4"}
              />
              <polyline
                points={`${wx - 3.5},51 ${wx},45 ${wx + 3.5},51`}
                fill="none"
                stroke={ACCENT}
                strokeWidth={mult === 3 ? "1.8" : "1.3"}
              />
            </g>
          ))}

          {/* Fixed lattice atoms */}
          {atoms.map(([ax, ay], i) => (
            <circle
              key={i}
              cx={ax}
              cy={ay}
              r="9.5"
              fill={PAPER}
              stroke={mult === 3 && (i === 5 || i === 6 || i === 1) ? ACCENT : RULE_STRONG}
              strokeWidth="1.3"
            />
          ))}

          {/* Collision highlight rings pulsing on central atoms */}
          {[[126, 86], [156, 128], [216, 128]].map(([cx, cy], idx) => (
            <circle
              key={`ring-${mult}-${idx}`}
              cx={cx}
              cy={cy}
              r="13.5"
              fill="none"
              stroke={ACCENT}
              strokeWidth={mult === 3 ? "1.8" : "1.2"}
              strokeDasharray="3 2"
              className="circuit-mag-pulse"
              style={{ animationDuration: heatDur }}
            />
          ))}

          {/* Subtle collision trajectory guides */}
          {paths.map((d, i) => (
            <path
              key={`guide-${i}`}
              d={d}
              fill="none"
              stroke={ACCENT}
              strokeWidth="0.9"
              strokeDasharray="3 4"
              opacity="0.32"
            />
          ))}

          {/* Animated drifting electrons (constant density: 2 per path, speed scales with current) */}
          {paths.map((d, i) => (
            <g key={`e-${mult}-${i}`}>
              <circle r="4.5" fill={ACCENT}>
                <animateMotion
                  dur={dur}
                  repeatCount="indefinite"
                  begin={`${(i * 0.45).toFixed(2)}s`}
                  path={d}
                />
              </circle>
              <circle r="4.5" fill={ACCENT} opacity="0.88">
                <animateMotion
                  dur={dur}
                  repeatCount="indefinite"
                  begin={`${(i * 0.45 + durSec / 2).toFixed(2)}s`}
                  path={d}
                />
              </circle>
            </g>
          ))}

          <text
            x="176"
            y="210"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.8"
            fill={mult > 1 ? ACCENT : MUTED}
          >
            {mult === 1
              ? "Poucas colisões por segundo: aquecimento leve."
              : mult === 2
              ? "2× corrente: colisões dobram e calor quadruplica (4×)."
              : "3× corrente: colisões intensas, 9× mais calor."}
          </text>

          {/* Right panel: quadratic power bar chart */}
          <rect x="352" y="14" width="314" height="210" fill={PAPER} stroke={RULE} strokeWidth="1" />
          <text
            x="509"
            y="34"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight="600"
            fill={INK}
          >
            POTÊNCIA TÉRMICA (P = I² · R)
          </text>

          <line x1="380" y1="184" x2="638" y2="184" stroke={RULE_STRONG} strokeWidth="1.2" />

          {[
            { m: 1, h: 14, label: "1× P", sub: "1× I" },
            { m: 2, h: 56, label: "4× P", sub: "2× I" },
            { m: 3, h: 126, label: "9× P", sub: "3× I" },
          ].map((bar, idx) => {
            const x = 406 + idx * 82;
            const active = mult === bar.m;
            return (
              <g
                key={bar.m}
                className="circuit-clickable"
                onClick={() => setMult(bar.m as 1 | 2 | 3)}
              >
                <rect
                  x={x}
                  y={184 - bar.h}
                  width="50"
                  height={bar.h}
                  fill={active ? ACCENT : bar.m === 2 ? ACCENT_WASH : PAPER_SUBTLE}
                  stroke={active ? ACCENT : INK}
                  strokeWidth={active ? "1.8" : "1.1"}
                  style={{ transition: "fill 0.2s ease" }}
                />
                <text
                  x={x + 25}
                  y={177 - bar.h}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="9.5"
                  fontWeight="600"
                  fill={active ? ACCENT : MUTED}
                >
                  {bar.label}
                </text>
                <text
                  x={x + 25}
                  y="198"
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="8.8"
                  fontWeight={active ? "700" : "400"}
                  fill={active ? ACCENT : MUTED}
                >
                  {bar.sub}
                </text>
              </g>
            );
          })}

          <text
            x="509"
            y="214"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.4"
            fill={MUTED}
          >
            Selecionado: {mult}× I gera {power}× P em calor (R fixo)
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   ShortCircuitDiagram (Section 5.1.2 - animated normal vs short circuit)
   ========================================================================== */
export function ShortCircuitDiagram() {
  const [shortClosed, setShortClosed] = useState(false);

  const toggleShort = () => setShortClosed((v) => !v);

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.3 · SIMULAÇÃO INTERATIVA
          </div>
          <h3 className="interactive-lab-title">
            Circuito com carga versus curto-circuito
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Feche a chave da direita para comparar a corrente calma com o surto térmico.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: shortClosed ? ACCENT : MUTED,
            }}
          >
            {shortClosed
              ? "Alerta: curto-circuito fechado (66 A · ≈ 218 W)"
              : "Estado seguro: caminho de curto aberto"}
          </span>
          <button
            type="button"
            className={
              shortClosed ? "editorial-btn editorial-btn--active" : "editorial-btn"
            }
            aria-pressed={shortClosed}
            onClick={toggleShort}
          >
            {shortClosed ? "Abrir curto-circuito" : "Fechar curto-circuito"}
          </button>
        </div>

        <svg
          viewBox="0 0 680 245"
          className="diagram-svg"
          role="img"
          aria-label="Simulação animada comparando circuito normal com resistor de 330 ohms e curto-circuito de 0,05 ohms"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="245" fill={PAPER} />

          {/* LEFT PANEL: Normal circuit */}
          <rect x="14" y="14" width="318" height="216" fill={PAPER} stroke={RULE} strokeWidth="1" />
          <text
            x="173"
            y="34"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight="600"
            fill={INK}
          >
            CIRCUITO NORMAL (COM CARGA)
          </text>

          <AnimatedWire
            d="M 92 78 L 92 66 Q 92 56 102 56 L 236 56 Q 246 56 246 66 L 246 92"
            active
            slow
          />
          <AnimatedWire
            d="M 246 138 L 246 156 Q 246 166 236 166 L 102 166 Q 92 166 92 156 L 92 146"
            active
            slow
          />

          <PetzoldBattery cx={92} y={84} w={40} h={62} />

          <rect x="232" y="92" width="28" height="46" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.6" />
          <text x="268" y="112" fontFamily={MONO} fontSize="9.2" fontWeight="600" fill={INK}>
            R = 330 Ω
          </text>
          <text x="268" y="126" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            carga
          </text>

          <rect x="38" y="182" width="270" height="36" fill={PAPER_SUBTLE} stroke={RULE_STRONG} strokeWidth="0.9" />
          <text x="173" y="198" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="600" fill={INK}>
            I = 3,3 V / 330 Ω = 10 mA
          </text>
          <text x="173" y="211" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            P = 0,033 W · operação segura e fria
          </text>

          {/* RIGHT PANEL: Short circuit (interactive) */}
          <rect
            x="348"
            y="14"
            width="318"
            height="216"
            fill={PAPER}
            stroke={shortClosed ? ACCENT : RULE}
            strokeWidth={shortClosed ? "1.6" : "1"}
          />
          <text
            x="507"
            y="34"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight="600"
            fill={shortClosed ? ACCENT : INK}
          >
            CURTO-CIRCUITO (SEM CARGA)
          </text>

          {/* Fast wire when closed */}
          <g>
            <path
              d="M 426 78 L 426 70 Q 426 62 434 62 L 478 62"
              fill="none"
              stroke={shortClosed ? ACCENT : INK}
              strokeWidth={shortClosed ? "3.2" : "1.9"}
              strokeLinecap="round"
            />
            <path
              d="M 522 62 L 558 62 Q 566 62 566 70 L 566 158 Q 566 166 558 166 L 434 166 Q 426 166 426 158 L 426 146"
              fill="none"
              stroke={shortClosed ? ACCENT : INK}
              strokeWidth={shortClosed ? "3.2" : "1.9"}
              strokeLinecap="round"
            />
            {shortClosed && (
              <>
                {/* Pulsing thermal glow halo behind overloaded vertical wire */}
                <line
                  x1="566"
                  y1="74"
                  x2="566"
                  y2="154"
                  stroke={ACCENT_WASH}
                  strokeWidth="16"
                  strokeLinecap="round"
                  className="circuit-mag-pulse"
                  style={{ animationDuration: "0.75s" }}
                />
                <line
                  x1="566"
                  y1="74"
                  x2="566"
                  y2="154"
                  stroke={ACCENT}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 426 78 L 426 70 Q 426 62 434 62 L 558 62 Q 566 62 566 70 L 566 158 Q 566 166 558 166 L 434 166 Q 426 166 426 158 L 426 146"
                  fill="none"
                  stroke={PAPER}
                  strokeWidth="1.5"
                  className="circuit-flow-fast"
                  opacity="0.9"
                />
                {/* Three smooth sinuous rising heat waves beside the hot wire */}
                {[550, 566, 582].map((hx, i) => (
                  <path
                    key={i}
                    d={`M ${hx} 128 Q ${hx - 4} 121 ${hx} 114 T ${hx} 100`}
                    fill="none"
                    stroke={ACCENT}
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    className="circuit-heat-wave"
                    style={{ animationDuration: "0.95s", animationDelay: `${i * 0.22}s` }}
                  />
                ))}
              </>
            )}
          </g>

          <PetzoldBattery cx={426} y={84} w={40} h={62} />
          <PetzoldSwitch
            x1={478}
            y={62}
            length={44}
            closed={shortClosed}
            active={shortClosed}
            onToggle={toggleShort}
          />

          <text x="598" y="109" fontFamily={MONO} fontSize="9.2" fontWeight="600" fill={shortClosed ? ACCENT : INK}>
            R ≈ 0,05 Ω
          </text>
          <text x="598" y="123" fontFamily={MONO} fontSize="8.2" fill={shortClosed ? ACCENT : MUTED}>
            fio direto
          </text>
          <text x="598" y="136" fontFamily={MONO} fontSize="7.8" fill={shortClosed ? ACCENT : MUTED}>
            {shortClosed ? "superaquecendo" : "chave aberta"}
          </text>

          <rect
            x="372"
            y="182"
            width="270"
            height="36"
            fill={shortClosed ? ACCENT_WASH : PAPER_SUBTLE}
            stroke={shortClosed ? ACCENT : RULE_STRONG}
            strokeWidth={shortClosed ? "1.3" : "0.9"}
          />
          <text
            x="507"
            y="198"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9"
            fontWeight="700"
            fill={shortClosed ? ACCENT : INK}
          >
            {shortClosed ? "I = 3,3 V / 0,05 Ω = 66 A" : "Chave aberta: I = 0 A"}
          </text>
          <text
            x="507"
            y="211"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.2"
            fill={shortClosed ? ACCENT : MUTED}
          >
            {shortClosed
              ? "P ≈ 218 W · fusível rompe / trilha queima"
              : "Clique na chave acima para simular o curto"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   SeriesSwitchDiagram (Section 5.1.3 - standalone series switches)
   ========================================================================== */
export function SeriesSwitchDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = a && b;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.4 · CHAVES EM SÉRIE
          </div>
          <h3 className="interactive-lab-title">
            Dois interruptores em série
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique nas chaves A e B para testar as 4 combinações.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button
              type="button"
              className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={a}
              onClick={() => setA((v) => !v)}
            >
              Chave A = {a ? "1 (fechada)" : "0 (aberta)"}
            </button>
            <button
              type="button"
              className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={b}
              onClick={() => setB((v) => !v)}
            >
              Chave B = {b ? "1 (fechada)" : "0 (aberta)"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 232"
          className="diagram-svg"
          role="img"
          aria-label="Dois interruptores em série com bateria e lâmpada"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="232" fill={PAPER} />

          <AnimatedWire d="M 120 96 L 120 66 Q 120 54 132 54 L 210 54" active={lit} />
          <AnimatedWire d="M 262 54 L 330 54" active={lit} />
          <AnimatedWire d="M 382 54 L 468 54 Q 480 54 480 66 L 480 105 Q 480 117 492 117 L 540 117" active={lit} />
          <AnimatedWire d="M 540 127 L 492 127 Q 480 127 480 139 L 480 180 Q 480 192 468 192 L 132 192 Q 120 192 120 180 L 120 172" active={lit} />

          <PetzoldBattery cx={120} y={102} w={46} h={70} />
          <PetzoldSwitch x1={210} y={54} length={52} closed={a} active={lit} label="A" onToggle={() => setA((v) => !v)} />
          <PetzoldSwitch x1={330} y={54} length={52} closed={b} active={lit} label="B" onToggle={() => setB((v) => !v)} />
          <PetzoldBulb cx={540} baseY={122} lit={lit} scale={0.98} rotate={90} />

          <text x="340" y="218" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={lit ? ACCENT : MUTED}>
            {lit
              ? "A = 1 e B = 1: o único caminho está completo e a lâmpada acende."
              : "Basta uma chave aberta para interromper o caminho."}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   ParallelSwitchDiagram (Section 5.1.3 - standalone parallel switches)
   ========================================================================== */
export function ParallelSwitchDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = a || b;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.5 · CHAVES EM PARALELO
          </div>
          <h3 className="interactive-lab-title">
            Dois interruptores em paralelo
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique nas chaves A e B para testar as 4 combinações.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button
              type="button"
              className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={a}
              onClick={() => setA((v) => !v)}
            >
              Chave A = {a ? "1 (fechada)" : "0 (aberta)"}
            </button>
            <button
              type="button"
              className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={b}
              onClick={() => setB((v) => !v)}
            >
              Chave B = {b ? "1 (fechada)" : "0 (aberta)"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 242"
          className="diagram-svg"
          role="img"
          aria-label="Dois interruptores em paralelo com bateria e lâmpada"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="242" fill={PAPER} />

          <AnimatedWire d="M 120 100 L 120 66 Q 120 54 132 54 L 222 54" active={lit} />
          <AnimatedWire d="M 222 54 L 222 122 L 266 122" active={b} />
          <AnimatedWire d="M 222 54 L 266 54" active={a} />
          <AnimatedWire d="M 318 54 L 380 54" active={a} />
          <AnimatedWire d="M 318 122 L 380 122 L 380 54" active={b} />
          <AnimatedWire d="M 380 54 L 468 54 Q 480 54 480 66 L 480 105 Q 480 117 492 117 L 540 117" active={lit} />
          <AnimatedWire d="M 540 127 L 492 127 Q 480 127 480 139 L 480 186 Q 480 198 468 198 L 132 198 Q 120 198 120 186 L 120 176" active={lit} />
          <circle cx="222" cy="54" r="3.4" fill={lit ? ACCENT : INK} />
          <circle cx="380" cy="54" r="3.4" fill={lit ? ACCENT : INK} />

          <PetzoldBattery cx={120} y={106} w={46} h={70} />
          <PetzoldSwitch x1={266} y={54} length={52} closed={a} active={a} label="A" onToggle={() => setA((v) => !v)} />
          <PetzoldSwitch x1={266} y={122} length={52} closed={b} active={b} label="B" onToggle={() => setB((v) => !v)} />
          <PetzoldBulb cx={540} baseY={122} lit={lit} scale={0.98} rotate={90} />

          <text x="340" y="224" textAnchor="middle" fontFamily={MONO} fontSize="10" fill={lit ? ACCENT : MUTED}>
            {lit
              ? "Pelo menos um ramo fechado: a corrente encontra caminho e acende a lâmpada."
              : "A = 0 e B = 0: ambos os caminhos estão abertos e a lâmpada permanece apagada."}
          </text>
        </svg>
      </div>
    </div>
  );
}


/* ==========================================================================
   Shared editorial relay unit (188x146) for Section 5.2.2 gates
   pivot = (x+46, y+20), NC = (x+148, y+20), NO = (x+148, y+46)
   coilTop = (x+54, y+78), coilBottom = (x+54, y+124)
   ========================================================================== */
function StaggeredRelayBox({
  x,
  y,
  inputOn,
  comLive,
  label,
  onToggle,
  showContactLabels = false,
  mirrored = false,
  ncLive,
  noLive,
}: {
  x: number;
  y: number;
  inputOn: boolean;
  comLive: boolean;
  label: string;
  onToggle: () => void;
  showContactLabels?: boolean;
  mirrored?: boolean;
  ncLive?: boolean;
  noLive?: boolean;
}) {
  const pivotX = mirrored ? x + 142 : x + 46;
  const pivotY = y + 20;
  const contactX = mirrored ? x + 40 : x + 148;
  const ncY = y + 20;
  const noY = y + 46;
  const coilTopY = y + 78;
  const coilBotY = y + 124;
  const emX = mirrored ? x + 82 : x + 58;
  const emCx = emX + 24;
  const coilLeftX = emX - 4;
  const springX = mirrored ? x + 72 : x + 116;
  const plateX = mirrored ? x + 90 : x + 66;
  const swX = x - 90;
  const tightLeft = x - 122 < 20;
  const armLive = comLive;
  const ncActive = ncLive !== undefined ? ncLive : comLive && !inputOn;
  const noActive = noLive !== undefined ? noLive : comLive && inputOn;
  const labelX = mirrored ? contactX + 8 : contactX - 8;
  const labelAnchor = mirrored ? "start" : "end";

  return (
    <g>
      {/* Input switch feeding coil */}
      {tightLeft ? (
        <>
          <text x={swX - 6} y={coilTopY - 22} textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={inputOn ? ACCENT : INK}>
            VDD
          </text>
          <AnimatedWire d={`M ${swX} ${coilTopY - 16} L ${swX} ${coilTopY}`} active={inputOn} />
        </>
      ) : (
        <>
          <text x={x - 122} y={coilTopY - 22} textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={inputOn ? ACCENT : INK}>
            VDD
          </text>
          <AnimatedWire d={`M ${x - 122} ${coilTopY - 16} L ${x - 122} ${coilTopY - 8} Q ${x - 122} ${coilTopY} ${x - 114} ${coilTopY} L ${swX} ${coilTopY}`} active={inputOn} />
        </>
      )}
      <PetzoldSwitch x1={swX} y={coilTopY} length={44} closed={inputOn} active={inputOn} label={label} onToggle={onToggle} />
      <AnimatedWire d={`M ${x - 46} ${coilTopY} L ${coilLeftX} ${coilTopY}`} active={inputOn} />

      {/* Relay box */}
      <rect
        x={x}
        y={y}
        width="188"
        height="146"
        fill={PAPER_SUBTLE}
        fillOpacity="0.3"
        stroke={RULE_STRONG}
        strokeWidth="1.65"
      />
      <circle cx={x} cy={coilTopY} r="2.4" fill={inputOn ? ACCENT : RULE_STRONG} />

      {/* Magnetic field attraction arcs when energized */}
      {inputOn && (
        <g className="circuit-mag-pulse">
          <path
            d={`M ${emCx - 14} ${y + 60} Q ${emCx} ${y + 51} ${emCx + 14} ${y + 60}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <path
            d={`M ${emCx - 20} ${y + 52} Q ${emCx} ${y + 39} ${emCx + 20} ${y + 52}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <path
            d={`M ${emCx} ${y + 40} L ${emCx} ${y + 61}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.15"
          />
          <polyline
            points={`${emCx - 3.5},${y + 56} ${emCx},${y + 62} ${emCx + 3.5},${y + 56}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.15"
          />
        </g>
      )}

      {/* Coil + cylindrical core */}
      <PetzoldElectromagnet
        x={emX}
        y={y + 68}
        width={48}
        height={66}
        turns={7}
        coilPadTop={10}
        coilPadBottom={10}
        energized={inputOn}
      />
      {mirrored ? (
        <>
          <AnimatedWire d={`M ${coilLeftX} ${coilBotY} L ${coilLeftX} ${y + 154}`} active={inputOn} />
          <PetzoldGround cx={coilLeftX} y={y + 154} active={inputOn} />
        </>
      ) : (
        <>
          <AnimatedWire d={`M ${coilLeftX} ${coilBotY} L ${x + 26} ${coilBotY} Q ${x + 18} ${coilBotY} ${x + 18} ${coilBotY + 8} L ${x + 18} ${y + 154}`} active={inputOn} />
          <PetzoldGround cx={x + 18} y={y + 154} active={inputOn} />
        </>
      )}

      {/* Compact animated return spring */}
      <path
        d={`M ${springX} ${y} L ${springX} ${y + 4} L ${springX - 4} ${y + 7} L ${springX + 4} ${y + 10} L ${springX - 4} ${y + 13} L ${springX + 4} ${y + 16} L ${springX} ${y + 18} L ${springX} ${pivotY}`}
        fill="none"
        stroke={inputOn ? ACCENT : MUTED}
        strokeWidth="1.2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{
          transformOrigin: `${springX}px ${y}px`,
          transform: inputOn ? "scaleY(1.85)" : "scaleY(1)",
          transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1), stroke 0.2s ease",
        }}
      />

      {/* NC and NO contacts */}
      <circle cx={contactX} cy={ncY} r="3.4" fill={ncActive ? ACCENT : inputOn ? MUTED : INK} opacity={inputOn && !ncActive ? 0.55 : 1} />
      <circle cx={contactX} cy={noY} r="3.4" fill={noActive ? ACCENT : INK} />
      {showContactLabels && (
        <>
          <text x={labelX} y={ncY - 7} textAnchor={labelAnchor} fontFamily={MONO} fontSize="8" fontWeight="600" fill={ncActive ? ACCENT : MUTED}>
            NC
          </text>
          <text x={labelX} y={noY + 13} textAnchor={labelAnchor} fontFamily={MONO} fontSize="8" fontWeight="600" fill={noActive ? ACCENT : MUTED}>
            NO
          </text>
          <text x={mirrored ? pivotX + 8 : pivotX - 8} y={pivotY + 14} textAnchor={mirrored ? "start" : "end"} fontFamily={MONO} fontSize="8" fontWeight="600" fill={armLive ? ACCENT : MUTED}>
            COM
          </text>
        </>
      )}

      {/* Armature + centered iron plate */}
      <g
        style={{
          transformOrigin: `${pivotX}px ${pivotY}px`,
          transform: inputOn ? (mirrored ? "rotate(-14.3deg)" : "rotate(14.3deg)") : "rotate(0deg)",
          transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1)",
        }}
      >
        <rect
          x={plateX}
          y={pivotY}
          width="32"
          height="5"
          fill={inputOn ? ACCENT_WASH : PAPER_SUBTLE}
          stroke={inputOn ? ACCENT : INK}
          strokeWidth="1.1"
        />
        <line
          x1={pivotX}
          y1={pivotY}
          x2={contactX}
          y2={pivotY}
          stroke={armLive ? ACCENT : INK}
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ transition: "stroke 0.2s ease" }}
        />
      </g>
      <circle cx={pivotX} cy={pivotY} r="3.8" fill={armLive ? ACCENT : INK} />
    </g>
  );
}

/* ==========================================================================
   RelayNotDiagram (Section 5.2.2 - FIGURA 5.2 - upright bulb)
   ========================================================================== */
export function RelayNotDiagram() {
  const [a, setA] = useState(false);
  const outLit = !a;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.7 · INVERSOR (NOT) COM RELÉ
          </div>
          <h3 className="interactive-lab-title">
            Inversor NOT usando o contato normalmente fechado (NC)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Em repouso (A = 0), o contato NC conduz e acende a lâmpada; ao energizar (A = 1), ele abre.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <button
            type="button"
            className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={a}
            onClick={() => setA((v) => !v)}
          >
            Chave A = {a ? "1 (bobina ligada)" : "0 (repouso)"}
          </button>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: outLit ? ACCENT : MUTED }}>
            Saída L = ¬A → {outLit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 282"
          className="diagram-svg"
          role="img"
          aria-label="Inversor NOT construído com um relé usando o contato normalmente fechado NC"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="282" fill={PAPER} />

          <text x="224" y="24" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 224 30 L 224 68" active={true} flowing={outLit} />

          <StaggeredRelayBox
            x={178}
            y={48}
            inputOn={a}
            comLive={true}
            label="A"
            onToggle={() => setA((v) => !v)}
            showContactLabels
          />

          {/* NC output -> upright bulb -> GND */}
          <AnimatedWire
            d="M 326 68 L 444 68 Q 454 68 454 78 L 454 176 Q 454 186 464 186 L 544 186 Q 554 186 554 176 L 554 166"
            active={outLit}
          />
          <PetzoldBulb cx={559} baseY={166} lit={outLit} scale={0.95} />
          <AnimatedWire d="M 564 166 L 564 236" active={outLit} />
          <PetzoldGround cx={564} y={236} active={outLit} />

          <text x="340" y="268" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={outLit ? ACCENT : MUTED}>
            {outLit
              ? "A = 0: bobina desligada, contato NC fechado → L = 1 (lâmpada acesa)"
              : "A = 1: bobina puxa a armadura, abre o contato NC → L = 0 (lâmpada apagada)"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelaySeriesAndDiagram (Section 5.2.2 - FIGURA 5.3 - staggered AND)
   ========================================================================== */
export function RelaySeriesAndDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = a && b;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.8 · PORTA AND COM RELÉS
          </div>
          <h3 className="interactive-lab-title">
            Dois relés em série (NO + NO)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          A saída NO do primeiro relé desce diretamente para o contato comum do segundo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button type="button" className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={a} onClick={() => setA((v) => !v)}>
              Chave A = {a ? "1" : "0"}
            </button>
            <button type="button" className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={b} onClick={() => setB((v) => !v)}>
              Chave B = {b ? "1" : "0"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 412"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés em série implementando a porta AND"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="412" fill={PAPER} />

          {/* VDD entering Relay 1 pivot (194, 62) */}
          <text x="194" y="20" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 194 26 L 194 62" active={true} flowing={lit} />

          {/* Relay 1 (A) */}
          <StaggeredRelayBox x={148} y={42} inputOn={a} comLive={true} label="A" onToggle={() => setA((v) => !v)} />

          {/* Outside link: Relay 1 NO (296, 88) -> Relay 2 pivot (296, 234) */}
          <AnimatedWire
            d="M 296 88 L 348 88 Q 356 88 356 96 L 356 192 Q 356 200 348 200 L 304 200 Q 296 200 296 208 L 296 234"
            active={a}
            flowing={lit}
          />
          <circle cx="336" cy="88" r="2.4" fill={a ? ACCENT : RULE_STRONG} />
          <circle cx="296" cy="214" r="2.4" fill={a ? ACCENT : RULE_STRONG} />

          {/* Relay 2 (B) staggered down & right */}
          <StaggeredRelayBox x={250} y={214} inputOn={b} comLive={a} label="B" onToggle={() => setB((v) => !v)} />

          {/* Relay 2 NO (398, 260) -> upright bulb -> GND */}
          <AnimatedWire
            d="M 398 260 L 550 260 Q 560 260 560 250 L 560 232"
            active={lit}
          />
          <PetzoldBulb cx={565} baseY={232} lit={lit} scale={0.95} />
          <AnimatedWire d="M 570 232 L 570 330" active={lit} />
          <PetzoldGround cx={570} y={330} active={lit} />

          <text x="565" y="362" textAnchor="middle" fontFamily={MONO} fontSize="9.3" fill={lit ? ACCENT : MUTED}>
            {lit ? "A = 1 e B = 1" : "Lâmpada apagada"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelayParallelOrDiagram (Section 5.2.2 - FIGURA 5.4 - staggered OR, separate V)
   ========================================================================== */
export function RelayParallelOrDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = a || b;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.9 · PORTA OR COM RELÉS
          </div>
          <h3 className="interactive-lab-title">
            Dois relés em paralelo (NO + NO)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Cada relé tem sua própria fonte VDD; basta A ou B fechar para acender a lâmpada.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button type="button" className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={a} onClick={() => setA((v) => !v)}>
              Chave A = {a ? "1" : "0"}
            </button>
            <button type="button" className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={b} onClick={() => setB((v) => !v)}>
              Chave B = {b ? "1" : "0"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 412"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés em paralelo implementando a porta OR"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="412" fill={PAPER} />

          {/* Separate VDD for Relay 1 */}
          <text x="194" y="20" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 194 26 L 194 62" active={true} flowing={a} />
          <StaggeredRelayBox x={148} y={42} inputOn={a} comLive={true} label="A" onToggle={() => setA((v) => !v)} />

          {/* Separate VDD for Relay 2 (staggered down & right) */}
          <text x="304" y="205" textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 296 198 L 296 234" active={true} flowing={b} />
          <StaggeredRelayBox x={250} y={214} inputOn={b} comLive={true} label="B" onToggle={() => setB((v) => !v)} />

          {/* Parallel NO outputs joining at (480, 260) */}
          <AnimatedWire d="M 296 88 L 470 88 Q 480 88 480 98 L 480 260" active={a} />
          <AnimatedWire d="M 398 260 L 480 260" active={b} />
          <circle cx="480" cy="260" r="3.6" fill={lit ? ACCENT : INK} />

          {/* Join -> upright bulb -> GND */}
          <AnimatedWire d="M 480 260 L 550 260 Q 560 260 560 250 L 560 232" active={lit} />
          <PetzoldBulb cx={565} baseY={232} lit={lit} scale={0.95} />
          <AnimatedWire d="M 570 232 L 570 330" active={lit} />
          <PetzoldGround cx={570} y={330} active={lit} />

          <text x="565" y="362" textAnchor="middle" fontFamily={MONO} fontSize="9.3" fill={lit ? ACCENT : MUTED}>
            {lit ? "A ou B fechada" : "Lâmpada apagada"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelayNandDiagram (Section 5.2.2 - FIGURA 5.5 - staggered NAND, NC parallel)
   ========================================================================== */
export function RelayNandDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = !(a && b);

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.10 · PORTA NAND COM RELÉS
          </div>
          <h3 className="interactive-lab-title">
            Dois relés com contatos NC em paralelo
          </h3>
        </div>
        <span className="interactive-lab-hint">
          A lâmpada só apaga quando ambos os relés abrem seus contatos NC (A = 1 e B = 1).
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button type="button" className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={a} onClick={() => setA((v) => !v)}>
              Chave A = {a ? "1" : "0"}
            </button>
            <button type="button" className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={b} onClick={() => setB((v) => !v)}>
              Chave B = {b ? "1" : "0"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 412"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés com contatos normalmente fechados em paralelo implementando a porta NAND"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="412" fill={PAPER} />

          <text x="194" y="20" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 194 26 L 194 62" active={true} flowing={!a} />
          <StaggeredRelayBox x={148} y={42} inputOn={a} comLive={true} label="A" onToggle={() => setA((v) => !v)} showContactLabels />

          <text x="304" y="205" textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 296 198 L 296 234" active={true} flowing={!b} />
          <StaggeredRelayBox x={250} y={214} inputOn={b} comLive={true} label="B" onToggle={() => setB((v) => !v)} showContactLabels />

          {/* NC outputs in parallel joining at (480, 234) */}
          <AnimatedWire d="M 296 62 L 470 62 Q 480 62 480 72 L 480 234" active={!a} />
          <AnimatedWire d="M 398 234 L 480 234" active={!b} />
          <circle cx="480" cy="234" r="3.6" fill={lit ? ACCENT : INK} />

          <AnimatedWire d="M 480 234 L 550 234 Q 560 234 560 224 L 560 218" active={lit} />
          <PetzoldBulb cx={565} baseY={218} lit={lit} scale={0.95} />
          <AnimatedWire d="M 570 218 L 570 326" active={lit} />
          <PetzoldGround cx={570} y={326} active={lit} />

          <text x="565" y="358" textAnchor="middle" fontFamily={MONO} fontSize="9.3" fill={lit ? ACCENT : MUTED}>
            {lit ? "¬(A · B) = 1" : "A = 1 e B = 1 → 0"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelayNorDiagram (Section 5.2.2 - FIGURA 5.6 - staggered NOR, NC series)
   ========================================================================== */
export function RelayNorDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = !(a || b);

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.11 · PORTA NOR COM RELÉS
          </div>
          <h3 className="interactive-lab-title">
            Dois relés com contatos NC em série
          </h3>
        </div>
        <span className="interactive-lab-hint">
          A lâmpada só acende quando ambos os relés estão em repouso (A = 0 e B = 0).
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button type="button" className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={a} onClick={() => setA((v) => !v)}>
              Chave A = {a ? "1" : "0"}
            </button>
            <button type="button" className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={b} onClick={() => setB((v) => !v)}>
              Chave B = {b ? "1" : "0"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 412"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés com contatos normalmente fechados em série implementando a porta NOR"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="412" fill={PAPER} />

          <text x="194" y="20" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 194 26 L 194 62" active={true} flowing={lit} />
          <StaggeredRelayBox x={148} y={42} inputOn={a} comLive={true} label="A" onToggle={() => setA((v) => !v)} showContactLabels />

          {/* Outside link: Relay 1 NC (296, 62) -> Relay 2 pivot (296, 234) */}
          <AnimatedWire
            d="M 296 62 L 348 62 Q 356 62 356 70 L 356 192 Q 356 200 348 200 L 304 200 Q 296 200 296 208 L 296 234"
            active={!a}
            flowing={lit}
          />
          <circle cx="336" cy="62" r="2.4" fill={!a ? ACCENT : RULE_STRONG} />
          <circle cx="296" cy="214" r="2.4" fill={!a ? ACCENT : RULE_STRONG} />

          <StaggeredRelayBox x={250} y={214} inputOn={b} comLive={!a} label="B" onToggle={() => setB((v) => !v)} showContactLabels />

          {/* Relay 2 NC (398, 234) -> upright bulb -> GND */}
          <AnimatedWire d="M 398 234 L 550 234 Q 560 234 560 224 L 560 218" active={lit} />
          <PetzoldBulb cx={565} baseY={218} lit={lit} scale={0.95} />
          <AnimatedWire d="M 570 218 L 570 326" active={lit} />
          <PetzoldGround cx={570} y={326} active={lit} />

          <text x="565" y="358" textAnchor="middle" fontFamily={MONO} fontSize="9.3" fill={lit ? ACCENT : MUTED}>
            {lit ? "A = 0 e B = 0 → 1" : "¬(A + B) = 0"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelayXorDiagram (Section 5.2.2 - FIGURA 5.7 - SPDT crossover XOR)
   ========================================================================== */
export function RelayXorDiagram() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const lit = a !== b;
  const r1NcLive = !a;
  const r1NoLive = a;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.12 · PORTA XOR COM RELÉS
          </div>
          <h3 className="interactive-lab-title">
            Dois relés com contatos cruzados (interruptor paralelo)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          A lâmpada acende apenas quando as chaves A e B estão em estados diferentes (A ≠ B).
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button type="button" className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={a} onClick={() => setA((v) => !v)}>
              Chave A = {a ? "1" : "0"}
            </button>
            <button type="button" className={b ? "editorial-btn editorial-btn--active" : "editorial-btn"} aria-pressed={b} onClick={() => setB((v) => !v)}>
              Chave B = {b ? "1" : "0"}
            </button>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: lit ? ACCENT : MUTED }}>
            Lâmpada: {lit ? "ACESA (1)" : "APAGADA (0)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 412"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés com contatos cruzados NC e NO implementando a porta XOR"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="412" fill={PAPER} />

          {/* VDD entering Relay 1 pivot (150, 62) */}
          <text x="150" y="20" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill={ACCENT}>
            VDD
          </text>
          <AnimatedWire d="M 150 26 L 150 62" active={true} flowing={lit} />
          <StaggeredRelayBox x={104} y={42} inputOn={a} comLive={true} label="A" onToggle={() => setA((v) => !v)} showContactLabels />

          {/* Relay 2 (B) mirrored, leaving a wide 68px open corridor x=292..360 */}
          <StaggeredRelayBox
            x={360}
            y={214}
            inputOn={b}
            comLive={lit}
            ncLive={r1NoLive}
            noLive={r1NcLive}
            label="B"
            onToggle={() => setB((v) => !v)}
            showContactLabels
            mirrored
          />

          {/* Crossover wires widely spaced inside x=292..360 corridor (24px apart) */}
          {/* Wire 1: NO1 (252,88) -> NC2 (400,234), vertical at x=314 */}
          <AnimatedWire
            d="M 252 88 L 308 88 Q 314 88 314 94 L 314 228 Q 314 234 320 234 L 400 234"
            active={r1NoLive}
            flowing={r1NoLive && !b}
          />
          {/* Wire 2: NC1 (252,62) -> NO2 (400,260), vertical at x=338 with jump bridge over y=234 */}
          <AnimatedWire
            d="M 252 62 L 332 62 Q 338 62 338 68 L 338 228 A 6 6 0 0 1 338 240 L 338 254 Q 338 260 344 260 L 400 260"
            active={r1NcLive}
            flowing={r1NcLive && b}
          />

          {/* Enclosure pass-through dots */}
          <circle cx="292" cy="62" r="2.4" fill={r1NcLive ? ACCENT : RULE_STRONG} />
          <circle cx="292" cy="88" r="2.4" fill={r1NoLive ? ACCENT : RULE_STRONG} />
          <circle cx="360" cy="234" r="2.4" fill={r1NoLive ? ACCENT : RULE_STRONG} />
          <circle cx="360" cy="260" r="2.4" fill={r1NcLive ? ACCENT : RULE_STRONG} />

          {/* Output from Relay 2 pivot COM2 (502, 234) straight right to upright bulb */}
          <AnimatedWire
            d="M 502 234 L 603 234 Q 611 234 611 226 L 611 220"
            active={lit}
          />
          <circle cx="548" cy="234" r="2.4" fill={lit ? ACCENT : RULE_STRONG} />
          <PetzoldBulb cx={616} baseY={220} lit={lit} scale={0.95} />
          <AnimatedWire d="M 621 220 L 621 326" active={lit} />
          <PetzoldGround cx={621} y={326} active={lit} />

          <text x="616" y="358" textAnchor="middle" fontFamily={MONO} fontSize="9.3" fill={lit ? ACCENT : MUTED}>
            {lit ? "A ≠ B → 1" : "A = B → 0"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   RelayCascadeDiagram (Section 5.2.3): a saída de um relé aciona a bobina do próximo
   ========================================================================== */
export function RelayCascadeDiagram() {
  const [a, setA] = useState(false);

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.13 · RELÉS EM CASCATA
          </div>
          <h3 className="interactive-lab-title">
            A saída de um relé acionando a bobina do próximo
          </h3>
        </div>
        <span className="interactive-lab-hint">
          A chave A comanda apenas o primeiro relé; ele próprio liga o segundo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "space-between",
          }}
        >
          <button
            type="button"
            className={a ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={a}
            onClick={() => setA((v) => !v)}
          >
            Chave de entrada = {a ? "1 (fechada)" : "0 (aberta)"}
          </button>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: a ? ACCENT : MUTED }}>
            {a ? "Relé 1 fecha → energiza Relé 2 → lâmpada acesa" : "Ambos em repouso (apagada)"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 264"
          className="diagram-svg"
          role="img"
          aria-label="Dois relés em cascata onde a saída do primeiro energiza a bobina do segundo"
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="264" fill={PAPER} />

          {/* Switch feeding Relay 1 coil (coilTop = 140 + 10 = 150) */}
          <text x="28" y="130" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="600" fill={a ? ACCENT : INK}>
            VDD
          </text>
          <AnimatedWire d="M 28 136 L 28 144 Q 28 150 34 150 L 54 150" active={a} />
          <PetzoldSwitch x1={54} y={150} length={38} closed={a} active={a} onToggle={() => setA((v) => !v)} />
          <AnimatedWire d="M 92 150 L 154 150" active={a} />

          {/* Relay 1 box */}
          <rect x="116" y="48" width="176" height="162" fill={PAPER_SUBTLE} fillOpacity="0.3" stroke={RULE_STRONG} strokeWidth="1.65" />
          <circle cx="116" cy="150" r="2.4" fill={a ? ACCENT : RULE_STRONG} />
          <text x="166" y="28" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill={a ? ACCENT : INK}>
            VDD
          </text>
          <AnimatedWire d="M 166 34 L 166 76" active={a} />
          <PetzoldElectromagnet x={158} y={140} width={44} height={60} turns={6} coilPadTop={10} coilPadBottom={10} energized={a} />
          <AnimatedWire d="M 154 190 L 138 190 Q 130 190 130 198 L 130 226" active={a} />
          <PetzoldGround cx={130} y={226} active={a} />
          <path
            d="M 224 48 L 224 52 L 220 56 L 228 60 L 220 64 L 228 68 L 224 72 L 224 76"
            fill="none"
            stroke={a ? ACCENT : MUTED}
            strokeWidth="1.2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
              transformOrigin: "224px 48px",
              transform: a ? "scaleY(1.6)" : "scaleY(1)",
              transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1), stroke 0.2s ease",
            }}
          />
          <circle cx="256" cy="76" r="3.4" fill={a ? MUTED : INK} opacity={a ? 0.5 : 1} />
          <circle cx="256" cy="102" r="3.4" fill={a ? ACCENT : INK} />
          <g
            style={{
              transformOrigin: "166px 76px",
              transform: a ? "rotate(16.1deg)" : "rotate(0deg)",
              transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1)",
            }}
          >
            <rect x="166" y="76" width="28" height="5" fill={a ? ACCENT_WASH : PAPER_SUBTLE} stroke={a ? ACCENT : INK} strokeWidth="1.1" />
            <line
              x1="166"
              y1="76"
              x2="256"
              y2="76"
              stroke={a ? ACCENT : INK}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ transition: "stroke 0.2s ease" }}
            />
          </g>
          <circle cx="166" cy="76" r="3.8" fill={a ? ACCENT : INK} />

          {/* Cascade wire: Relay 1 NO -> Relay 2 coil input (y = 150) */}
          <AnimatedWire d="M 256 102 L 306 102 Q 314 102 314 110 L 314 142 Q 314 150 322 150 L 368 150" active={a} />

          {/* Relay 2 box */}
          <rect x="330" y="48" width="176" height="162" fill={PAPER_SUBTLE} fillOpacity="0.3" stroke={RULE_STRONG} strokeWidth="1.65" />
          <circle cx="330" cy="150" r="2.4" fill={a ? ACCENT : RULE_STRONG} />
          <text x="380" y="28" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill={a ? ACCENT : INK}>
            VDD
          </text>
          <AnimatedWire d="M 380 34 L 380 76" active={a} />
          <PetzoldElectromagnet x={372} y={140} width={44} height={60} turns={6} coilPadTop={10} coilPadBottom={10} energized={a} />
          <AnimatedWire d="M 368 190 L 352 190 Q 344 190 344 198 L 344 226" active={a} />
          <PetzoldGround cx={344} y={226} active={a} />
          <path
            d="M 438 48 L 438 52 L 434 56 L 442 60 L 434 64 L 442 68 L 438 72 L 438 76"
            fill="none"
            stroke={a ? ACCENT : MUTED}
            strokeWidth="1.2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
              transformOrigin: "438px 48px",
              transform: a ? "scaleY(1.6)" : "scaleY(1)",
              transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1), stroke 0.2s ease",
            }}
          />
          <circle cx="470" cy="76" r="3.4" fill={a ? MUTED : INK} opacity={a ? 0.5 : 1} />
          <circle cx="470" cy="102" r="3.4" fill={a ? ACCENT : INK} />
          <g
            style={{
              transformOrigin: "380px 76px",
              transform: a ? "rotate(16.1deg)" : "rotate(0deg)",
              transition: "transform 0.28s cubic-bezier(0.34, 1.35, 0.64, 1)",
            }}
          >
            <rect x="380" y="76" width="28" height="5" fill={a ? ACCENT_WASH : PAPER_SUBTLE} stroke={a ? ACCENT : INK} strokeWidth="1.1" />
            <line
              x1="380"
              y1="76"
              x2="470"
              y2="76"
              stroke={a ? ACCENT : INK}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ transition: "stroke 0.2s ease" }}
            />
          </g>
          <circle cx="380" cy="76" r="3.8" fill={a ? ACCENT : INK} />

          {/* Relay 2 NO -> Bulb -> GND */}
          <AnimatedWire d="M 470 102 L 584 102 Q 594 102 594 112 L 594 150" active={a} />
          <PetzoldBulb cx={599} baseY={150} lit={a} scale={0.95} />
          <AnimatedWire d="M 604 150 L 604 226" active={a} />
          <PetzoldGround cx={604} y={226} active={a} />

          <text x="204" y="252" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
            Relé 1
          </text>
          <text x="418" y="252" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fill={MUTED}>
            Relé 2
          </text>
        </svg>
      </div>
    </div>
  );
}

