import { useState } from "react";

interface VoltagePreset {
  label: string;
  value: number;
}

const VOLTAGE_PRESETS: VoltagePreset[] = [
  { label: "0 V (GND)", value: 0.0 },
  { label: "0,4 V (V_OL)", value: 0.4 },
  { label: "1,6 V (Proibida)", value: 1.6 },
  { label: "2,4 V (V_OH)", value: 2.4 },
  { label: "3,3 V (VDD)", value: 3.3 },
];

interface ResistorOption {
  label: string;
  ohms: number;
}

const RESISTORS: ResistorOption[] = [
  { label: "100 Ω", ohms: 100 },
  { label: "330 Ω", ohms: 330 },
  { label: "1 kΩ", ohms: 1000 },
  { label: "10 kΩ", ohms: 10000 },
];

const VDD = 3.3;
const V_OL = 0.4;
const V_IL = 0.8;
const V_IH = 2.0;
const V_OH = 2.4;

function formatPt(n: number, digits: number): string {
  return n.toFixed(digits).replace(".", ",");
}

type LogicClassification = {
  level: "0 lógico" | "Faixa proibida" | "1 lógico";
  detail: string;
  isValid: boolean;
  isHigh: boolean;
};

function classifyVoltage(v: number): LogicClassification {
  if (v <= V_IL) {
    const volNote = v <= V_OL ? ` (≤ V_OL = ${formatPt(V_OL, 1)} V)` : "";
    return {
      level: "0 lógico",
      detail: `V ≤ ${formatPt(V_IL, 1)} V${volNote} · margem de ${formatPt(V_IL - v, 2)} V até V_IL`,
      isValid: true,
      isHigh: false,
    };
  }
  if (v >= V_IH) {
    const vohNote = v >= V_OH ? ` (≥ V_OH = ${formatPt(V_OH, 1)} V)` : "";
    return {
      level: "1 lógico",
      detail: `V ≥ ${formatPt(V_IH, 1)} V${vohNote} · margem de ${formatPt(v - V_IH, 2)} V acima de V_IH`,
      isValid: true,
      isHigh: true,
    };
  }
  return {
    level: "Faixa proibida",
    detail: `Entre ${formatPt(V_IL, 1)} V e ${formatPt(V_IH, 1)} V: estado lógico indefinido`,
    isValid: false,
    isHigh: false,
  };
}

function formatCurrentMa(ma: number): string {
  if (ma >= 10) return formatPt(ma, 1);
  if (ma >= 1) return formatPt(ma, 2);
  return formatPt(ma, 3);
}

function formatPowerMw(mw: number): string {
  if (mw >= 10) return formatPt(mw, 1);
  if (mw >= 1) return formatPt(mw, 2);
  return formatPt(mw, 3);
}

export function CircuitOhmDemo() {
  const [voltage, setVoltage] = useState<number>(3.3);
  const [ohms, setOhms] = useState<number>(330);

  const currentMa = (voltage / ohms) * 1000;
  const powerMw = voltage * currentMa;
  const logic = classifyVoltage(voltage);

  const vPercent = Math.min(100, Math.max(0, (voltage / VDD) * 100));
  const vilPercent = (V_IL / VDD) * 100;
  const vihPercent = (V_IH / VDD) * 100;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 5.18 · SIMULADOR INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Lei de Ohm, potência e níveis lógicos (3,3 V)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Ajuste a tensão V e a resistência R para observar corrente, potência e
          faixas de ruído (3,3 V).
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Controles de tensão V */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
            paddingBottom: "0.85rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
            }}
          >
            <label
              htmlFor="ohm-voltage-slider"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                fontWeight: 600,
              }}
            >
              Tensão aplicada (V)
            </label>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "var(--accent-deep)",
              }}
            >
              {formatPt(voltage, 2)} V
            </span>
          </div>

          <input
            id="ohm-voltage-slider"
            type="range"
            min={0}
            max={VDD}
            step={0.05}
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            aria-label="Controle deslizante de tensão em volts"
            style={{
              width: "100%",
              accentColor: "var(--accent)",
              cursor: "pointer",
            }}
          />

          <div
            className="interactive-controls"
            style={{ marginTop: 0, gap: "0.4rem" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}
            >
              Presets:
            </span>
            {VOLTAGE_PRESETS.map((preset) => {
              const active = Math.abs(voltage - preset.value) < 0.025;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={
                    active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                  }
                  aria-pressed={active}
                  onClick={() => setVoltage(preset.value)}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Controles de resistência R */}
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            padding: "0.75rem 0",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Resistência (R):
          </span>
          {RESISTORS.map((res) => {
            const active = ohms === res.ohms;
            return (
              <button
                key={res.ohms}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setOhms(res.ohms)}
              >
                {res.label}
              </button>
            );
          })}
        </div>

        {/* Leituras de corrente, potência e classificação lógica */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "0.65rem",
            marginTop: "0.85rem",
          }}
        >
          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginBottom: "0.3rem",
              }}
            >
              Corrente (I = V / R)
            </div>
            <div
              style={{
                fontSize: "1.15rem",
                fontWeight: 600,
                color: "var(--ink)",
              }}
            >
              {formatCurrentMa(currentMa)} mA
            </div>
            <div
              style={{
                fontSize: "0.68rem",
                color: "var(--ink-muted)",
                marginTop: "0.2rem",
              }}
            >
              {formatPt(voltage, 2)} V / {ohms} Ω
            </div>
          </div>

          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              fontFamily: "var(--font-mono)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginBottom: "0.3rem",
              }}
            >
              Potência (P = V · I)
            </div>
            <div
              style={{
                fontSize: "1.15rem",
                fontWeight: 600,
                color: "var(--ink)",
              }}
            >
              {formatPowerMw(powerMw)} mW
            </div>
            <div
              style={{
                fontSize: "0.68rem",
                color: "var(--ink-muted)",
                marginTop: "0.2rem",
              }}
            >
              Dissipada no resistor
            </div>
          </div>

          <div
            style={{
              padding: "0.7rem 0.8rem",
              border: logic.isValid
                ? "1px solid var(--accent)"
                : "1px dashed var(--rule-strong)",
              backgroundColor: logic.isHigh
                ? "var(--accent)"
                : logic.isValid
                  ? "var(--accent-wash)"
                  : "var(--paper-subtle)",
              color: logic.isHigh ? "var(--paper)" : "var(--ink)",
              fontFamily: "var(--font-mono)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: logic.isHigh ? "var(--paper)" : "var(--accent)",
                fontWeight: 600,
                marginBottom: "0.3rem",
              }}
            >
              Nível lógico CMOS
            </div>
            <div
              style={{
                fontSize: "1.05rem",
                fontWeight: 600,
              }}
            >
              {logic.level}
            </div>
            <div
              style={{
                fontSize: "0.66rem",
                color: logic.isHigh ? "var(--paper)" : "var(--ink-muted)",
                marginTop: "0.2rem",
              }}
            >
              {logic.detail}
            </div>
          </div>
        </div>

        {/* Barra visual de margem de ruído */}
        <div
          style={{
            marginTop: "0.9rem",
            padding: "0.75rem 0.8rem",
            border: "1px solid var(--rule-strong)",
            backgroundColor: "var(--paper-subtle)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.4rem",
              marginBottom: "0.55rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.64rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            <span>Faixas de entrada CMOS (V_IL = 0,8 V e V_IH = 2,0 V)</span>
            <span style={{ color: "var(--accent-deep)", fontWeight: 600 }}>
              V = {formatPt(voltage, 2)} V
            </span>
          </div>

          <div
            style={{
              position: "relative",
              height: "2.1rem",
              display: "flex",
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper)",
              overflow: "hidden",
            }}
            role="img"
            aria-label={`Faixas CMOS: 0 lógico até 0,8 V, faixa proibida de 0,8 V a 2,0 V, 1 lógico de 2,0 V a 3,3 V. Tensão atual ${formatPt(voltage, 2)} V.`}
          >
            <div
              style={{
                width: `${vilPercent}%`,
                backgroundColor: "var(--accent-wash)",
                borderRight: "1px solid var(--rule-strong)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                fontWeight: 600,
                color: "var(--accent-deep)",
                minWidth: 0,
              }}
            >
              0
            </div>
            <div
              style={{
                width: `${vihPercent - vilPercent}%`,
                backgroundImage:
                  "repeating-linear-gradient(-45deg, var(--paper-subtle), var(--paper-subtle) 4px, var(--paper) 4px, var(--paper) 8px)",
                borderRight: "1px solid var(--rule-strong)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                color: "var(--ink-muted)",
                minWidth: 0,
              }}
            >
              Proibida
            </div>
            <div
              style={{
                width: `${100 - vihPercent}%`,
                backgroundColor: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                fontWeight: 600,
                color: "var(--paper)",
                minWidth: 0,
              }}
            >
              1
            </div>

            {/* Marcador da tensão atual */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `calc(${vPercent}% - 2px)`,
                width: "4px",
                backgroundColor: "var(--ink)",
                borderLeft: "1px solid var(--paper)",
                borderRight: "1px solid var(--paper)",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "0.4rem",
              marginTop: "0.35rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              color: "var(--ink-muted)",
            }}
          >
            <span>0,0 V (GND)</span>
            <span>V_IL = 0,8 V</span>
            <span>V_IH = 2,0 V</span>
            <span>3,3 V (VDD)</span>
          </div>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">LEITURA</span>
          Com <code>V = {formatPt(voltage, 2)} V</code> sobre{" "}
          <code>R = {ohms} Ω</code>, circulam{" "}
          <strong>{formatCurrentMa(currentMa)} mA</strong> ({formatPowerMw(powerMw)} mW)
          e a entrada CMOS lê <strong>{logic.level}</strong>.
        </div>
      </div>
    </div>
  );
}
