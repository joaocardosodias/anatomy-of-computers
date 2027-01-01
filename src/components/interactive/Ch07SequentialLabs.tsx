import { useState } from "react";
import {
  ACCENT,
  ACCENT_DEEP,
  ACCENT_WASH,
  DiagramFigure,
  INK,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
} from "../diagrams/diagramTheme";

const MONO = "var(--font-mono)";

const PRESETS = ["12345678", "DEADBEEF", "00000001"];

function EndianChoice({
  x,
  y,
  w,
  label,
  active,
  ariaLabel,
  onClick,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  active: boolean;
  ariaLabel: string;
  onClick: () => void;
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
      <rect
        x={x}
        y={y}
        width={w}
        height="32"
        rx="4"
        fill={active ? ACCENT_WASH : PAPER_SUBTLE}
        stroke={active ? ACCENT_DEEP : RULE_STRONG}
        strokeWidth={active ? 1.6 : 1}
      />
      <text
        x={x + w / 2}
        y={y + 20.5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9.2"
        fontWeight="700"
        fill={active ? ACCENT_DEEP : INK}
      >
        {label}
      </text>
    </g>
  );
}

/* ==========================================================================
   FIGURA 7.16 · Mapa de Memória Byte a Byte e Endianness (32 bits)
   ========================================================================== */

export function EndiannessMemoryLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [endian, setEndian] = useState<"little" | "big">("little");

  const cleanHex = PRESETS[presetIdx];

  const bytesBig = [
    cleanHex.slice(0, 2),
    cleanHex.slice(2, 4),
    cleanHex.slice(4, 6),
    cleanHex.slice(6, 8),
  ];

  const orderedBytes =
    endian === "big"
      ? bytesBig.map((b, i) => ({
          addr: `0x${(0x100 + i).toString(16).toUpperCase()}`,
          hex: b,
          role: i === 0 ? "MSB" : i === 3 ? "LSB" : `B${3 - i}`,
        }))
      : [...bytesBig].reverse().map((b, i) => ({
          addr: `0x${(0x100 + i).toString(16).toUpperCase()}`,
          hex: b,
          role: i === 0 ? "LSB" : i === 3 ? "MSB" : `B${i}`,
        }));

  const firstBin = parseInt(orderedBytes[0].hex, 16).toString(2).padStart(8, "0");
  const cyclePreset = () => setPresetIdx((idx) => (idx + 1) % PRESETS.length);

  return (
    <DiagramFigure
      viewBox="0 0 680 302"
      caption="Figura 7.13: Mapa de memória byte a byte para uma palavra de 32 bits em little-endian e big-endian."
    >
      <rect x="0" y="0" width="680" height="302" fill={PAPER} />

      <text x="28" y="34" fontFamily={MONO} fontSize="9" fontWeight="700" fill={MUTED}>
        PALAVRA (32 BITS)
      </text>
      <g
        role="button"
        tabIndex={0}
        aria-label={`Alternar palavra de exemplo (atual 0x${cleanHex})`}
        onClick={cyclePreset}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cyclePreset();
          }
        }}
        style={{ cursor: "pointer", outline: "none" }}
      >
        <rect
          x="164"
          y="10"
          width="202"
          height="36"
          rx="4"
          fill={PAPER}
          stroke={RULE_STRONG}
          strokeWidth="1"
          strokeDasharray="2.5 2"
        />
        <text
          x="265"
          y="34"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          fontWeight="700"
          fill={ACCENT_DEEP}
        >
          {`0x${cleanHex}`}
        </text>
      </g>

      <text x="28" y="81" fontFamily={MONO} fontSize="9" fontWeight="700" fill={MUTED}>
        ORDEM DOS BYTES
      </text>
      <EndianChoice
        x={164}
        y={60}
        w={148}
        label="Little-Endian"
        active={endian === "little"}
        ariaLabel="Selecionar little-endian"
        onClick={() => setEndian("little")}
      />
      <EndianChoice
        x={322}
        y={60}
        w={140}
        label="Big-Endian"
        active={endian === "big"}
        ariaLabel="Selecionar big-endian"
        onClick={() => setEndian("big")}
      />

      <text x="530" y="81" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
        {endian === "little" ? "LSB em 0x100" : "MSB em 0x100"}
      </text>

      {orderedBytes.map((cell, i) => {
        const x = 34 + i * 154;
        const bin = parseInt(cell.hex, 16).toString(2).padStart(8, "0");
        const isEdge = cell.role === "MSB" || cell.role === "LSB";
        const isLead = (endian === "little" && cell.role === "LSB") || (endian === "big" && cell.role === "MSB");
        return (
          <g key={cell.addr}>
            <rect
              x={x}
              y="108"
              width="144"
              height="134"
              fill={isEdge ? ACCENT_WASH : PAPER_SUBTLE}
              stroke={isLead ? ACCENT : RULE_STRONG}
              strokeWidth={isLead ? "1.8" : "1"}
            />
            <text x={x + 10} y="130" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={MUTED}>
              {cell.addr}
            </text>
            <text x={x + 134} y="130" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill={isEdge ? ACCENT_DEEP : MUTED}>
              {cell.role}
            </text>
            <line x1={x} y1="140" x2={x + 144} y2="140" stroke={RULE} strokeWidth="0.8" />
            <text x={x + 72} y="176" textAnchor="middle" fontFamily={MONO} fontSize="19" fontWeight="700" fill={INK}>
              {`0x${cell.hex}`}
            </text>
            <text x={x + 72} y="202" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fill={ACCENT_DEEP}>
              {`${bin.slice(0, 4)} ${bin.slice(4)}`}
            </text>
            <text x={x + 72} y="224" textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
              {i === 0 ? "menor endereço" : i === 3 ? "maior endereço" : "byte interno"}
            </text>
          </g>
        );
      })}

      <line x1="34" y1="258" x2="646" y2="258" stroke={RULE} strokeWidth="0.9" />

      <text x="340" y="276" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fill={INK}>
        {`0x100: 0x${orderedBytes[0].hex} (${orderedBytes[0].role})  ·  0x103: 0x${orderedBytes[3].hex} (${orderedBytes[3].role})`}
      </text>
      <text x="340" y="292" textAnchor="middle" fontFamily={MONO} fontSize="8.3" fill={MUTED}>
        {`Bits internos do byte em 0x100: ${firstBin.slice(0, 4)} ${firstBin.slice(4)} — não mudam com a endianness.`}
      </text>
    </DiagramFigure>
  );
}