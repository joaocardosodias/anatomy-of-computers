import { renderSvgText } from "../RichText";
import {
  COBALT,
  COBALT_DARK,
  COBALT_WASH,
  INK,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE_STRONG,
  STROKE_GATE,
  STROKE_GATE_ACTIVE,
  STROKE_WIRE,
  STROKE_WIRE_ACTIVE,
} from "./diagramTheme";

export type GateAnchor = "left" | "center";

interface BaseGateProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  anchor?: GateAnchor;
  active?: boolean;
  highlight?: boolean;
  label?: string;
  fill?: string;
  strokeWidth?: number;
  fontSize?: number;
}

function resolveColors(active?: boolean, highlight?: boolean, customFill?: string) {
  const isAccent = Boolean(active || highlight);
  return {
    stroke: isAccent ? COBALT_DARK : INK,
    fill: customFill ?? (isAccent ? COBALT_WASH : PAPER),
    textFill: isAccent ? COBALT_DARK : MUTED,
    strokeWidth: active ? STROKE_GATE_ACTIVE : STROKE_GATE,
  };
}

/**
 * Fio ortogonal/SVG padronizado para circuitos estáticos e interativos.
 */
export function Wire({
  d,
  active = false,
  selected = false,
  halo = false,
  width,
  stroke,
  dashArray,
}: {
  d: string;
  active?: boolean;
  selected?: boolean;
  halo?: boolean;
  width?: number;
  stroke?: string;
  dashArray?: string;
}) {
  const color = stroke ?? (active ? COBALT : selected ? COBALT_DARK : RULE_STRONG);
  const strokeWidth = width ?? (active ? STROKE_WIRE_ACTIVE : selected ? 1.85 : STROKE_WIRE);
  return (
    <g>
      {halo && (
        <path
          d={d}
          fill="none"
          stroke={PAPER}
          strokeWidth={strokeWidth + 4}
          strokeLinejoin="miter"
          strokeLinecap="butt"
        />
      )}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray ?? (selected && !active ? "5 3" : undefined)}
        strokeLinejoin="miter"
        strokeLinecap="square"
        style={{ transition: "stroke 0.16s ease, stroke-width 0.16s ease" }}
      />
    </g>
  );
}

/**
 * Ponto de junção padronizado entre fios derivados.
 */
export function Junction({
  x,
  y,
  active = false,
  color,
  r = 2.6,
}: {
  x: number;
  y: number;
  active?: boolean;
  color?: string;
  r?: number;
}) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={color ?? (active ? COBALT : INK)}
      style={{ transition: "fill 0.16s ease" }}
    />
  );
}

/**
 * Nó de sinal interativo (0 / 1) com contorno e preenchimento cobalto quando ativo.
 */
export function SignalDot({
  x,
  y,
  value,
  label,
  labelOffset = 14,
  align = "middle",
}: {
  x: number;
  y: number;
  value: 0 | 1;
  label?: string;
  labelOffset?: number;
  align?: "start" | "middle" | "end";
}) {
  const active = value === 1;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={10}
        fill={active ? COBALT : PAPER}
        stroke={active ? COBALT_DARK : RULE_STRONG}
        strokeWidth={1.6}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      <text
        x={x}
        y={y + 3.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9.5"
        fontWeight="700"
        fill={active ? PAPER : INK}
      >
        {value}
      </text>
      {label && (
        <text
          x={align === "start" ? x + labelOffset : align === "end" ? x - labelOffset : x}
          y={align === "middle" ? y - labelOffset : y + 3.5}
          textAnchor={align}
          fontFamily={MONO}
          fontSize="9"
          fontWeight="700"
          fill={INK}
        >
          {renderSvgText(label)}
        </text>
      )}
    </g>
  );
}

/**
 * Porta NOT (triângulo + bolha).
 * Largura padrão: 22px (corpo 16px + bolha r=3).
 */
export function NotGate({
  x,
  y,
  w = 22,
  h = 16,
  anchor = "left",
  bubbleR = 3,
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
}: BaseGateProps & { bubbleR?: number }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;
  const left = anchor === "center" ? x - w / 2 : x;
  const cy = anchor === "center" ? y : y;
  const top = cy - h / 2;
  const bot = cy + h / 2;
  const bodyEnd = left + w - bubbleR * 2;
  const bubbleCx = bodyEnd + bubbleR;

  return (
    <g>
      <polygon
        points={`${left},${top} ${bodyEnd},${cy} ${left},${bot}`}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      <circle
        cx={bubbleCx}
        cy={cy}
        r={bubbleR}
        fill={PAPER}
        stroke={stroke}
        strokeWidth={sw}
      />
      {label && (
        <text
          x={left + (bodyEnd - left) * 0.36}
          y={cy + 2.4}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="6.4"
          fontWeight="700"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Porta AND padronizada (formato D).
 * Padrão em esquemas densos: 28×22 (anchor="left"). Em labs: 42×34 (anchor="center").
 */
export function AndGate({
  x,
  y,
  w = 28,
  h = 22,
  anchor = "left",
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
  fontSize,
  inputBubbles = false,
  bubbleR = 3.2,
}: BaseGateProps & { inputBubbles?: boolean; bubbleR?: number }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;
  const left = anchor === "center" ? x - w / 2 : x;
  const cy = y;
  const top = cy - h / 2;
  const r = h / 2;
  const straightW = Math.max(0, w - r);
  const d = `M ${left} ${top} L ${left + straightW} ${top} A ${r} ${r} 0 0 1 ${left + straightW} ${top + h} L ${left} ${top + h} Z`;

  return (
    <g>
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      {inputBubbles && (
        <>
          <circle cx={left - bubbleR} cy={cy - h * 0.25} r={bubbleR} fill={PAPER} stroke={stroke} strokeWidth={sw} />
          <circle cx={left - bubbleR} cy={cy + h * 0.25} r={bubbleR} fill={PAPER} stroke={stroke} strokeWidth={sw} />
        </>
      )}
      {label && (
        <text
          x={left + w * 0.43}
          y={cy + 3}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={fontSize ?? (w >= 40 ? 8.2 : 7)}
          fontWeight="700"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Porta OR padronizada com dorso côncavo e ponta ogival.
 * Padrão em esquemas densos: 28×22 (anchor="left"). Em labs: 46×34 (anchor="center").
 */
export function OrGate({
  x,
  y,
  w = 28,
  h = 22,
  anchor = "left",
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
  fontSize,
  inputBubbles = false,
  bubbleR = 3.2,
}: BaseGateProps & { inputBubbles?: boolean; bubbleR?: number }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;
  const left = anchor === "center" ? x - w / 2 : x;
  const right = left + w;
  const cy = y;
  const top = cy - h / 2;
  const bot = cy + h / 2;
  const dBack = w * 0.24;
  const ctrlX = left + w * 0.54;
  const d = `M ${left} ${top} Q ${left + dBack} ${cy} ${left} ${bot} Q ${ctrlX} ${bot} ${right} ${cy} Q ${ctrlX} ${top} ${left} ${top} Z`;

  return (
    <g>
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      {inputBubbles && (
        <>
          <circle cx={left - 0.5} cy={cy - h * 0.25} r={bubbleR} fill={PAPER} stroke={stroke} strokeWidth={sw} />
          <circle cx={left - 0.5} cy={cy + h * 0.25} r={bubbleR} fill={PAPER} stroke={stroke} strokeWidth={sw} />
        </>
      )}
      {label && (
        <text
          x={left + w * 0.48}
          y={cy + 3}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={fontSize ?? (w >= 40 ? 8.2 : 6.8)}
          fontWeight="700"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Porta XOR padronizada (horizontal "right" ou vertical "down").
 * No modo horizontal, `x` marca o início do arco externo (anchor="left") ou centro total (anchor="center").
 */
export function XorGate({
  x,
  y,
  w = 34,
  h = 22,
  anchor = "left",
  orientation = "right",
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
  fontSize,
}: BaseGateProps & { orientation?: "right" | "down" }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;

  if (orientation === "down") {
    const cx = x;
    const top = anchor === "center" ? y - h / 2 : y;
    const gap = Math.max(5, h * 0.125);
    const bodyTop = top + gap;
    const bodyH = h - gap;
    const halfW = w / 2;
    const bowY = h * 0.22;
    const tipY = top + h;
    const ctrlY = bodyTop + bodyH * 0.56;

    return (
      <g>
        <path
          d={`M ${cx - halfW} ${top} Q ${cx} ${top + bowY} ${cx + halfW} ${top}`}
          fill="none"
          stroke={stroke}
          strokeWidth={sw}
          style={{ transition: "stroke 0.16s ease" }}
        />
        <path
          d={`M ${cx - halfW} ${bodyTop} Q ${cx} ${bodyTop + bowY} ${cx + halfW} ${bodyTop} L ${cx + halfW} ${bodyTop + bodyH * 0.34} Q ${cx + halfW * 0.86} ${ctrlY + bodyH * 0.2} ${cx} ${tipY} Q ${cx - halfW * 0.86} ${ctrlY + bodyH * 0.2} ${cx - halfW} ${bodyTop + bodyH * 0.34} Z`}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
        />
        {label && (
          <text
            x={cx}
            y={bodyTop + bodyH * 0.52}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={fontSize ?? (w >= 36 ? 8.4 : 7.2)}
            fontWeight="700"
            fill={textFill}
          >
            {label}
          </text>
        )}
      </g>
    );
  }

  const left = anchor === "center" ? x - w / 2 : x;
  const right = left + w;
  const cy = y;
  const top = cy - h / 2;
  const bot = cy + h / 2;
  const arcGap = Math.max(5.5, w * 0.13);
  const bodyLeft = left + arcGap;
  const bodyW = right - bodyLeft;
  const bow = Math.min(11, bodyW * 0.24);
  const ctrlX = bodyLeft + bodyW * 0.54;

  return (
    <g>
      <path
        d={`M ${left} ${top} Q ${left + bow} ${cy} ${left} ${bot}`}
        fill="none"
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "stroke 0.16s ease" }}
      />
      <path
        d={`M ${bodyLeft} ${top} Q ${bodyLeft + bow} ${cy} ${bodyLeft} ${bot} Q ${ctrlX} ${bot} ${right} ${cy} Q ${ctrlX} ${top} ${bodyLeft} ${top} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      {label && (
        <text
          x={bodyLeft + bodyW * 0.46}
          y={cy + 3.2}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={fontSize ?? (w >= 46 ? 8.4 : 7)}
          fontWeight="700"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Porta NAND (corpo D + bolha de negação).
 * Largura padrão: 26 + 2*3.5 = 33px (Ch04) ou configurável (24 + 6 = 30px em Ch05).
 */
export function NandGate({
  x,
  y,
  w = 33,
  h = 28,
  anchor = "left",
  bubbleR = 3.5,
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
}: BaseGateProps & { bubbleR?: number }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;
  const left = anchor === "center" ? x - w / 2 : x;
  const bodyW = w - bubbleR * 2;
  const cy = y;
  const top = cy - h / 2;
  const r = h / 2;
  const straightW = Math.max(0, bodyW - r);
  const bubbleCx = left + bodyW + bubbleR;

  return (
    <g>
      <path
        d={`M ${left} ${top} L ${left + straightW} ${top} A ${r} ${r} 0 0 1 ${left + straightW} ${top + h} L ${left} ${top + h} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
      />
      <circle
        cx={bubbleCx}
        cy={cy}
        r={bubbleR}
        fill={PAPER}
        stroke={stroke}
        strokeWidth={sw}
      />
      {label && (
        <text
          x={left + bodyW * 0.45}
          y={cy + 2.8}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7"
          fontWeight="600"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Porta NOR padronizada (dorso côncavo proporcional + bolha de negação).
 * Entradas em (left, cy±round(h*0.22)) prolongam-se até o arco côncavo automaticamente.
 */
export function NorGate({
  x,
  y,
  w = 33,
  h = 28,
  anchor = "left",
  bubbleR = 3.5,
  active,
  highlight,
  label,
  fill: customFill,
  strokeWidth: customSw,
  fontSize,
}: BaseGateProps & { bubbleR?: number }) {
  const { stroke, fill, textFill, strokeWidth } = resolveColors(active, highlight, customFill);
  const sw = customSw ?? strokeWidth;
  const left = anchor === "center" ? x - w / 2 : x;
  const bodyW = w - bubbleR * 2;
  const cy = y;
  const top = cy - h / 2;
  const bot = cy + h / 2;
  const tipX = left + bodyW;
  const bubbleCx = tipX + bubbleR;
  const dBack = bodyW * 0.24;
  const ctrlX = left + bodyW * 0.54;
  const pinOffset = Math.round(h * 0.22);
  const stubLen = bodyW * 0.16;

  return (
    <g>
      <line x1={left} y1={cy - pinOffset} x2={left + stubLen} y2={cy - pinOffset} stroke={stroke} strokeWidth={sw} />
      <line x1={left} y1={cy + pinOffset} x2={left + stubLen} y2={cy + pinOffset} stroke={stroke} strokeWidth={sw} />
      <path
        d={`M ${left} ${top} Q ${left + dBack} ${cy} ${left} ${bot} Q ${ctrlX} ${bot} ${tipX} ${cy} Q ${ctrlX} ${top} ${left} ${top} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
      />
      <circle
        cx={bubbleCx}
        cy={cy}
        r={bubbleR}
        fill={PAPER}
        stroke={stroke}
        strokeWidth={sw}
      />
      {label && (
        <text
          x={left + bodyW * 0.46}
          y={cy + 3.2}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={fontSize ?? (w >= 50 ? 9.5 : 7.2)}
          fontWeight="700"
          fill={textFill}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Trapézio multiplexador padronizado (MUX 2:1, 4:1, N:1).
 */
export function MuxGate({
  x,
  y,
  w,
  h,
  taper = 10,
  active,
  highlight,
  label = "MUX",
  sublabel,
  pins,
  fill: customFill,
  strokeWidth: customSw,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  taper?: number;
  active?: boolean;
  highlight?: boolean;
  label?: string;
  sublabel?: string;
  pins?: string[];
  fill?: string;
  strokeWidth?: number;
}) {
  const { stroke, fill, strokeWidth } = resolveColors(
    active,
    highlight,
    customFill ?? (highlight ? COBALT_WASH : PAPER_SUBTLE)
  );
  const sw = customSw ?? strokeWidth;
  const d = `M ${x} ${y} L ${x + w} ${y + taper} L ${x + w} ${y + h - taper} L ${x} ${y + h} Z`;
  const midY = y + h / 2;
  const labelY = sublabel ? midY - 3 : midY + 3.2;

  return (
    <g>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} />
      {label && (
        <text
          x={x + w * 0.52}
          y={labelY}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={h >= 100 ? "9.5" : "7.8"}
          fontWeight="700"
          fill={active || highlight ? COBALT_DARK : INK}
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x={x + w * 0.52}
          y={midY + 8.5}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="7.3"
          fill={active || highlight ? COBALT_DARK : MUTED}
        >
          {sublabel}
        </text>
      )}
      {pins &&
        pins.map((pin, idx) => {
          const py = y + ((idx + 1) / (pins.length + 1)) * h;
          const isAccentPin = pin === "1";
          return (
            <text
              key={pin + idx}
              x={x + 7}
              y={py + 3}
              fontFamily={MONO}
              fontSize="7.3"
              fontWeight={isAccentPin ? "700" : "400"}
              fill={isAccentPin ? COBALT_DARK : MUTED}
            >
              {pin}
            </text>
          );
        })}
    </g>
  );
}
