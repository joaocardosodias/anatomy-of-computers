import { useState } from "react";

interface FloatPreset {
  label: string;
  bits: number;
}

const PRESETS: FloatPreset[] = [
  { label: "0.1", bits: 0x3dcccccd },
  { label: "0.2", bits: 0x3e4ccccd },
  { label: "0.3", bits: 0x3e99999a },
  { label: "−13.625", bits: 0xc15a0000 },
  { label: "+0", bits: 0x00000000 },
  { label: "−0", bits: 0x80000000 },
  { label: "+∞", bits: 0x7f800000 },
  { label: "NaN", bits: 0x7fc00000 },
  { label: "Menor subnormal", bits: 0x00000001 },
];

type FloatCategory = "Normal" | "Subnormal" | "Zero" | "Infinito" | "NaN";

function bitsToFloat32(bits: number): number {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setUint32(0, bits >>> 0, false);
  return view.getFloat32(0, false);
}

function toHex32(bits: number): string {
  return `0x${(bits >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
}

/**
 * Converte um valor float32 finito (não zero) para sua representação decimal
 * exata sem arredondamento binário intermediário.
 */
function exactDecimalFromFloat32Bits(bits: number): string {
  const u = bits >>> 0;
  const sign = (u >>> 31) & 1;
  const exp = (u >>> 23) & 0xff;
  const frac = u & 0x7fffff;

  if (exp === 0xff) return frac === 0 ? (sign ? "−∞" : "+∞") : "NaN";
  if (exp === 0 && frac === 0) return sign ? "−0" : "+0";

  // Valor exato = (-1)^sign * mantissa * 2^shift
  const mantissa = exp === 0 ? BigInt(frac) : (1n << 23n) | BigInt(frac);
  const shift = exp === 0 ? -149 : exp - 127 - 23;
  const signPrefix = sign ? "−" : "";

  if (shift >= 0) {
    return signPrefix + (mantissa << BigInt(shift)).toString();
  }

  const k = -shift; // 2^k no denominador; 1 / 2^k = 5^k / 10^k
  const scaled = mantissa * (5n ** BigInt(k));
  const raw = scaled.toString().padStart(k + 1, "0");
  const intPart = raw.slice(0, raw.length - k);
  const fracPart = raw.slice(raw.length - k).replace(/0+$/, "");

  if (fracPart.length === 0) {
    return signPrefix + intPart;
  }
  return `${signPrefix}${intPart}.${fracPart}`;
}

export function Float32ExplorerDemo() {
  const [bits, setBits] = useState<number>(0xc15a0000); // -13.625

  const u = bits >>> 0;
  const sign = (u >>> 31) & 1;
  const exp = (u >>> 23) & 0xff;
  const frac = u & 0x7fffff;
  const f32 = bitsToFloat32(u);

  const expBits = Array.from({ length: 8 }, (_, i) => (u >>> (30 - i)) & 1);
  const fracBits = Array.from({ length: 23 }, (_, i) => (u >>> (22 - i)) & 1);

  let category: FloatCategory;
  if (exp === 0xff) {
    category = frac === 0 ? "Infinito" : "NaN";
  } else if (exp === 0) {
    category = frac === 0 ? "Zero" : "Subnormal";
  } else {
    category = "Normal";
  }

  const realExpText =
    category === "Normal"
      ? `${exp} − 127 = ${exp - 127}`
      : category === "Subnormal"
        ? "−126 (fixo)"
        : "especial";

  const fracBin = frac.toString(2).padStart(23, "0");
  const trimmedFrac = fracBin.replace(/0+$/, "") || "0";

  let formulaText: string;
  if (category === "Normal") {
    formulaText = `(−1)^${sign} × (1,${trimmedFrac}₂) × 2^${exp - 127}`;
  } else if (category === "Subnormal") {
    formulaText = `(−1)^${sign} × (0,${trimmedFrac}₂) × 2^−126`;
  } else if (category === "Zero") {
    formulaText = sign ? "−0 (expoente e fração zerados)" : "+0 (expoente e fração zerados)";
  } else if (category === "Infinito") {
    formulaText = sign ? "−∞ (E = 255, F = 0)" : "+∞ (E = 255, F = 0)";
  } else {
    const nanKind = ((frac >>> 22) & 1) === 1 ? "quiet NaN" : "signaling NaN";
    formulaText = `${nanKind} (E = 255, F ≠ 0)`;
  }

  const conciseValue =
    category === "NaN"
      ? "NaN"
      : category === "Infinito"
        ? sign
          ? "−∞"
          : "+∞"
        : Object.is(f32, -0)
          ? "−0"
          : Object.is(f32, 0)
            ? "+0"
            : String(f32).replace("-", "−");

  const exactDecimal = exactDecimalFromFloat32Bits(u);
  const showExactSeparate =
    (category === "Normal" || category === "Subnormal") &&
    exactDecimal.length <= 64 &&
    exactDecimal.replace("−", "") !== conciseValue.replace("−", "");

  const toggleBit = (bitPos: number) => {
    setBits((prev) => ((prev >>> 0) ^ (1 << bitPos)) >>> 0);
  };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 3.6 · LABORATÓRIO INTERATIVO
          </div>
          <h3 className="interactive-lab-title">
            Explorador IEEE 754 binary32 (32 bits)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique em qualquer bit de S, E ou F para alterar o número.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        {/* Grupos responsivos S (1) | E (8) | F (23) — zero overflow em 375px */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.55rem",
            alignItems: "flex-start",
            paddingBottom: "0.85rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          {/* Sinal S (1) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              S (1)
            </span>
            <button
              type="button"
              aria-pressed={sign === 1}
              aria-label={`Bit de sinal b31, valor atual ${sign}`}
              onClick={() => toggleBit(31)}
              style={{
                appearance: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                fontWeight: 500,
                width: "1.35rem",
                height: "1.8rem",
                padding: 0,
                borderRadius: 0,
                cursor: "pointer",
                backgroundColor: sign === 1 ? "#1b4f9c" : "var(--paper)",
                color: sign === 1 ? "#ffffff" : "var(--ink)",
                border:
                  sign === 1
                    ? "1.5px solid #1b4f9c"
                    : "1.5px solid var(--accent)",
              }}
            >
              {sign}
            </button>
          </div>

          {/* Expoente E (8) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
              maxWidth: "100%",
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
              E · Expoente (8) = {exp}
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5px" }}>
              {expBits.map((bit, i) => {
                const bitPos = 30 - i;
                const isOne = bit === 1;
                return (
                  <button
                    key={bitPos}
                    type="button"
                    aria-pressed={isOne}
                    aria-label={`Bit de expoente b${bitPos}, valor atual ${bit}`}
                    title={`E · b${bitPos}`}
                    onClick={() => toggleBit(bitPos)}
                    style={{
                      appearance: "none",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.74rem",
                      fontWeight: 500,
                      width: "1.12rem",
                      height: "1.8rem",
                      padding: 0,
                      borderRadius: 0,
                      cursor: "pointer",
                      backgroundColor: isOne ? "#1b4f9c" : "var(--paper)",
                      color: isOne ? "#ffffff" : "var(--ink)",
                      border: isOne
                        ? "1px solid #1b4f9c"
                        : "1px solid var(--rule-strong)",
                    }}
                  >
                    {bit}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fração F (23) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
              flex: "1 1 240px",
              minWidth: 0,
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
              F · Fração / Mantissa (23)
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5px" }}>
              {fracBits.map((bit, i) => {
                const bitPos = 22 - i;
                const isOne = bit === 1;
                return (
                  <button
                    key={bitPos}
                    type="button"
                    aria-pressed={isOne}
                    aria-label={`Bit de fração b${bitPos}, valor atual ${bit}`}
                    title={`F · b${bitPos}`}
                    onClick={() => toggleBit(bitPos)}
                    style={{
                      appearance: "none",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      width: "1.12rem",
                      height: "1.8rem",
                      padding: 0,
                      borderRadius: 0,
                      cursor: "pointer",
                      backgroundColor: isOne ? "#1b4f9c" : "var(--paper)",
                      color: isOne ? "#ffffff" : "var(--ink)",
                      border: isOne
                        ? "1px solid #1b4f9c"
                        : "1px solid var(--rule-strong)",
                    }}
                  >
                    {bit}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cartões de decodificação */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
            gap: "0.6rem",
            marginTop: "0.85rem",
          }}
        >
          <div
            style={{
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              padding: "0.55rem 0.65rem",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}
            >
              Hexadecimal
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.05rem",
                fontWeight: 500,
                color: "var(--ink)",
                marginTop: "0.15rem",
              }}
            >
              {toHex32(u)}
            </div>
          </div>

          <div
            style={{
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              padding: "0.55rem 0.65rem",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}
            >
              Categoria
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.05rem",
                fontWeight: 500,
                color:
                  category === "Normal" ? "var(--ink)" : "var(--accent-deep)",
                marginTop: "0.15rem",
              }}
            >
              {category}
            </div>
          </div>

          <div
            style={{
              border: "1px solid var(--rule-strong)",
              backgroundColor: "var(--paper-subtle)",
              padding: "0.55rem 0.65rem",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}
            >
              Expoente real
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.95rem",
                fontWeight: 500,
                color: "var(--ink)",
                marginTop: "0.15rem",
              }}
            >
              {realExpText}
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid var(--accent)",
              backgroundColor: "var(--accent-tint)",
              padding: "0.55rem 0.65rem",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 600,
              }}
            >
              Valor (Float32)
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.05rem",
                fontWeight: 500,
                color: "var(--accent-deep)",
                marginTop: "0.15rem",
                overflowWrap: "anywhere",
              }}
            >
              {conciseValue}
            </div>
          </div>
        </div>

        {/* Fórmula */}
        <div
          className="lab-readout"
          aria-live="polite"
          style={{ overflowWrap: "anywhere" }}
        >
          <span className="lab-readout-tag">FÓRMULA</span>
          <code>{formulaText}</code>
          {showExactSeparate && (
            <div style={{ marginTop: "0.35rem" }}>
              <span className="lab-readout-tag">DECIMAL EXATO</span>
              <code>{exactDecimal}</code>
            </div>
          )}
          {category === "Subnormal" && (
            <div style={{ marginTop: "0.35rem" }}>
              <span className="lab-readout-tag">EXATO</span>
              <code>{exactDecimal}</code> (sem bit implícito <code>1,</code>,
              preservando o <em>gradual underflow</em> perto de zero).
            </div>
          )}
        </div>

        {/* Presets */}
        <div className="interactive-controls">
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
          {PRESETS.map((preset) => {
            const active = u === preset.bits >>> 0;
            return (
              <button
                key={preset.label}
                type="button"
                className={
                  active ? "editorial-btn editorial-btn--active" : "editorial-btn"
                }
                aria-pressed={active}
                onClick={() => setBits(preset.bits >>> 0)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
