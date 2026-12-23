import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

interface DeviceState {
  id: "pc" | "ula" | "ram";
  label: string;
  gateLabel: string;
  enabled: boolean;
  bits: [0 | 1, 0 | 1, 0 | 1, 0 | 1];
}

const INITIAL_DEVICES: DeviceState[] = [
  { id: "pc", label: "PC", gateLabel: "GatePC", enabled: false, bits: [0, 1, 0, 1] },
  { id: "ula", label: "ULA", gateLabel: "GateALU", enabled: true, bits: [1, 0, 1, 0] },
  { id: "ram", label: "RAM", gateLabel: "GateMDR", enabled: false, bits: [1, 1, 0, 0] },
];

function formatBits(bits: [0 | 1, 0 | 1, 0 | 1, 0 | 1]): string {
  return bits.join("");
}

function bitsToDec(bits: [0 | 1, 0 | 1, 0 | 1, 0 | 1]): number {
  return bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3];
}

/** Traço diagonal "/4" para indicar barramento de 4 bits. */
function BusSlash({
  x,
  y,
  label = "4",
  color = "var(--ink-muted)",
}: {
  x: number;
  y: number;
  label?: string;
  color?: string;
}) {
  return (
    <g>
      <line
        x1={x - 3.5}
        y1={y + 4.5}
        x2={x + 3.5}
        y2={y - 4.5}
        stroke={color}
        strokeWidth="1.2"
      />
      <text
        x={x + 5.5}
        y={y - 6}
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.5"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

export function TriStateBusDemo() {
  const idPrefix = `ts-${React.useId().replace(/:/g, "")}`;
  const [devices, setDevices] = useState<DeviceState[]>(INITIAL_DEVICES);

  const activeDevices = devices.filter((d) => d.enabled);
  const isIdle = activeDevices.length === 0;
  const isContention = activeDevices.length >= 2;
  const singleActive = activeDevices.length === 1 ? activeDevices[0] : null;

  const toggleEnable = (id: DeviceState["id"]) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, enabled: !d.enabled } : d))
    );
  };

  const toggleBit = (id: DeviceState["id"], bitIdx: 0 | 1 | 2 | 3) => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextBits = [...d.bits] as [0 | 1, 0 | 1, 0 | 1, 0 | 1];
        nextBits[bitIdx] = nextBits[bitIdx] === 1 ? 0 : 1;
        return { ...d, bits: nextBits };
      })
    );
  };

  const triggerContention = () => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === "pc" || d.id === "ula"
          ? { ...d, enabled: true }
          : { ...d, enabled: false }
      )
    );
  };

  const resetDemo = () => setDevices(INITIAL_DEVICES);

  const rowCenters = [66, 146, 226];
  const busX = 468;
  const destY = 146;
  const busActive = isContention || Boolean(singleActive);
  const busStroke = busActive ? "var(--accent)" : "var(--ink-muted)";

  // Corredor limpo de saída dos sinais Enable ANTES dos buffers tri-state
  const ctrlXs = [218, 242, 266];
  const gateX = 310;

  const ctrlPaths = [
    // PC (cy=66): sobe de y=288 pulando sobre RAM (226) e ULA (146) até cy+30 (96)
    `M ${ctrlXs[0]} 288 L ${ctrlXs[0]} 232 A 6 6 0 0 1 ${ctrlXs[0]} 220 L ${ctrlXs[0]} 152 A 6 6 0 0 1 ${ctrlXs[0]} 140 L ${ctrlXs[0]} 96 L ${gateX} 96 L ${gateX} ${66 + 11.5}`,
    // ULA (cy=146): sobe de y=288 pulando sobre RAM (226) até cy+30 (176)
    `M ${ctrlXs[1]} 288 L ${ctrlXs[1]} 232 A 6 6 0 0 1 ${ctrlXs[1]} 220 L ${ctrlXs[1]} 176 L ${gateX} 176 L ${gateX} ${146 + 11.5}`,
    // RAM (cy=226): sobe de y=288 até cy+30 (256)
    `M ${ctrlXs[2]} 288 L ${ctrlXs[2]} 256 L ${gateX} 256 L ${gateX} ${226 + 11.5}`,
  ];

  // Uma única seta por ciclo percorrendo em sequência causal
  const flowSegments: FlowSegment[] = [];
  if (singleActive) {
    const activeIdx = devices.findIndex((d) => d.id === singleActive.id);
    const cy = rowCenters[activeIdx];
    flowSegments.push(
      { path: ctrlPaths[activeIdx], dur: 1.3, color: "var(--accent)" },
      { path: `M 186 ${cy} L 286 ${cy}`, dur: 0.9, color: "var(--accent)" },
      {
        path: `M 336 ${cy} L ${busX} ${cy} L ${busX} ${destY} L 548 ${destY}`,
        dur: 1.6,
        color: "var(--accent)",
      }
    );
  } else if (isContention) {
    devices.forEach((d, idx) => {
      if (!d.enabled) return;
      const cy = rowCenters[idx];
      flowSegments.push(
        { path: ctrlPaths[idx], dur: 1.0, color: "var(--accent)" },
        { path: `M 336 ${cy} L ${busX - 6} ${cy}`, dur: 0.9, color: "var(--accent)" }
      );
    });
    flowSegments.push({
      path: `M ${busX + 6} ${destY} L 548 ${destY}`,
      dur: 0.8,
      color: "var(--accent)",
    });
  }
  const flowKey = devices.map((d) => (d.enabled ? "1" : "0")).join("");

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 7.1 · ESQUEMA INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Barramento compartilhado com buffers tri-state
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Alterne os bits ou os sinais Enable abaixo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 338"
          role="img"
          aria-label="Esquema horizontal de três registradores conectados a um barramento vertical de 4 bits através de buffers tri-state"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Rótulos de coluna no topo */}
          <text
            x="104"
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            FONTES (4 BITS)
          </text>
          <text
            x="312"
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            BUFFERS TRI-STATE
          </text>
          <text
            x={busX}
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill={busActive ? "var(--accent)" : "var(--ink-muted)"}
          >
            BARRAMENTO /4
          </text>
          <text
            x="640"
            y="18"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            DESTINO
          </text>

          {/* Barra da Unidade de Controle (base esquerda) */}
          <rect
            x="24"
            y="288"
            width="260"
            height="36"
            fill={busActive ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={busActive ? "var(--accent)" : "var(--ink)"}
            strokeWidth={busActive ? "1.4" : "1.15"}
          />
          <rect x="30" y="294" width="248" height="24" fill="var(--paper)" />
          <text
            x="154"
            y="310"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12.5"
            fontWeight="600"
            fill={busActive ? "var(--accent-deep)" : "var(--ink)"}
          >
            Unidade de Controle (sinais Enable)
          </text>

          {/* Trilho vertical duplo do barramento compartilhado (y=42..250) */}
          <rect
            x={busX - 6}
            y="42"
            width="12"
            height="208"
            fill={
              isContention
                ? `url(#${idPrefix}-red-hatch-dense)`
                : singleActive
                  ? `url(#${idPrefix}-red-hatch)`
                  : "var(--paper)"
            }
            stroke={busStroke}
            strokeWidth={isContention ? "1.8" : singleActive ? "1.4" : "1.1"}
            strokeDasharray={isIdle ? "5 4" : undefined}
          />
          {busActive && (
            <line
              x1={busX}
              y1="42"
              x2={busX}
              y2="250"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          )}

          {/* Rótulo de estado abaixo do barramento (sem /4 flutuando) */}
          <text
            x={busX}
            y="272"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight={busActive ? "500" : "400"}
            fill={busActive ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            {isContention
              ? "CONFLITO: XXXX"
              : singleActive
                ? `${formatBits(singleActive.bits)} (dec ${bitsToDec(singleActive.bits)})`
                : "Hi-Z (aberto)"}
          </text>

          {/* Fontes + Fios de entrada + Buffers + Conexões ao barramento */}
          {devices.map((dev, idx) => {
            const cy = rowCenters[idx];
            const active = dev.enabled;
            const bufferStroke = active ? "var(--accent)" : "var(--ink)";
            const wireStroke = active ? "var(--accent)" : "var(--ink-muted)";

            return (
              <g key={dev.id}>
                {/* Bloco fonte (PC / ULA / RAM) */}
                <rect
                  x="24"
                  y={cy - 28}
                  width="162"
                  height="56"
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                  stroke={active ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={active ? "1.5" : "1.15"}
                />
                <rect x="30" y={cy - 22} width="150" height="44" fill="var(--paper)" />
                <text
                  x="56"
                  y={cy + 4}
                  textAnchor="middle"
                  fontFamily="Newsreader, Georgia, serif"
                  fontSize="14.5"
                  fontWeight="600"
                  fill={active ? "var(--accent-deep)" : "var(--ink)"}
                >
                  {dev.label}
                </text>

                {/* 4 células individuais de bits */}
                {dev.bits.map((bit, bIdx) => {
                  const bx = 88 + bIdx * 22;
                  return (
                    <g key={bIdx}>
                      <rect
                        x={bx}
                        y={cy - 12}
                        width="19"
                        height="24"
                        fill={
                          bit === 1
                            ? active
                              ? "var(--accent)"
                              : "var(--ink)"
                            : "var(--paper)"
                        }
                        stroke={active ? "var(--accent)" : "var(--ink)"}
                        strokeWidth="1"
                      />
                      <text
                        x={bx + 9.5}
                        y={cy + 4.5}
                        textAnchor="middle"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="11.5"
                        fontWeight="500"
                        fill={bit === 1 ? "var(--paper)" : "var(--ink)"}
                      >
                        {bit}
                      </text>
                    </g>
                  );
                })}

                {/* Fio horizontal Fonte -> Buffer Tri-State */}
                <line
                  x1="186"
                  y1={cy}
                  x2="286"
                  y2={cy}
                  stroke={active ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={active ? "1.8" : "1.25"}
                />
                <BusSlash
                  x={198}
                  y={cy}
                  color={active ? "var(--accent)" : "var(--ink-muted)"}
                />

                {/* Símbolo do Buffer Tri-State (apontando para a direita) */}
                <polygon
                  points={`286,${cy - 22} 286,${cy + 22} 336,${cy}`}
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                  stroke={bufferStroke}
                  strokeWidth={active ? "1.6" : "1.2"}
                />
                <rect
                  x="291"
                  y={cy - 6.5}
                  width="22"
                  height="13"
                  fill="var(--paper)"
                />
                <text
                  x="302"
                  y={cy + 3.8}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.2"
                  fontWeight="500"
                  fill={active ? "var(--accent-deep)" : "var(--ink-muted)"}
                >
                  {active ? "ON" : "Z"}
                </text>

                {/* Fio horizontal Buffer -> Trilho do Barramento */}
                <line
                  x1="336"
                  y1={cy}
                  x2={busX - 6}
                  y2={cy}
                  stroke={wireStroke}
                  strokeWidth={active ? "2" : "1.15"}
                  strokeDasharray={active ? undefined : "4 3"}
                />
                <text
                  x="399"
                  y={cy - 9}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.8"
                  fill={active ? "var(--accent)" : "var(--ink-muted)"}
                >
                  {active ? formatBits(dev.bits) : "Hi-Z"}
                </text>

                {/* Ponto de junção no trilho vertical */}
                <circle
                  cx={busX - 6}
                  cy={cy}
                  r={active ? "3.8" : "2.8"}
                  fill={active ? "var(--accent)" : "var(--paper)"}
                  stroke={active ? "var(--accent)" : "var(--ink-muted)"}
                  strokeWidth="1.2"
                />
              </g>
            );
          })}

          {/* Linhas de Enable saindo do topo da Unidade de Controle (antes dos buffers, com arcos de pulo) */}
          {devices.map((dev, idx) => {
            const cy = rowCenters[idx];
            const active = dev.enabled;
            const ctrlColor = active ? "var(--accent)" : "var(--ink-muted)";
            const horizY = cy + 30;
            const startX = ctrlXs[idx];
            const labelX = (startX + gateX) / 2;

            return (
              <g key={`ctrl-${dev.id}`}>
                <path
                  d={ctrlPaths[idx]}
                  fill="none"
                  stroke={ctrlColor}
                  strokeWidth={active ? "1.5" : "1.05"}
                  strokeDasharray={active ? undefined : "3 3"}
                />
                {/* Pino de saída na Unidade de Controle */}
                <circle
                  cx={startX}
                  cy="288"
                  r="2.4"
                  fill={active ? "var(--accent)" : "var(--paper)"}
                  stroke={ctrlColor}
                  strokeWidth="1.2"
                />
                {/* Pino de contato na aresta inferior inclinada do buffer */}
                <circle
                  cx={gateX}
                  cy={cy + 11.5}
                  r="2.4"
                  fill={active ? "var(--accent)" : "var(--paper)"}
                  stroke={ctrlColor}
                  strokeWidth="1.2"
                />
                {/* Rótulo do sinal Enable logo acima do trecho horizontal */}
                <rect
                  x={labelX - 24}
                  y={horizY - 12}
                  width="54"
                  height="10"
                  fill="var(--paper)"
                />
                <text
                  x={labelX + 3}
                  y={horizY - 4}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.8"
                  fontWeight={active ? "500" : "400"}
                  fill={ctrlColor}
                >
                  {dev.gateLabel}={active ? "1" : "0"}
                </text>
              </g>
            );
          })}

          {/* Derivação do Barramento -> Registrador Destino (com /4 e seta no meio) */}
          <circle
            cx={busX + 6}
            cy={destY}
            r={busActive ? "3.8" : "2.8"}
            fill={busActive ? "var(--accent)" : "var(--paper)"}
            stroke={busActive ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth="1.2"
          />
          <line
            x1={busX + 6}
            y1={destY}
            x2="548"
            y2={destY}
            stroke={busStroke}
            strokeWidth={busActive ? "2" : "1.15"}
            strokeDasharray={isIdle ? "4 3" : undefined}
          />
          <BusSlash
            x={490}
            y={destY}
            color={busActive ? "var(--accent)" : "var(--ink-muted)"}
          />
          <SequentialPathFlow key={flowKey} segments={flowSegments} />

          {/* Registrador Destino */}
          <rect
            x="548"
            y={destY - 48}
            width="184"
            height="96"
            fill={
              isContention
                ? `url(#${idPrefix}-red-hatch-dense)`
                : singleActive
                  ? `url(#${idPrefix}-red-hatch)`
                  : "var(--paper)"
            }
            stroke={busActive ? "var(--accent)" : "var(--ink)"}
            strokeWidth={busActive ? "1.6" : "1.15"}
          />
          <rect x="556" y={destY - 40} width="168" height="80" fill="var(--paper)" />
          <text
            x="640"
            y={destY - 19}
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="13.5"
            fontWeight="600"
            fill={busActive ? "var(--accent-deep)" : "var(--ink)"}
          >
            Registrador de Destino
          </text>

          {[0, 1, 2, 3].map((bIdx) => {
            const bx = 594 + bIdx * 24;
            const char = isContention
              ? "X"
              : singleActive
                ? String(singleActive.bits[bIdx])
                : "Z";
            const isOne = Boolean(singleActive && singleActive.bits[bIdx] === 1);
            return (
              <g key={bIdx}>
                <rect
                  x={bx}
                  y={destY - 6}
                  width="21"
                  height="26"
                  fill={isOne ? "var(--accent)" : "var(--paper)"}
                  stroke={busActive ? "var(--accent)" : "var(--ink-muted)"}
                  strokeWidth="1.1"
                  strokeDasharray={isIdle ? "3 2" : undefined}
                />
                <text
                  x={bx + 10.5}
                  y={destY + 11.5}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="12"
                  fontWeight="500"
                  fill={isOne ? "var(--paper)" : isContention ? "var(--accent-deep)" : "var(--ink-muted)"}
                >
                  {char}
                </text>
              </g>
            );
          })}

          <text
            x="640"
            y={destY + 33}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fill={busActive ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            {isContention
              ? "valor corrompido (curto)"
              : singleActive
                ? `recebendo ${singleActive.label} · dec ${bitsToDec(singleActive.bits)}`
                : "aguardando transmissor"}
          </text>
        </svg>

        {/* Controles editoriais por dispositivo */}
        <div className="tristate-controls-grid">
          {devices.map((dev) => (
            <div
              key={dev.id}
              className={
                dev.enabled
                  ? "tristate-card tristate-card--active"
                  : "tristate-card"
              }
            >
              <div className="tristate-card-top">
                <span className="tristate-card-name">
                  {dev.label} · {dev.gateLabel}
                </span>
                <span
                  className={
                    dev.enabled
                      ? "tristate-card-state tristate-card-state--on"
                      : "tristate-card-state"
                  }
                >
                  {dev.enabled ? "Enable = 1" : "Hi-Z (Z)"}
                </span>
              </div>
              <div className="tristate-card-actions">
                <button
                  type="button"
                  className={
                    dev.enabled
                      ? "editorial-btn editorial-btn--active"
                      : "editorial-btn"
                  }
                  onClick={() => toggleEnable(dev.id)}
                >
                  {dev.enabled ? "Desligar" : "Ligar"}
                </button>
                <div className="tristate-bits" aria-label={`Bits de ${dev.label}`}>
                  {([0, 1, 2, 3] as const).map((bitIdx) => (
                    <button
                      key={bitIdx}
                      type="button"
                      className={
                        dev.bits[bitIdx] === 1
                          ? "bit-toggle bit-toggle--one"
                          : "bit-toggle"
                      }
                      onClick={() => toggleBit(dev.id, bitIdx)}
                      aria-pressed={dev.bits[bitIdx] === 1}
                      aria-label={`Alternar bit ${3 - bitIdx} de ${dev.label} (valor atual ${dev.bits[bitIdx]})`}
                      title={`Alternar bit ${3 - bitIdx} de ${dev.label}`}
                    >
                      {dev.bits[bitIdx]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn editorial-btn--danger"
            onClick={triggerContention}
          >
            Simular contenção (2 ativos)
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={resetDemo}
          >
            Reiniciar
          </button>
        </div>

        <div
          className={isContention ? "lab-readout lab-readout--alert" : "lab-readout"}
          aria-live="polite"
        >
          <span className="lab-readout-tag">
            {isContention
              ? "BUS CONTENTION"
              : singleActive
                ? "CONDUÇÃO ÚNICA"
                : "HI-Z"}
          </span>
          {isContention ? (
            <>
              <strong>
                {activeDevices.map((d) => d.label).join(" e ")}
              </strong>{" "}
              estão habilitados simultaneamente no mesmo barramento. As saídas
              colidem (<code>XXXX</code>), corrompendo os dados e gerando excesso
              de corrente. Deixe apenas um <code>Enable = 1</code>.
            </>
          ) : singleActive ? (
            <>
              Apenas <strong>{singleActive.gateLabel} = 1</strong>. Os bits{" "}
              <code>{formatBits(singleActive.bits)}</code> percorrem o trilho
              até o registrador de destino enquanto os outros buffers ficam em{" "}
              <code>Hi-Z</code>.
            </>
          ) : (
            <>
              Todos os buffers estão em <strong>alta impedância (Z)</strong>.
              Nenhuma fonte impõe nível lógico ao barramento; o registrador de
              destino não recebe um valor definido.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
